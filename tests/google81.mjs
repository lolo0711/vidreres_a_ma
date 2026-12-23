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
assert.equal((await (await community(a)).json()).me.admin,1)
assert.equal((await (await community(b)).json()).me.admin,0)
assert.equal((await community(b,{action:'create',title:'Aviso',body:'Llaves',kind:'neighbor'})).status,200)
assert.equal((await (await community(a)).json()).posts[0].body,'Llaves')
const b2=await login('b')
assert.equal((await community(b2,{action:'erase'})).status,200)
assert.equal((await community(b)).status,401)
assert.equal((await community(b2)).status,401)
assert.equal((await send('auth/logout',a,{})).status,200)
assert.equal((await community(a)).status,401)
console.log('Local signed fixtures: login, consent, owner, shared posts, logout and erasure OK')
