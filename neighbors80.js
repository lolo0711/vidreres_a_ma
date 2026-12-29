const categories80={
 animal:['🐾 Animals perduts','🐾 Animales perdidos'],lost:['🔑 Objectes perduts','🔑 Objetos perdidos'],
 help:['🤝 Ajuda','🤝 Ayuda'],gift:['🎁 Intercanvi','🎁 Intercambio'],sale:['🛍 Compravenda','🛍 Compraventa'],
 incident:['🚧 Incidències','🚧 Incidencias'],ride:['🚗 Cotxe compartit','🚗 Coche compartido'],general:['💬 General','💬 General']
}
const category80=k=>tr79(...(categories80[k]||categories80.general))
function picker80(category){
 const t=tr79
 return `${category?`<label>${t("Categoria","Categoría")}<select name="category">${Object.keys(categories80).map(k=>`<option value="${k}" ${k==='general'?'selected':''}>${category80(k)}</option>`).join('')}</select></label>`:''}
 <div class="photo80"><strong> ${t('Fins a 3 fotos','Hasta 3 fotos')}</strong><div>
 <label>📷 ${t('Càmera','Cámara')}<input type="file" name="camera" capture="environment" accept="image/*" onchange="images80(this)"></label>
 <label>▧ ${t('Galeria','Galería')}<input type="file" name="images" multiple accept="image/*" onchange="images80(this)"></label>
 </div></div>
 <div role="status" class="preview80"></div><small>${t('Visible per als membres durant 30 dies. Evita cares, matrícules i dades personals.','Visible para los miembros durante 30 días. Evita caras, matrículas y datos personales.')}</small>`
}
async function images80(input){
 const f=input.form,preview=f.querySelector('.preview80')
 if(!input.files.length)return
 if(f.busy)return
 const avatar=f.dataset.act==="profile",single=avatar||f.dataset.act==="suggest82"||f.dataset.act==="localImage"
 const files=[...input.files], previous=single?[]:f.photos||[]
 f.photos=previous.slice();f.busy=true;f.photoError=false
 const controls=f.querySelectorAll('input[type=file],button.primary')
 controls.forEach(b=>b.disabled=true)
 preview.textContent='…'
 try{
  if(files.length+previous.length>3)throw Error()
  for(const file of files){
   if(file.size>12582912||!/^image\/(png|jpeg|webp)$/.test(file.type))throw Error()
   const img=await createImageBitmap(file)
   const canvas=document.createElement('canvas')
   let encoded=''
   for(const max of (avatar?[160,112,80]:[960,720,480])){
    const scale=Math.min(1,max/Math.max(img.width,img.height))
    canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale))
    const ctx=canvas.getContext('2d',{alpha:false})
    ctx.drawImage(img,0,0,canvas.width,canvas.height)
    encoded=canvas.toDataURL('image/webp',.74)
    if(encoded.length<(avatar?18000:175000))break
   }
   img.close()
   if(encoded.length>=(avatar?18000:175000)||!encoded.startsWith('data:image/webp;base64,'))throw Error()
   f.photos.push(frame80(encoded.split(',')[1]))
  }
 }catch{
  f.photos=previous;f.photoError=true
 }finally{
  input.value='';controls.forEach(b=>b.disabled=false);f.busy=false
 }
  function show(){
   preview.innerHTML=f.photos.map((v,i)=>`<button type="button" class="pic80"><img alt="${i+1}" src="data:image/webp;base64,${v}">✕ ${tr79('Treu','Quitar')}</button>`).join('')
   preview.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{f.photos.splice(i,1);f.photoError=false;show()})
  }
 show()
 if(f.photoError){
  const msg=document.createElement('p')
  msg.innerText=tr79('No s’han afegit les fotos noves. Màxim 3 JPG, PNG o WebP de 12 MB.','No se añadieron las fotos nuevas. Máximo 3 JPG, PNG o WebP de 12 MB.')
  const dismiss=document.createElement('button')
  dismiss.type='button';dismiss.textContent=tr79('Continua','Continuar')
  dismiss.onclick=()=>{f.photoError=false;show()}
  preview.append(msg,dismiss)
 }
}
function topic80(){
 return {neighbor:tr79('Nou anunci','Nuevo anuncio'),animal:category80('animal'),reply:tr79('Resposta al teu anunci','Respuesta a tu anuncio'),news:tr79('Avís destacat','Aviso destacado'),shop:tr79('Comerç aprovat','Comercio aprobado')}
}
function switches80(labels,selected,name){
 return Object.entries(labels).map(([k,label])=>`<label class="switch791"><input type="checkbox" role="switch" name="${name}" value="${k}" ${selected.includes(k)?'checked':''}>${name==="key"?cardMark93(({health:"guard",sports:"sport",charging:"charge",weather:"globe",daily:"star"})[k]||k):""}${label}</label>`).join('')
}
function topics80(me){
 return `<form data-act="topics"><h3>${tr79('Avisos veïnals','Avisos vecinales')}</h3>${switches80(topic80(),me.topics.split(','),'topic')}<button>${tr79('Desa els temes','Guardar temas')}</button></form>`
}
const alerts80=document.createElement('dialog')
alerts80.id='inbox80'
document.body.append(alerts80)
function reminders80(){
 const day=localDate(),options=read63('choices80',{keys:[],hour:'08:00'}),rows=[]
 function add(k,id,title,page){
  if(options.keys.includes(k))rows.push({id:k+id,title,page})
 }
 if(clock78()>=options.hour){
  add('waste',day+prefs.zone,zoneName(prefs.zone)+' · '+wasteDay(day),'waste')
  if(active78()!==undefined)add('health',day,'✚ '+guardText(),'health')
  add('daily',day,tr79('Repte del dia','Reto del día'),'daily')
  if(meteo?.daily.time[0]===day&&meteo.daily.precipitation_probability_max?.[0]!=null)add('weather',day,tr79('Pluja','Lluvia')+' · '+meteo.daily.precipitation_probability_max[0]+'%','weather')
 }
 for(const item of feedItems('agenda').filter(x=>x.date<=dateOffset(1)).slice(0,8))add('agenda',item.url+item.date,item.date+' · '+item.title,'agenda')
 for(const item of feedItems('news').filter(x=>x.date>=dateOffset(-7)&&x.date<=day).slice(0,4))add('news',item.url,item.title,'news')
 for(const x of jobsData65.offers.filter(x=>x.published>=dateOffset(-7)&&x.published<=day&&x.ends>=day).slice(0,5))add('jobs',x.id,tr79(...x.title),'jobs')
 for(const x of all63().filter(x=>teamFav63.has(x.key))){
  for(const r of matches63(x,'results').filter(r=>r.date>=dateOffset(-7)))add('sports',x.key+r.date+r.m.join(),r.date+' · '+r.m.join(' '),'sports')
 }
 for(const p of cachedCharging781()?.points||[])if(state781(p)[0]==='free')add('charging',p.id+p.reportedAt,p.address+' · '+p.id+' · '+tr79('Lliure','Libre'),'charging')
 for(const title of timed82())rows.unshift({id:day+title,title,page:'weather'})
 return rows
}
function count80(){
 const el=document.querySelector('#count80')
 if(el)el.textContent=(window.unread83Count||0)+reminders80().filter(x=>!read63('seen80',[]).includes(x.id)).length||''
}
function inbox80(){
 const t=tr79, options=read63('choices80',{keys:[],hour:'08:00'}),seen=read63('seen80',[]),rows=reminders80()
 const labels={waste:t('Recollida · ','Recogida · ')+safe79(zoneName(prefs.zone)),health:t('Farmàcia','Farmacia'),weather:t('Pluja','Lluvia'),daily:t('Repte diari','Reto diario'),agenda:t('Agenda · avui i demà','Agenda · hoy y mañana'),sports:t('Resultats · equips preferits','Resultados · equipos favoritos'),jobs:t('Feina','Empleo'),news:t('Notícies','Noticias'),charging:t('Recàrrega · últimes dades','Recarga · últimos datos')}
 alerts80.innerHTML=`<div class="top79"><strong>${mark93("bell","gold")} ${t('Notificacions','Notificaciones')}</strong><button onclick="alerts80.close()" aria-label="${t('Tanca','Cerrar')}">✕</button></div>
 <div class="scroll81">
 <button onclick="alerts80.close();tab79='news';open79()">${t('Avisos veïnals','Avisos vecinales')} →</button>
 ${rows.map((r,i)=>`<button class="row80" data-row="${i}">${seen.includes(r.id)?'':'● '}${safe79(r.title)}</button>`).join('')}
 ${rows.length?`<button id="seen80">${t('Marca com a llegits','Marcar como leídos')}</button>`:'<p>'+t('Sense avisos locals','Sin avisos locales')+'</p>'}
 <form id="options81"><h3>${t('En aquest dispositiu','En este dispositivo')}</h3>
 <p class="hint81">${t('Tria què vols veure quan obris l’app.','Elige qué ver al abrir la app.')}</p>
 ${[[t('Serveis del poble','Servicios del pueblo'),['waste','health','weather','agenda','charging']],[t('Comunitat i interessos','Comunidad e intereses'),['daily','sports','jobs','news']]].map(([title,keys])=>`<h3>${title}</h3><div class="alerts93">${switches80(Object.fromEntries(keys.map(k=>[k,labels[k]])),options.keys,'key')}</div>`).join('')}
 <label class="switch791"><input type="checkbox" role="switch" name="dst82" ${prefs.dst82!==false?'checked':''}>${t('Canvis d’hora','Cambios de hora')}</label>
 <label class="switch791"><input type="checkbox" role="switch" name="season82" ${prefs.season82!==false?'checked':''}>${t('Canvis d’estació','Cambios de estación')}</label>
 <label>${t('Resum diari a partir de','Resumen diario a partir de')}<input name="hour" type="text" placeholder="HH:MM" maxlength="5" pattern="([01][0-9]|2[0-3]):[0-5][0-9]" required value="${safe79(options.hour)}"></label>
 <button type="button" id="off80">${t('Desactiva els avisos locals','Desactivar avisos locales')}</button></form>
 <p class="hint81">${t('Consulta a Perfil si pots rebre avisos veïnals amb l’app tancada.','Consulta en Perfil si puedes recibir avisos vecinales con la app cerrada.')}</p></div>
 <div class="save81"><button form="options81" class="primary">${t('Desa les preferències','Guardar preferencias')}</button></div>`
 alerts80.setAttribute('aria-label',t('Notificacions','Notificaciones'))
 const mark=items=>{save63('seen80',[...new Set([...items.map(r=>r.id),...seen])].slice(0,300));count80()}
 alerts80.querySelectorAll('[data-row]').forEach((b,i)=>b.onclick=()=>{mark([rows[i]]);alerts80.close();go(rows[i].page)})
 if(rows.length)alerts80.querySelector('#seen80').onclick=()=>{mark(rows);alerts80.querySelectorAll('.row80').forEach(b=>b.textContent=b.textContent.replace(/^● /,''));alerts80.querySelector('#seen80').remove()}
 const save=keys=>{for(const k of ['dst82','season82'])prefs[k]=keys!==null&&alerts80.querySelector('[name='+k+']').checked
 save63('vidPrefs',prefs);render();save63('choices80',{keys:keys||[],hour:alerts80.querySelector('[name=hour]').value||'08:00'});count80();inbox80()
 const btn=alerts80.querySelector('.primary')
 btn.textContent='✓ '+t('Desat','Guardado')
 btn.focus({preventScroll:true})
 alerts80.querySelector('form').oninput=()=>btn.textContent=t('Desa les preferències','Guardar preferencias')
 }
 alerts80.onsubmit=e=>{e.preventDefault();save(new FormData(e.target).getAll('key'))}
 alerts80.querySelector('#off80').onclick=()=>save(null)
 if(!alerts80.open)alerts80.showModal()
}
new MutationObserver(count80).observe(document.querySelector('main'),{childList:true})
setInterval(()=>{if(!document.hidden){count80();}},60000)
setTimeout(count80,500)

