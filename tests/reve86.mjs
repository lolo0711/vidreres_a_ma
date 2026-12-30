import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {collect82,charge82} from '../infra/services82.mjs'
import {handle81} from '../infra/google81.mjs'
const sql=new DatabaseSync(':memory:')
sql.exec(readFileSync('drizzle/0002_charge.sql','utf8'))
const DB={prepare(q){
 const stmt=sql.prepare(q)
 let args=[]
 return {bind(...values){args=values;return this},all:()=>({results:stmt.all(...args)}),run:()=>({meta:stmt.run(...args)})}
}}
const env={DB,REVE_STATUS_KEY:'fixture'}
const data=JSON.parse(readFileSync('charging.json'))
data.points=data.points.slice(0,2)
for(const p of data.points)p.checkedAt='2000-01-01T00:00Z'
let calls=0
globalThis.fetch=async (url,options)=>{
 assert.equal(options.redirect,'manual')
 if(url.startsWith('https://raw.'))return Response.json(data)
 if(url.startsWith('https://api.github.com/')){assert.ok(!options.headers['x-api-key']);return Response.json(data)}
 assert.equal(options.headers['x-api-key'],'fixture')
 calls++
 if(calls===3)return new Response('',{status:503})
 return Response.json({evse_id:decodeURIComponent(url.split('/').at(-2)),status:'CHARGING'})
}
const start=Date.UTC(2026,1,1)
for(let i=0;i<60;i++)await collect82(env,start+i*60000)
assert.equal(calls,5)
const snapshot=await charge82(env,false)
assert.equal(snapshot.points.filter(p=>p.status==='CHARGING'&&Date.parse(p.checkedAt)>start).length,2)
assert.equal(snapshot.health86.stale,2)
assert.equal(snapshot.health86.result,"OK")
assert(!JSON.stringify(snapshot).includes('fixture'))
for(const name of ["reve_api_key","REVE_API_KEY","REVE_STATUS_KEY"]){
 const config={DB,[name]:"fixture"}
 assert.equal((await charge82(config,false)).health86.mode,"worker")
 assert.equal(await collect82(config,start+(calls+1)*720000),true)
}
assert.equal((await charge82({DB},false)).health86.mode,"snapshot")
const req=new Request('https://test.invalid/api/charge')
assert.equal((await handle81(req,{...env,API_LIMIT:{limit:async()=>({success:false})}})).status,429)
console.log('REVE: quota, rotation, failed response, stale readings, no key exposure, rate limit OK')
