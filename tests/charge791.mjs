import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import worker from '/tmp/local79/server/index.js'
const sq=new DatabaseSync(':memory:')
sq.exec(readFileSync('drizzle/0002_charge.sql','utf8'))
const DB={prepare(sql){
 const stmt=sq.prepare(sql)
 let args=[]
 return {bind(...params){args=params;return this},run(){return {meta:stmt.run(...args)}},all(){return {results:stmt.all(...args)}}}
}}
const url='https://test.invalid/api/charge'
const headers={'oai-authenticated-user-id':'test'}
const bundled=JSON.parse(readFileSync('charging.json','utf8'))
const point=bundled.points[0]
const sample=structuredClone(bundled)
sample.queriedAt=sample.points[0].checkedAt=new Date().toISOString()
sample.points[0].status='CHARGING'
sample.points[0].reportedAt='2020-02-01T10:00:00Z'
let count=0
globalThis.fetch=async (u,o)=>{
 if(u.startsWith('https://raw.githubusercontent.com/')){
  assert(!o.headers)
  return Response.json(u.includes('main/')?bundled:sample)
 }
 assert.equal(o.headers['x-api-key'],'fixture')
 assert(u.startsWith('https://www.mapareve.es/api/external/v1/evses/'))
 count++
 return Response.json({status:'AVAILABLE',evse_id:decodeURIComponent(u.split('/').at(-2)),last_status_updated:point.reportedAt})
}
const get=async env=>worker.fetch(new Request(url,{headers}),env).then(r=>r.json())
assert.equal((await worker.fetch(new Request(url),{DB})).status,401)
assert.equal((await get({DB})).points[0].status,'CHARGING')
const env={DB,REVE_BETA_KEY:'fixture'}
assert.equal((await get(env)).channel,'reve')
assert(!JSON.stringify(await get(env)).includes('fixture'))
assert.equal(count,1)
globalThis.fetch=async()=>{throw Error('offline')}
assert.equal((await get({DB})).channel,'backup')
console.log('Charge endpoint fixtures: HTTP access, freshness, quota, fallback OK')
