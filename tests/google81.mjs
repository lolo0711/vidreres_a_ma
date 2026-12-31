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
assert.deepEqual(await (await send('ready90')).json(),{ready:true})
const community=(c,b)=>send('community',c,b)
assert.equal((await community()).status,401)
assert.deepEqual(await (await send('community?shops=1')).json(),[])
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
const social=async(c,op,data={},expected=200)=>{
 const r=await community(c,{action:'social90',op,...data})
 assert.equal(r.status,expected,op)
 return r.json()
}
const post90={kind:'ride',title:'Girona',origin:'Vidreres',zone:'La Goba',body:'Estudis',date:'2030-10-12',time:'13:00',point:'Biblioteca',capacity:1,adult:'on',mode:'offer'}
const pref91={zone:'La Goba',busFavorites89:['Olot - Estació'],vidTeamFavorites:['a'],display:{theme:'dark',font:'17',lang:'ca',simple:false}}
await social(b,'preferences',{values:pref91})
const same91=await login('b')
assert.equal((await social(same91,'list')).zone,'La Goba')
assert.deepEqual((await social(same91,'list')).preferences.busFavorites89,pref91.busFavorites89)
assert.equal((await social(a,'list')).preferences.busFavorites89,undefined)
await social(b,'preferences',{values:{admin:true}},400)
const waste91={action:'waste91',zone:'La Goba',date:'2027-01-05',codes:'',source:'https://vidreres.cat/'}
assert.equal((await community(b,waste91)).status,403)
assert.equal((await community(a,waste91)).status,200)
assert.equal((await community(a,{...waste91,reset:true})).status,200)
const base91=(await social(a,'list')).boardCount
await community(b,{action:'create',kind:'neighbor',title:'Test local',body:'Prova'})
const key91=(await (await community(a)).json()).posts[0].id
await community(a,{action:'create',parent:key91,body:'Resposta'})
assert.equal((await social(a,'list')).boardCount,base91+1)
await community(b,{action:'solve',id:key91})
assert.equal((await social(a,'list')).boardCount,base91)
await community(b,{action:'delete',id:key91})
const meet91={...post90,kind:'meet',category:'sports'}
await social(a,'save',meet91)
const meetId=(await social(b,'list')).items[0].id
await social(b,'join',{id:meetId,adult:'on'})
assert.equal((await social(a,'list')).items[0].joined,1)
await social(a,'delete',{id:meetId})
assert(!(await social(b,'list')).items.some(x=>x.id===meetId))
await social(b,'save',{...post90,adult:''},400)
await social(b,'save',{...post90,title:'Carrer Major 23'},400)
await social(b,'save',post90)
const item90=(await social(a,'list')).items[0]
assert.equal(item90.state,'pending')
const ref90={id:item90.id}
await social(b,'approve',item90,403)
await social(a,'approve',item90)
await social(a,'join',{...ref90,adult:'on'})
await social(a,'delete',ref90,403)
await social(a,'save',{...post90,...ref90},403)
const member90=(await social(b,'list')).members[0]
await social(b,'yes',{...ref90,peer:member90.member})
assert.equal((await social(a,'list')).items[0].membership,'yes')
const c90=await login('independent')
await community(c90,{...profile,rules:'on'})
await social(c90,'join',{...ref90,adult:'on'},409)
await social(c90,'save',{...post90,...ref90},403)
await social(c90,'delete',ref90,403)
await social(b,'save',{...post90,...ref90},409)
await social(a,'save',{...post90,days:['1','3'],until:'2030-10-19'})
const repeated90=(await social(c90,'list')).items.find(x=>x.p.days.length)
assert.equal(repeated90.next,'2030-10-14')
await social(a,'delete',{id:repeated90.id})
assert((await (await community(a)).json()).notices.some(x=>x.message==='yes90'))
await social(a,'leave',ref90)
assert.equal((await social(b,'list')).items.find(x=>x.id===ref90.id).joined,0)
assert((await (await community(b)).json()).notices.some(x=>x.message==='cancel90'))
await social(b,'delete',ref90)
await social(b,'cards',{cards:[{key:'bus'},{key:'agenda'}]})
assert.equal((await social(a,'list')).cards,null)
await social(a,'save',{...post90,kind:'market',mode:'gift',category:'books',status:'available'})
const market90=(await social(b,'list')).items[0]
await social(b,'message',{id:market90.id,adult:'on',body:'Disponible?'})
assert.equal((await social(a,'list')).messages[0].body,'Disponible?')
assert.equal((await social(c90,'list')).messages.length,0)
for(const status of ['reserved','sold','available']){
 await social(a,'save',{...post90,id:market90.id,kind:'market',mode:'gift',category:'books',status})
 assert.equal((await social(b,'list')).items.find(x=>x.id===market90.id).p.status,status)
}
await social(b,'block',{id:market90.id})
assert.equal((await social(b,'list')).items.length,0)
await social(a,'delete',{id:market90.id})
console.log('Social 0.90 sessions, moderation, ownership, bookings, cards, private messages and blocking OK')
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
