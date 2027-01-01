// Equinoxes and solstices, UTC minutes, 2023–2051. Astronomy Engine 2.1.19 (Don Cross).
const terms82=[27989124,28122657,28257530,28386928,28515066,28648611,28783484,28912880,29041021,29174562,29309420,29438823,29566966,29700505,29835366,29964770,30092905,30226451,30361321,30490722,30618857,30752402,30887265,31016660,31144802,31278348,31413218,31542614,31670752,31804291,31939167,32068570,32196701,32330237,32465115,32594516,32722642,32856189,32991071,33120476,33248603,33382141,33517012,33646425,33774557,33908084,34042960,34172374,34300503,34434033,34568919,34698331,34826463,34959992,35094864,35224273,35352410,35485942,35620813,35750228,35878360,36011889,36146762,36276182,36404312,36537837,36672710,36802121,36930251,37063786,37198665,37328073,37456207,37589736,37724607,37854018,37982153,38115676,38250552,38379964,38508088,38641618,38776507,38905921,39034040,39167571,39302448,39431864,39559987,39693514,39828393,39957815,40085938,40219455,40354342,40483768,40611893,40745403,40880288,41009708,41137834,41271354,41406241,41535662,41663789,41797307,41932183,42061612,42189739,42323253,42458128,42587558,42715679,42849198,42984087,43113514]
const madrid82=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid'})
const hour82=new Intl.DateTimeFormat('es-ES',{timeZone:'Europe/Madrid',hour:'2-digit',minute:'2-digit',hourCycle:'h23'})
const stamp82=x=>madrid82.format(x)
const days82=(a,b)=>(Date.parse(b)-Date.parse(a))/86400000
function calendar82(now=Date.now()){
 const day=stamp82(now),y=+day.slice(0,4)
 const offset=x=>(+hour82.format(x).slice(0,2)-new Date(x).getUTCHours()+24)%24
 let change=null,today=null
 for(let d=Date.UTC(y,0,1);d<Date.UTC(y+2,0,1);d+=86400000){
  if(d<now-2*86400000||offset(d)===offset(d+86400000))continue
  let at=d
  while(offset(at)===offset(d))at+=3600000
  const info={at,date:stamp82(at),ahead:offset(at)>offset(d),before:String(+hour82.format(at-1).slice(0,2)+1).padStart(2,'0')+':00',after:hour82.format(at)}
  if(info.date===day)today=info
  if(at>now){change=info;break}
 }
 const i=terms82.findIndex(x=>x*60000>now)
 const names=[t('primavera','primavera'),t('estiu','verano'),t('tardor','otoño'),t('hivern','invierno')]
 const season=i>0?{name:names[(i-1)%4],next:names[i%4],icon:['🌱','☀️','🍂','❄️'][(i-1)%4],start:stamp82(terms82[i-1]*60000),end:stamp82(terms82[i]*60000),time:hour82.format(terms82[i]*60000)}:null
 const c=today||change,days=c?days82(day,c.date):null
 let message=''
 if(c&&[0,1,7].includes(days)){
  const when=days===7?t('D’aquí a una setmana','En una semana'):days===1?(+hour82.format(now).slice(0,2)>=18?t('Aquesta nit','Esta noche'):t('Demà','Mañana')):now<c.at?t('Avui','Hoy'):t('Canvi fet','Cambio realizado')
  message=when+' · '+c.before+' → '+c.after+' · '+(c.ahead?t('una hora menys','una hora menos'):t('una hora més','una hora más'))
 }
 return {day,season,change,message}
}
let time82
function clock82(){
 const k=Math.floor(Date.now()/60000)
 if(time82?.key!==k)time82={...calendar82(),key:k}
 return time82
}
function theme82(){
 if(prefs.classic82)return ''
 const day=localDate(),d=day.slice(5)
 if(day==='2027-02-09')return '🥣 El Ranxo'
 if(d>='12-08')return '🎄 '+t('Bones festes','Felices fiestas')
 if(d==='01-01')return '✨ '+t('Bon any','Feliz año')
 if(d<='01-06')return '👑 '+t('Reis','Reyes')
 return {'04-23':'🌹 Sant Jordi','06-23':'🔥 Sant Joan','06-24':'🔥 Sant Joan','10-31':'🎃 Castanyada · Halloween','11-01':'🌰 Castanyada'}[d]||({'2027-09-06':'🎉 Festa Major','2027-02-06':'🎭 Carnaval'}[day]||'')
}
function timed82(){
 const {message,season:s,day}=clock82(),out=[]
 if(message&&prefs.dst82!==false)out.push('🕒 '+message)
 if(s?.start===day&&prefs.season82!==false)out.push(s.icon+' '+t('Avui comença','Hoy empieza')+' · '+s.name)
 return out
}
function banner82(){
 const title=theme82(),items=timed82()
 return (christmas83()?winter83(title):title?'<button class="fest82" onclick="go(\'agenda\')">'+title+' <span>'+t('Agenda','Agenda')+' ›</span></button>':'')+items.map(x=>'<button class="clock82" onclick="go(\'weather\')">'+x+' ›</button>').join('')
}
function season82(){
 const {season:s,change:c,day}=clock82()
 const short=x=>x.slice(8)+'/'+x.slice(5,7)
 const d=meteo?.daily
 const forecast=(d?.time||[]).map((v,i)=>[v,d.temperature_2m_min?.[i],d.temperature_2m_max?.[i],d.precipitation_probability_max?.[i]]).filter(([v,a,b])=>v>=day&&v<=new Date(Date.parse(day)+2*86400000).toISOString().slice(0,10)&&Number.isFinite(a)&&Number.isFinite(b))
 return `<section class="season82">${s?`<strong>${s.icon} ${s.name.toUpperCase()} · ${short(s.start)} – ${short(s.end)}</strong>
 <progress value="${days82(s.start,day)}" max="${days82(s.start,s.end)}" aria-label="${t('Dies transcorreguts','Días transcurridos')}"></progress>
 ${days82(s.start,day)} ${t('dies','días')} · ${t('Falten','Faltan')} ${days82(day,s.end)} → ${s.next} (${s.time})
 ${s.start===day?forecast.map(([v,a,b,r])=>`<p>${short(v)} · ${Math.round(a)}° / ${Math.round(b)}° ${Number.isFinite(r)?'🌧 '+r+'%':''}</p>`).join(''):''}`:''}
 ${c?`<p>🕒 ${t('Canvi d’hora','Cambio de hora')} · ${short(c.date)} · ${days82(day,c.date)} ${t('dies','días')}<br>${c.before} → ${c.after} · Europe/Madrid</p><button onclick="exportTime82()">${t('Afegeix al calendari','Añadir al calendario')} (.ics)</button>`:''}</section>`
}
function pref82(key,label,enabled){
 return `<label class="simple32"><span>${label}</span><input type="checkbox" role="switch" ${enabled?'checked':''} onchange="prefs.${key}=this.checked;save()"></label>`
}
function style82(){
 return `<label class="simple32"><span><strong>${t('Estadístiques d’ús opcionals','Estadísticas de uso opcionales')}</strong><br><small>${t('Amb sessió, comparteix visites, temps en pantalla i clics comercials agrupats per millorar l’app. Última activitat per perfil per comptar els actius dels darrers 5 minuts. Pots desactivar-ho aquí.','Con sesión, comparte visitas, tiempo en pantalla y clics comerciales agrupados para mejorar la app. Última actividad por perfil para contar los activos de los últimos 5 minutos. Puedes desactivarlo aquí.')}</small></span><input type="checkbox" role="switch" ${prefs.measure84?'checked':''} onchange="prefs.measure84=this.checked;save();toggleStats84()"></label>`
}
function pubilla82(){
 return `<article class="feature"><h3>♛ Hereus i Pubilles · 2026–2027</h3><strong>Raül Carrión · Júlia Valldosera</strong><p>${t('Escollits per votació popular a la Festa Major de 2026. El pubillatge representa Vidreres al Ranxo, la Festa de les Flors i la benvinguda als Reis, entre altres actes.','Elegidos por votación popular en la Festa Major de 2026. Representan a Vidreres en el Ranxo, la Festa de les Flors y la bienvenida a los Reyes, entre otros actos.')}</p>${link('https://vidreres.cat/raul-carrion-i-julia-valldosera-nou-hereu-i-pubilla-de-vidreres/','Proclamació municipal','Proclamación municipal')}</article>`
}
function slots82(){
 return Object.fromEntries([['town','Ajuntament'],['library','Biblioteca'],['market','Mercat'],['ranxo','El Ranxo'],['major','Festa Major'],
 ...zones.slice(1,7).map((z,i)=>['zones'+(i+1),z]),...facilitiesData26.map((v,i)=>['facility'+i,t(v[0],v[1])]),...schools40.map((v,i)=>['school'+i,v[0]])])
}
function place82(slot,fallback=''){
 return `<div data-place82="${slot}">${fallback}</div>`
}
let places82=null,fetching82=false
async function imagesFor82(){
 if(typeof google81==='undefined'||fetching82||!document.querySelector('[data-place82]'))return
 if(!places82){
  fetching82=true
  try{
   const r=await fetch('./api/places',{cache:'no-cache'})
   if(!r.ok)return
   places82=await r.json()
  }catch{return}finally{fetching82=false}
 }
 for(const box of document.querySelectorAll('[data-place82]:not([data-loaded])')){
  const slot=box.dataset.place82,x=places82.find(v=>v.slot===slot)
  if(!x)continue
  box.dataset.loaded='1'
  box.innerHTML=`<figure class="photo35"><img loading="lazy" decoding="async" alt="${esc(slots82()[slot])}" src="./api/place?slot=${slot}&v=${x.updated}"><figcaption>${esc(slots82()[slot])} · © ${esc(x.credit)}</figcaption></figure>`
 }
}
document.addEventListener('DOMContentLoaded',()=>{
 new MutationObserver(imagesFor82).observe(document.querySelector('main'),{childList:true,subtree:true})
 imagesFor82()
})
function upload82(admin=false){
 return `<label class="upload82">📷 ${admin?t('Fotografia del lloc','Fotografía del lugar'):t('Foto de perfil opcional','Foto de perfil opcional')}
 <input type="file" name="images" accept="image/jpeg,image/png,image/webp" onchange="images80(this)"></label>
 <div role="status" class="preview80"></div>`
}
function admin82(){
 return `<details class="admin82"><summary>📷 ${t('Fotografies del poble','Fotografías del pueblo')}</summary>
 <form data-act="localImage"><label>${t('Lloc','Lugar')}<select name="slot" onchange="this.form.querySelector('.preview80').replaceChildren();this.form.photos=[];this.form.rights.checked=false;this.form.removePhoto.checked=false">${Object.entries(slots82()).map(([k,v])=>`<option value="${k}">${esc(v)}</option>`).join('')}</select></label>
 ${upload82(true)}<label>${t('Crèdit públic','Crédito público')}<input name="credit" maxlength="96"></label>
 <label class="consent81"><input name="rights" type="checkbox">${t('Foto pròpia o autoritzada per a ús públic, sense menors identificables.','Foto propia o autorizada para uso público, sin menores identificables.')}</label>
 <label class="consent81"><input name="removePhoto" type="checkbox">${t('Retira la foto publicada','Retirar la foto publicada')}</label>
 <button class="primary">${t('Aplica els canvis','Aplicar cambios')}</button></form></details>`
}
function avatarForm82(me){
 return upload82()+(picture82?`<button type="button" onclick="googlePhoto82(this)">${t('Utilitza la meva foto de Google','Usar mi foto de Google')}</button>`:'')+`<input type="hidden" name="options82" value="1">
 ${me?.avatar?`<label class="consent81"><input type="checkbox" name="removePhoto">${t('Elimina la foto','Eliminar foto')}</label>`:''}
 <small>${t('Visible només per a tu, llevat que la comparteixis.','Visible solo para ti, salvo que la compartas.')}</small>
 <label class="switch791"><input type="checkbox" role="switch" name="feedPhoto" ${me?.feedPhoto?'checked':''}>${t('Foto als anuncis i respostes','Foto en anuncios y respuestas')}</label>
 <label class="switch791"><input type="checkbox" role="switch" name="showPhoto" ${me?.showPhoto?'checked':''}>${t('Foto a la classificació','Foto en la clasificación')}</label>
 <label class="switch791"><input type="checkbox" role="switch" name="showZone" ${(!me||me.showZone)?'checked':''}>${t('Mostrar la zona i sumar-hi punts','Mostrar la zona y sumar puntos en ella')}</label>`
}