// Keep only the canvas frame, including when Chromium embeds an ICC profile.
function frame80(base64){
 const bytes=Uint8Array.from(atob(base64),c=>c.charCodeAt(0))
 const view=new DataView(bytes.buffer)
 for(let i=12;i+8<=bytes.length;){
  const n=view.getUint32(i+4,true)
  const end=i+8+n+(n%2)
  if(end>bytes.length)break
  if(String.fromCharCode(...bytes.slice(i,i+4))==='VP8 '){
   const out=new Uint8Array(12+end-i)
   out.set(bytes.slice(0,12))
   out.set(bytes.slice(i,end),12)
   new DataView(out.buffer).setUint32(4,out.length-8,true)
   return btoa(Array.from(out,v=>String.fromCharCode(v)).join(''))
  }
  i=end
 }
 throw Error('WebP')
}
function pushPanel80(me){
 if(!state79.pushKey)return ''
 if(!me.alerts)return '<p>'+tr79('Activa els avisos al perfil per rebre notificacions.','Activa los avisos del perfil para recibir notificaciones.')+'</p>'
 if(!('PushManager' in window&&'serviceWorker' in navigator&&'Notification' in window))
  return '<p>'+tr79('Push no disponible. A iPhone obre l’app instal·lada.','Push no disponible. En iPhone abre la app instalada.')+'</p>'
 navigator.serviceWorker.ready.then(r=>r.pushManager.getSubscription()).then(sub=>{
  const button=panel79.querySelector('[data-act=push]')
  if(button){
   button.textContent=sub?tr79('Desactiva en aquest mòbil','Desactivar en este móvil'):tr79('Activa en aquest mòbil','Activar en este móvil')
   button.disabled=false
  }
 }).catch(()=>{})
 return '<h3>Web Push</h3><p>'+tr79('Només per als temes veïnals seleccionats. Es desa la subscripció del dispositiu fins que la desactivis.','Solo para los temas vecinales seleccionados. Se guarda la suscripción del dispositivo hasta que la desactives.')+'</p><button disabled data-act="push">…</button><p role="status" id="pushStatus80"></p>'
}
async function toggle80(button){
 button.disabled=true
 let fresh
 try{
  const reg=await navigator.serviceWorker.ready
  const old=await reg.pushManager.getSubscription()
  if(old){
   await request79({action:'device',enabled:false,endpoint:old.endpoint})
   await old.unsubscribe()
  }else{
   if(await Notification.requestPermission()!=='granted')throw Error()
   fresh=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:state79.pushKey})
   await request79({action:'device',enabled:true,endpoint:fresh.endpoint})
  }
  draw79()
 }catch{
  if(fresh)await fresh.unsubscribe().catch(()=>{})
  button.disabled=false
  const msg=document.querySelector('#pushStatus80')
  if(msg)msg.textContent=tr79('No s’ha pogut canviar. Revisa els permisos.','No se pudo cambiar. Revisa los permisos.')
 }
}
