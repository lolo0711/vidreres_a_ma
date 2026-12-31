const panel79=document.createElement('dialog')
panel79.id='space79'
panel79.setAttribute('aria-label','Espai veïnal')
document.body.append(panel79)
let state79={},tab79='profile',loading79=false
const tr79=(ca,es)=>prefs.lang==='es'?es:ca
const safe79=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
async function request79(data){
 const r=await fetch('./api/community',{method:data?'POST':'GET',cache:'no-store',
  headers:data?{'Content-Type':'application/json'}:{},body:data?JSON.stringify(data):undefined})
 if(!r.ok)throw Error(String(r.status))
 return r.json()
}
function unread83(value){
 window.unread83Count=Number(value)||0
 const badge=document.querySelector('#badge79')
 if(badge)badge.textContent=window.unread83Count||''
 window.count80?.()
}
function badge79(){
 avatar82(state79.me?.avatar,state79.me?.alias)
 unread83(state79.notices?.filter(n=>!n.seen).length)
}
const pages79=location.hostname==='lolo0711.github.io'
const fromPages79=!pages79&&new URLSearchParams(location.search).get('espai')==='1'
async function open79(){
 if(!panel79.open)panel79.showModal()
 if(pages79){
  panel79.innerHTML=`<div class="top79"><strong>${tr79('Espai veïnal','Espacio vecinal')}</strong><button data-act="close">✕ ${tr79('Tanca','Cerrar')}</button></div>
  <p>${tr79('Inicia sessió per compartir anuncis amb el veïnat.','Inicia sesión para compartir anuncios con tus vecinos.')}</p>
  <a class="club79" href="https://vidreresama.mrgstudio.es/?espai=1" rel="noreferrer">${tr79('Entra a l’espai veïnal','Entrar al espacio vecinal')} →</a>
  <button data-act="local">${tr79('Tauler local','Tablón local')}</button>`
  return
 }
 panel79.innerHTML=loading87()
 try{
  state79=await request79()
  badge79()
  draw79()
 }catch(err){
  if(err.message==='401'){
   avatar82(null)
   if(typeof google81!=='undefined')return google81.login()
   panel79.innerHTML=`<div class="top79"><strong>Espai veïnal</strong><button data-act="close">✕</button></div><p>${tr79('Inicia sessió i crea un perfil per veure els anuncis, publicar fotos i comentar.','Inicia sesión y crea un perfil para ver los anuncios, publicar fotos y comentar.')}</p><a class="club79" href="/signin-with-chatgpt" target="_top">${tr79('Inicia sessió amb ChatGPT','Iniciar sesión con ChatGPT')} →</a>`
   return
  }
  panel79.innerHTML='<button data-act="close">✕ '+tr79('Tanca','Cerrar')+'</button><p>'+tr79('Cal connexió i una sessió al lloc de proves.','Se necesita conexión y una sesión en el sitio de pruebas.')+'</p><button data-act="refresh">'+tr79('Torna-ho a provar','Reintentar')+'</button>'
 }
}
panel79.addEventListener('close',()=>{if(!panel79.open)choice85=null})
function draw79(){
 const {me,posts,notices,people,review}=state79
 const t=tr79,e=safe79
 if(choice85&&me&&!me.blocked){
  panel79.innerHTML=`<div class="top79"><strong>Participa</strong><button data-act="close">✕ ${t('Tanca','Cerrar')}</button></div><p role="status" id="feedback79"></p>${contribute82()}`
  panel79.scrollTop=0
  return
 }
 const labels={neighbor:t('Anuncis','Anuncios'),shop:t('Comerços','Comercios'),news:t('Bústia','Buzón'),profile:t('Perfil','Perfil'),admin:t('Gestió','Gestión')}
 const button=(act,label,id='')=>`<button type="button" data-act="${act}" data-id="${e(id)}">${label}</button>`
 const tabs=['neighbor','shop','news','profile',...(me?.admin?['admin']:[])]
 if(!me||!tabs.includes(tab79))tab79='profile'
 const date=n=>new Date(n).toLocaleString(prefs.lang==='es'?'es-ES':'ca-ES',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZone:'Europe/Madrid'})
 let html=`<div class="top79"><strong>${labels[tab79]}</strong>${button('close','✕ '+t('Tanca','Cerrar'))}</div>
 <p role="status" id="feedback79"></p>`
 if(me&&!me.blocked&&tab79==='admin')html+=button('tab','← '+labels.profile,'profile')+(me.admin?wasteAdmin91()+editor87():'')
 const erase=button('erase',t('Elimina el perfil i les publicacions','Eliminar perfil y publicaciones'))
 if(me?.blocked)html+=t('Perfil suspès','Perfil suspendido')+erase
 else if(tab79==='profile'){
   const comments=(posts||[]).filter(p=>p.mine&&p.parent)
   const mine=(posts||[]).filter(p=>p.mine&&!p.parent&&p.kind==='neighbor')
  if(me){
   html+=`<div class="identity81">${me.avatar?`<img class="avatar82" src="data:image/webp;base64,${me.avatar}" alt="">`:`<span aria-hidden="true">${e(Array.from(me.alias)[0]||'')}</span>`}<div><strong>${e(me.alias)}</strong><small>${e(me.zone||'')}${me.admin?' · Admin':''}</small></div></div>
    <details class="edit87"><summary>${badge87('M4 16 16 4l4 4L8 20H4ZM13 7l4 4','green')} ${t('Edita el perfil','Editar perfil')}</summary>`
  }else html+='<h2>'+t('Crea el teu perfil','Crea tu perfil')+'</h2>'
  html+=`
  <p>${t('Àlies i zona visibles per als membres. No publiquis dades privades.','Alias y zona visibles para los miembros. Evita publicar datos privados.')}</p>
  <form data-act="profile"><label>${t("Àlies","Alias")}<input name="alias" maxlength="40" required value="${e(me?.alias||'')}"></label>
  <label>Zona<select name="zone"><option value="">—</option>${zones.slice(1).map(z=>`<option ${(me?.zone??prefs.zone)===z?'selected':''}>${e(z)}</option>`).join('')}</select></label>
  ${avatarForm82(me)}<label class="switch791"><input role="switch" name="alerts"  type="checkbox" ${me?.alerts===0?'':'checked'}> ${t('Avisos dins de l’aplicació','Avisos dentro de la aplicación')}</label>
  ${typeof google81!=='undefined'&&!me?`<label class="consent81"><input type="checkbox" required name="rules">${t('Accepto no publicar contingut ofensiu, dades personals de tercers ni fotos sense permís. Els membres veuran el meu àlies, zona i anuncis.','Acepto no publicar contenido ofensivo, datos personales de terceros ni fotos sin permiso. Los miembros verán mi alias, zona y anuncios.')}</label>`:''}
  <button class="primary">${t('Desa el perfil','Guardar perfil')}</button></form>`
  if(me)html+=`</details>
    <div class="personal81">${button('myGames',t('Les meves partides','Mis partidas'))}${button('myBoard',t('Classificacions','Clasificaciones'))}${button('myAlerts',t('Notificacions','Notificaciones'))}${me.admin?button('tab','⚙ '+labels.admin+' · '+(review.length+(state79.suggestions||[]).filter(x=>x.state==='pending').length),'admin'):''}</div>
    <button data-act="participa" class="profile85">${symbol85('heart')} ${t('Participa amb','Participa con')} Vidreres a mà ›</button>
    <details><summary>${t('Els meus anuncis recents','Mis anuncios recientes')} · ${mine.length}</summary>
    ${mine.map(p=>`<article><strong>${e(p.title)}</strong><p>${e(p.body)}</p><small>${date(p.created)}</small></article>`).join('')}
    ${button('tab',t('Ves als anuncis','Ir a anuncios'),'neighbor')}</details>
    <details><summary>${t('Els meus comentaris recents','Mis comentarios recientes')} · ${comments.length}</summary>${comments.map(p=>`<article>${e(p.body)}<small> · ${date(p.created)}</small></article>`).join('')}</details>
`
  if(me)html+=topics80(me)+pushPanel80(me)
  if(me&&!me.admin&&!state79.activation&&typeof google81!=='undefined')html+=erase
  if(me&&!me.admin&&state79.activation)html+=`<details><summary>${t('Administració','Administración')}</summary><form data-act="activate"><label>${t('Codi únic','Código único')}<input type="password" autocomplete="off" name="code" required></label><button>Activar</button></form></details>${erase}`
 }else{
  const card=(p,admin=false)=>`<article><small>${e(p.alias)} · ${e(p.zone||labels[p.kind])} · ${date(p.created)}</small>
   ${p.kind==='neighbor'&&!p.parent?'<strong class="tag80">'+(p.solved?t('Resolt','Resuelto'):category80(p.category))+'</strong>':''}
   <h3>${p.parent?'↳ ':''}${e(p.title)}</h3><p style="white-space:pre-wrap">${e(p.body)}</p>
   ${Array.from({length:p.pictures||0},(_,i)=>'<button class="pic80" data-act="zoom"><img loading="lazy" alt="'+e(p.title)+' '+(i+1)+'" src="./api/community?photo='+p.id+'&slot='+i+'"></button>').join('')}
   ${p.mine&&p.kind==='neighbor'&&p.state==='live'&&!p.solved?button('edit',t('Edita','Editar'),p.id)+(!p.parent?button('solve',t('Resol','Resolver'),p.id):''):''}
   ${admin?(p.flags?'⚑ '+p.flags:'')+button('approve',t('Aprova','Aprobar'),p.id)+button('hide',t('Amaga','Ocultar'),p.id):
    (p.state==='pending'?t('En revisió','En revisión'):p.state==='hidden'?t('Ocult','Oculto'):'')+
    (p.mine?button('delete',t('Elimina','Eliminar'),p.id):button('report',t('Denuncia','Denunciar'),p.id))+
    (me.admin&&p.state==='live'?button('hide',t('Amaga','Ocultar'),p.id):'')}</article>`
  if(tab79==='admin'){
   html+='<h2>⚙ '+labels.admin+'</h2>'+button('stats84',t('Estadístiques de l’aplicació','Estadísticas de la aplicación'))+button('tab',t('Publica un avís destacat','Publicar aviso destacado'),'news')+manageShops103()+contribute82(true)+admin82()+(me.admin?sportsHealth86():"")
   html+='<p>'+t('Membres actius','Miembros activos')+' · '+people.filter(u=>!u.blocked).length+' · '+t('Denúncies','Denuncias')+' · '+review.reduce((n,p)=>n+p.flags,0)+'</p>'
   html+='<h2>'+t('Moderació','Moderación')+' · '+review.length+'</h2>'+['shop','other'].map(k=>{
    const group=review.filter(p=>(p.kind==='shop'&&!p.parent&&!p.flags)===(k==='shop'))
    return '<h3>'+(k==='shop'?t('Comerços pendents','Comercios pendientes'):t('Denúncies i altres revisions','Denuncias y otras revisiones'))+' · '+group.length+'</h3>'+group.map(p=>card(p,true)).join('')
   }).join('')+'<h3>'+t('Membres','Miembros')+'</h3>'+
    people.map(u=>`<article>${e(u.alias)} · ${e(u.id.slice(0,6))} ${button(u.blocked?'allow':'block',u.blocked?t('Reactiva','Reactivar'):t('Suspèn','Suspender'),u.id)}</article>`).join('')
  }else{
   if(tab79==='news'){
    const pending=notices.filter(n=>!n.seen).length
    html+=`<section id="chats95"></section><section class="personal83"><div class="feed80"><strong>${t('Activitat personal','Actividad personal')}</strong>
      ${button('refresh',t('Actualitza','Actualizar'))}</div>
      <div class="status83"><span>${pending?pending+' '+t('sense llegir','sin leer'):t('Tot al dia','Todo al día')}</span>
      ${pending?button('read',t('Marca-ho tot com a llegit','Marcar todo como leído'),notices[0].id):''}</div>`
    html+=notices.map(n=>{
     const title=posts.find(p=>p.id===n.thread83&&p.state==='live')?.title
     const message=({request90:t('Nova reserva','Nueva reserva'),cancel90:t('Reserva cancel·lada','Reserva cancelada'),yes90:t('Plaça confirmada','Plaza confirmada'),message90:t('Missatge privat al mercat','Mensaje privado del mercado')})[n.message]||topic80()[n.message]|| (n.message==='review'?t('Publicació pendent de revisió','Publicación pendiente de revisión'):n.message==='live'?t('Nova publicació aprovada','Nueva publicación aprobada'):t('Publicació retirada','Publicación retirada'))
     return `<div class="notice83 ${n.seen?'':'new83'}"><strong>${message}</strong>
       ${title?'<div>'+e(title)+'</div>':''}<div class="status83"><small>${date(n.created)}</small>
       ${n.thread83?button('thread',t('Veure el fil','Ver hilo')+' ›',n.thread83):''}</div></div>`
    }).join('')
    html+='</section><h3 class="bulletins83">'+t('Comunicats destacats','Comunicados destacados')+'</h3>'
   }
   if(tab79==='shop')html+='<p class="hint80">'+t('Proposa un negoci que falta al directori. Les propostes es revisen abans de publicar-se.','Propón un negocio que falte en el directorio. Las propuestas se revisan antes de publicarse.')+'</p>'
   if(tab79!=='news'||me.admin)html+=`<details class="composer80"><summary>${tab79==='shop'?t('Proposa un comerç','Proponer comercio'):tab79==='news'?t('Publica un avís','Publicar aviso'):t('Publica un anunci','Publicar anuncio')}</summary>
    <form data-act="create">${picker80(tab79==='neighbor')}${tab79==='shop'?shopFields103():`<label>${t('Títol','Título')}<input name="title" maxlength="90" required></label>
    <label>${t('Missatge','Mensaje')}<textarea name="body" rows="3" maxlength="1000" required></textarea></label>`}
    <button class="primary">${me.admin||tab79!=='shop'?'Publicar':t('Envia a revisió','Enviar a revisión')}</button></form></details>`
   const entries=posts.filter(p=>p.kind===tab79&&!p.parent)
   const thread=p=>card(p)+(p.state==='live'?`<div class="replies791">${posts.filter(x=>x.parent===p.id).reverse().map(x=>card(x)).join('')}
    <details ${p.solved?'hidden':''}><summary>${t('Comenta','Comentar')}</summary><form data-act="create" data-parent="${p.id}"><label>${t('Comentari','Comentario')}<textarea name="body" maxlength="500" required></textarea></label><button>${t('Envia','Enviar')}</button></form></details></div>`:'')
   if(tab79!=='news')html+='<div class="feed80"><strong>'+labels[tab79]+' · '+entries.length+'</strong>'+button('refresh','↻ '+t('Actualitza','Actualizar'))+'</div>'
   html+=entries.map(thread).join('')
   if(!entries.length)html+='<p class="empty80">'+(tab79==='neighbor'?t('Encara no hi ha anuncis. Comparteix una troballa, demana ajuda o busca un animal perdut.','Aún no hay anuncios. Comparte un hallazgo, pide ayuda o busca una mascota perdida.'):tab79==='shop'?t('Encara no hi ha propostes.','Todavía no hay propuestas.'):t('Encara no hi ha comunicats destacats.','Aún no hay comunicados destacados.'))+'</p>'
  }
 }
 if(tab79==='neighbor'||tab79==='profile')html+='<footer class="extra80">'+button('youth','Espai Jove')+button('local',t('Esborranys locals','Borradores locales'))+'</footer>'
 if(typeof google81!=='undefined'&&(tab79==='profile'||me?.blocked))html+=button('logout',t('Tanca la sessió','Cerrar sesión'))
 panel79.innerHTML=html
 const chats=panel79.querySelector("#chats95")
 if(chats)loadChats95(chats)
 panel79.scrollTop=0
}
async function send79(data){
 if(loading79)return
 loading79=true
 try{
  await request79(data)
  if(['approve','hide','editShop103','publishShop103','delete','block'].includes(data.action)||data.kind==='shop')await refreshShops103()
  if(['localImage','moderate82','withdraw82'].includes(data.action)){places82=null;render()}
  if(data.action==='erase')save63('sync791',false)
  if(data.action==='profile'){tab79='profile';if('zone' in data){prefs.zone=data.zone||defaults.zone;save63('vidPrefs',prefs)};if(page==='home')render()}
  if(data.action==='activate')tab79='admin'
  if(data.action==='suggest82')choice85={kind:'mine'}
  await open79()
  const msg=document.querySelector('#feedback79')
  if(msg)msg.textContent=data.action==='suggest82'?tr79('Enviat a revisió','Enviado a revisión'):tr79('Canvis desats','Cambios guardados')
 }catch(err){
  const msg=document.querySelector('#feedback79')
  if(msg)msg.textContent=err.message==='429'?tr79('Límit de publicacions assolit','Límite de publicaciones alcanzado'):tr79('No s’ha pogut completar l’acció.','No se ha podido completar la acción.')
 }finally{loading79=false}
}
panel79.onsubmit=async event=>{
 if(event.target.dataset.act==='waste91'){event.preventDefault();return submitWaste91(event.target)}
 event.preventDefault()
 const form=event.target
 const fields=new FormData(form)
 if(['editShop103','publishShop103'].includes(form.dataset.act)){
  return send79({...Object.fromEntries(fields),action:form.dataset.act,id:Number(form.dataset.entry)})
 }
 if(form.dataset.act==='moderate82'){
  const decision=event.submitter?.value
  if(decision==='publish'&&!fields.get('slot'))return form.querySelector('select').focus()
  if(!decision||!await ask101(tr79('Confirmes la revisió?','¿Confirmas la revisión?')))return
  return send79({action:'moderate82',id:Number(form.dataset.entry),decision,slot:fields.get('slot')})
 }
 if(form.dataset.act==='suggest82'){
  if(form.busy||form.photoError)return
  if(fields.get('kind82')==='image'&&!form.photos?.length)return alert(tr79('Tria una foto','Elige una foto'))
  if(form.photos?.length&&(!fields.get('credit').trim()||!fields.get('rights')))return alert(tr79('Cal autoria i autorització','Faltan autor y autorización'))
 }
 if(form.dataset.act==='localImage'&&(!await ask101(tr79('Confirmes el canvi de foto?','¿Confirmas el cambio de foto?'))))return
 if(form.dataset.act==='topics')return send79({action:'topics',topics:fields.getAll('topic')})
 fields.delete('images');fields.delete('camera')
 if(form.busy||form.photoError)return
 send79({...Object.fromEntries(fields),photos:form.photos||[],kind:tab79,parent:Number(form.dataset.parent)||null,action:form.dataset.act})
}
panel79.onclick=async event=>{
 const target=event.target.closest('button[data-act]')
 if(!target)return
 const {act,id}=target.dataset
 if(act==='stats84')return dashboard84()
 if(act==='thread'){panel79.close();return viewThread83(Number(id))}
 if(act==='participa'){panel79.close();return go('participa')}
 if(act==='withdraw82')return await ask101(tr79('Vols retirar la proposta?','¿Retirar la propuesta?'))&&send79({action:act,id:Number(id)})
 if(act==='myAlerts'){panel79.close();return inbox80()}
 if(act==='myGames'||act==='myBoard'){
  panel79.close();go('daily')
  return act==='myGames'?play791.history():play791.board()
 }
 if(act==='logout'&&typeof google81!=='undefined')return google81.logout()
 if(act==="push")return toggle80(target)
 if(act==='zoom'){target.classList.toggle('zoom80');return}
 if(act==='edit'){
  const body=prompt(tr79('Edita el text','Editar texto'),state79.posts.find(p=>p.id===Number(id)).body)
  if(body?.trim())return send79({action:'edit',id:Number(id),body})
  return
 }
 if(act==='youth'){panel79.close();go('youth');return}
 if(act==='local'){panel79.close();go('community',true);return}
 if(act==='close')return panel79.close()
 if(act==='refresh')return open79()
 if(act==='tab'){if(id==='neighbor'){panel79.close();return go('community')}tab79=id;return draw79()}
 if(['erase','delete','block','report','hide','solve'].includes(act)&&!await ask101(tr79('Confirmes aquesta acció?','¿Confirmas esta acción?')))return
 if(['allow','block'].includes(act))return send79({action:'block',blocked:act==='block',id})
 send79({action:act,id:Number(id)})
}
let avatarLoaded82=false
async function poll79(){
 if(document.hidden||panel79.open||(!location.host.endsWith('.chatgpt.site')&&typeof google81==='undefined'))return
 try{const r=await fetch('./api/community?badge=1'+(avatarLoaded82?'':'&avatar=1'),{cache:'no-store'});if(r.ok){const data=await r.json();if(!panel79.open)avatar82(data.avatar,data.alias);unread83(data.unread)}else if(r.status===401){unread83(0);avatar82(null)}}catch{}
}
poll79()
setInterval(poll79,60000)
document.addEventListener('visibilitychange',poll79)

