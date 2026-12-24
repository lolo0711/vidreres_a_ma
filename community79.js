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
  <a class="club79" href="https://vidreres-pilot.lolo-claro.workers.dev/?espai=1" rel="noreferrer">${tr79('Entra a l’espai veïnal','Entrar al espacio vecinal')} →</a>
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
 const labels={neighbor:t('Anuncis','Anuncios'),shop:t('Comerços','Comercios'),news:t('Avisos','Avisos'),profile:t('Perfil','Perfil'),admin:t('Gestió','Gestión')}
 const button=(act,label,id='')=>`<button type="button" data-act="${act}" data-id="${e(id)}">${label}</button>`
 const tabs=['neighbor','shop','news','profile',...(me?.admin?['admin']:[])]
 if(!me||!tabs.includes(tab79))tab79='profile'
 const date=n=>new Date(n).toLocaleString(prefs.lang==='es'?'es-ES':'ca-ES',{dateStyle:'short',timeStyle:'short'})
 let html=`<div class="top79"><strong>${labels[tab79]}</strong>${button('close','✕ '+t('Tanca','Cerrar'))}</div>
 <p role="status" id="feedback79"></p>`
 if(me&&!me.blocked&&tab79==='admin')html+=button('tab','← '+labels.profile,'profile')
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
   html+='<h2>⚙ '+labels.admin+'</h2>'+button('tab',t('Publica un avís destacat','Publicar aviso destacado'),'news')+contribute82(true)+admin82()
   html+='<p>'+t('Membres actius','Miembros activos')+' · '+people.filter(u=>!u.blocked).length+' · '+t('Denúncies','Denuncias')+' · '+review.reduce((n,p)=>n+p.flags,0)+'</p>'
   html+='<h2>'+t('Moderació','Moderación')+' · '+review.length+'</h2>'+['shop','other'].map(k=>{
    const group=review.filter(p=>(p.kind==='shop'&&!p.parent&&!p.flags)===(k==='shop'))
    return '<h3>'+(k==='shop'?t('Comerços pendents','Comercios pendientes'):t('Denúncies i altres revisions','Denuncias y otras revisiones'))+' · '+group.length+'</h3>'+group.map(p=>card(p,true)).join('')
   }).join('')+'<h3>'+t('Membres','Miembros')+'</h3>'+
    people.map(u=>`<article>${e(u.alias)} · ${e(u.id.slice(0,6))} ${button(u.blocked?'allow':'block',u.blocked?t('Reactiva','Reactivar'):t('Suspèn','Suspender'),u.id)}</article>`).join('')
  }else{
   if(tab79==='news'){
    const pending=notices.filter(n=>!n.seen).length
    html+=`<section class="personal83"><div class="feed80"><strong>${t('Activitat personal','Actividad personal')}</strong>
      ${button('refresh',t('Actualitza','Actualizar'))}</div>
      <div class="status83"><span>${pending?pending+' '+t('sense llegir','sin leer'):t('Tot al dia','Todo al día')}</span>
      ${pending?button('read',t('Marca-ho tot com a llegit','Marcar todo como leído'),notices[0].id):''}</div>`
    html+=notices.map(n=>{
     const title=posts.find(p=>p.id===n.thread83&&p.state==='live')?.title
     const message=topic80()[n.message]|| (n.message==='review'?t('Publicació pendent de revisió','Publicación pendiente de revisión'):n.message==='live'?t('Nova publicació aprovada','Nueva publicación aprobada'):t('Publicació retirada','Publicación retirada'))
     return `<div class="notice83 ${n.seen?'':'new83'}"><strong>${message}</strong>
       ${title?'<div>'+e(title)+'</div>':''}<div class="status83"><small>${date(n.created)}</small>
       ${n.thread83?button('thread',t('Veure el fil','Ver hilo')+' ›',n.thread83):''}</div></div>`
    }).join('')
    html+='</section><h3 class="bulletins83">'+t('Comunicats destacats','Comunicados destacados')+'</h3>'
   }
   if(tab79==='shop')html+='<p class="hint80">'+t('Proposa un negoci que falta al directori. Les propostes es revisen abans de publicar-se.','Propón un negocio que falte en el directorio. Las propuestas se revisan antes de publicarse.')+'</p>'
   if(tab79!=='news'||me.admin)html+=`<details class="composer80"><summary>${tab79==='shop'?t('Proposa un comerç','Proponer comercio'):tab79==='news'?t('Publica un avís','Publicar aviso'):t('Publica un anunci','Publicar anuncio')}</summary>
    <form data-act="create">${picker80(tab79==='neighbor')}<label>${tab79==='shop'?t('Nom comercial','Nombre comercial'):t('Títol','Título')}<input name="title" maxlength="90" required></label>
    <label>${tab79==='shop'?t('Adreça, horari i contacte públic','Dirección, horario y contacto público'):t('Missatge','Mensaje')}<textarea name="body" rows="3" maxlength="1000" required></textarea></label>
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
 panel79.scrollTop=0
}
async function send79(data){
 if(loading79)return
 loading79=true
 try{
  await request79(data)
  if(['localImage','moderate82','withdraw82'].includes(data.action)){places82=null;render()}
  if(data.action==='erase')save63('sync791',false)
  if(data.action==='profile')tab79='profile'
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
 event.preventDefault()
 const form=event.target
 const fields=new FormData(form)
 if(form.dataset.act==='moderate82'){
  const decision=event.submitter?.value
  if(decision==='publish'&&!fields.get('slot'))return form.querySelector('select').focus()
  if(!decision||!confirm(tr79('Confirmes la revisió?','¿Confirmas la revisión?')))return
  return send79({action:'moderate82',id:Number(form.dataset.entry),decision,slot:fields.get('slot')})
 }
 if(form.dataset.act==='suggest82'){
  if(form.busy||form.photoError)return
  if(fields.get('kind82')==='image'&&!form.photos?.length)return alert(tr79('Tria una foto','Elige una foto'))
  if(form.photos?.length&&(!fields.get('credit').trim()||!fields.get('rights')))return alert(tr79('Cal autoria i autorització','Faltan autor y autorización'))
 }
 if(form.dataset.act==='localImage'&&(!confirm(tr79('Confirmes el canvi de foto?','¿Confirmas el cambio de foto?'))))return
 if(form.dataset.act==='topics')return send79({action:'topics',topics:fields.getAll('topic')})
 fields.delete('images');fields.delete('camera')
 if(form.busy||form.photoError)return
 send79({...Object.fromEntries(fields),photos:form.photos||[],kind:tab79,parent:Number(form.dataset.parent)||null,action:form.dataset.act})
}
panel79.onclick=event=>{
 const target=event.target.closest('button[data-act]')
 if(!target)return
 const {act,id}=target.dataset
 if(act==='thread'){panel79.close();return viewThread83(Number(id))}
 if(act==='participa'){panel79.close();return go('participa')}
 if(act==='withdraw82')return confirm(tr79('Vols retirar la proposta?','¿Retirar la propuesta?'))&&send79({action:act,id:Number(id)})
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
 if(['erase','delete','block','report','hide','solve'].includes(act)&&!confirm(tr79('Confirmes aquesta acció?','¿Confirmas esta acción?')))return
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
  host.innerHTML=heading+loading87()
  try{
   const r=await fetch('./api/community'+(id?'?anunci='+id:''),{cache:'no-store'})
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
   host.innerHTML=heading+'<p>'+(auth?t('Entra amb el teu perfil per llegir, publicar i respondre anuncis.','Entra con tu perfil para leer, publicar y responder anuncios.'):t('No s’han pogut carregar els anuncis.','No se han podido cargar los anuncios.'))+'</p>'+(auth?btn('login',t('Obre el perfil','Abrir perfil')):btn('refresh',t('Torna-ho a provar','Reintentar')))
  }
 }
 function author(p){
  const date=new Date(p.created).toLocaleString(prefs.lang==='es'?'es-ES':'ca-ES',{dateStyle:'short',timeStyle:'short'})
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
  return `<article id="post83-${p.id}" class="post83 ${p.kind==='news'?'featured83':''}">${author(p)}
   <span class="tag83">${p.kind==='news'?t('★ Destacat','★ Destacado'):category80(p.category)}</span>
   ${p.solved?'<strong class="solved83">'+t('Resolt','Resuelto')+'</strong>':''}
   <h3>${e(p.title)}</h3><p>${e(p.body)}</p>
   <div class="photos83">${Array.from({length:p.pictures||0},(_,i)=>`<button class="pic80" data-act="zoom"><img loading="lazy" alt="${e(p.title)} ${i+1}" src="./api/community?photo=${p.id}&slot=${i}"></button>`).join('')}</div>
   <div class="top83">${btn('thread',replies.length+' '+(replies.length===1?t('resposta','respuesta'):t('respostes','respuestas')),p.id)}
    <a target="_blank" rel="noopener noreferrer" href="https://wa.me/?text=${encodeURIComponent('Vidreres a mà · '+location.origin+location.pathname+'?anunci='+p.id)}">${t('Comparteix','Compartir')} <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 13 13 3M4 3h9v9"/></svg></a></div>
   <div class="replies791">${replies.map(r=>`<article id="post83-${r.id}">${author(r)}<p>${e(r.body)}</p></article>`).join('')}
   ${p.solved?'':`<form data-act="create" data-parent="${p.id}"><textarea aria-label="${t('Resposta','Respuesta')}" placeholder="${t('Escriu una resposta…','Escribe una respuesta…')}" name="body" rows="2" required maxlength="500"></textarea><button>${t('Envia','Enviar')}</button></form>`}</div></article>`
 }
 function draw(){
  const f=filters83
  const roots=posts.filter(p=>!p.parent&&(id?p.id===id:(!f.category||f.category===(p.kind==='news'?'news':p.category))&&(!f.zone||p.zone===f.zone)&&(!f.active||(!p.solved&&p.kind==='neighbor'))))
  roots.sort((a,b)=>Number(b.kind==='news')-Number(a.kind==='news')||(f.old?a.id-b.id:b.id-a.id))
  host.querySelector('#list83').innerHTML=roots.map(card).join('')||'<p>'+ (id?t('Anunci no disponible.','Anuncio no disponible.'):t('No hi ha anuncis amb aquests filtres.','No hay anuncios con estos filtros.'))+'</p>'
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
  event.preventDefault()
  const form=event.target
  if(form.busy||form.photoError)return
  const parent=Number(form.dataset.parent)||null
  send({action:'create',kind:'neighbor',parent,category:form.elements.category?.value,title:form.elements.title?.value,body:form.elements.body.value,photos:form.photos||[]},parent)
 }
 host.onclick=event=>{
  const button=event.target.closest('button[data-act]')
  if(!button||busy)return
  const action=button.dataset.act,n=Number(button.dataset.id)
  if(action==='refresh')return load()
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
  if(confirm(button.textContent+'?'))send({action,id:n},post.parent||n)
 }
 load()
}
panel79.addEventListener('close',()=>{if(page==='community'&&!panel79.open)render()})
if(threadId83())go('community')
