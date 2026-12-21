import '../rules791.js'
// Identity headers must come from the trusted Sites gateway only.
const reply=(data,status=200)=>Response.json(data,{status,headers:{
 'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'
}})
const fail=status=>reply({error:status},status)
const clean=(value,max)=>typeof value==='string'&&value.trim().length<=max?value.trim():''
async function digest(input){
 const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(input))
 return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('')
}
export async function api(request,db,activation){
 const user=request.headers.get('oai-authenticated-user-id')
 if(!user)return fail(401)
 const uid=await digest('vidreres79/'+user)
 const sql=(q,...args)=>args.length?db.prepare(q).bind(...args):db.prepare(q)
 const list=async(...args)=>(await sql(...args).all()).results
 const me=await sql('SELECT alias,zone,alerts,admin,blocked FROM profiles WHERE id=?',uid).first()
 const now=Date.now()
 if(request.method==='GET'){
  if(!me||me.blocked)return reply({me:me??null})
  if(new URL(request.url).searchParams.has('badge')){
   const unread=await sql('SELECT count(*) AS n FROM notices WHERE recipient=? AND seen=0',uid).first()
   return reply({unread:unread.n})
  }
  const posts=await list(`SELECT p.parent,p.id,p.title,p.body,p.kind,p.state,p.created,u.alias,u.zone,p.owner=? AS mine
    FROM posts p JOIN profiles u ON u.id=p.owner WHERE u.blocked=0 AND
    (p.state='live' OR p.owner=?) AND (p.parent IS NULL OR EXISTS(
     SELECT 1 FROM posts root JOIN profiles author ON root.owner=author.id WHERE root.id=p.parent AND root.state='live' AND author.blocked=0)) ORDER BY p.id DESC LIMIT 100`,uid,uid)
  const notices=await list('SELECT id,message,seen,created FROM notices WHERE recipient=? ORDER BY id DESC LIMIT 50',uid)
  const review=me.admin?await list(`SELECT p.*,u.alias,(SELECT count(*) FROM reports WHERE post=p.id) AS flags
   FROM posts p JOIN profiles u ON u.id=p.owner WHERE p.state='pending' OR EXISTS(SELECT 1 FROM reports WHERE post=p.id)
   ORDER BY p.id LIMIT 100`):[]
  const people=me.admin?await list('SELECT id,alias,blocked FROM profiles WHERE admin=0 ORDER BY created DESC LIMIT 200'):[]
  return reply({me,posts,notices,review,people})
 }
 if(request.method!=='POST')return fail(405)
 if(request.headers.get('origin')!==new URL(request.url).origin||
    request.headers.get('content-type')!=='application/json')return fail(403)
 if(Number(request.headers.get('content-length'))>8192)return fail(413)
 let data
 try{
  const raw=await request.text()
  if(raw.length>8192)return fail(413)
  data=JSON.parse(raw)
 }catch{return fail(400)}
 if(!data||typeof data!=='object')return fail(400)
 const {action,id}=data
 const ok=()=>reply({ok:true})
 if(action==='erase'&&me&&!me.admin){
  await sql('DELETE FROM profiles WHERE id=?',uid).run()
  return ok()
 }
 if(me?.blocked)return fail(403)
 if(action==='profile'){
  const alias=clean(data.alias,40),zone=clean(data.zone,50)
  if(!alias)return fail(400)
  await sql(`INSERT INTO profiles(id,alias,zone,alerts,created) VALUES(?,?,?,?,?)
   ON CONFLICT(id) DO UPDATE SET alias=excluded.alias,zone=excluded.zone,alerts=excluded.alerts`,
   uid,alias,zone,+!!data.alerts,now).run()
  return ok()
 }
 if(!me)return fail(403)
 const minute=Math.floor(now/60000)
 const quota=await sql(`INSERT INTO throttle(owner,minute,calls) VALUES(?,?,1)
  ON CONFLICT(owner) DO UPDATE SET minute=excluded.minute,calls=CASE WHEN minute=excluded.minute THEN calls+1 ELSE 1 END
  WHERE minute<>excluded.minute OR calls<45`,uid,minute).run()
 if(!quota.meta.changes)return fail(429)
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
  const player=await sql('SELECT ranked FROM players WHERE owner=?',uid).first()
  if(action==='board'){
   const start=data.month?Math.floor(Date.parse(date.slice(0,8)+'01')/86400000):day-(day+3)%7
   const game=Number.isInteger(data.game)?data.game:-1
   const rows=await list(`SELECT u.alias,sum(r.score) AS points,count(*) AS games FROM rounds r JOIN players p ON p.owner=r.owner
    JOIN profiles u ON u.id=p.owner WHERE p.ranked=1 AND u.blocked=0 AND r.day BETWEEN ? AND ? AND r.score>0 AND (?=-1 OR r.game=?)
    GROUP BY r.owner ORDER BY points DESC,u.alias LIMIT 50`,start,day,game,game)
   return reply({player,rows})
  }
  if(!player)return fail(403)
  if(action==='progress'){
   const history=await list('SELECT game,day,score FROM rounds WHERE owner=? AND score IS NOT NULL ORDER BY day DESC LIMIT 730',uid)
   const saved=await list('SELECT saved FROM rounds WHERE owner=? AND day=?',uid,day)
   return reply({history,saved:saved.map(x=>JSON.parse(x.saved))})
  }
  const d=data.round
  if(!d||d.seed!==day||d.level!==(d.g===0?day%2:0)||d.size!==0)return fail(400)
  const round=Rules791.replay(d)
  if(!round)return fail(400)
  const saved=JSON.stringify({seed:day,g:d.g,level:d.level,size:0,es:d.es,moves:d.moves})
  const result=await sql(`INSERT INTO rounds(owner,game,day,score,saved,updated) VALUES(?,?,?,?,?,?)
   ON CONFLICT(owner,game,day) DO UPDATE SET saved=excluded.saved,score=excluded.score,updated=excluded.updated
   WHERE rounds.score IS NULL AND json_array_length(excluded.saved,'$.moves')>=json_array_length(rounds.saved,'$.moves')`,
   uid,d.g,day,round.score??null,saved,now).run()
  return result.meta.changes?ok():fail(409)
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
  const root=parent===null?null:Number.isSafeInteger(parent)&&await sql("SELECT p.kind,p.title,p.owner FROM posts p JOIN profiles u ON u.id=p.owner WHERE p.id=? AND p.state='live' AND p.parent IS NULL AND u.blocked=0",parent).first()
  if(parent!==null&&!root)return fail(400)
  const title=root?.title||clean(data.title,90),body=clean(data.body,1000),kind=root?.kind||data.kind
  if(!title||!body||!['neighbor','shop',...(me.admin||root?['news']:[])].includes(kind))return fail(400)
  const insert=sql(`INSERT INTO posts(owner,kind,title,body,state,created,parent)
    SELECT ?,?,?,?,?,?,? WHERE (SELECT count(*) FROM posts WHERE owner=? AND created>?)<10`,
    uid,kind,title,body,me.admin?'live':'pending',now,parent,uid,now-3600000)
  const [result]=await db.batch([
   insert,
   sql(`INSERT INTO notices(recipient,message,created)
    SELECT id,?,? FROM profiles WHERE blocked=0 AND alerts=1 AND id<>?
    AND (admin=1 OR ?=1) AND changes()=1`,me.admin?'live':'review',now,uid,me.admin)
  ])
  return result.meta.changes?ok():fail(429)
 }
 if(action==='block'&&me.admin&&typeof id==='string'){
  await sql('UPDATE profiles SET blocked=? WHERE id=? AND admin=0',+!!data.blocked,id).run()
  return ok()
 }
 if(!Number.isSafeInteger(id))return fail(400)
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
    (u.id=p.owner OR (?='live' AND p.state='pending'))`,state,now,id,state,state),
   sql('UPDATE posts SET state=? WHERE id=?',state,id),
   sql('DELETE FROM reports WHERE post=?',id)
  ])
  return ok()
 }
 return fail(403)
}