if(fromPages79){
 panel79.addEventListener('close',()=>location.replace('https://lolo0711.github.io/vidreres_a_ma/?local=1'),{once:true})
 open79()
}
if(new URLSearchParams(location.search).has('avisos')){
 tab79='news'
 open79()
}

// Full-page neighbourhood feed. Only the server decides membership and visibility.
const filters83={category:'',zone:'',active:false,old:false}
function viewThread83(id){
 const url=new URL(location.href)
 url.search='';url.hash='community'
 if(id)url.searchParams.set('anunci',id)
 history.pushState({page:'community',depth:(history.state?.depth||0)+1},'',url)
 page='community';render();resetScroll20()
}
function threadId83(){return Number(new URLSearchParams(location.search).get('anunci'))||0}
function feed83(main){
 const t=tr79,e=safe79,id=threadId83()
 const host=document.createElement('section')
 host.id='veins83'
 main.replaceChildren(host)
 const btn=(act,text,n='')=>`<button type="button" data-act="${act}" data-id="${n}">${text}</button>`
 const heading=`<div class="top83"><h2>${t('Tauler veïnal','Tablón vecinal')}</h2>${btn('refresh','↻ '+t('Actualitza','Actualizar'))}</div>`
 let posts=[],me,busy=false
 const feedback=text=>{const el=host.querySelector('[role=status]');if(el){el.textContent=text;el.scrollIntoView({block:'nearest'})}}
 async function load(focus=0){
  document.querySelector('#items91')?.append(...host.querySelectorAll('[data-item]'))
  delete host.dataset.loadError
  host.innerHTML=heading+loading87()
  try{
   const r=await fetch('./api/community'+(id?'?anunci='+id:filter90==='announcements'?'?active=1':''),{cache:'no-store'})
   if(!r.ok)throw Error(String(r.status))
   const data=await r.json()
   if(!host.isConnected)return
   if(!data.me||data.me.blocked)throw Error('401')
   me=data.me;posts=data.posts.filter(p=>p.state==='live'&&['neighbor','news'].includes(p.kind))
   state79=data;badge79()
   host.innerHTML=heading+`<div role="status"></div>`+(id?btn('all','← '+t('Tots els anuncis','Todos los anuncios')):`
    <details class="composer80"><summary>＋ ${t('Publica un anunci','Publicar anuncio')}</summary>
    <form data-act="create">${picker80(true)}<label>${t('Títol','Título')}<input name="title" maxlength="90" required></label>
    <label>${t('Missatge','Mensaje')}<textarea name="body" rows="3" maxlength="1000" required></textarea></label>
    <button class="primary">Publicar</button></form></details>
    <div class="filters83">
     <select name="type83" aria-label="${t('Tipologia','Tipología')}"><option value="">${t('Tots els tipus','Todos los tipos')}</option>${Object.keys(categories80).map(k=>`<option value="${k}">${category80(k)}</option>`).join('')}<option value="news">${t('Destacats','Destacados')}</option></select>
     <select name="area83" aria-label="Zona"><option value="">${t('Totes les zones','Todas las zonas')}</option>${zones.slice(1).map(z=>`<option value="${e(z)}">${e(z)}</option>`).join('')}</select>
     <label><input type="checkbox" name="active83"> ${t('Sense resoldre','Sin resolver')}</label>
     <select name="sort83" aria-label="${t('Ordre','Orden')}"><option value="0">${t('Més recents','Más recientes')}</option><option value="1">${t('Més antics','Más antiguos')}</option></select>
    </div>`)+`<div id="list83"></div><div class="top83">${btn('youth','Espai Jove')}${btn('local',t('Esborranys locals','Borradores locales'))}</div>`
   if(!id){
    for(const [name,key] of [['type83','category'],['area83','zone'],['active83','active'],['sort83','old']]){
     const field=host.querySelector('[name='+name+']')
     if(key==='active')field.checked=filters83[key]
     else field.value=key==='old'?Number(filters83.old):filters83[key]
     field.onchange=()=>{filters83[key]=key==='active'?field.checked:key==='old'?field.value==='1':field.value;draw()}
    }
   }
   draw()
   if(focus)host.querySelector('#post83-'+focus)?.scrollIntoView({block:'center'})
  }catch(err){
   const auth=['401','403'].includes(err.message)||pages79
   host.dataset.loadError=auth?'auth':'network'
   host.innerHTML=heading+'<p>'+(auth?t('Entra amb el teu perfil per llegir, publicar i respondre anuncis.','Entra con tu perfil para leer, publicar y responder anuncios.'):t('No s’han pogut carregar els anuncis.','No se han podido cargar los anuncios.'))+'</p>'+(auth?btn('login',t('Obre el perfil','Abrir perfil')):btn('refresh',t('Torna-ho a provar','Reintentar')))
  }
 }
 function author(p){
  const date=new Date(p.created).toLocaleString(prefs.lang==='es'?'es-ES':'ca-ES',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZone:'Europe/Madrid'})
  const edit=p.mine&&!p.solved&&p.kind==='neighbor'
  return `<div class="author83">${p.face?`<img alt="" src="data:image/webp;base64,${p.face}">`:zone87('',p.alias)}
   <div><strong>${e(p.alias)}</strong><small>${e(p.zone||'')} · ${e(date)}</small></div>
   <details class="more83"><summary aria-label="${t('Opcions','Opciones')}">•••</summary><div>
   ${edit?btn('edit',t('Edita','Editar'),p.id)+(!p.parent?btn('solve',t('Resol','Resolver'),p.id):''):''}
   ${p.mine?btn('delete',t('Elimina','Eliminar'),p.id):btn('report',t('Denuncia','Denunciar'),p.id)}
   ${me.admin?btn('hide',t('Amaga','Ocultar'),p.id):''}</div></details></div>`
 }
 function card(p){
  const replies=posts.filter(r=>r.parent===p.id).reverse()
  return `<article data-created="${Number(p.created)}" id="post83-${p.id}" class="post83 ${p.kind==='news'?'featured83':''}">${author(p)}
   <span class="tag83">${p.kind==='news'?t('★ Destacat','★ Destacado'):category80(p.category)}</span>
   ${p.solved?'<strong class="solved83">'+t('Resolt','Resuelto')+'</strong>':''}
   <h3>${e(p.title)}</h3><p>${e(p.body)}</p>
   <div class="photos83">${Array.from({length:p.pictures||0},(_,i)=>`<button class="pic80" data-act="zoom"><img loading="lazy" alt="${e(p.title)} ${i+1}" src="./api/community?photo=${p.id}&slot=${i}"></button>`).join('')}</div>
   <div class="top83">${btn('thread',filter90==='announcements'&&!id?t('Veure publicació','Ver publicación'):replies.length+' '+(replies.length===1?t('resposta','respuesta'):t('respostes','respuestas')),p.id)}
    <a target="_blank" rel="noopener noreferrer" href="https://wa.me/?text=${encodeURIComponent('Vidreres a mà · '+location.origin+location.pathname+'?anunci='+p.id)}">${t('Comparteix','Compartir')} <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 13 13 3M4 3h9v9"/></svg></a></div>
   <div class="replies791" ${filter90==='announcements'&&!id?'hidden':''}>${replies.map(r=>`<article id="post83-${r.id}">${author(r)}<p>${e(r.body)}</p></article>`).join('')}
   ${p.solved?'':`<form data-act="create" data-parent="${p.id}"><textarea aria-label="${t('Resposta','Respuesta')}" placeholder="${t('Escriu una resposta…','Escribe una respuesta…')}" name="body" rows="2" required maxlength="500"></textarea><button>${t('Envia','Enviar')}</button></form>`}</div></article>`
 }
 function draw(){
  const f=filter90==='neighbor'?filters83:{active:filter90==='announcements'}
  const roots=posts.filter(p=>!p.parent&&(id?p.id===id:(!f.category||f.category===(p.kind==='news'?'news':p.category))&&(!f.zone||p.zone===f.zone)&&(!f.active||(!p.solved&&p.kind==='neighbor'))))
  roots.sort((a,b)=>Number(b.kind==='news')-Number(a.kind==='news')||(f.old?a.id-b.id:b.id-a.id))
  document.querySelector('#items91')?.append(...host.querySelectorAll('[data-item]'))
  host.querySelector('#list83').innerHTML=roots.map(card).join('')||'<p>'+ (id?t('Anunci no disponible.','Anuncio no disponible.'):t('No hi ha anuncis amb aquests filtres.','No hay anuncios con estos filtros.'))+'</p>'
  mergeFeed91()
 }
 async function send(data,focus){
  if(busy)return
  busy=true
  try{
   await request79(data)
   if(!host.isConnected)return
   if(data.action==='create'&&!data.parent)Object.assign(filters83,{category:'',zone:'',old:false,active:false})
   await load(focus)
   if(data.action==='report')feedback(t('Denúncia enviada','Denuncia enviada'))
  }catch(err){feedback(err.message==='429'?t('Límit assolit. Torna-ho a provar més tard.','Límite alcanzado. Inténtalo más tarde.'):t('No s’ha pogut desar. Comprova la sessió i la connexió.','No se pudo guardar. Comprueba la sesión y la conexión.'))}
  finally{busy=false}
 }
 host.onsubmit=event=>{
  if(event.target.dataset.op)return
  event.preventDefault()
  const form=event.target
  if(form.busy||form.photoError)return
  const parent=Number(form.dataset.parent)||null
  send({action:'create',kind:'neighbor',parent,category:form.elements.category?.value,title:form.elements.title?.value,body:form.elements.body.value,photos:form.photos||[]},parent)
 }
 host.onclick=async event=>{
  const button=event.target.closest('button[data-act]')
  if(!button||busy)return
  const action=button.dataset.act,n=Number(button.dataset.id)
  if(action==='refresh'){if(host.dataset.loadError&&button.parentNode===host&&host.closest('#social90'))refresh90();return load()}
  if(action==='all')return viewThread83(0)
  if(action==='thread')return id===n?host.querySelector('.replies791 textarea')?.focus():viewThread83(n)
  if(action==='login'){tab79='profile';return open79()}
  if(action==='local')return go('community',true)
  if(action==='youth')return go('youth')
  if(action==='zoom'){button.classList.toggle('zoom80');return}
  const post=posts.find(p=>p.id===n)
  if(!post)return
  if(action==='edit'){
   const body=prompt(t('Edita el text','Editar texto'),post.body)
   if(body?.trim())send({action,id:n,body},n)
   return
  }
  if(await ask101(button.textContent+'?'))send({action,id:n},post.parent||n)
 }
 load()
}
panel79.addEventListener('close',()=>{if(page==='community'&&!panel79.open)render()})
if(threadId83())go('community')

