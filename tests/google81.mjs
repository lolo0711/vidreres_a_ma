import {DatabaseSync} from 'node:sqlite'
import {readFileSync,readdirSync} from 'node:fs'
import assert from 'node:assert/strict'
import {generateKeyPair,SignJWT} from 'jose'
import {handle81} from '../infra/google81.mjs'

const sqlite=new DatabaseSync(':memory:')
for(const file of readdirSync('drizzle').filter(f=>f.endsWith('.sql')).sort())sqlite.exec(readFileSync('drizzle/'+file,'utf8'))
const DB={prepare(sql){
 const stmt=sqlite.prepare(sql)
 let args=[]
 return {bind(...values){args=values;return this},first:()=>stmt.get(...args),all:()=>({results:stmt.all(...args)}),run:()=>({meta:stmt.run(...args)})}
},batch:stmts=>stmts.map(s=>s.run())}
const env={DB,GOOGLE_CLIENT_ID:'local-test'}
const {privateKey,publicKey}=await generateKeyPair('RS256')
const origin='https://test.invalid'
const send=(path,cookie='',body,from=origin)=>handle81(new Request(origin+'/api/'+path,{
 headers:{cookie,origin:from,'content-type':'application/json','oai-authenticated-user-id':'untrusted','oai-authenticated-user-email':'owner@local.invalid'},
 method:body?'POST':'GET',body:body?JSON.stringify(body):undefined
}),env,null,publicKey)
const community=(c,b)=>send('community',c,b)
assert.equal((await community()).status,401)
assert.equal((await send('auth/start','',{},'https://other.invalid')).status,403)
async function login(sub){
 const start=await send('auth/start','',{})
 const {nonce}=await start.json()
 const cookie=start.headers.getSetCookie()[0].split(';')[0]
 const issue=aud=>new SignJWT({nonce,email_verified:true}).setProtectedHeader({alg:'RS256'}).setSubject(sub).setAudience(aud).setIssuedAt().setExpirationTime('5m').setIssuer('https://accounts.google.com').sign(privateKey)
 const credential=await issue('local-test')
 assert.equal((await send('auth/login','',{credential})).status,401)
 assert.equal((await send('auth/login',cookie,{credential:await issue('other')})).status,401)
 const r=await send('auth/login',cookie,{credential})
 assert.equal(r.status,200)
 const full=r.headers.getSetCookie()[0]
 assert.match(full,/HttpOnly; Secure; SameSite=Lax/)
 return full.split(';')[0]
}
const a=await login('a'),b=await login('b')
env.ADMIN_ACCOUNT=(await (await send('auth/me',a)).json()).account
const profile={action:'profile',alias:'Prueba',admin:true}
assert.equal((await community(b,profile)).status,400)
for(const c of [a,b])assert.equal((await community(c,{...profile,rules:'on'})).status,200)
assert.equal((await (await send('community?badge=1&avatar=1',a)).json()).alias,profile.alias)
assert.equal((await (await community(a)).json()).me.admin,1)
assert.equal((await (await community(b)).json()).me.admin,0)
assert.equal((await community(b,{action:'create',title:'Aviso',body:'Llaves',kind:'neighbor'})).status,200)
assert.equal((await (await community(a)).json()).posts[0].body,'Llaves')
const entry87={action:'editorial87',id:'farm-test',name:'Test',zone:'Centre',ca:'Descripció',es:'Descripción',source:'https://vidreres.cat/'}
assert.equal((await community(b,entry87)).status,403)
assert.equal((await community(a,{...entry87,source:'javascript:alert(1)'})).status,400)
assert.equal((await community(a,entry87)).status,200)
assert.equal((await (await send('editorial',a)).json())[0].id,'farm-test')
// extra82
const photo='UklGRjoAAABXRUJQVlA4IC4AAADQAQCdASoMAAwAAgA0JaACdLoB+AADsAD+9Q5f/wZ34M78Gd/3R/+B/WK0qAAA'
const sub={action:'suggest82',kind82:'image',credit:'Author',body:'Escuela',photos:[photo]}
assert.equal((await community(b,sub)).status,400)
assert.equal((await community(b,{...sub,rights:'on'})).status,200)
const inbox=await (await community(a)).json()
assert.ok(inbox.pushKey)
assert.equal(inbox.suggestions.length,1)
const id=inbox.suggestions[0].id
const publish={action:'moderate82',decision:'publish',id,slot:'school3'}
assert.equal((await community(b,publish)).status,403)
assert.equal((await send('community?submission='+id,b)).status,403)
assert.equal((await send('community?submission='+id,a)).status,200)
assert.equal((await community(a,publish)).status,200)
assert.equal((await send('place?slot=school3','')).status,200)
assert.equal((await community(b,{action:'withdraw82',id})).status,200)
assert.equal((await send('place?slot=school3','')).status,404)
const day=Date.parse(new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid'}).format(new Date()))/86400000
const firstPlayer=await (await community(a,{action:'progress',auto:true})).json()
assert.equal(firstPlayer.player.ranked,1)
await community(b,{action:'join',ranked:false})
for(const c of [a,b]){
 const {scope}=await (await community(c,{action:'progress',auto:true})).json()
 const round={seed:day,g:7,size:0,level:0,moves:[4,0,Rules791.target82(day,7)]}
 if(c===b)assert.equal((await community(c,{action:'sync',round,scope:firstPlayer.scope})).status,403)
 assert.equal((await community(c,{action:'sync',round,scope})).status,200)
 assert.equal((await community(c,{action:'sync',round})).status,409)
}
assert.equal((await (await community(b,{action:'board'})).json()).areas.length,0)
assert.equal((await community(b,{...profile,zone:'La Goba',options82:'1',showZone:'on'})).status,200)
const result82=await (await community(a,{action:'board',game:7})).json()
assert.equal(result82.areas[0].total,97)
assert.equal(result82.rows.length,2)
assert.equal(result82.rows.find(r=>r.mine).zone,null)
console.log('Photo consent, moderation, removal, zone opt-in and daily rounds OK')
// Stats tests
const stats84={action:'stats84',days:7}
assert.equal((await community('',stats84)).status,401)
assert.equal((await community(b,{...stats84,admin:true})).status,403)
assert.equal((await community(a,{...stats84,from:'invalid'})).status,400)
const vote84={ballot:crypto.randomUUID(),stars:[2,3,4,5],feedback:"Millorar els menús"}
assert.equal((await send('beta84','',{...vote84,stars:[0,1,1,1]})).status,400)
for(let i=0;i<2;i++)assert.equal((await send('beta84','',vote84)).status,200)
const usage84={action:'usage84',section:'home',seconds:10,views:1}
assert.equal((await community(b,{...usage84,section:'private'})).status,400)
assert.equal((await community(b,usage84)).status,200)
const report84=await (await community(a,stats84)).json()
assert.equal(report84.comments[0].feedback,'Millorar els menús')
assert.equal((await send('beta84','',{...vote84,feedback:'a'.repeat(301)})).status,400)
assert.equal(report84.votes.n,1)
assert.equal(report84.votes.menusLow,1)
assert.equal(report84.summary.recent,1)
assert.equal(report84.summary.players,2)
assert.equal(report84.games[0].finished,2)
assert.equal(report84.usage[0].seconds,10)
assert.equal(report84.trend[0].views,1)
assert.equal((await community(b,{action:'usage84',optOut:true})).status,200)
assert.equal((await (await community(a,stats84)).json()).summary.recent,0)
const b2=await login('b')
assert.equal((await community(b2,{action:'erase'})).status,200)
assert.equal((await community(b)).status,401)
assert.equal((await community(b2)).status,401)
assert.equal((await send('auth/logout',a,{})).status,200)
assert.equal((await community(a)).status,401)
console.log('Local signed fixtures: login, consent, owner, shared posts, logout and erasure OK')
