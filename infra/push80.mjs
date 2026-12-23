// Payload-free Web Push. No names, addresses or post contents on lock screens.
function endpoint80(s){
 try{
  const u=new URL(s)
  return typeof s==='string'&&s.length<2048&&u.protocol==='https:'&&!u.username&&!u.password&&!u.port&&!u.hash&&u.pathname.length>10&&
    ['fcm.googleapis.com','updates.push.services.mozilla.com','web.push.apple.com'].includes(u.hostname)
 }catch{return false}
}
async function notify80(sql,env,ticket){
 const rows=(await sql(`SELECT d.endpoint FROM devices80 d JOIN profiles u ON u.id=d.owner
   JOIN posts p ON p.ticket=? LEFT JOIN posts root ON p.parent=root.id
   WHERE u.alerts AND NOT u.blocked AND u.id<>p.owner AND p.state='live'
   AND (p.parent IS NULL OR root.owner=u.id)
   AND instr(u.topics,CASE WHEN p.parent IS NOT NULL THEN 'reply' WHEN p.category='animal' AND p.kind='neighbor' THEN 'animal' ELSE p.kind END)>0
   LIMIT 30`,ticket).all()).results
 const key=await crypto.subtle.importKey('jwk',JSON.parse(env.PUSH80),{name:'ECDSA',namedCurve:'P-256'},false,['sign'])
 const encode=s=>btoa(s).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
 await Promise.allSettled(rows.filter(x=>endpoint80(x.endpoint)).map(async({endpoint})=>{
  const jwt=encode(JSON.stringify({typ:'JWT',alg:'ES256'}))+'.'+encode(JSON.stringify({
   aud:new URL(endpoint).origin,exp:Math.floor(Date.now()/1000)+3600,sub:'https://lolo0711.github.io/vidreres_a_ma/'
  }))
  const sig=await crypto.subtle.sign({name:'ECDSA',hash:'SHA-256'},key,new TextEncoder().encode(jwt))
  const token=jwt+'.'+encode(String.fromCharCode(...new Uint8Array(sig)))
  const r=await fetch(endpoint,{method:'POST',redirect:'error',signal:AbortSignal.timeout(4000),headers:{
   TTL:'1800',Authorization:'vapid t='+token+', k='+env.PUBLIC80
  }})
  if([404,410].includes(r.status))await sql('DELETE FROM devices80 WHERE endpoint=?',endpoint).run()
  else if(!r.ok)console.warn('Web Push',r.status)
 }))
}
export {notify80,endpoint80}
