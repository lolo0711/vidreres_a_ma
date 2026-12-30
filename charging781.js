// Map tiles load only after a user requests the map. No GPS permission required.
function showMap781(points){
 const container=document.getElementById('evMap781')
 if(!container||!points.length||container.clientWidth<100)return
 const size=256,w=container.clientWidth,h=254
 function xy({lat,lon},z){
  const scale=size*2**z
  return [(lon+180)/360*scale,(1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)/2*scale]
 }
 let pixels,left,top
 for(let zoom=16;zoom>=6;zoom--){
  pixels=points.map(p=>xy(p,zoom))
  const xs=pixels.map(a=>a[0]),ys=pixels.map(a=>a[1])
  if(Math.max(...xs)-Math.min(...xs)>w-70||Math.max(...ys)-Math.min(...ys)>h-80)continue
  left=(Math.max(...xs)+Math.min(...xs)-w)/2
  top=(Math.max(...ys)+Math.min(...ys)-h)/2
  let tiles=''
  for(let i=Math.floor(left/size);i<(left+w)/size;i++){
   for(let j=Math.floor(top/size);j<(top+h)/size;j++){
    tiles+=`<img loading="lazy" alt="" width="256" height="256" style="left:${Math.round(i*size-left)}px;top:${Math.round(j*size-top)}px" src="https://tile.openstreetmap.org/${zoom}/${i}/${j}.png" onerror="this.hidden=true;this.parentElement.querySelector('small').hidden=false">`
   }
  }
  container.innerHTML=tiles+`<small hidden>${t('Mapa no disponible','Mapa no disponible')}</small>`+pixels.map(([x,y],i)=>`<button aria-label="${esc(points[i].name)}" style="left:${Math.round(x-left)}px;top:${Math.round(y-top)}px" onclick="document.getElementById('station781-${i}').scrollIntoView({block:'start'})">${i+1}</button>`).join('')+`<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a>`
  return
 }
}
let refresh791=''
let stations781=[],evBusy781=false,evExpiry781
function state781(point){
 const age=Date.now()-Date.parse(point.checkedAt)
 if(age>=1200000)return ['unknown',t('Disponibilitat no confirmada · informació desactualitzada','Disponibilidad no confirmada · información desactualizada')]
 if(!(age>=0&&age<20*60000))return ['unknown',t('Disponibilitat no confirmada','Disponibilidad no confirmada')]
 const states={
  AVAILABLE:['free',t('Lliure','Libre')],
  CHARGING:['busy',t('En càrrega','Ocupado')],
  RESERVED:['reserved',t('Reservat','Reservado')],
  BLOCKED:['busy',t('Bloquejat','Bloqueado')],
  INOPERATIVE:['out82',t('Inoperatiu','Inoperativo')],
  OUTOFORDER:['out82',t('Fora de servei','Fuera de servicio')],
  PLANNED:['unknown',t('Previst','Previsto')],
  REMOVED:['unknown',t('Retirat','Retirado')]
 }
 return states[point.status]||['unknown',t('Disponibilitat no confirmada','Disponibilidad no confirmada')]
}
function prices781(plug){
 const units={ENERGY:'€/kWh',TIME:'€/h',FLAT:'€',PARKING_TIME:'€/h · P',CONGESTION_TIME:'€/h · '+t('congestió','congestión')}
 if(!Number.isFinite(Date.parse(plug.priceAt))||Date.parse(plug.priceAt)>Date.now()||Date.now()-Date.parse(plug.priceAt)>24*3600000)return ''
 const current=(plug.rates||[]).filter(r=>(!r.start||Date.parse(r.start)<=Date.now())&&(!r.end||Date.parse(r.end)>Date.now())&&Number.isFinite(r.price)&&units[r.unit])
 if(!current.length)return ''
 const energy=current.filter(r=>r.unit==='ENERGY')
 const amounts=[...new Set(energy.map(r=>r.price.toLocaleString('ca',{maximumFractionDigits:6})))]
 return `<details><summary>${amounts.length?'<b>'+amounts.join(' / ')+' €/kWh</b> · ':''}${t('Tarifes REVE','Tarifas REVE')} · ${stamp781(plug.priceAt)}</summary>${current.map(r=>`<p>${r.price} ${units[r.unit]} · ${r.vat==null?t('IVA sense confirmar','IVA sin confirmar'):'+ '+r.vat+'% IVA'} ${r.restricted?t('· Amb condicions','· Con condiciones'):''}</p>`).join('')}<small>${t('Components de preu. Confirma la tarifa amb l’operador.','Componentes de precio. Confirma la tarifa con el operador.')}</small></details>`
}
function stamp781(value){
 return Number.isFinite(Date.parse(value))?new Intl.DateTimeFormat(prefs.lang==='es'?'es':'ca',{timeZone:'Europe/Madrid',day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date(value)):'—'
}
function evRow781(point){
 const [color,label]=state781(point)
 const plugs=point.plugs.map(plug=>{
  const type=({IEC_62196_T2:t('Tipus 2','Tipo 2'),IEC_62196_T2_COMBO:'CCS2',IEC_62196_T1:t('Tipus 1','Tipo 1'),IEC_62196_T1_COMBO:'CCS1'})[plug.type]||plug.type
  return `<div>${esc(type||t('Connector','Conector'))} · ${plug.kw?esc(plug.kw)+' kW':'—'}${prices781(plug)}</div>`
 }).join('')
 return `<section class="evRow781"><svg class="bolt100" width="21" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 3 14h8l-1 8 11-13h-9z"/></svg><button style="float:right" data-charge="${esc(point.id)}" aria-label="${t('Preferit','Favorito')}" aria-pressed="${read63('charge91',[]).includes(point.id)}" onclick="toggleCharge91(this)">${read63('charge91',[]).includes(point.id)?'♥':'♡'}</button><strong class="status781 ${color}">${color==='unknown'&&Date.now()-Date.parse(point.checkedAt)>=1200000?t('Sense confirmar','Sin confirmar'):label}</strong>${plugs}

 <details><summary>${esc(point.id)}</summary>${point.checkedAt?`<small>REVE · ${t('Lectura','Lectura')} ${stamp781(point.checkedAt)}</small>`:''}${point.reportedAt?`<small>${t('Últim canvi','Último cambio')} ${stamp781(point.reportedAt)}</small>`:''}</details></section>`
}
function validCharging781(data){
 return data?.schema===1&&Date.parse(data.queriedAt)<=Date.now()&&Array.isArray(data.points)&&data.points.length>0&&data.points.length<=500&&data.points.every(p=>
  typeof p.id==='string'&&typeof p.station==='string'&&Number.isFinite(p.lat)&&Number.isFinite(p.lon)&&p.lat>41.70&&p.lat<41.87&&p.lon>2.64&&p.lon<2.91&&
  Array.isArray(p.plugs)&&p.plugs.length&&p.plugs.every(c=>c&&typeof c.id==='string'&&(!c.rates||Array.isArray(c.rates)&&c.rates.every(r=>r&&Number.isFinite(r.price)))))
}
function evPanel781(data){
 clearTimeout(evExpiry781)
 const expires=(data?.points||[]).map(x=>Date.parse(x.checkedAt)+1200000-Date.now()).filter(v=>v>0&&v<=1200000)
 if(expires.length)evExpiry781=setTimeout(()=>{
  if(page==='charging')document.getElementById('content').innerHTML=evPanel781(cachedCharging781())
 },Math.min(...expires)+100)
 const sites=new Map()
 for(const point of data?.points||[]){
  if(!sites.has(point.station))sites.set(point.station,{...point,points:[]})
  sites.get(point.station).points.push(point)
 }
 stations781=[...sites.values()]
 const known=chargingDirectory781()
 for(const station of known){
  const [lat,lon]=station.coords.split(',').map(Number)
  const match=stations781.find(x=>Math.hypot((lat-x.lat)*111000,(lon-x.lon)*83000)<75)
  if(match)match.extra=station
  else stations781.push({...station,lat,lon,points:[],extra:station})
 }
 const openMap=document.querySelector('#mapDetails781')?.open
 const count=data?.points.filter(x=>state781(x)[0]==='free').length||0
 const points=data?.points||[]
 const busy=points.filter(p=>state781(p)[0]==='busy'&&p.status==='CHARGING').length
 const live=points.filter(p=>state781(p)[0]!=='unknown').length
 const last=Math.max(...points.map(p=>Date.parse(p.checkedAt)).filter(n=>n<=Date.now()))
 const info=Number.isFinite(last)?t('Última lectura de REVE','Última lectura de REVE')+' · '+stamp781(new Date(last).toISOString()):t('Sense lectures de REVE','Sin lecturas de REVE')
 return `<div class="ev781">
 <div class="evHead100"><strong>${stations781.length} ${t('ubicacions','ubicaciones')}</strong><button onclick="loadCharging781(true)" ${evBusy781?'disabled':''}>↻ ${t('Actualitza','Actualizar')}</button></div>
 <div class="block781 evInfo100 ${live?'live100':''}"><strong>${live?count+' '+t('lliures','libres')+' · '+busy+' '+t('en càrrega','ocupados')+' · '+live+'/'+points.length+' '+t('verificats','verificados'):t('Disponibilitat sense confirmar','Disponibilidad sin confirmar')}</strong>
 <details><summary>${info}</summary>${data?.health86?.mode==='snapshot'?`<small>${t('Actualitza consulta l’última publicació. Les lectures caduquen als 20 minuts.','Actualizar consulta la última publicación. Las lecturas caducan a los 20 minutos.')}</small>`:''}<small>${t('Sense estat verificable','Sin estado verificable')} · ${data?.points.filter(x=>state781(x)[0]==='unknown').length||0}</small><br><small>${t('Cobertura parcial. Estat del punt compartit pels seus connectors.','Cobertura parcial. Los conectores comparten el estado del punto.')}</small></details>

 <small role="status">${refresh791}</small><details id="mapDetails781" ${openMap?'open':''} ontoggle="if(this.open)showMap781(stations781)"><summary>${t('Mapa de punts','Mapa de puntos')}</summary><div id="evMap781"></div></details></div>
 ${stations781.map((x,i)=>`<article id="station781-${i}" class="block781">
 <h3><span class="badge781">${i+1}</span> ${esc(x.name||x.operator||x.address)}</h3>
 <small>${esc(x.address)}${x.operator&&x.operator!==x.name?' · '+esc(x.operator):''}</small>
 ${x.points.length?x.points.map(evRow781).join(''):`<p>${esc(x.power)}</p><span class="status781 unknown">${t('Sense dades en directe · directori local','Sin datos en directo · directorio local')}</span>`}
 ${!x.points.some(p=>p.plugs.some(c=>prices781(c)))?`<small>${t('Tarifa per confirmar','Tarifa por confirmar')}</small>`:''}
 <div class="actions56"><a target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${x.lat},${x.lon}">${t('Com arribar','Cómo llegar')} ↗</a>
 ${x.points.length?`<a href="https://www.mapareve.es/" target="_blank" rel="noopener">Consultar REVE ↗</a>`:''}${x.extra?`<a href="${x.extra.url}">Electromaps</a><a href="https://openchargemap.org/poi/details/${x.extra.ocm}">Open Charge Map · CC BY 4.0</a>`:''}</div></article>`).join('')}
 <small>${t('Font','Fuente')} · <a href="https://www.mapareve.es/">REVE · Red Eléctrica de España</a>. ${t('El gris indica estat desconegut o fora de servei. Consulta l’operador abans de sortir.','Gris indica estado desconocido o fuera de servicio. Consulta al operador antes de salir.')}</small></div>`
}
let evCopy781
function checked781(point){
 const stamp=Date.parse(point.checkedAt)
 return stamp<=Date.now()?stamp:0
}
function cachedCharging781(){
 let data=evCopy781||read63('evData781',null)
 if(!validCharging781(data))data=read63('evCatalog91',null)
 return validCharging781(data)?data:null
}
async function loadCharging781(manual=false){
 if(evBusy781)return
 evBusy781=true
 const el=document.getElementById('content')
 const btn=el?.querySelector('.ev781 button')
 if(btn)btn.disabled=true
 let failed=false
 try{
  const previous=cachedCharging781()?.queriedAt
  const response=typeof google81!=='undefined'?await fetch('./api/charge?manual='+(manual?1:0),{cache:'no-store',signal:AbortSignal.timeout(16000)}).then(async r=>{
    if(!r.ok||!validCharging781(await r.clone().json()))throw Error()
    return r
   }).catch(()=>snapshot781('./charging.json?ts='+Date.now(),{cache:'no-store'},validCharging781)):location.hostname.endsWith('.chatgpt.site')?
   await fetch('./api/charge?t='+Date.now(),{cache:'no-store',signal:AbortSignal.timeout(13000)}):await snapshot781('./charging.json?ts='+Date.now(),{cache:'no-store',signal:AbortSignal.timeout(9000)},validCharging781)
  let data=await response.json()
  if(!response.ok||!validCharging781(data))throw Error()
  const saved=cachedCharging781()
  if(saved&&Date.parse(data.queriedAt)<Date.parse(saved.queriedAt)){
   const newer=data
   data={...saved,points:saved.points.map(p=>{
    const x=newer.points.find(v=>v.id===p.id)
    return x&&checked781(x)>checked781(p)?{...p,status:x.status,checkedAt:x.checkedAt,reportedAt:x.reportedAt}:p
   })}
  }
  {
   for(const p of data.points){
    const old=cachedCharging781()?.points.find(x=>x.id===p.id)
    if(old&&checked781(old)>checked781(p))Object.assign(p,{status:old.status,checkedAt:old.checkedAt,reportedAt:old.reportedAt})
   }
   data=mergeCatalog91(data,saved)
   save63('evCatalog91',{...data,points:data.points.map(({status,...p})=>({...p,status:'UNKNOWN'}))})
   evCopy781=data;save63('evData781',data)
  }
  if(manual)refresh791=data.channel==='reve'?t('Consulta directa a REVE','Consulta directa a REVE'):
   data.channel==='backup'||data.channel==='error'?t('Sense connexió amb la font. Última còpia.','Fuente no disponible. Última copia.'):
   Date.parse(data.queriedAt)>(Date.parse(previous)||0)?t('Nova publicació rebuda','Nueva publicación recibida'):t('Sense noves lectures publicades','Sin nuevas lecturas publicadas')
 }catch{failed=true;refresh791=''}
 finally{
  evBusy781=false
  clearTimeout(timer91)
  const stale=failed||cachedCharging781()?.points.some(p=>Date.now()-checked781(p)>=1200000)
  retry91=stale?Math.min(4,retry91+1):0
  timer91=setTimeout(()=>{if(!document.hidden&&(page==='charging'||page==='home'&&document.querySelector('#tile-charge')))loadCharging781().then(updateCharge90)},[300000,30000,90000,180000,300000][retry91])
  if(page==='charging'){
   const content=document.getElementById('content')
   content.innerHTML=evPanel781(cachedCharging781())+(failed?`<small>${t('No s’ha pogut renovar la còpia.','No se ha podido renovar la copia.')}</small>`:'')
  }
 }
}

document.addEventListener('visibilitychange',()=>{
 if(!document.hidden&&page==='charging'){
  document.getElementById('content').innerHTML=evPanel781(cachedCharging781())
  loadCharging781()
 }
})
let timer91,retry91=0
function mergeCatalog91(data,previous){
 const points=new Map((previous?.points||[]).map(p=>[p.id,p]))
 for(const p of data.points){
  const old=points.get(p.id)
  const plugs=new Map((old?.plugs||[]).map(c=>[c.id,c]))
  for(const c of p.plugs){
   const before=plugs.get(c.id)
   const keep=before?.rates&&Date.parse(before.priceAt)>(Date.parse(c.priceAt)||0)
   plugs.set(c.id,keep?{...c,rates:before.rates,priceAt:before.priceAt}:c)
  }
  points.set(p.id,{...old,...p,plugs:[...plugs.values()]})
 }
 return {...data,points:[...points.values()]}
}
function toggleCharge91(b){
 const ids=new Set(read63('charge91',[])),id=b.dataset.charge
 ids.has(id)?ids.delete(id):ids.add(id)
 save63('charge91',[...ids]);b.textContent=ids.has(id)?'♥':'♡';b.setAttribute('aria-pressed',String(ids.has(id)))
}
