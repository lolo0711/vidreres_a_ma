// Reviewed, additive 0.91 schema only. No user-supplied SQL or legacy migrations.
import {ddl91} from './tables91.mjs'
const ready=new WeakMap()
export async function connect91(db){
 if(!ready.has(db))ready.set(db,prepare91(db).catch(e=>{ready.delete(db);throw e}))
 return ready.get(db)
}
export const probe91=db=>db.prepare('SELECT i.payload,m.member,p.recipient,b.other,s.cards,f.value,r.stars FROM items90 i,members90 m,private90 p,blocks90 b,settings90 s,preferences91 f,ratings97 r LIMIT 0').all()
async function prepare91(db){
 try{await probe91(db);return}catch(e){
  if(!/no such table/i.test(String(e)+' '+String(e.cause)))throw e
 }
 // Check the existing account and board schema first. Batch is atomic on D1.
 await db.prepare('SELECT u.zone,p.solved,n.thread83 FROM profiles u,posts p,notices n LIMIT 0').all()
 if(!ddl91.every(q=>/^CREATE (TABLE|INDEX) IF NOT EXISTS (items90|recent90|members90|private90|blocks90|settings90|preferences91|ratings97)\b/.test(q)&&!q.includes(';')))throw Error('Schema mismatch')
 await db.batch(ddl91.map(q=>db.prepare(q)))
 await probe91(db)
}
