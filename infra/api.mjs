import {notify80,endpoint80} from './push80.mjs'
import '../rules791.js'
// Identity headers must come from the trusted Sites gateway only.
const reply=(data,status=200)=>Response.json(data,{status,headers:{
 'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'
}})
const slot82=slot=>/^(town|library|market|ranxo|major|zones[1-6]|facility[0-9]|school[0-9])$/.test(slot)
const fail=status=>reply({error:status},status)
const clean=(value,max)=>typeof value==='string'&&value.trim().length<=max?value.trim():''
async function digest(input){
 const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(input))
 return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('')
}
export async function api(request,db,activation,env={},ctx){
 const user=request.headers.get('oai-authenticated-user-id')
 if(!user)return fail(401)
 const uid=await digest('vidreres79/'+user)
 const sql=(q,...args)=>args.length?db.prepare(q).bind(...args):db.prepare(q)
 const list=async(...args)=>(await sql(...args).all()).results
 const owner=!!env.OWNER80&&request.headers.get('oai-authenticated-user-email')?.trim().toLowerCase()===env.OWNER80
 const me=await sql('SELECT alias,zone,alerts,topics,admin,blocked,feedPhoto,showPhoto,showZone FROM profiles WHERE id=?',uid).first()
 if(env.googleIdentity&&me&&!!me.admin!==owner){
  await sql('UPDATE profiles SET admin=? WHERE id=?',+owner,uid).run()
  me.admin=+owner
 }
 const now=Date.now(), cutoff=now-30*86400000
 const topicList=['neighbor','animal','reply','news','shop']
 const url=new URL(request.url)
 if(request.method==='GET'&&url.searchParams.has('submission')){
  if(!me?.admin||me.blocked)return fail(403)
  const file=await sql("SELECT photo FROM submissions82 WHERE id=? AND state='pending'",Number(url.searchParams.get('submission'))).first()
  if(!file?.photo)return fail(404)
  return new Response(Uint8Array.from(atob(file.photo),c=>c.charCodeAt(0)),{headers:{'Content-Type':'image/webp','Cache-Control':'private, no-store','Cross-Origin-Resource-Policy':'same-origin','X-Content-Type-Options':'nosniff'}})
 }
 if(me&&!me.blocked&&url.searchParams.has('photo')&&request.method==='GET'){
  const item=await sql(`SELECT content FROM photos f JOIN posts p ON f.post=p.id JOIN profiles u ON u.id=p.owner
    WHERE f.post=? AND slot=? AND p.created>? AND (p.owner=? OR ?=1 OR (p.state='live' AND u.blocked=0))`,
    +url.searchParams.get('photo'),+url.searchParams.get('slot'),cutoff,uid,me.admin).first()
  if(!item)return fail(404)
  return new Response(Uint8Array.from(atob(item.content),c=>c.charCodeAt(0)),{headers:{'Content-Type':'image/webp','Cache-Control':'private, no-store','Cross-Origin-Resource-Policy':'same-origin','X-Content-Type-Options':'nosniff'}})
 }
 if(request.method==='GET'){
  if(!me||me.blocked)return reply({me:me??null})
  if(new URL(request.url).searchParams.has('badge')){
   const unread=await sql('SELECT count(*) AS n FROM notices WHERE recipient=? AND seen=0',uid).first()
   return reply({alias:me.alias,unread:unread.n,...(url.searchParams.has('avatar')?await sql('SELECT avatar FROM profiles WHERE id=?',uid).first():{})})
  }
  me.avatar=(await sql('SELECT avatar FROM profiles WHERE id=?',uid).first()).avatar
  const thread=Number(url.searchParams.get('anunci'))||0
  const posts=await list(`SELECT CASE WHEN u.feedPhoto THEN u.avatar END AS face,p.category,p.pictures,p.solved,p.parent,p.id,p.title,p.body,p.kind,p.state,p.created,u.alias,u.zone,p.owner=? AS mine
    FROM posts p JOIN profiles u ON u.id=p.owner WHERE p.created>? AND u.blocked=0 AND (?=0 OR p.id=? OR p.parent=?) AND
    (p.state='live' OR p.owner=?) AND (p.parent IS NULL OR EXISTS(
     SELECT 1 FROM posts root JOIN profiles author ON root.owner=author.id WHERE root.id=p.parent AND root.created>? AND root.state='live' AND author.blocked=0)) ORDER BY p.id DESC LIMIT 240`,uid,cutoff,thread,thread,thread,uid,cutoff)
  const notices=await list('SELECT id,message,seen,created,thread83 FROM notices WHERE recipient=? ORDER BY id DESC LIMIT 50',uid)
  const review=me.admin?await list(`SELECT p.*,u.alias,(SELECT count(*) FROM reports WHERE post=p.id) AS flags
   FROM posts p JOIN profiles u ON u.id=p.owner WHERE p.created>? AND (p.state='pending' OR EXISTS(SELECT 1 FROM reports WHERE post=p.id))
   ORDER BY p.id LIMIT 100`,cutoff):[]
  const people=me.admin?await list('SELECT id,alias,blocked FROM profiles WHERE admin=0 ORDER BY created DESC LIMIT 200'):[]
  const suggestions=await list(`SELECT s.id,s.kind,s.body,s.created,s.credit,s.state,s.photo IS NOT NULL AS image,u.alias,s.owner=? AS mine,
   (SELECT slot FROM local_images82 WHERE submission=s.id) AS destination FROM submissions82 s JOIN profiles u ON u.id=s.owner
   WHERE s.owner=? OR (?=1 AND s.state='pending' AND u.blocked=0) ORDER BY s.created DESC LIMIT 100`,uid,uid,me.admin)
  return reply({me,suggestions,posts,notices,review,people,pushKey:env.PUBLIC80||null,activation:!!activation})
 }
 if(request.method!=='POST')return fail(405)
 if(request.headers.get('origin')!==new URL(request.url).origin||
    request.headers.get('content-type')!=='application/json')return fail(403)
 if(Number(request.headers.get('content-length'))>540000)return fail(413)
 let data
 try{
  const raw=await request.text()
  if(raw.length>540000)return fail(413)
  data=JSON.parse(raw)
 }catch{return fail(400)}
 if(!data||typeof data!=='object')return fail(400)
 const {action,id}=data
 const ok=()=>reply({ok:true})
 if(action==='editorial87'){
  if(!me?.admin||me.blocked)return fail(403)
  if(typeof id!=='string'||!/^(farm|board|association)-[a-z0-9-]{1,60}$/.test(id))return fail(400)
  const row={}
  for(const key of ['name','alias','zone','protection','ca','es','source','members','contact','news','meeting','projects','documents','photo']){
   const value=data[key]??''
   if(typeof value!=='string'||value.length>(['ca','es','news','projects'].includes(key)?2500:500))return fail(400)
   row[key]=value.trim()
  }
  if(!row.name||!row.zone||!row.ca||!row.es)return fail(400)
  if(!/^https:\/\/[^\s]+$/.test(row.source)||row.documents&&!/^https:\/\/[^\s]+$/.test(row.documents))return fail(400)
  if(row.photo&&!/^media\/[a-zA-Z0-9_-]+\.(jpg|webp)$/.test(row.photo))return fail(400)
  await sql('INSERT INTO editorial87(id,body,updated) VALUES(?,?,?) ON CONFLICT(id) DO UPDATE SET body=excluded.body,updated=excluded.updated',id,JSON.stringify(row),Date.now()).run()
  return ok()
 }
 if(action==='erase'&&me&&!me.admin){
  if(env.googleIdentity)await db.batch([
   sql('DELETE FROM profiles WHERE id=?',uid),
   sql('DELETE FROM sessions81 WHERE identity=?',env.googleIdentity)
  ])
  else await sql('DELETE FROM profiles WHERE id=?',uid).run()
  return ok()
 }
 if(me?.blocked)return fail(403)
 if(action==='profile'){
  if(env.googleIdentity&&!me&&data.rules!=='on')return fail(400)
  const alias=clean(data.alias,40),zone=clean(data.zone,50)
  if(!alias||data.showZone&&!['Nucli urbà','Aiguaviva Park','La Goba','Terrafortuna','Puigventós','Mas Flassià','Altres / Otras',''].includes(zone))return fail(400)
  const avatar=data.photos?.[0]
  if(avatar!==undefined&&(!validPhoto80(avatar)||avatar.length>18000))return fail(400)
  await sql(`INSERT INTO profiles(id,alias,zone,alerts,created,admin) VALUES(?,?,?,?,?,?)
   ON CONFLICT(id) DO UPDATE SET alias=excluded.alias,zone=excluded.zone,alerts=excluded.alerts,admin=max(admin,excluded.admin)`,
   uid,alias,zone,+!!data.alerts,now,+owner).run()
  if(data.options82==='1')await sql('UPDATE profiles SET avatar=CASE WHEN ? THEN NULL ELSE coalesce(?,avatar) END, showPhoto=?,showZone=?,feedPhoto=? WHERE id=?',+!!data.removePhoto,avatar||null,+!!data.showPhoto,+!!data.showZone,+!!data.feedPhoto,uid).run()
  return ok()
 }
 if(!me)return fail(403)
 if(action==='localImage'){
  if(!me.admin)return fail(403)
  const slot=clean(data.slot,30),credit=clean(data.credit,96)
  if(!slot82(slot))return fail(400)
  if(data.removePhoto){await sql('DELETE FROM local_images82 WHERE slot=?',slot).run();return ok()}
  if(!credit||!data.rights||!validPhoto80(data.photos?.[0]))return fail(400)
  await sql('INSERT OR REPLACE INTO local_images82(slot,content,credit,updated) VALUES(?,?,?,?)',slot,data.photos[0],credit,now).run()
  return ok()
 }
 if(action==='topics'){
  if(!Array.isArray(data.topics))return fail(400)
  await sql('UPDATE profiles SET topics=? WHERE id=?',topicList.filter(t=>data.topics.includes(t)).join(','),uid).run()
  return ok()
 }
 const minute=Math.floor(now/60000)
 const quota=await sql(`INSERT INTO throttle(owner,minute,calls) VALUES(?,?,1)
  ON CONFLICT(owner) DO UPDATE SET minute=excluded.minute,calls=CASE WHEN minute=excluded.minute THEN calls+1 ELSE 1 END
  WHERE minute<>excluded.minute OR calls<45`,uid,minute).run()
 if(!quota.meta.changes)return fail(429)
 if(action==='usage84'||action==='stats84'){
  const fmt=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid'})
  const today=fmt.format(now),ms=86400000
  if(action==='usage84'){
   const {section,views,seconds}=data
   if(data.optOut===true){
    await sql('DELETE FROM presence84 WHERE owner=?',uid).run()
    return ok()
   }
   const allowed='home news agenda waste shops phones neighbors weather health transport groups elections politics festes routes figures restaurants daily community participa discover settings more senior schools jobs sports charging mobility market library history youth meetups carpool shopCall shopMap shopWeb shopWA'
   if(!allowed.split(' ').includes(section)||![0,1].includes(views)||!Number.isInteger(seconds)||seconds<0||seconds>65||(!seconds&&!views))return fail(400)
   await db.batch([
    sql('INSERT INTO usage84 VALUES(?,?,?,?) ON CONFLICT(day,section) DO UPDATE SET views=views+excluded.views, seconds=seconds+excluded.seconds',today,section,views,seconds),
    sql('INSERT INTO presence84 VALUES(?,?) ON CONFLICT(owner) DO UPDATE SET seen=excluded.seen',uid,now),
    sql('DELETE FROM presence84 WHERE seen<?',now-300000)
   ])
   return ok()
  }
  if(!me.admin||(env.googleIdentity&&!owner))return fail(403)
  const {days=7}=data
  if(![1,7,30,365].includes(days))return fail(400)
  const start=new Date(Date.parse(today)-(days-1)*ms).toISOString().slice(0,10)
  const from=data.from??start,to=data.to??today
  const valid=d=>typeof d==='string'&&/^\d{4}-\d\d-\d\d$/.test(d)&&Number.isFinite(Date.parse(d))&&new Date(d).toISOString().startsWith(d)
  if(!valid(from)||!valid(to)||to>today||from>to||Date.parse(to)-Date.parse(from)>=366*ms)return fail(400)
  // Convert local Madrid midnights, including both daylight-saving transitions.
  const midnight=d=>d-(fmt.format(d-3600001)===fmt.format(d)?2:1)*3600000
  const lo=midnight(Date.parse(from)),hi=midnight(Date.parse(to)+ms)
  const summary=await sql(`SELECT count(*) registered, count(CASE WHEN created>=? AND created<? THEN 1 END) joined,
   (SELECT count(*) FROM presence84 WHERE seen>=?) recent,
   (SELECT count(DISTINCT identity) FROM sessions81 WHERE expires>?) sessions,
   (SELECT count(*) FROM posts WHERE kind='neighbor' AND parent IS NULL AND created>=? AND created<?) posts,
   (SELECT count(*) FROM posts WHERE parent IS NOT NULL AND created>=? AND created<?) replies,
   (SELECT count(DISTINCT owner) FROM rounds WHERE day BETWEEN ? AND ? AND score IS NOT NULL) players FROM profiles`,
   lo,hi,now-300000,now,lo,hi,lo,hi,Date.parse(from)/ms,Date.parse(to)/ms).first()
  const zones=await list(`SELECT zone,count(*) members FROM profiles WHERE showZone=1 GROUP BY zone ORDER BY members DESC`)
  const games=await list(`SELECT min(game,7) g,count(*) started,count(score) finished,count(DISTINCT owner) players FROM rounds WHERE day BETWEEN ? AND ? GROUP BY min(game,7) ORDER BY finished DESC`,Date.parse(from)/ms,Date.parse(to)/ms)
  const usage=await list('SELECT section,sum(views) views,sum(seconds) seconds FROM usage84 WHERE day BETWEEN ? AND ? GROUP BY section ORDER BY seconds DESC,views DESC',from,to)
  const trend=await list("SELECT day,sum(views) views FROM usage84 WHERE day BETWEEN ? AND ? AND section NOT IN ('shopCall','shopMap','shopWeb','shopWA') GROUP BY day ORDER BY day",from,to)
  const votes=await sql('SELECT count(*) n,'+['menus','features','quality','usefulness'].map(k=>`round(avg(${k}),1) ${k},sum(${k}<=2) ${k}Low`).join(',')+' FROM poll84 WHERE day BETWEEN ? AND ?',from,to).first()
  const comments=await list("SELECT feedback FROM poll84 WHERE day BETWEEN ? AND ? AND feedback<>'' ORDER BY rowid DESC LIMIT 50",from,to)
  return reply({summary,zones,games,usage,trend,votes,comments,from,to,today})
 }
 if(action==='suggest82'){
  const body=clean(data.body,700),credit=clean(data.credit,96),picture=data.photos?.[0]
  if(!['image','shop','hours','missing','other'].includes(data.kind82)||!body)return fail(400)
  if(data.kind82==='image'&&!picture)return fail(400)
  if(picture&&(!credit||data.rights!=='on'||!validPhoto80(picture)))return fail(400)
  const result=await sql(`INSERT INTO submissions82(owner,kind,body,photo,credit,created,rights)
   SELECT ?,?,?,?,?,?,? WHERE (SELECT count(*) FROM submissions82 WHERE owner=? AND created>?)<5`,
   uid,data.kind82,body,picture||null,picture?credit:null,now,+!!picture,uid,now-86400000).run()
  return result.meta.changes?ok():fail(429)
 }
 if(action==='moderate82'||action==='withdraw82'){
  if(!Number.isSafeInteger(id))return fail(400)
  if(action==='withdraw82'){
   const r=await sql('DELETE FROM submissions82 WHERE id=? AND owner=?',id,uid).run()
   return r.meta.changes?ok():fail(403)
  }
  if(!me.admin)return fail(403)
  if(data.decision==='publish'){
   const slot=clean(data.slot,30)
   if(!slot82(slot))return fail(400)
   const result=await db.batch([
    sql(`INSERT OR REPLACE INTO local_images82(slot,content,credit,updated,submission)
     SELECT ?,photo,credit,?,id FROM submissions82 WHERE id=? AND rights=1 AND photo IS NOT NULL AND state='pending'
     AND EXISTS(SELECT 1 FROM profiles WHERE id=submissions82.owner AND blocked=0)`,slot,now,id),
    sql("UPDATE submissions82 SET state='published',photo=NULL WHERE id=? AND state='pending' AND EXISTS(SELECT 1 FROM local_images82 WHERE submission=?)",id,id)
   ])
   return result[0].meta.changes?ok():fail(409)
  }
  if(!['resolved','rejected'].includes(data.decision))return fail(400)
  const r=await sql("UPDATE submissions82 SET state=?,photo=NULL WHERE id=? AND state='pending'",data.decision,id).run()
  return r.meta.changes?ok():fail(409)
 }
 if(['join','leave','sync','board','progress'].includes(action)){
  if(action==='leave'){
   await sql('DELETE FROM players WHERE owner=?',uid).run()
   return ok()
  }
  if(action==='join'){
   await sql('INSERT INTO players(owner,ranked) VALUES(?,?) ON CONFLICT(owner) DO UPDATE SET ranked=excluded.ranked',uid,+!!data.ranked).run()
   return ok()
  }
  const date=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid'}).format(new Date(now))
  const day=Math.floor(Date.parse(date)/86400000)
  const scope=await digest('games86/'+uid)
  if(action==='sync'&&data.scope!==undefined&&data.scope!==scope)return fail(403)
  if(action==='progress'&&data.auto===true)await sql('INSERT OR IGNORE INTO players(owner,ranked) VALUES(?,1)',uid).run()
  const player=await sql('SELECT ranked FROM players WHERE owner=?',uid).first()
  if(action==='board'){
   const record=data.record===true
   const start=record?0:data.month?Math.floor(Date.parse(date.slice(0,8)+'01')/86400000):day-(day+3)%7
   const game=Number.isInteger(data.game)?data.game:-1
   const scores=`SELECT r.owner,${record?"max":"sum"}(r.score) AS points,count(*) AS games FROM rounds r JOIN players p ON p.owner=r.owner
    JOIN profiles u ON u.id=p.owner WHERE (p.ranked=1 OR json_extract(r.saved,'$.public86')=1) AND u.blocked=0 AND r.day BETWEEN ? AND ? AND r.score>0 AND (?=-1 OR r.game=? OR (?=7 AND r.game=8)) GROUP BY r.owner`
   const args=[start,day,game,game,game]
   const rows=await list(`WITH scores AS (${scores}), positions AS (SELECT row_number() OVER (ORDER BY points DESC,alias,owner) AS position,alias, CASE WHEN showPhoto THEN avatar END AS avatar,
    CASE WHEN showZone THEN zone END AS zone,points,games,owner=? AS mine FROM scores JOIN profiles ON id=owner) SELECT * FROM positions WHERE position<=50 OR mine=1 ORDER BY position`,...args,uid)
   const areas=await list(`WITH scores AS (${scores}) SELECT zone,sum(points) AS total,round(avg(points),1) AS average,count(*) AS members
     FROM scores JOIN profiles ON id=owner WHERE showZone=1 AND zone<>'' GROUP BY zone ORDER BY total DESC,zone`,...args)
   return reply({player,rows,areas})
  }
  if(!player)return fail(403)
  if(action==='progress'){
   const history=await list('SELECT game,day,score FROM rounds WHERE owner=? AND score IS NOT NULL ORDER BY day DESC LIMIT 730',uid)
   const saved=await list('SELECT saved FROM rounds WHERE owner=? AND day=?',uid,day)
   return reply({scope,player,history,saved:saved.map(x=>JSON.parse(x.saved))})
  }
  const d=data.round
  if(!d||d.seed!==day||d.level!==(d.g===0?day%2:0)||d.size!==0)return fail(400)
  const round=d.g===7||d.g===8?Rules791.find82(d):Rules791.replay(d)
  if(!round)return fail(400)
  const saved=JSON.stringify({public86:data.scope===scope,seed:day,g:d.g,level:d.level,size:0,es:d.es,moves:d.moves})
  const result=await sql(`INSERT INTO rounds(owner,game,day,score,saved,updated) VALUES(?,?,?,?,?,?)
   ON CONFLICT(owner,game,day) DO UPDATE SET saved=excluded.saved,score=excluded.score,updated=excluded.updated
   WHERE rounds.score IS NULL AND json_array_length(excluded.saved,'$.moves')>=json_array_length(rounds.saved,'$.moves')`,
   uid,d.g,day,round.score??null,saved,now).run()
  return result.meta.changes?ok():fail(409)
 }
 if(action==='device'){
  if(!env.PUSH80||!endpoint80(data.endpoint))return fail(400)
  if(data.enabled===true){
   const result=await sql('INSERT OR IGNORE INTO devices80(endpoint,owner) SELECT ?,? WHERE (SELECT count(*) FROM devices80 WHERE owner=?)<3',data.endpoint,uid,uid).run()
   if(!result.meta.changes&&!await sql('SELECT 1 FROM devices80 WHERE endpoint=? AND owner=?',data.endpoint,uid).first())return fail(409)
  }else await sql('DELETE FROM devices80 WHERE endpoint=? AND owner=?',data.endpoint,uid).run()
  return ok()
 }
 if(action==='activate'){
  if(!activation||await digest(clean(data.code,128))!==activation)return fail(403)
  const result=await sql('UPDATE profiles SET admin=1 WHERE id=? AND NOT EXISTS(SELECT 1 FROM profiles WHERE admin=1)',uid).run()
  return result.meta.changes?ok():fail(409)
 }
 if(action==='read'){
  await sql('UPDATE notices SET seen=1 WHERE recipient=? AND id<=?',uid,Number.isSafeInteger(id)?id:0).run()
  return ok()
 }
 if(action==='create'){
  const parent=data.parent??null
  const root=parent===null?null:Number.isSafeInteger(parent)&&await sql("SELECT p.kind,p.title,p.owner FROM posts p JOIN profiles u ON u.id=p.owner WHERE p.id=? AND p.state='live' AND p.parent IS NULL AND p.created>? AND p.solved=0 AND u.blocked=0",parent,cutoff).first()
  if(parent!==null&&!root)return fail(400)
  const title=root?.title||clean(data.title,90),body=clean(data.body,1000),kind=root?.kind||data.kind
  if(!title||!body||!['neighbor','shop',...(me.admin||root?['news']:[])].includes(kind))return fail(400)
  const category=['animal','lost','help','gift','sale','incident','ride','general'].includes(data.category)?data.category:'general'
  const photos=data.photos??[]
  if(!Array.isArray(photos)||photos.length>(root?0:3)||!photos.every(validPhoto80))return fail(400)
  const live=me.admin||kind==='neighbor'||!!root
  const topic=root?'reply':kind==='neighbor'&&category==='animal'?'animal':kind
  await sql('DELETE FROM posts WHERE created<=?',cutoff).run()
  const ticket=crypto.randomUUID()
  const insert=sql(`INSERT INTO posts(owner,kind,title,body,state,created,parent,category,pictures,ticket)
    SELECT ?,?,?,?,?,?,?,?,?,? WHERE (SELECT count(*) FROM posts WHERE owner=? AND created>?)<10`,
    uid,kind,title,body,live?'live':'pending',now,parent,category,photos.length,ticket,uid,now-3600000)
  const [result]=await db.batch([
   insert,
   ...photos.map((content,i)=>sql(`INSERT INTO photos(post,slot,content) SELECT id,?,? FROM posts WHERE ticket=?`,i,content,ticket)),
   sql(`INSERT INTO notices(recipient,message,created,thread83)
    SELECT id,?,?,? FROM profiles WHERE blocked=0 AND alerts=1 AND id<>?
    AND ((?=0 AND admin=1) OR (?=1 AND instr(topics,?)>0 AND (? IS NULL OR id=?))) AND EXISTS(SELECT 1 FROM posts WHERE ticket=?)`,
    live?topic:'review',now,root?.kind==='neighbor'?parent:null,uid,+!!live,+!!live,topic,parent,root?.owner??null,ticket)
  ])
  if(result.meta.changes&&live&&env.PUSH80&&ctx)ctx.waitUntil(notify80(sql,env,ticket).catch(()=>console.warn("Push unavailable")))
  return result.meta.changes?ok():fail(429)
 }
 if(action==='block'&&me.admin&&typeof id==='string'){
  await sql('UPDATE profiles SET blocked=? WHERE id=? AND admin=0',+!!data.blocked,id).run()
  return ok()
 }
 if(!Number.isSafeInteger(id))return fail(400)
 if(action==='solve'){
  const r=await sql("UPDATE posts SET solved=1 WHERE id=? AND owner=? AND parent IS NULL AND kind='neighbor' AND state='live'",id,uid).run()
  return r.meta.changes?ok():fail(403)
 }
 if(action==='edit'){
  const body=clean(data.body,1000)
  if(!body)return fail(400)
  const r=await sql("UPDATE posts SET body=? WHERE id=? AND owner=? AND state='live' AND kind='neighbor' AND solved=0",body,id,uid).run()
  return r.meta.changes?ok():fail(403)
 }
 if(action==='report'){
  await sql("INSERT OR IGNORE INTO reports SELECT id,? FROM posts WHERE id=? AND state='live' AND owner<>?",uid,id,uid).run()
  return ok()
 }
 if(action==='delete'){
  const result=await sql('DELETE FROM posts WHERE id=? AND owner=?',id,uid).run()
  return result.meta.changes?ok():fail(403)
 }
 if(me.admin&&['approve','hide'].includes(action)){
  const state=action==='approve'?'live':'hidden'
  await db.batch([
   sql(`INSERT INTO notices(recipient,message,created)
    SELECT u.id,?,? FROM profiles u JOIN posts p ON p.id=?
    WHERE u.alerts AND NOT u.blocked AND p.state<>? AND
    (u.id=p.owner OR (?='live' AND p.state='pending' AND instr(u.topics,p.kind)>0))`,state,now,id,state,state),
   sql('UPDATE posts SET state=? WHERE id=?',state,id),
   sql('DELETE FROM reports WHERE post=?',id)
  ])
  return ok()
 }
 return fail(403)
}

// Accept one lossy WebP frame only. Reject EXIF, XMP, animation and oversized canvases.
function validPhoto80(v){
 if(typeof v!=='string'||v.length>175000)return false
 try{
  const x=atob(v),u=i=>x.charCodeAt(i)+256*x.charCodeAt(i+1),n=i=>u(i)+65536*u(i+2)
  return x.length>=30&&x.startsWith('RIFF')&&n(4)===x.length-8&&x.slice(8,16)==='WEBPVP8 '&&n(16)+(n(16)%2)===x.length-20&&x.slice(23,26)==='\x9d\x01\x2a'&&u(26)<=960&&u(28)<=960
 }catch{return false}
}
