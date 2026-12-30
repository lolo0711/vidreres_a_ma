// Initialised only on authenticated requests. Existing configured VAPID keys take precedence.
export async function vapid82(env){
 if(env.PUBLIC80||env.PUSH80)return {PUBLIC80:env.PUBLIC80,PUSH80:env.PUSH80}
 const read=()=>env.DB.prepare('SELECT publicKey AS PUBLIC80,privateKey AS PUSH80 FROM push_server82 WHERE id=1').first()
 const saved=await read()
 if(saved)return saved
 const pair=await crypto.subtle.generateKey({name:'ECDSA',namedCurve:'P-256'},true,['sign','verify'])
 const raw=new Uint8Array(await crypto.subtle.exportKey('raw',pair.publicKey))
 const publicKey=btoa(String.fromCharCode(...raw)).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
 const privateKey=JSON.stringify(await crypto.subtle.exportKey('jwk',pair.privateKey))
 await env.DB.prepare('INSERT OR IGNORE INTO push_server82 VALUES(1,?,?)').bind(publicKey,privateKey).run()
 return read()
}
// Optional Worker-only status collection. Inventory and tariffs continue on GitHub.
function reveKey82(env){return env.reve_api_key||env.REVE_API_KEY||env.REVE_STATUS_KEY}
export async function collect82(env,now=Date.now(),inventory=null){
 if(!reveKey82(env))return false
 const db=env.DB
 const slot=await db.prepare("INSERT INTO charge_checks(id,attempted) VALUES('refresh82',?) ON CONFLICT(id) DO UPDATE SET attempted=excluded.attempted WHERE attempted<=?").bind(now,Math.min(now-600000,Math.floor(now/720000)*720000-1)).run()
 if(!slot.meta.changes)return false
 const result=async code=>{
  await db.prepare("UPDATE charge_checks SET status=? WHERE id='refresh82' AND attempted=?").bind(code,now).run()
  return code==='OK'
 }
 await result('PENDING')
 try{
 const data=inventory||await latest82(env)
 const prev=(await db.prepare('SELECT id,attempted FROM charge_checks').all()).results
 const times=new Map(prev.map(p=>[p.id,p.attempted]))
 const point=data.points.filter(x=>/^ES\*[A-Z0-9]{3}\*E[A-Z0-9*]{1,30}$/.test(x.id)).sort((a,b)=>(times.get(a.id)||0)-(times.get(b.id)||0))[0]
 if(!point)return result('NO_POINT')
 const id=point.id
 await db.prepare('INSERT INTO charge_checks(id,attempted) VALUES(?,?) ON CONFLICT(id) DO UPDATE SET attempted=excluded.attempted').bind(id,now).run()
 const r=await fetch('https://www.mapareve.es/api/external/v1/evses/'+encodeURIComponent(id)+'/status',{redirect:'manual',headers:{'x-api-key':reveKey82(env),Accept:'application/json'},signal:AbortSignal.timeout(6000)})
 if(!r.ok){console.warn('REVE status',r.status);return result('HTTP_'+r.status)}
 let v=await r.json()
 if(Array.isArray(v)&&v.length===1)v=v[0]
 if(v?.evse_id!==id||!['AVAILABLE','CHARGING','RESERVED','BLOCKED','INOPERATIVE','OUTOFORDER','UNKNOWN','REMOVED','PLANNED'].includes(v.status))return result('INVALID')
 await db.prepare('UPDATE charge_checks SET checked=?,status=?,changed=? WHERE id=?').bind(now,v.status,Number.isFinite(Date.parse(v.last_status_updated))?v.last_status_updated:null,id).run()
 return result('OK')
 }catch(e){return result(['TimeoutError','TypeError','SyntaxError','AbortError'].includes(e.name)?e.name:'ERROR')}
}
async function latest82(env,manual=false){
 const query='?refresh='+Math.floor(Date.now()/(manual?60000:90000))+(manual?'m':'a')
 let best
 const sources=[
  ['raw','https://raw.githubusercontent.com/lolo0711/vidreres_a_ma/main/charging.json'+query],
  ['contents','https://api.github.com/repos/lolo0711/vidreres_a_ma/contents/charging.json?ref=main']
 ]
 for(const [source,url] of sources){
  try{
   const res=await fetch(url,{headers:{'User-Agent':'Vidreres-a-ma',Accept:'application/vnd.github.raw+json'},cf:{cacheTtl:manual?60:90},redirect:'manual',signal:AbortSignal.timeout(3000)})
   if(!res.ok)continue
   const data=await res.json()
   if(data?.schema!==1||!data.points?.length||!(Date.parse(data.queriedAt)<=Date.now()))continue
   if(!best||Date.parse(data.queriedAt)>Date.parse(best.queriedAt))best={...data,inventorySource:source}
   if(data.points.every(p=>Date.now()-Date.parse(p.checkedAt)<1200000))break
  }catch{console.warn('REVE inventory fallback',source)}
 }
 if(best&&Date.now()-Date.parse(best.queriedAt)<1200000)return best
 if(env.ASSETS){
  const local=await (await env.ASSETS.fetch(new Request('https://vidreres-pilot.lolo-claro.workers.dev/charging.json'))).json()
  if(!best||Date.parse(local.queriedAt)>Date.parse(best.queriedAt))return {...local,inventorySource:'assets'}
 }
 if(!best)throw Error('Missing inventory')
 return best
}
export async function charge82(env,manual){
 const data=await latest82(env,manual)
 let updated=false
 if(reveKey82(env)&&(manual||env.ENABLE_REVE_RECOVERY==="1"))try{updated=await collect82(env,Date.now(),data)}catch{console.warn('REVE refresh failed')}
 const rows=(await env.DB.prepare('SELECT * FROM charge_checks').all()).results
 const refresh=rows.find(row=>row.id==='refresh82')
 for(const row of rows){
  if(!row.checked)continue
  const p=data.points.find(p=>p.id===row.id)
  if(p&&row.checked<=Date.now()&&!(Date.parse(p.checkedAt)>=row.checked&&Date.parse(p.checkedAt)<=Date.now())){
   Object.assign(p,{status:row.status,reportedAt:row.changed,checkedAt:new Date(row.checked).toISOString()})
   if(row.checked>Date.parse(data.queriedAt))data.queriedAt=p.checkedAt
  }
 }
 data.health86={revision:5,attempt:refresh?.attempted,result:refresh?.status,source:data.inventorySource,updated,mode:reveKey82(env)?'worker':'snapshot',stale:data.points.filter(p=>!(Date.parse(p.checkedAt)<=Date.now()&&Date.now()-Date.parse(p.checkedAt)<1200000)).length}
 if(updated)data.channel='reve'
 return data
}