// Local calendar alarms remain useful when the browser is closed.
function exportTime82(){
 const {change}=clock82()
 if(!change)return
 const utc=x=>new Date(x).toISOString().replaceAll('-','').replaceAll(':','').split('.')[0]+'Z'
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Vidreres a ma//Calendar//CA','BEGIN:VEVENT','UID:dst-'+change.date+'@vidreres-a-ma','DTSTAMP:'+utc(Date.now()),'DTSTART:'+utc(change.at),'DTEND:'+utc(change.at+600000),'SUMMARY:'+t('Canvi d’hora','Cambio de hora')+' '+change.before+' → '+change.after]
 for(const early of ['-P7D','-P1D','-PT6H','PT0S'])lines.push('BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Vidreres a mà','TRIGGER:'+early,'END:VALARM')
 lines.push('END:VEVENT','END:VCALENDAR','')
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([lines.join('\r\n')],{type:'text/calendar;charset=utf-8'}))
 a.download='Vidreres-'+change.date+'.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function avatar82(photo,alias){
 const label=document.getElementById('session83')
 if(label){
  if(alias!==label.textContent)avatarLoaded82=false
  label.hidden=!alias
  label.textContent=alias||''
  label.setAttribute('aria-label',t('Sessió iniciada','Sesión iniciada')+' · '+(alias||''))
 }

 const b=document.querySelector('.actions80 button:last-child')
 if(!b)return
 if(alias&&photo===undefined&&avatarLoaded82)return
 avatarLoaded82=!!alias&&photo!==undefined
 b.classList.toggle('active83',!!alias)
 b.dataset.initial=alias&&!photo?Array.from(alias)[0].toUpperCase():''
 if(!photo){b.querySelector('img')?.remove();b.querySelector('svg').style.display=alias?'none':'';return}
 b.querySelector('svg').style.display='none'
 const img=b.querySelector('img')||new Image()
 img.alt='';img.className='avatar82';img.src='data:image/webp;base64,'+photo;b.append(img)
}
async function googlePhoto82(button){
 const f=button.form
 try{
  button.disabled=true
  const r=await fetch(picture82,{credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',signal:AbortSignal.timeout(6000)})
  if(!r.ok)throw Error()
  await images80({form:f,files:[await r.blob()]})
 }catch{f.querySelector('.preview80').textContent=t('Tria una foto del dispositiu','Elige una foto del dispositivo')}
 finally{button.disabled=false}
}
let picture82=''
function contribute82(admin=false){
 const labels={image:t('Fotografia','Fotografía'),shop:t('Comerç o servei nou','Nuevo comercio o servicio'),hours:t('Horari incorrecte','Horario incorrecto'),missing:t('Informació que falta','Información que falta'),other:t('Altres millores','Otras mejoras')}
 const state={pending:t('En revisió','En revisión'),resolved:t('Revisat','Revisado'),rejected:t('Descartat','Descartado'),published:t('Foto publicada','Foto publicada')}
 const entries=(state79.suggestions||[]).filter(x=>admin?x.state==='pending'||(x.kind==='shop'&&x.state==='resolved'):x.mine)
 const options=Object.entries(slots82()).map(([k,v])=>`<option value="${k}">${esc(v)}</option>`).join('')
 const cards=entries.map(x=>`<article><strong>${labels[x.kind]}</strong>
 <small>${admin?esc(x.alias)+' · ':''}${new Date(x.created).toLocaleDateString('en-GB',{timeZone:'Europe/Madrid'})} · ${x.kind==='shop'&&x.state==='published'&&!x.destination?t('Publicat al directori','Publicado en el directorio'):x.state==='published'&&!x.destination?state.resolved:state[x.state]}</small>
 <p>${esc(x.body)}</p>
 ${admin&&x.kind==='shop'?`<details><summary>${t('Revisa i publica al directori','Revisar y publicar en el directorio')}</summary><form data-act="publishShop103" data-entry="${x.id}">${shopFields103()}<button class="primary">${t('Aprova i publica','Aprobar y publicar')}</button></form></details>`:''}
 ${admin?`<form data-act="moderate82"  data-entry="${x.id}">
 ${x.image?`<img loading="lazy" src="./api/community?submission=${x.id}" alt="${t('Proposta','Propuesta')}"><small>© ${esc(x.credit)} · ${t('Autorització declarada','Autorización declarada')}</small>
 <label>${t('On es publicarà?','¿Dónde se publicará?')}<select name="slot"><option value="">—</option>${options}</select></label>
 <button class="primary" value="publish">${t('Publica només la foto','Publicar solo la foto')}</button>`:''}
 ${x.kind==='shop'?'':`<button value="resolved">${t('Marca com a revisat','Marcar como revisado')}</button>`}
 <button value="rejected">${t('Descarta','Descartar')}</button></form>`:
 `<button data-act="withdraw82" data-id="${x.id}">${t('Retira la proposta i la foto','Retirar propuesta y foto')}</button>`}</article>`).join('')
 if(admin)return `<details class="contrib82"><summary>✉ ${t('Propostes veïnals','Propuestas vecinales')} · ${entries.length}</summary><small>${t('Verifica les dades abans de modificar el directori. Publicar substitueix la foto del lloc.','Verifica los datos antes de modificar el directorio. Publicar sustituye la foto del lugar.')}</small>${cards}</details>`
 if(choice85.kind==='mine')return `<section class="contrib82" id="participa82"><h3>${t('Les meves aportacions','Mis aportaciones')} · ${entries.length}</h3>${cards||t('Encara no has enviat cap proposta.','Todavía no has enviado propuestas.')}</section>`
 return `<section class="contrib82" id="participa82">
 <p>${t('Envia fotos, nous comerços o correccions a l’administrador. El missatge és privat.','Envía fotos, nuevos comercios o correcciones al administrador. El mensaje es privado.')}</p>
 <form data-act="suggest82">
 <label>${t('Tipus','Tipo')}<select name="kind82">${Object.entries(labels).map(([k,v])=>`<option value="${k}" ${k===choice85.kind?'selected':''}>${v}</option>`).join('')}</select></label>
 <label>${t('Lloc, dades correctes i font, si en tens','Lugar, datos correctos y fuente, si la tienes')}<textarea required name="body" maxlength="700" rows="3">${choice85.place?esc(choice85.place)+' · ':''}</textarea></label>
 ${upload82(true)}
 <label>${t('Autor de la foto o àlies públic','Autor de la foto o alias público')}<input name="credit" maxlength="96"></label>
 <label class="consent81"><input name="rights" type="checkbox">${t('Si adjunto una foto, en tinc els drets i autoritzo publicar-la amb el crèdit indicat a Vidreres a mà. Sense menors identificables ni dades privades.','Si adjunto una foto, tengo los derechos y autorizo publicarla con el crédito indicado en Vidreres a mà. Sin menores identificables ni datos privados.')}</label>
 <button class="primary">${t('Envia a revisió','Enviar a revisión')}</button></form>
 </section>`
}
let choice85=null
function participate82(kind,place=''){
 choice85={kind,place}
 tab79='profile'
 return open79()
}

function christmas83(){
 const d=localDate().slice(5)
 return !prefs.classic82&&(d>='12-08'||d<='01-06')
}
function winter83(title){
 const tree=(x,y,n)=>`<g transform="translate(${x} ${y}) scale(${n})"><path fill="#0c423b" d="M0 0l-11 20h5l-10 14h6l-12 16h44L10 34h6L6 20h5Z"/><path fill="#f3faf5" d="M0 0l-9 16 9-5 9 5ZM-6 20l-8 12 14-7 14 7-8-12-6 3Z"/></g>`
 return `<button class="winter83" onclick="go('agenda')"><svg aria-hidden="true" viewBox="0 0 360 110" preserveAspectRatio="xMaxYMax slice">
 <circle cx="290" cy="38" r="20" fill="#ffdf91"/>
 <path fill="#327068" d="M0 107Q130 109 217 62T360 68V110H0Z"/>
 <path fill="#59948a" d="M154 110Q280 54 360 48V110Z"/>
 ${tree(333,19,1.52)}${tree(214,49,.9)}
 <g fill="#fbe7be"><path d="M251 91V61l13-10 13 10v30Zm-20 1V47h15v45Z"/><path fill="#b74a3b" d="M227 48l11-25 12 25Zm18 15 19-16 20 16Z"/><path fill="#fff" d="M245 63l19-16 20 16-20-11Z"/><path fill="#743631" d="M236 54h5v9h-5zm24 19h8v16h-8z"/></g>
 <path fill="#def2ec" d="M138 110Q226 69 291 86T360 85V110Z"/>${tree(304,47,1.15)}${tree(349,58,1)}
 ${Array.from({length:34},(_,i)=>`<circle cx="${(17+i*97)%358}" cy="${(i*31)%89}" r="${i%3===0?1.5:.85}" fill="#fff" opacity=".62"/>`).join('')}
 <path fill="none" stroke="#90bfa8" d="M0 2Q58 26 116 2Q174 26 232 2"/>
 ${Array.from({length:12},(_,i)=>`<circle cx="${9+i*19}" cy="${[7,12,15,15,12,7][i%6]}" r="3" fill="${['#ffd674','#fe8881','#f5fff0'][i%3]}"/>`).join('')}</svg>
 <strong>${title.replace(/^[^ ]* /,'')}</strong><span>Agenda ›</span></button>`
}

function symbol85(key){
 const paths={
 heart:'M12 20 3.8 12C-1 6 6 0 12 6c6-6 13 0 8.2 6Z M9 11h6m-3-3v6',
 image:'M3 6h5l2-3h4l2 3h5v14H3Z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 hours:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M12 6v6l4 2',
 missing:'M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13Z M9 9h6m-3-3v6',
 other:'M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9Z M10 21h4',
 mine:'M9 5H5v17h14V5h-4 M9 2h6v5H9Z M9 12h6m-6 5h4'
 }
 if(!paths[key])return ico(key)
 return `<svg class="icon69" data-tone="${({image:'purple',hours:'blue',missing:'teal',other:'orange',mine:'berry'})[key]||'green'}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[key]}"/></svg>`
}
function shortcuts85(){
 return `<div class="short791 quick85">
 <button class="club79" onclick="go('community')">${ico('groups')}<span>${t('Espai veïnal','Espacio vecinal')}</span><span id="badge79"></span></button>
 <button class="club79" onclick="go('shops')">${ico('shops')}<span>${t('Comerços','Comercios')}</span></button>
 <button class="club79 invite82" onclick="go('participa')">${symbol85('heart')}<span>Participa</span></button></div>`
}
function participation85(){
 const items=[
 ['image','image','Envia una fotografia','Envía una fotografía'],
 ['shop','shops','Proposa un comerç','Propón un comercio'],
 ['hours','hours','Corregeix un horari','Corrige un horario'],
 ['missing','missing','Falta informació?','¿Falta información?'],
 ['other','other','Proposa una millora','Propón una mejora'],
 ['mine','mine','Les meves aportacions','Mis aportaciones']]
 return `<section class="share85">${cover97('participa',t('Participa amb','Participa con')+' Vidreres a mà','')}
 <p>${t('Les propostes són privades. Revisem les fotos abans de publicar-les.','Las propuestas son privadas. Revisamos las fotos antes de publicarlas.')}</p>
 ${items.map(([kind,icon,ca,es])=>`<button data-kind="${kind}" onclick="participate82('${kind}')">${symbol85(icon)}<span>${t(ca,es)}</span><b aria-hidden="true">›</b></button>`).join('')}</section>`
}

function loading87(){
 return `<span class="loading87" role="status"><img src="icon.svg?v=83" alt="">${t('Carregant…','Cargando…')}</span>`
}
function badge87(path,tone){
 return `<svg class="icon69 badge87" data-tone="${tone}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${path}"/></svg>`
}
function zone87(zone,alias=''){
 if(!zone)return `<span class="initial87">${esc(Array.from(alias)[0]||'')}</span>`
 const i=zones.indexOf(zone)
 const signs=[
 ['blue','M3 21h18M5 21V10l7-7 7 7v11M10 21v-7h4v7'],
 ['teal','M12 2Q5 11 5 15a7 7 0 0 0 14 0Q19 11 12 2M8 15q0 3 3 3'],
 ['green','M12 2 5 12h3l-5 6h18l-5-6h3ZM12 18v4'],
 ['orange','M2 19 9 6l4 7 3-5 6 11ZM5 4h3M3 7h1'],
 ['purple','M3 8h12a3 3 0 1 0-3-3M2 12h17a3 3 0 1 0-3-3M5 16h9a3 3 0 1 1-3 3'],
 ['berry','M3 20h18M6 20V9l6-5 6 5v11M9 20v-6h6v6M3 12l9-8 9 8']]
 const [tone,path]=signs[i-1]||['slate','M12 22S4 14 4 9a8 8 0 0 1 16 0c0 5-8 13-8 13Z']
 return badge87(path,tone)
}
function venue87(i){
 const field='M2 5h20v14H2ZM12 5v14M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0'
 const court='M4 3h16v18H4ZM4 12h16M8 3v18M16 3v18M8 7h8M8 17h8'
 return badge87([field,'M2 20V9l10-6 10 6v11ZM7 20v-8h10v8','M3 14q3-3 6 0t6 0t6 0M3 19q3-3 6 0t6 0t6 0M7 12V5a2 2 0 0 1 4 0M14 12V5a2 2 0 0 1 4 0M7 9h7',court,court,court,field][i]||field,i===2?'blue':'green')
}

// One invitation per browser, after returning to the app.
let opened84=false
function categories84(){
 return {menus:t('Menús','Menús'),features:t('Funcionalitats','Funcionalidades'),quality:t('Qualitat de les dades','Calidad de los datos'),usefulness:t('Utilitat','Utilidad')}
}
function survey84(){
 if(opened84)return ''
 opened84=true
 save63('opens84',read63('opens84',0)+1)
 if(read63('opens84',0)<3||read63('done84',false))return ''
 let seconds=0
 const timer=setInterval(()=>{
  if(read63('done84',false)){clearInterval(timer);return}
  if(document.hidden||Date.now()<read63('later85',0))return
  seconds++
  if(seconds<30||page!=='home'||document.querySelector('dialog[open]')||document.activeElement?.matches('input,textarea,select,[contenteditable=true]'))return
  clearInterval(timer)
  prompt85()
 },1000)
 return ''
}
function prompt85(){
 if(document.querySelector('#poll85')||read63('done84',false)||Date.now()<read63('later85',0))return
 const dialog=document.createElement('dialog')
 dialog.id='poll85'
 dialog.className='poll84'
 dialog.setAttribute('aria-labelledby','title85')
 dialog.innerHTML=`<div class="pollHead85"><img src="icon.svg" width="38" height="38" alt=""><strong id="title85">${t('Ens ajudes a millorar?','¿Nos ayudas a mejorar?')}</strong><button aria-label="${t('Més tard','Más tarde')}" onclick="this.closest('dialog').close()">×</button></div>
 <p>${t('Valora la beta de Vidreres a mà en un minut.','Valora la beta de Vidreres a mà en un minuto.')}</p>
 <form onsubmit="submit84(event)">
 <small>${t('1 estrella · Molt malament — 5 · Molt bé','1 estrella · Muy mal — 5 · Muy bien')}</small>
 ${Object.entries(categories84()).map(([key,label])=>`<fieldset><legend>${label}</legend><div>
 ${[1,2,3,4,5].map(n=>`<label><input required type="radio" name="${key}" value="${n}" aria-label="${n} / 5"><span aria-hidden="true">★</span></label>`).join('')}</div></fieldset>`).join('')}
 <label>${t('Què milloraries?','¿Qué mejorarías?')} <small>(${t('opcional','opcional')})</small>
 <textarea rows="2" name="feedback" maxlength="300" placeholder="${t('No hi incloguis dades personals','No incluyas datos personales')}"></textarea></label>
 <small>${t('Sense nom ni perfil. El comentari només el veu l’administrador.','Sin nombre ni perfil. Solo el administrador ve el comentario.')}</small>
 <button class="primary">${t('Envia la valoració','Enviar valoración')}</button><div role="status"></div></form>
 <button class="later85" onclick="this.closest('dialog').close()">${t('Recorda-m’ho més tard','Recordármelo más tarde')}</button>
 <button class="skip84" onclick="save63('done84',true);this.closest('dialog').close()">${t('No vull respondre','No quiero contestar')}</button>`
 document.body.append(dialog)
 dialog.onclose=()=>{
  if(!read63('done84',false))save63('later85',Date.now()+3*86400000)
  dialog.remove()
 }
 dialog.showModal()
}
async function submit84(event){
 event.preventDefault()
 const form=event.target,button=form.querySelector('button')
 if(button.disabled||read63('done84',false))return
 button.disabled=true
 const ballot=read63('ballot84',null)||crypto.randomUUID()
 save63('ballot84',ballot)
 const stars=Object.keys(categories84()).map(k=>Number(form.elements[k].value))
 try{
  const res=await fetch('./api/beta84',{method:'POST',credentials:'omit',headers:{'Content-Type':'application/json'},body:JSON.stringify({ballot,stars,feedback:form.elements.feedback.value.trim()})})
  if(!res.ok||!(await res.json()).ok)throw Error()
  save63('done84',true)
  const box=form.closest('.poll84')
  if(box)setTimeout(()=>box.close(),1500)
  if(box)box.textContent=t('Gràcies per ajudar-nos a millorar!','¡Gracias por ayudarnos a mejorar!')
 }catch{
  button.disabled=false
  form.querySelector('[role=status]').textContent=t('No s’ha enviat. Torna-ho a provar.','No se ha enviado. Vuelve a intentarlo.')
 }
}
function familyPhoto85(tone,label,photo){
 const id=photo??{blue:3}[tone]
 const art={blue:'town',green:'sports',purple:'schools',orange:'shops',red:'health',teal:'bus',berry:'community'}[tone]
 if(art)return illustration98(art,label,'h3')
 if(id===undefined)return '<h3>'+label+'</h3>'
 const [name,url,source,author,license,lic]=photos35[id]
 return `<div class="cover85"><img loading="lazy" decoding="async" src="${url}" alt=""><h3>${label}</h3>
 <details><summary aria-label="${t('Crèdits de la fotografia','Créditos de la fotografía')}">ⓘ</summary>
 <small><a href="${source}" target="_blank" rel="noopener">${name}</a> · ${author} · <a href="${license}">${lic==='CC0'?lic:'CC BY-SA '+lic}</a></small></details></div>`
}
function aerial85(z){
 const file=['','','aiguaviva','goba','terrafortuna','puigventos'][zones.indexOf(z)]
 if(!file)return ''
 return `<figure class="photo35 aerial85"><a href="media/${file}.jpg" target="_blank" rel="noopener"><img src="media/${file}.jpg" alt="${t('Vista aèria de','Vista aérea de')} ${esc(z)}" onerror="this.closest('figure').hidden=true"></a>
 <figcaption>${esc(z)} · ${t('Ortofoto de','Ortofoto de')} <a href="https://www.icgc.cat/" target="_blank" rel="noopener">l’ICGC</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></figcaption></figure>`
}