// Optional, per device. No screen names outside the fixed list accepted by the API.
const statsSections84='home news agenda waste shops phones neighbors weather health transport groups elections politics festes routes figures restaurants daily community participa discover settings more senior schools jobs sports charging mobility market library history youth meetups carpool'.split(' ')
function track84(){
 let last='',start=0,active=Date.now(),view=0
 const enabled=()=>prefs.measure84===true&&document.querySelector('#session83')?.textContent
 function emit(section,views,seconds){
  if(!enabled()||(!views&&!seconds))return
  fetch('./api/community',{method:'POST',keepalive:true,headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'usage84',section,views,seconds})}).catch(()=>{})
 }
 function tick(force=false){
  const now=Date.now()
  const next=enabled()&&!document.hidden&&!document.querySelector('dialog[open]')&&now-active<90000&&statsSections84.includes(page)?page:''
  if(last&&(force||next!==last||now-start>=30000)){
   emit(last,view,Math.max(0,Math.min(60,Math.round((Math.min(now,active+90000)-start)/1000))))
   start=now;view=0
  }
  if(last!==next){last=next;start=now;view=1}
 }
 for(const name of ['pointerdown','keydown','scroll'])document.addEventListener(name,()=>{active=Date.now()},{passive:true,capture:true})
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)active=Date.now();tick(true)})
 window.addEventListener('pagehide',()=>tick(true))
 document.addEventListener('click',e=>{
  const a=e.target.closest('.contact79 .links79 a')
  if(a)emit(a.protocol==='tel:'?'shopCall':a.hostname==='wa.me'?'shopWA':a.textContent==='Mapa'?'shopMap':'shopWeb',1,0)
 })
 new MutationObserver(()=>tick()).observe(document.body,{attributes:true,subtree:true,attributeFilter:['data-page','open']})
 setInterval(()=>tick(),2000)
 return ()=>{if(!prefs.measure84)request79({action:'usage84',optOut:true}).catch(()=>{});tick()}
}
const toggleStats84=track84()
async function dashboard84(range={days:7}){
 if(!state79.me?.admin)return
 const t=tr79,e=safe79
 panel79.innerHTML=`<div class="top79"><strong>${t('Estadístiques','Estadísticas')}</strong><button data-act="close">× ${t('Tanca','Cerrar')}</button></div><button data-act="tab" data-id="admin">← ${t('Gestió','Gestión')}</button><div class="dash84">${loading87()}</div>`
 panel79.scrollTop=0
 const host=panel79.querySelector('.dash84')
 try{
  const {summary:s,votes:v,usage,zones,games,trend,comments=[],from,to,today}=await request79({action:'stats84',...range})
  if(!host.isConnected||!panel79.open)return
  const empty=`<p>${t('Sense dades en aquest període','Sin datos en este periodo')}</p>`
  const metric=(label,value)=>`<div><b>${value}</b>${label}</div>`
  const row=(label,value,fraction)=>`<div class="line84"><span>${e(label)}</span><strong>${e(value)}</strong></div>${fraction===undefined?'':`<div class="bar84"><div style="width:${fraction*100}%"></div></div>`}`
  const labels={home:t('Inici','Inicio'),community:t('Tauler veïnal','Tablón vecinal'),discover:t('Explora','Explorar'),settings:t('Configuració','Configuración'),daily:t('Entreteniment','Entretenimiento'),participa:'Participa',shopCall:t('Telèfon','Teléfono'),shopWA:'WhatsApp',shopWeb:t('Web i correu','Web y correo'),shopMap:'Mapa'}
  const screens=usage.filter(x=>!/^shop[A-Z]/.test(x.section)),links=usage.filter(x=>!screens.includes(x))
  const time=n=>Math.floor(n/60)+' min '+n%60+' s'
  const names=['Trivial',t('On és?','¿Dónde está?'),'Sudoku',t('Sopa de lletres','Sopa de letras'),t('Memòria','Memoria'),t('Trencaclosques','Puzle'),t('Paraula del dia','Palabra del día'),'Ranxer']
  const peak=Math.max(1,...trend.map(x=>x.views))
  host.innerHTML=`
  <h3>${t('Ara mateix','Ahora mismo')}</h3>
  <div class="metrics84">${metric(t('Perfils','Perfiles'),s.registered)+metric(t('Comptes amb sessió','Cuentas con sesión'),s.sessions)+metric(t('Actius · 5 min','Activos · 5 min'),s.recent)}</div>
  <small>${t('Una sessió dura fins a 7 dies. Activitat recent només amb mesura opcional.','Una sesión dura hasta 7 días. Actividad reciente solo con medición opcional.')}</small>
  <div class="period84">${[1,7,30,365].map(d=>`<button data-period="${d}" aria-pressed="${range.days===d}">${d===1?t('Avui','Hoy'):d+' d'}</button>`).join('')}</div>
  <details><summary>${from} — ${to}</summary><form><label>${t('Des de','Desde')}<input type="date" name="from" required value="${from}" max="${today}"></label><label>${t('Fins a','Hasta')}<input type="date" name="to" required value="${to}" max="${today}"></label><button>${t('Aplica','Aplicar')}</button></form></details>
  <h3>${t('Com valores la beta?','¿Cómo valoras la beta?')} · ${v.n}</h3>
  ${v.n?Object.entries(categories84()).sort(([a],[b])=>v[a]-v[b]).map(([k,label])=>row(label,v[k]+' / 5',v[k]/5)+`<small>${t('Amb 1 o 2 estrelles','Con 1 o 2 estrellas')} · ${v[k+'Low']}</small>`).join(''):empty}
  ${comments.length?`<details class="feedback85"><summary>${t('Últims comentaris','Últimos comentarios')} · ${comments.length}</summary>${comments.map(x=>'<p>'+e(x.feedback)+'</p>').join('')}</details>`:''}
  <h3>${t('Participació','Participación')}</h3>
  <div class="metrics84">${metric(t('Altes','Altas'),s.joined)+metric(t('Anuncis','Anuncios'),s.posts)+metric(t('Respostes','Respuestas'),s.replies)}</div>
  <h3>${t('Ús per pantalla','Uso por pantalla')}</h3>
  <small>${t('Visites i temps visible estimat amb consentiment. Pausa després de 90 s sense interacció.','Visitas y tiempo visible estimado con consentimiento. Pausa tras 90 s sin interacción.')}</small>
  ${screens.map(x=>row(labels[x.section]||sections.find(y=>y[0]===x.section)?.[prefs.lang==='es'?3:2]||x.section,x.views+' · '+time(x.seconds),x.seconds/Math.max(1,screens[0].seconds))+`<small>${x.views?'Ø '+time(Math.round(x.seconds/x.views)):''}</small>`).join('')||empty}
  ${trend.length?'<h4>'+t('Visites per dia amb activitat','Visitas por día con actividad')+'</h4><div class="trend84">'+trend.map(x=>row(x.day,x.views,x.views/peak)).join('')+'</div>':''}
  <h3>${t('Clics de contacte','Clics de contacto')}</h3>${links.map(x=>row(labels[x.section],x.views)).join('')||empty}
  <h3>${t('Jugadors','Jugadores')} · ${s.players}</h3><small>${t('Rondes acabades / iniciades al servidor','Rondas terminadas / iniciadas en el servidor')}</small>
  ${games.map(x=>row(names[x.g],x.finished+' / '+x.started,x.finished/x.started)).join('')||empty}
  <h3>${t('Perfils per zona · actual','Perfiles por zona · actual')}</h3><small>${t('Només zones compartides','Solo zonas compartidas')}</small>
  ${zones.map(x=>row(x.zone,x.members)).join('')||empty}
  <button data-period-refresh>↻ ${t('Actualitza','Actualizar')}</button>`
  host.querySelectorAll('[data-period]').forEach(b=>b.onclick=()=>dashboard84({days:Number(b.dataset.period)}))
  host.querySelector('[data-period-refresh]').onclick=()=>dashboard84(range)
  host.querySelector('form').onsubmit=event=>{
   event.preventDefault()
   event.stopPropagation()
   const {from,to}=event.target.elements
   if(from.value>to.value||to.valueAsNumber-from.valueAsNumber>=366*86400000)return alert(t('Tria un interval de fins a 366 dies','Elige un intervalo de hasta 366 días'))
   dashboard84({from:from.value,to:to.value})
  }
 }catch(err){host.textContent=err.message==='403'?t('Accés restringit','Acceso restringido'):t('No s’han pogut carregar les dades','No se pudieron cargar los datos')}
}
panel79.addEventListener('close',()=>panel79.querySelector('.dash84')?.remove())
