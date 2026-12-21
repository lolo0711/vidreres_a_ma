import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
import {api} from '../infra/api.mjs'
const sqlite=new DatabaseSync(':memory:')
sqlite.exec(readFileSync('drizzle/0000_community.sql','utf8'))
sqlite.exec(readFileSync('drizzle/0001_participation.sql','utf8'))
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
 createServer(async(req,res)=>{
  const chunks=[]
  for await(const part of req)chunks.push(part)
  const headers={...req.headers,'oai-authenticated-user-id':req.headers.cookie||'moderator'}
  const r=await worker.fetch(new Request('http://127.0.0.1:18779'+req.url,{method:req.method,headers,body:chunks.length?Buffer.concat(chunks):undefined}),{DB:db})
  res.writeHead(r.status,Object.fromEntries(r.headers))
  res.end(Buffer.from(await r.arrayBuffer()))
 }).listen(18779,'127.0.0.1')
}else{
 await call('',undefined,401)
 const profile={action:'profile',alias:'neighbour',alerts:true,admin:true}
 await call('a',profile,403,'https://other.invalid')
 for(const user of ['a','b','c'])await call(user,profile)
 assert.equal((await call('b')).me.admin,0)
 await call('b',{action:'activate',code:'wrong'},403)
 await call('a',{action:'activate',code})
 await call('b',{action:'activate',code},409)
 await call('b',{action:'create',kind:'shop',title:'Test',body:'<script>'})
 assert.equal((await call('c')).posts.length,0)
 assert.equal((await call('a')).notices[0].message,'review')
 const id=(await call('a')).review[0].id
 await call('b',{action:'approve',id},403)
 await call('a',{action:'approve',id})
 assert.equal((await call('c')).posts.length,1)
 assert.equal((await call('c')).notices.length,1)
 await call('c',{action:'create',parent:id,body:'Reply'})
 const comment=(await call('a')).review[0].id
 await call('a',{action:'approve',id:comment})
 assert.equal((await call('b')).posts.find(p=>p.parent===id).body,'Reply')
 await call('c',{action:'delete',id:comment})
 await call('c',{action:'delete',id},403)
 await call('c',{action:'report',id})
 const p=(await call('a')).review[0]
 assert.equal(p.flags,1)
 await call('a',{action:'block',blocked:true,id:p.owner})
 await call('b',profile,403)
 assert.equal((await call('c')).posts.length,0)
 await call('a',{action:'hide',id})
 await call('b',{action:'erase'})
 assert.equal(sqlite.prepare('select count(*) n from posts').get().n,0)
 await call('a',{action:'create',kind:'news',title:'News',body:'Update'})
 assert.equal((await call('c')).notices.length,3)
 const day=Date.parse(new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid'}).format(new Date()))/86400000
 const round={seed:day,g:1,level:0,size:0,es:1,moves:[Math.floor(day/7+day%7)%7],score:99999}
 await call('c',{action:'sync',round},403)
 await call('c',{action:'join',ranked:true})
 await call('c',{action:'sync',round:{...round,moves:[-1]}},400)
 await call('c',{action:'sync',round})
 await call('c',{action:'sync',round},409)
 assert.equal((await call('a',{action:'board'})).rows[0].points,100)
 assert.equal((await call('c',{action:'progress'})).saved[0].g,1)
 await call('c',{action:'leave'})
 assert.equal((await call('a',{action:'board',month:true})).rows.length,0)
 console.log('Roles, visibility, moderation, ownership, CSRF, notifications and erasure OK')
}
