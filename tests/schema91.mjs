import {DatabaseSync} from 'node:sqlite'
import {readFileSync,readdirSync} from 'node:fs'
import assert from 'node:assert/strict'
import {connect91,probe91} from '../infra/schema91.mjs'
import {ddl91} from '../infra/tables91.mjs'
const sql=new DatabaseSync(':memory:')
const files=readdirSync('drizzle').filter(f=>f.endsWith('.sql')).sort()
const read=f=>readFileSync('drizzle/'+f,'utf8')
assert.deepEqual(ddl91,files.slice(10).flatMap(f=>read(f).split(';').map(s=>s.trim()).filter(Boolean)))
for(const f of files.slice(0,10))sql.exec(read(f))
sql.exec("INSERT INTO profiles(id,alias,zone,created) VALUES('u','Test','La Goba',1)")
const db={prepare:q=>({all:()=>sql.prepare(q).all(),run:()=>sql.exec(q)}),batch:a=>a.map(x=>x.run())}
await Promise.all([connect91(db),connect91(db)])
await probe91(db)
for(const f of files.slice(10))sql.exec(read(f))
assert.equal(sql.prepare('SELECT zone FROM profiles').get().zone,'La Goba')
console.log('0.89 schema upgrade and repeated migration OK')
