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
const shopTypes103=new Set('food restaurant pharmacy beauty driving technology market garage repair home fashion culture professional sport hotel'.split(' '))
export async function shops103(db){
 const {results}=await db.prepare("SELECT p.title,p.body,p.category FROM posts p JOIN profiles u ON u.id=p.owner WHERE p.kind='shop' AND p.parent IS NULL AND p.state='live' AND u.blocked=0 ORDER BY p.id DESC").all()
 return reply(results)
}
export async function api(request,db,activation,env={},ctx){
 if(request.method==='GET'&&new URL(request.url).searchParams.has('shops'))return shops103(db)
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
  const activeBoard=url.searchParams.get('active')==='1'&&!thread
  const posts=await list(`SELECT CASE WHEN u.feedPhoto THEN u.avatar END AS face,p.category,p.pictures,p.solved,p.parent,p.id,p.title,p.body,p.kind,p.state,p.created,u.alias,CASE WHEN u.showZone THEN u.zone END AS zone,p.owner=? AS mine
    FROM posts p JOIN profiles u ON u.id=p.owner WHERE p.created>? AND u.blocked=0 AND (?=0 OR p.id=? OR p.parent=?) AND
    ${activeBoard?"p.kind='neighbor' AND p.parent IS NULL AND p.state='live' AND coalesce(p.solved,0)=0 AND":''}
    (p.state='live' OR p.owner=?) AND (p.parent IS NULL OR EXISTS(
     SELECT 1 FROM posts root JOIN profiles author ON root.owner=author.id WHERE root.id=p.parent AND root.created>? AND root.state='live' AND author.blocked=0)) ORDER BY p.id DESC ${activeBoard?'':'LIMIT 240'}`,uid,cutoff,thread,thread,thread,uid,cutoff)
  const notices=await list('SELECT id,message,seen,created,thread83 FROM notices WHERE recipient=? ORDER BY id DESC LIMIT 50',uid)
  const review=me.admin?await list(`SELECT p.*,u.alias,(SELECT count(*) FROM reports WHERE post=p.id) AS flags
   FROM posts p JOIN profiles u ON u.id=p.owner WHERE (p.created>? OR (p.kind='shop' AND p.parent IS NULL)) AND (p.state='pending' OR EXISTS(SELECT 1 FROM reports WHERE post=p.id))
   ORDER BY p.id LIMIT 100`,cutoff):[]
  const shops=me.admin?await list("SELECT p.id,p.title,p.body,p.category FROM posts p JOIN profiles u ON u.id=p.owner WHERE p.kind='shop' AND p.parent IS NULL AND p.state='live' AND u.blocked=0 ORDER BY p.title"):[]
  const people=me.admin?await list('SELECT id,alias,blocked FROM profiles WHERE admin=0 ORDER BY created DESC LIMIT 200'):[]
  const suggestions=await list(`SELECT s.id,s.kind,s.body,s.created,s.credit,s.state,s.photo IS NOT NULL AS image,u.alias,s.owner=? AS mine,
   (SELECT slot FROM local_images82 WHERE submission=s.id) AS destination FROM submissions82 s JOIN profiles u ON u.id=s.owner
   WHERE s.owner=? OR (?=1 AND (s.state='pending' OR (s.kind='shop' AND s.state='resolved')) AND u.blocked=0) ORDER BY s.created DESC LIMIT 100`,uid,uid,me.admin)
  return reply({me,shops,suggestions,posts,notices,review,people,pushKey:env.PUBLIC80||null,activation:!!activation})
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
 if(action==='editShop103'||action==='publishShop103'){
  if(!me?.admin||me.blocked)return fail(403)
  const title=clean(data.title,90),body=clean(data.body,1000),category=data.category
  if(!Number.isSafeInteger(id)||!title||!body||!shopTypes103.has(category))return fail(400)
  if(action==='editShop103'){
   const r=await sql("UPDATE posts SET title=?,body=?,category=? WHERE id=? AND kind='shop' AND parent IS NULL AND state='live'",title,body,category,id).run()
   return r.meta.changes?ok():fail(409)
  }
  // Participation messages stay private. Copy only fields reviewed by the admin.
  const [created]=await db.batch([
   sql(`INSERT INTO posts(owner,kind,title,body,category,state,created,ticket)
    SELECT ?,'shop',?,?,?,'live',?,? FROM submissions82 s JOIN profiles u ON u.id=s.owner
    WHERE s.id=? AND s.kind='shop' AND s.state IN ('pending','resolved') AND u.blocked=0`,uid,title,body,category,now,'submission-shop-'+id,id),
   sql("UPDATE submissions82 SET state='published',photo=NULL WHERE id=? AND kind='shop' AND state IN ('pending','resolved') AND EXISTS(SELECT 1 FROM posts WHERE ticket=?)",id,'submission-shop-'+id)
  ])
  return created.meta.changes?ok():fail(409)
 }
 if(action==='waste91'){
  if(!me?.admin||me.blocked)return fail(403)
  const {zone,date,codes,source}=data
  if(!['Nucli urbà','Mas Flassià','La Goba','Puigventós','Terrafortuna'].includes(zone)||typeof date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Number.isFinite(Date.parse(date))||!new Date(date).toISOString().startsWith(date))return fail(400)
  const key='waste-'+date+'-'+zone
  if(data.reset===true)await sql('DELETE FROM editorial87 WHERE id=?',key).run()
  else{
   if(typeof codes!=='string'||!/^[oepsrv]{0,6}$/.test(codes)||new Set(codes).size!==codes.length||typeof source!=='string'||!/^https:\/\/(www\.)?vidreres\.cat\/[^\s]*$/.test(source)||source.length>500)return fail(400)
   await sql('INSERT INTO editorial87 VALUES(?,?,?) ON CONFLICT(id) DO UPDATE SET body=excluded.body,updated=excluded.updated',key,JSON.stringify({zone,date,codes,source}),now).run()
  }
  return ok()
 }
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
 if(action==='social90')return social90({sql,list,db,uid,me,now,data})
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
  const r=await sql("UPDATE submissions82 SET state=?,photo=NULL WHERE id=? AND (state='pending' OR (kind='shop' AND state='resolved' AND ?='rejected'))",data.decision,id,data.decision).run()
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
   const start=record?0:data.today===true?day:data.month?Math.floor(Date.parse(date.slice(0,8)+'01')/86400000):day-(day+3)%7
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
  if(!player&&action==='progress'&&data.preview===true)return reply({scope,history:[],saved:[]})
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
  const category=kind==='shop'&&shopTypes103.has(data.category)?data.category:['animal','lost','help','gift','sale','incident','ride','general'].includes(data.category)?data.category:'general'
  const photos=data.photos??[]
  if(!Array.isArray(photos)||photos.length>(root?0:3)||!photos.every(validPhoto80))return fail(400)
  const live=me.admin||kind==='neighbor'||!!root
  const topic=root?'reply':kind==='neighbor'&&category==='animal'?'animal':kind
  await sql(`DELETE FROM posts WHERE created<=? AND (kind<>'shop' OR parent IS NOT NULL OR state='hidden')`,cutoff).run()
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

// Same authenticated identity, origin check, body limit and profile as the original board.
async function social90({sql,list,db,uid,me,now,data:d}){
 if(d.scope!==undefined&&d.scope!==uid.slice(0,16))return fail(403)
 if(!me||me.blocked)return fail(403)
 const {op,id}=d
 if(op==='ratings'||op==='rate'){
  if(op==='rate'){
   if(!["Can Castells by Bandarra", "SAÒ Restaurant-Gastrobar", "The Main Restaurant", "Cafè de la Selis", "Can Magí", "Can Pou", "El Portal", "Reptes Taverna", "Mozzafiato cucina italiana", "La Selecta", "Casino La Unió", "Verquin", "Doner Bon Gust", "Mozzica", "Ca la Paqui", "Bar Strada", "Bar Manolo", "Els Forasters", "El Tapeo", "Bar-Restaurante La Piscina"].includes(d.venue)||!Number.isInteger(d.stars)||d.stars<1||d.stars>5)return fail(400)
   await sql('INSERT INTO ratings97(owner,venue,stars) VALUES(?,?,?) ON CONFLICT(owner,venue) DO UPDATE SET stars=excluded.stars',uid,d.venue,d.stars).run()
  }
  return reply({ratings:await list('SELECT venue,ROUND(AVG(stars),1) AS score,COUNT(*) AS total,MAX(CASE WHEN owner=? THEN stars ELSE 0 END) AS mine FROM ratings97 r JOIN profiles u ON u.id=r.owner WHERE u.blocked=0 GROUP BY venue',uid)})
 }
 const notice=(who,msg)=>sql('INSERT INTO notices(recipient,message,created) VALUES(?,?,?)',who,msg,now)
 const blocked=(a,b)=>sql('SELECT 1 FROM blocks90 WHERE (owner=? AND other=?) OR (owner=? AND other=?)',a,b,b,a).first()
 const cutoff=now-30*86400000
 const fmt=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid',dateStyle:'short',timeStyle:'short'})
 const clock=fmt.format(now).replace(' ','T')
 function next(p){
  let day=p.date>clock.slice(0,10)?p.date:clock.slice(0,10)
  for(let i=0;i<8&&day<=p.until;i++){
   const dt=new Date(day+'T12:00Z')
   if(day+'T'+p.time>clock&&(p.days?.length?p.days.includes(String(dt.getUTCDay())):day===p.date))return day
   day=new Date(dt.getTime()+86400000).toISOString().slice(0,10)
  }
  return null
 }
 const active=(x,p)=>x.kind==='market'?x.created>cutoff:!!next(p)
 const ok=()=>reply({ok:true})
 if(op==='preferences'){
  const values=d.values
  if(!values||typeof values!=='object'||Array.isArray(values)||JSON.stringify(values).length>30000)return fail(400)
  const ops=[]
  for(const [key,value] of Object.entries(values)){
   if(key==='zone'){
    if(!['Nucli urbà','Mas Flassià','La Goba','Puigventós','Terrafortuna','Aiguaviva Park','Altres / Otras','Totes / Todas',''].includes(value))return fail(400)
    ops.push(sql('UPDATE profiles SET zone=? WHERE id=?',value,uid))
    continue
   }
   if(key==='display'){
    if(!value||!['ca','es','oc'].includes(value.lang)||!['auto','light','dark'].includes(value.theme)||!['17','19','21','23','25'].includes(String(value.font))||typeof value.simple!=='boolean')return fail(400)
   }else if(!['busFavorites89','vidTeamFavorites','vidSportsFavorites','shopStars781','jobs65-favs','charge91','stars','lines91','stops91'].includes(key)||
    !Array.isArray(value)||value.length>300||!value.every(v=>Number.isSafeInteger(v)||typeof v==='string'&&v.length<=200))return fail(400)
   ops.push(sql('INSERT INTO preferences91(owner,name,value) VALUES(?,?,?) ON CONFLICT(owner,name) DO UPDATE SET value=excluded.value',uid,key,JSON.stringify(value)))
  }
  if(ops.length)await db.batch(ops)
  return ok()
 }
 if(op==='cards'){
  const c=d.cards
  if(!Array.isArray(c)||c.length<2||c.length>4||new Set(c.map(x=>x?.key)).size!==c.length||
    !c.every(x=>['guard','waste','bus','sport','charge','agenda','library','ride','market'].includes(x?.key)&&['stop','target'].every(k=>typeof (x[k]??'')==='string'&&(x[k]||'').length<=120)))return fail(400)
  await sql('INSERT OR REPLACE INTO settings90 VALUES(?,?)',uid,JSON.stringify(c.map(({key,stop,target})=>({key,stop,target})))).run()
  return ok()
 }
 if(op==='list'){
  const board=await sql("SELECT count(*) AS total FROM posts p JOIN profiles u ON u.id=p.owner WHERE p.kind='neighbor' AND p.parent IS NULL AND p.created>? AND p.state='live' AND coalesce(p.solved,0)=0 AND u.blocked=0",cutoff).first()
  const preferences=Object.fromEntries((await list('SELECT name,value FROM preferences91 WHERE owner=?',uid)).map(r=>[r.name,JSON.parse(r.value)]))
  const items=await list(`SELECT u.alias,i.id,i.kind,i.payload,i.capacity,i.state,i.created,i.updated,i.owner=? AS mine,
   (SELECT count(*) FROM members90 m WHERE m.item=i.id AND m.state='yes') AS joined,
   (SELECT state FROM members90 m WHERE m.item=i.id AND m.member=?) AS membership
   FROM items90 i JOIN profiles u ON u.id=i.owner WHERE u.blocked=0 AND
   (i.owner=? OR ?=1 OR (i.state='live' AND NOT EXISTS(SELECT 1 FROM blocks90 WHERE
   (owner=? AND other=i.owner) OR (other=? AND owner=i.owner)))) ORDER BY i.updated DESC`,uid,uid,uid,me.admin,uid,uid)
  const members=await list(`SELECT item,member,m.state FROM members90 m JOIN items90 i ON i.id=m.item WHERE i.owner=? AND i.kind='ride'`,uid)
  const messages=await list(`SELECT id,item,sender=? AS mine,CASE WHEN sender=? THEN recipient ELSE sender END AS peer,body,created FROM private90 WHERE sender=? OR recipient=? ORDER BY id DESC LIMIT 100`,uid,uid,uid,uid)
  return reply({boardCount:board.total,preferences,zone:me.zone,alias:me.alias,admin:!!me.admin,scope:uid.slice(0,16),cards:JSON.parse((await sql('SELECT cards FROM settings90 WHERE owner=?',uid).first())?.cards||'null'),members,messages,
   items:items.flatMap(({payload,...x})=>{const p=JSON.parse(payload),current=active(x,p);return current||x.mine||me.admin?[{...x,p,current,next:x.kind==='market'?null:next(p)}]:[]})})
 }
 const x=Number.isSafeInteger(id)?await sql('SELECT i.* FROM items90 i JOIN profiles u ON u.id=i.owner WHERE i.id=? AND u.blocked=0',id).first():null
 const mine=x?.owner===uid
 const bad=s=>/@|https?:|www\.|(?:\d[\s()+.\/-]*){8}|\b(carrer|calle|avinguda|avenida|domicilio|passeig|piso|portal|whatsapp|telegram|armas?|armes|pistola|municiones|cannabis|coca[ií]na|hero[iï]na|fentanilo|nicotina|falsificaciones|falsificacions|mascotas|mascotes|animales|animals|explosius|drogas?|drogues|tabaco|tabac|alcohol|medicamentos?|medicaments?|explosivos?|munici[oó]|vape|pornografia)\b/i.test(s)
 if(op==='save'){
  if(id!=null&&!mine)return fail(403)
  const kind=x?.kind||d.kind
  if(!['meet','ride','market'].includes(kind)||d.adult!=='on')return fail(400)
  const p={}
  for(const key of ['title','body','zone','category','origin','point','time','back','date','until','mode','price','status']){
   p[key]=clean(d[key],key==='body'?600:80)
  }
  if(!p.title||!p.body||bad([p.title,p.body,p.zone,p.origin,p.point,p.category].join(' '))||
    !['Nucli urbà','Mas Flassià','La Goba','Puigventós','Terrafortuna','Aiguaviva Park','Altres / Otras'].includes(p.zone))return fail(400)
  if(kind==='market'&&!['home','books','tech','sports','other'].includes(p.category))return fail(400)
  if(kind==='meet'&&!['sports','youth','leisure'].includes(p.category))return fail(400)
  if(kind!=='ride')Object.assign(p,{origin:'',back:''})
  if(kind==='meet')Object.assign(p,{price:'',mode:''})
  const photos=d.photos??JSON.parse(x?.photos||'[]')
  if(!Array.isArray(photos)||photos.length>(kind==='market'?3:0)||!photos.every(validPhoto80))return fail(400)
  p.images=photos.length
  if(p.price&&!/^\d{1,6}([.]\d{1,2})?$/.test(p.price))return fail(400)
  let capacity=0
  if(kind==='market'){
   if(!['sale','gift','swap','wanted'].includes(p.mode)||!['available','reserved','sold'].includes(p.status)||!p.category||p.mode==='sale'&&!p.price)return fail(400)
  }else{
   capacity=Number(d.capacity)
   const date=s=>/^\d{4}-\d\d-\d\d$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().startsWith(s)
   const time=s=>/^([01]\d|2[0-3]):[0-5]\d$/.test(s)
   p.days=kind==='ride'&&Array.isArray(d.days)?[...new Set(d.days.filter(v=>/^[0-6]$/.test(v)&&typeof v==='string'))]:[]
   if(!p.days.length)p.until=p.date
   if(!Number.isInteger(capacity)||capacity<1||capacity>(kind==='ride'?8:100)||!date(p.date)||!date(p.until)||p.until<p.date||!time(p.time)||p.back&&!time(p.back)||!active({kind},p)||
    !['Ajuntament','Biblioteca','Pavelló','Centre Cívic','Mercadona'].includes(p.point)||kind==='ride'&&(!p.origin||!['offer','seek'].includes(p.mode)))return fail(400)
  }
  const args=[JSON.stringify(p),JSON.stringify(photos),capacity,me.admin?'live':'pending',now]
  if(x){
   if((await sql('SELECT count(*) AS n FROM members90 WHERE item=?',id).first()).n)return fail(409)
   const result=await sql('UPDATE items90 SET payload=?,photos=?,capacity=?,state=?,updated=? WHERE id=? AND owner=? AND NOT EXISTS(SELECT 1 FROM members90 WHERE item=?)',...args,id,uid,id).run()
   if(!result.meta.changes)return fail(409)
  }else{
   if((await sql('SELECT count(*) AS n FROM items90 WHERE owner=? AND created>?',uid,now-86400000).first()).n>=15)return fail(429)
   await sql('INSERT INTO items90(payload,photos,capacity,state,updated,owner,kind,created) VALUES(?,?,?,?,?,?,?,?)',...args,uid,kind,now).run()
  }
  return ok()
 }
 if(!x)return fail(404)
 if(op==='delete'&&mine){
  await db.batch([sql("INSERT INTO notices(recipient,message,created) SELECT member,'cancel90',? FROM members90 WHERE item=?",now,id),sql('DELETE FROM items90 WHERE id=? AND owner=?',id,uid)])
  return ok()
 }
 if(!me.admin&&['approve','hide'].includes(op))return fail(403)
 if(me.admin&&['approve','hide'].includes(op)){
  const r=await sql('UPDATE items90 SET state=?,updated=? WHERE id=? AND updated=?',op==='approve'?'live':'hidden',now,id,d.updated).run()
  return r.meta.changes?ok():fail(409)
 }
 if(op==='leave'&&!mine){
  const r=await sql('DELETE FROM members90 WHERE member=? AND item=?',uid,id).run()
  if(r.meta.changes)await notice(x.owner,'cancel90').run()
  return ok()
 }
 if(!mine&&(!me.admin&&x.state!=='live'||(!me.admin||!['photos','report','block'].includes(op))&&await blocked(uid,x.owner)))return fail(403)
 if(op==='photos')return reply({photos:JSON.parse(x.photos)})
 if(op==='report'&&!mine){
  await sql("UPDATE items90 SET state='reported',updated=? WHERE id=?",now,id).run()
  return ok()
 }
 if(op==='block'){
  const peer=mine?d.peer:x.owner
  if(!peer||peer===uid||mine&&!await sql('SELECT 1 FROM private90 WHERE item=? AND sender=? AND recipient=?',id,peer,uid).first())return fail(403)
  await sql('INSERT OR IGNORE INTO blocks90 VALUES(?,?)',uid,peer).run()
  return ok()
 }
 const p=JSON.parse(x.payload)
 if(x.state!=='live'||!active(x,p))return fail(409)
 if(op==='message'&&x.kind==='market'&&d.adult==='on'){
  const peer=mine?d.peer:x.owner,body=clean(d.body,400)
  if(!peer||!body||bad(body)||await blocked(uid,peer)||mine&&!await sql('SELECT 1 FROM private90 WHERE item=? AND sender=? AND recipient=?',id,peer,uid).first())return fail(403)
  await db.batch([sql('INSERT INTO private90(item,sender,recipient,body,created) VALUES(?,?,?,?,?)',id,uid,peer,body,now),notice(peer,'message90')])
  return ok()
 }
 if(x.kind==='market')return fail(403)
 const room="EXISTS(SELECT 1 FROM items90 WHERE id=? AND state='live' AND updated=? AND capacity>(SELECT count(*) FROM members90 WHERE item=? AND state='yes'))"
 if(op==='join'&&!mine&&d.adult==='on'){
  const r=await sql('INSERT OR IGNORE INTO members90 SELECT ?,?,? WHERE '+room,id,uid,x.kind==='meet'?'yes':'ask',id,x.updated,id).run()
  if(!r.meta.changes)return fail(409)
  await notice(x.owner,'request90').run()
  return ok()
 }
 if(mine&&x.kind==='ride'&&['yes','no'].includes(op)&&typeof d.peer==='string'){
  const r=await (op==='yes'?sql("UPDATE members90 SET state='yes' WHERE member=? AND item=? AND state='ask' AND "+room,d.peer,id,id,x.updated,id):sql('DELETE FROM members90 WHERE member=? AND item=?',d.peer,id)).run()
  if(!r.meta.changes)return fail(409)
  await notice(d.peer,op==='yes'?'yes90':'cancel90').run()
  return ok()
 }
 return fail(403)
}
