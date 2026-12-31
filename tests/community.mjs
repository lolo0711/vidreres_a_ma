import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
import {api} from '../infra/api.mjs'
const sqlite=new DatabaseSync(':memory:')
sqlite.exec(readFileSync('drizzle/0000_community.sql','utf8'))
sqlite.exec(readFileSync('drizzle/0001_participation.sql','utf8'))
sqlite.exec(readFileSync('drizzle/0003_neighbors.sql','utf8'))
sqlite.exec(readFileSync('drizzle/0005_pilot82.sql','utf8'))
sqlite.exec(readFileSync('drizzle/0006_feed83.sql','utf8'))
sqlite.exec(readFileSync('drizzle/0004_sessions.sql','utf8'))
sqlite.exec(readFileSync('drizzle/0007_stats84.sql','utf8'))
sqlite.exec(readFileSync('drizzle/0008_feedback85.sql','utf8'))
sqlite.exec(readFileSync('drizzle/0009_editorial.sql','utf8'))
sqlite.exec(readFileSync('drizzle/0011_preferences.sql','utf8'))
sqlite.exec(readFileSync('drizzle/0010_social.sql','utf8'))
sqlite.exec(readFileSync("drizzle/0012_ratings.sql","utf8"))
const db={prepare(q){
 const stmt=sqlite.prepare(q)
 let args=[]
 return {bind(...values){args=values;return this},first:()=>stmt.get(...args),all:()=>({results:stmt.all(...args)}),run:()=>({meta:stmt.run(...args)})}
},batch:stmts=>stmts.map(s=>s.run())}
const origin='https://test.invalid'
const code='only-for-local-tests'
const hash=createHash('sha256').update(code).digest('hex')
async function call(user,data,status=200,from=origin){
 const res=await api(new Request(origin+'/api/community',{method:data?'POST':'GET',headers:{origin:from,'content-type':'application/json','oai-authenticated-user-id':user},body:JSON.stringify(data)}),db,hash)
 assert.equal(res.status,status)
 return res.json()
}
if(process.argv.includes('--serve')){
 const {createServer}=await import('node:http')
 const worker=(await import('/tmp/local79/server/index.js')).default
 const port=Number(process.env.TEST_PORT||18779)
 createServer(async(req,res)=>{
  const chunks=[]
  for await(const part of req)chunks.push(part)
  const headers={...req.headers,'oai-authenticated-user-id':req.headers.cookie||'moderator'}
  const r=await worker.fetch(new Request('http://127.0.0.1:'+port+req.url,{method:req.method,headers,body:chunks.length?Buffer.concat(chunks):undefined}),{DB:db})
  res.writeHead(r.status,Object.fromEntries(r.headers))
  res.end(Buffer.from(await r.arrayBuffer()))
 }).listen(port,'127.0.0.1')
}else{
 await call('',undefined,401)
 const profile={action:'profile',alias:'neighbour',alerts:true,admin:true}
 await call('a',profile,403,'https://other.invalid')
 for(const user of ['a','b','c'])await call(user,profile)
 assert.equal((await call('b')).me.admin,0)
 await call('b',{action:'activate',code:'wrong'},403)
 await call('a',{action:'activate',code})
 await call('b',{action:'activate',code},409)
 const directory=async()=> (await api(new Request(origin+'/api/community?shops=1'),db,hash)).json()
 await call('b',{action:'create',kind:'shop',title:'Test',body:'<script>'})
 assert.equal((await call('c')).posts.length,0)
 assert.equal((await call('a')).notices[0].message,'review')
 const id=(await call('a')).review[0].id
 assert.deepEqual(await directory(),[])
 await call('b',{action:'approve',id},403)
 await call('a',{action:'approve',id})
 assert.equal((await call('c')).posts.length,1)
 assert.equal((await call('c')).notices.length,1)
 await call('c',{action:'create',parent:id,body:'Reply'})
 assert.deepEqual(await directory(),[{title:'Test',body:'<script>',category:'general'}])
 const edit={action:'editShop103',id,title:'Edited',body:'Public info',category:'food'}
 await call('b',edit,403)
 await call('a',edit)
 assert.deepEqual(await directory(),[{title:'Edited',body:'Public info',category:'food'}])
 const comment=(await call('a')).posts[0].id
 assert.equal((await call('b')).posts.find(p=>p.parent===id).body,'Reply')
 await call('c',{action:'delete',id:comment})
 await call('c',{action:'delete',id},403)
 await call('c',{action:'report',id})
 const p=(await call('a')).review[0]
 assert.equal(p.flags,1)
 await call('a',{action:'block',blocked:true,id:p.owner})
 assert.deepEqual(await directory(),[])
 await call('b',profile,403)
 assert.equal((await call('c')).posts.length,0)
 await call('a',{action:'hide',id})
 await call('b',{action:'erase'})
 assert.equal(sqlite.prepare('select count(*) n from posts').get().n,0)
 await call('a',{action:'create',kind:'news',title:'News',body:'Update'})
 assert.equal((await call('c')).notices.length,2)
 await call('c',{action:'suggest82',kind82:'shop',body:'private text'})
 const sid=(await call('a')).suggestions[0].id
 const publish={...edit,id:sid,action:'publishShop103'}
 await call('c',publish,403)
 await call('a',publish)
 await call('a',publish,409)
 sqlite.exec("UPDATE posts SET created=0 WHERE kind='shop'")
 await call('c',{action:'create',kind:'shop',title:'Private',body:'Pending'})
 assert.deepEqual(await directory(),[{title:'Edited',body:'Public info',category:'food'}])
 await call('a',{action:'hide',id:(await call('a')).shops[0].id})
 assert.deepEqual(await directory(),[])
 const day=Date.parse(new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid'}).format(new Date()))/86400000
 const round={seed:day,g:1,level:0,size:0,es:1,moves:[Math.floor(day/7+day%7)%7],score:99999}
 await call('c',{action:'sync',round},403)
 await call('c',{action:'join',ranked:true})
 await call('c',{action:'sync',round:{...round,moves:[-1]}},400)
 await call('c',{action:'sync',round})
 await call('c',{action:'sync',round},409)
 assert.equal((await call('a',{action:'board'})).rows[0].points,100)
 assert.equal((await call('c',{action:'progress'})).saved[0].g,1)
 sqlite.exec("INSERT INTO rounds SELECT owner,game,day-50,110,saved,updated FROM rounds")
 assert.equal((await call("c",{action:"board",today:true,game:1})).rows[0].points,100)
 assert.equal((await call('a',{action:'board',record:true,game:1})).rows[0].points,110)
 assert.equal((await call('a',{action:'board',month:true})).rows[0].points,100)
 assert.equal((await call('c',{action:'board',record:true})).rows[0].mine,1)
 await call('c',{action:'leave'})
 assert.equal((await call('a',{action:'board',month:true})).rows.length,0)
 console.log('Roles, visibility, moderation, ownership, CSRF, notifications and erasure OK')
}
if(!process.argv.includes('--serve')){
 const {generateKeyPairSync}=await import('node:crypto')
 const {privateKey}=generateKeyPairSync('ec',{namedCurve:'prime256v1'})
 const env={OWNER80:'owner@example.invalid',PUSH80:JSON.stringify(privateKey.export({format:'jwk'})),PUBLIC80:'fixture'}
 sqlite.exec('delete from profiles')
 const tasks=[]
 async function post(name,data,status=200){
  const res=await api(new Request(origin+'/api/community',{method:'POST',headers:{origin,'content-type':'application/json','oai-authenticated-user-id':name,'oai-authenticated-user-email':name+'@example.invalid'},body:JSON.stringify(data)}),db,'',env,{waitUntil:p=>tasks.push(p)})
  assert.equal(res.status,status)
 }
 for(const name of ['owner','reader'])await post(name,{action:'profile',alias:'owner',alerts:true})
 assert.equal((await call('reader')).me.admin,0)
 assert.equal((await call('owner')).me.admin,1)
 const endpoint='https://fcm.googleapis.com/fcm/send/testingonly'
 await post('reader',{action:'device',enabled:true,endpoint:'https://example.invalid/testingonly'},400)
 await post('reader',{action:'device',enabled:true,endpoint})
 await post('reader',{action:'topics',topics:['animal']})
 const sends=[]
 globalThis.fetch=async(url,opt)=>{sends.push([url,opt]);return new Response(null,{status:201})}
 const note={action:'create',kind:'neighbor',title:'Lost',body:'Test'}
 await post('owner',{...note,photos:['fake']},400)
 await post('owner',note)
 await post('owner',{...note,category:'animal'})
 await Promise.all(tasks)
 assert.equal(sends.length,1)
 assert.equal(sends[0][0],endpoint)
 assert.match(sends[0][1].headers.Authorization,/^vapid t=/)
 const latest=await call('reader')
 assert.equal(latest.notices.length,1)
 const id=latest.posts[0].id
 await post('reader',{action:'solve',id},403)
 await post('reader',{action:'edit',id,body:'bad'},403)
 await post('owner',{action:'edit',id,body:'new'})
 assert.equal((await call('reader')).posts[0].body,'new')
 await post('owner',{action:'solve',id})
 await post('reader',{action:'create',parent:id,body:'closed'},400)
 sqlite.exec('UPDATE posts SET created=0')
 assert.equal((await call('reader')).posts.length,0)
 console.log('Owner identity, topics, Web Push fixture, edit, resolution and expiry OK')
}
