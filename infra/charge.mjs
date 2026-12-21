// Only use an independent REVE quota assigned to this Worker by the operator.
// Never accept an upstream URL, a secret or an EVSE identifier from the caller.
async function charge791(request,env){
 if(!request.headers.get('oai-authenticated-user-id'))return fail(401)
 if(request.method!=='GET')return fail(405)
 const data=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(files['charging.json'][1]),c=>c.charCodeAt(0))))
 const base='https://raw.githubusercontent.com/lolo0711/vidreres_a_ma/'
 const branches=new URL(request.url).hostname==='vidreres-a-ma-beta-078.singledeck32.chatgpt.site'?['main']:['main','desarrollo-0.79']
 const remote=await Promise.all(branches.map(async branch=>{
  try{
   const r=await fetch(base+branch+'/charging.json?ts='+Date.now(),{redirect:'error',signal:AbortSignal.timeout(5500)})
   if(!r.ok)return null
   const x=await r.json()
   return x?.schema===1&&Array.isArray(x.points)&&x.points.length&&x.points.length<=500&&x.points.every(p=>p&&typeof p.id==='string'&&Array.isArray(p.plugs))?x:null
  }catch{return null}
 }))
 for(const copy of remote.filter(Boolean)){
  if(Date.parse(copy.queriedAt)>Date.parse(data.queriedAt))data.queriedAt=copy.queriedAt
  for(const p of copy.points){
   const old=data.points.find(x=>x.id===p.id)
   if(!old)data.points.push(p)
   else if(Date.parse(p.checkedAt)>(Date.parse(old.checkedAt)||0))Object.assign(old,p)
  }
 }
 data.channel=remote.some(Boolean)?'github':'backup'
 if(!env.REVE_BETA_KEY)return reply(data)
 const db=env.DB,now=Date.now()
 const reserve=await db.prepare(`INSERT INTO charge_checks(id,attempted) VALUES('slot',?)
   ON CONFLICT(id) DO UPDATE SET attempted=excluded.attempted WHERE attempted<?`).bind(now,now-15*60000).run()
 if(reserve.meta.changes){
  const evse=data.points.filter(x=>/^ES\*ETE\*E17[12]$/.test(x.id)).sort((a,b)=>a.id.localeCompare(b.id))
  const p=evse[Math.floor(now/900000)%Math.max(1,evse.length)]
  if(p){
   try{
    const r=await fetch('https://www.mapareve.es/api/external/v1/evses/'+encodeURIComponent(p.id)+'/status',{
     headers:{'x-api-key':env.REVE_BETA_KEY,Accept:'application/json'},redirect:'error',signal:AbortSignal.timeout(5000)})
    if(!r.ok)throw Error()
    let x=await r.json()
    if(Array.isArray(x)&&x.length===1)x=x[0]
    if(x.evse_id!==p.id||!['AVAILABLE','CHARGING','RESERVED','BLOCKED','INOPERATIVE','OUTOFORDER','UNKNOWN','REMOVED','PLANNED'].includes(x.status))throw Error()
    const changed=Number.isFinite(Date.parse(x.last_status_updated))?new Date(x.last_status_updated).toISOString():null
    await db.prepare('INSERT OR REPLACE INTO charge_checks(id,attempted,checked,status,changed) VALUES(?,?,?,?,?)').bind(p.id,now,now,x.status,changed).run()
    data.channel='reve'
   }catch{console.warn('REVE: no verified status');data.channel='error'}
  }
 }
 for(const row of (await db.prepare('SELECT * FROM charge_checks WHERE checked IS NOT NULL').all()).results){
  const p=data.points.find(x=>x.id===row.id)
  if(p&&row.checked>(Date.parse(p.checkedAt)||0)){
   Object.assign(p,{status:row.status,reportedAt:row.changed,checkedAt:new Date(row.checked).toISOString()})
   if(row.checked>Date.parse(data.queriedAt))data.queriedAt=p.checkedAt
  }
 }
 return reply(data)
}
