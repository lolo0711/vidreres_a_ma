let opening90=false
let shared90=null,filter90='all',draft90,loading90=0
const api90=(op,data={})=>request79({...data,action:'social90',op})
const names90=()=>({
 guard:t('Farmàcies','Farmacias'),waste:t('Porta a porta','Puerta a puerta'),bus:t('Autobusos','Autobuses'),
 sport:t('Equips','Equipos'),charge:t('Recàrrega','Recarga'),agenda:'Agenda',library:'Biblioteca',
 ride:t('Trajectes','Trayectos'),market:t('Mercat veïnal','Mercado vecinal'),meet:t('Trobades','Quedadas'),
 all:t('Tot','Todo'),jobs:t('Feina','Empleo'),gift:t('Regal','Regalo'),sale:t('Venda','Venta'),swap:t('Intercanvi','Intercambio'),wanted:t('Busco','Busco'),
 offer:t('Ofereixo','Ofrezco'),seek:'Busco',available:t('Disponible','Disponible'),reserved:t('Reservat','Reservado'),sold:t('Venut','Vendido'),
 pending:t('En revisió','En revisión'),hidden:t('Retirat','Retirado'),reported:t('Denunciat','Denunciado'),
 books:t('Llibres','Libros'),home:t('Llar','Hogar'),leisure:t('Lleure','Ocio'),other:t('Altres','Otros'),tech:'Tecnologia',youth:t('Joventut','Juventud'),sports:t('Esport','Deporte')
})
const label90=k=>Object.hasOwn(names90(),k)?names90()[k]:esc(k)
const options90=(values,selected)=>values.map(v=>`<option value="${esc(v)}" ${selected===v?'selected':''}>${label90(v)}</option>`).join('')
const live90=k=>shared90?.items.filter(x=>x.current&&x.state==='live'&&x.kind===k&&(k==='market'?x.p.status==='available':k==='ride'?x.joined<x.capacity:true))
const keys90=['meet','market','ride']
function start90(k){
 filter90=k
 if(page==='community')render()
 else {opening90=true;try{go('community')}finally{opening90=false}}
}
async function refresh90(){
 const seq=++loading90,route=page
 let data
 try{data=await api90('list')}catch{}
 if(seq!==loading90||route!==page)return
 shared90=data||null
 if(page==='home'&&!prefs.simple){
  if(data?.cards&&!read63('pending90',false))save63('cards90',data.cards)
  if(cards90().some(x=>x.key==='charge'))loadCharging781().then(updateCharge90)
  const el=document.querySelector('#tiles90')
  if(el&&!document.querySelector('#configure90'))el.innerHTML=tiles90()
  fill90()
 }else if(document.querySelector('#social90'))paint90()
}
const cards90=()=>read63('cards90',[{key:'guard'},{key:'waste'}])
function chargeText90(target){
 return cachedCharging781()?.points.filter(x=>!target||x.id===target).map(x=>esc(x.station+' · '+state781(x)[1])).join('<br>')||'—'
}
function updateCharge90(){
 const el=document.querySelector('#tile-charge')
 if(el)el.innerHTML=chargeText90(cards90().find(x=>x.key==='charge')?.target)
}
setInterval(()=>{
 if(document.hidden||page!=='home')return
 updateCharge90()
 if(document.querySelector('#tile-bus'))fill90()
},60000)
function tiles90(){
 return cards90().map(({key:k,target,stop})=>{
  if(k==='guard')return guardCard()
  if(k==='waste')return wasteTile90()
  const route={bus:'transport',sport:'sports',charge:'charging',ride:'carpool',market:'community'}[k]||k
  let body=''
  if(k==='agenda'){const a=feedItems('agenda').find(x=>x.date>=localDate());if(a)body=esc(a.date+' · '+a.title)}
  if(k==='library')body=libraryHours781()
  if(k==='sport')body=all63().filter(x=>target?x.key===target:teamFav63.has(x.key)).map(x=>esc(x.name+' · '+(matches63(x,'upcoming')[0]?.date||'—'))).join('<br>')
  if(k==='charge')body=chargeText90(target)
  if(keys90.includes(k))body=esc(live90(k)?.[0]?.p.title||'—')
  return `<section class="block781"><strong>${label90(k)}</strong><button class="waste781" id="tile-${k}" onclick="${k==='market'?"start90('market')":"go('"+route+"')"}">${body||'—'}</button></section>`
 }).join('')
}
function summary90(){
 return `<div class="top90"><h2>${t('La comunitat avui','La comunidad hoy')}</h2><button onclick="inbox80()" aria-label="${t('Bústia','Buzón')}">✉ <span id="badge79"></span></button></div><div class="stats90">${keys90.map(k=>`<button onclick="start90('${k}')"><b id="count-${k}">—</b>${k==='market'?t('Anuncis','Anuncios'):label90(k)}</button>`).join('')}</div><div class="links90"><button class="club79" onclick="start90('all')">${t('Espai veïnal','Espacio vecinal')}</button><button onclick="go('shops')">${t('Comerços','Comercios')}</button><button class="invite82" onclick="go('participa')">Participa</button></div>`
}
async function fill90(){
 for(const k of keys90){const el=document.getElementById('count-'+k);if(el)el.textContent=live90(k)?.length??'—'}
 const b=document.querySelector('#tile-bus'),cfg=cards90().find(x=>x.key==='bus')
 if(!b||!cfg)return
 try{
  const {trips}=await timetable89()
  const rows=departures89(trips,localDate(),cfg.stop,false).filter(x=>x.path[0][2].slice(0,5)>=clock78()&&(!cfg.target||x.destination===cfg.target))
  b.textContent=rows.filter((x,i)=>rows.findIndex(y=>y.id===x.id)===i).slice(0,2).map(x=>x.path[0][2].slice(0,5)+' '+x.destination.split(' - ')[0]+(cfg.stop?'':' · '+x.path[0][0].split(' · ')[0])).join(' · ')||t('Sense més sortides avui','Sin más salidas hoy')
 }catch{}
}
async function configure90(){
 draft90=cards90()
 const root=document.querySelector('#editor90')
 root.innerHTML='<section id="configure90" class="block781 ui90"></section>'
 if(!cachedCharging781())loadCharging781()
 let trips=[]
 try{trips=(await timetable89()).trips}catch{}
 function draw(){
  const el=root.firstChild
  if(!el)return
  const stopList=[...new Set(trips.flatMap(x=>x.calls.filter(c=>c[1]).map(c=>c[0])))]
  const targets=stop=>[...new Set(trips.filter(x=>!stop||x.calls.some(c=>c[0]===stop&&c[4])).filter(x=>x.calls.some(c=>c[1]&&c[4])&&x.calls.at(-1)[5]).map(x=>x.calls.at(-1)[0]).filter(v=>!stopList.includes(v)))]
  el.innerHTML=draft90.map(({key:k,target,stop},i)=>{
   const select=(key,values,v,title)=>`<label>${title}<select data-field="${key}" data-index="${i}"><option value="">—</option>${options90(values,v)}</select></label>`
   return `<div class="bar90"><strong>${label90(k)}</strong><button data-move="${i}" ${!i?'disabled':''} aria-label="${t('Pujar','Subir')}">↑</button><button data-remove="${i}" ${draft90.length<=2?'disabled':''} aria-label="${t('Treure','Quitar')}">×</button></div>`+
   (k==='bus'?select('stop',stopList,stop,'Parada')+select('target',targets(stop),target,t('Destí','Destino')):k==='charge'?select('target',cachedCharging781()?.points.map(p=>p.id)||[],target,t('Punt','Punto')):k==='sport'?`<label>${label90(k)}<select onchange="draft90[${i}].target=this.value"><option value="">★ ${t('Preferits','Favoritos')}</option>${all63().map(x=>`<option value="${esc(x.key)}" ${x.key===target?'selected':''}>${esc(x.name)}</option>`).join('')}</select></label>`:'')
  }).join('')+(draft90.length<4?`<select aria-label="${t('Afegir','Añadir')}" id="add90"><option value="">＋ ${t('Afegir','Añadir')}</option>${options90(['guard','waste','bus','sport','charge','agenda','library','ride','market'].filter(k=>!draft90.some(x=>x.key===k)))}</select>`:'')+`<button class="primary" id="save90">${t('Desar','Guardar')}</button><button onclick="render()">${t('Cancel·lar','Cancelar')}</button>`
  el.querySelectorAll('[data-field]').forEach(field=>field.onchange=()=>{
   const card=draft90[+field.dataset.index]
   card[field.dataset.field]=field.value
   if(field.dataset.field==='stop'){card.target='';draw()}
  })
  el.querySelectorAll('[data-move]').forEach(b=>b.onclick=()=>{const i=+b.dataset.move;draft90.splice(i-1,0,...draft90.splice(i,1));draw()})
  el.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{draft90.splice(+b.dataset.remove,1);draw()})
  const add=el.querySelector('#add90')
  if(add)add.onchange=()=>{if(add.value)draft90.push({key:add.value});draw()}
  el.querySelector('#save90').onclick=async()=>{
   save63('cards90',draft90);save63('pending90',true)
   if(shared90)try{await api90('cards',{cards:draft90});save63('pending90',false)}catch{}
   render()
  }
 }
 draw()
}
const adult90=()=>`<label><input name="adult" type="checkbox" required>${t('Soc major de 18 anys','Tengo 18 años o más')}</label>`
function editor90(kind,x){
 const p=x?.p||{},ride=kind==='ride',market=kind==='market'
 const input=(key,title,type='text',extra='required')=>`<label>${title}<input name="${key}" type="${type}" value="${esc(p[key]||'')}" ${extra}></label>`
 const sel=(key,title,values)=>`<label>${title}<select name="${key}">${options90(values,p[key]||(key==='zone'?prefs.zone:''))}</select></label>`
 const hour=(name,title,req=true)=>input(name,title,'text',(req?'required ':'')+'placeholder="HH:MM" maxlength="5" pattern="([01][0-9]|2[0-3]):[0-5][0-9]"')
 return `<form data-op="save" data-kind="${kind}" data-id="${x?.id||''}">
 <h3>${label90(kind)}</h3><small>${t('Revisió prèvia. Sense telèfons, adreces ni imatges de persones.','Revisión previa. Sin teléfonos, domicilios ni imágenes de personas.')}</small>
 ${ride?sel('mode',t('Places','Plazas'),['offer','seek'])+input('origin',t('Origen públic','Origen público')):''}
 ${input('title',ride?t('Destí','Destino'):t('Títol','Título'))}
 ${sel('zone','Zona',zones.slice(1))}
 <label>${ride?t('Motiu','Motivo'):t('Descripció','Descripción')}<textarea name="body" maxlength="600" required>${esc(p.body||'')}</textarea></label>
 ${market?sel('mode',t('Tipus','Tipo'),['sale','gift','swap','wanted'])+sel('category',t('Categoria','Categoría'),['home','books','tech','sports','other'])+sel('status',t('Estat','Estado'),['available','reserved','sold'])+`<label>${t('Fins a 3 fotos · substitueixen les anteriors','Hasta 3 fotos · sustituyen las anteriores')}<input type="file" accept="image/jpeg,image/png,image/webp" multiple onchange="images80(this)"></label><div class="preview80"></div>`:
 (ride?'':sel('category',t('Activitat','Actividad'),['youth','sports','leisure']))+input('date',t('Data','Fecha'),'date')+hour('time',t('Hora · 24 h','Hora · 24 h'))+sel('point',t('Punt públic','Punto público'),['Ajuntament','Biblioteca','Pavelló','Centre Cívic','Mercadona'])+
 `<label>${t('Places','Plazas')}<input type="number" name="capacity" required min="1" max="${ride?8:100}" value="${x?.capacity||1}"></label>`+
 (ride?hour('back',t('Tornada','Vuelta'),false)+`<details ${p.days?.length?'open':''}><summary>${t('Repetir · reserva per a tota la sèrie','Repetir · reserva para toda la serie')}</summary>${[1,2,3,4,5,6,0].map(n=>`<label><input type="checkbox" name="days" value="${n}" ${p.days?.includes(String(n))?'checked':''}>${t('dg dl dt dc dj dv ds','do lu ma mi ju vi sá').split(' ')[n]}</label>`).join('')}${input('until',t('Fins','Hasta'),'date','')}</details>`:'')}
 ${kind==='meet'?'':input('price',market?t('Preu de venda €','Precio de venta €'):t('Aportació €','Aportación €'),'number','min="0" step="0.01"')}
 ${adult90()}<div class="bar90"><button class="primary">${t('Desar','Guardar')}</button><button type="button" onclick="paint90()">${t('Tancar','Cerrar')}</button></div><output></output></form>`
}
function item90(x){
 const {id,kind:k,p,mine,state,current}=x,ride=k==='ride',market=k==='market',active=current&&state==='live'
 const button=(op,title,peer='')=>`<button ${op==='star'?'aria-label="'+t('Preferit','Favorito')+'" aria-pressed="'+favorite+'"':''} data-op="${op}" data-id="${id}" data-peer="${esc(peer)}">${title}</button>`
 const fresh=!mine&&x.updated>last90
 const date=new Date(x.created).toLocaleDateString('ca')
 const favorite=read63('stars90-'+shared90.scope,[]).includes(id)
 const chat=market?shared90.messages.filter(m=>m.item===id):[]
 const peers=mine?[...new Set(chat.map(m=>m.peer))]:['']
 const info=`<p>${esc(p.body)}</p>`+(market?'':`<p>${esc(p.point)} · ${x.joined}/${x.capacity} · ${x.capacity-x.joined} ${t('lliures','libres')}</p>`)
 return `<article data-item="${id}" data-mode="${esc(p.mode)}" data-cat="${esc(p.category)}" data-mine="${+!!mine}" data-star="${+favorite}" class="${fresh?'fresh90':''}">
 ${market?(p.images?`<div data-pics="${id}"></div>`:'<div class="placeholder90">♧</div>'):''}
 <small>${fresh?t('Nou','Nuevo')+' · ':''}${market?label90(p.mode):label90(k)} · ${date}</small>
 <strong>${ride?esc(p.origin)+' → ':''}${esc(p.title)}</strong>
 ${market?`<b>${p.mode==='sale'?esc(p.price)+' €':label90(p.mode)}</b> · ${label90(p.status)}`:`<time>${esc(x.next||p.date)} · ${esc(p.time)}${p.back?' ↩ '+esc(p.back):''}</time>${p.days?.length?p.days.map(n=>t('dg dl dt dc dj dv ds','do lu ma mi ju vi sá').split(' ')[n]).join(' ')+' → '+esc(p.until):''}${ride?label90(p.mode)+(p.price?' · '+esc(p.price)+' €':''):label90(p.category)}`}
 <small>${esc(p.zone)} ${state!=='live'?' · '+label90(state):!current?t('· Finalitzat','· Finalizado'):''}</small>
 ${market?button('star',favorite?'★':'☆')+'<details><summary>'+t('Detalls','Detalles')+'</summary>':''}
 ${info}<div class="bar90">
 ${mine?button('edit',t('Editar','Editar'))+button('delete',t('Eliminar','Eliminar')):''}
 ${!mine&&active&&!market?(x.membership?button('leave',(x.membership==='ask'?t('Sol·licitada','Solicitada'):t('Confirmada','Confirmada'))+' · '+t('Cancel·lar','Cancelar')):x.joined<x.capacity?button('join',ride?t('Sol·licitar','Solicitar'):t('Apunta-m’hi','Apuntarme')):''):''}
 ${shared90.admin?(state!=='live'?button('approve',t('Aprovar','Aprobar')):'')+button('hide',t('Retirar','Retirar')):''}
 ${!mine&&active?button('report',t('Denunciar','Denunciar'))+button('block',t('Bloquejar','Bloquear')):''}</div>
 ${mine&&ride?shared90.members.filter(m=>m.item===id).map((m,i)=>`<div class="bar90">#${i+1} ${m.state==='ask'?button('yes',t('Confirmar','Confirmar'),m.member):'✓'}${button('no',t('Cancel·lar','Cancelar'),m.member)}</div>`).join(''):''}
 ${market&&active?peers.map((peer,i)=>`<details><summary>${t('Contacte privat','Contacto privado')} ${i+1}</summary>${chat.filter(m=>!peer||m.peer===peer).reverse().map(m=>'<p>'+(m.mine?'→ ':'← ')+esc(m.body)+'</p>').join('')}${mine?button('block',t('Bloquejar','Bloquear'),peer):''}<form data-op="message" data-id="${id}" data-peer="${peer}"><label>${t('Missatge','Mensaje')}<textarea name="body" required maxlength="400"></textarea></label>${adult90()}<button>${t('Enviar','Enviar')}</button><output></output></form></details>`).join(''):''}
 ${market?'</details>':''}<output></output></article>`
}
let last90=0
function socialPage90(host,kind){
 if(page==='community')filter90=kind
 host.innerHTML='<section id="social90" class="ui90"></section><div id="board90"></div>'
 shared90=null
 paint90()
 refresh90()
}
function paint90(){
 const root=document.querySelector('#social90')
 if(!root)return
 const k=page==='carpool'?'ride':['youth','meetups'].includes(page)?'meet':filter90,market=k==='market',all=k==='all',s=shared90
 if(s){
  const key='seen90-'+s.scope+'-'+k
  last90=read63(key,Date.now())
  save63(key,Date.now())
 }
 const visible=s?.items.filter(x=>(all||x.kind===k)&&(x.current||x.mine||s.admin))||[]
 if(k==='meet'||k==='ride')visible.sort((a,b)=>(a.next||'9999').localeCompare(b.next||'9999'))
 const tabs=['all','meet','market','ride','jobs']
 const picker=(name,values,title)=>`<select name="${name}" aria-label="${title}"><option value="">${title}</option>${options90(values)}</select>`
 const local=page==='carpool'||page==='meetups'
 root.innerHTML=`<div class="top90"><h2>${page==='community'?t('Veïns','Vecinos'):k==='meet'?t('Pròximes trobades','Próximas quedadas'):t('Trajectes','Trayectos')}</h2><button onclick="inbox80()">✉ ${t('Bústia','Buzón')}</button></div>
 ${page==='community'?`<div class="tabs90">${tabs.map(v=>`<button aria-pressed="${v===k}" onclick="start90('${v}')">${v==='market'?t('Mercat','Mercado'):v==='ride'?t('Cotxe','Coche'):label90(v)}</button>`).join('')}</div>`:''}
 <div class="bar90"><button class="primary" data-op="new">＋ ${t('Nova publicació','Nueva publicación')}</button><button onclick="refresh90()" aria-label="${t('Actualitzar','Actualizar')}">↻</button></div>
 <div id="compose90"></div><div role="status">${!s?`<button onclick="open79()">${t('Connecta el perfil per veure la comunitat','Conecta tu perfil para ver la comunidad')}</button>`:''}</div>
 ${market||k==='ride'?`<div id="find90"><input type="search" aria-label="${t('Cerca','Buscar')}" placeholder="${k==='ride'?t('Destí','Destino'):t('Cerca','Buscar')}">${picker('mode',market?['sale','gift','swap','wanted']:['offer','seek'],t('Tipus','Tipo'))}${market?picker('cat',['home','books','tech','sports','other'],t('Categoria','Categoría'))+`<label><input type="checkbox" name="star">★ ${t('Preferits','Favoritos')}</label><label><input type="checkbox" name="mine">${t('Els meus anuncis','Mis anuncios')}</label>`:''}</div>`:''}
 <div class="${market?'grid90':''}">${visible.map(item90).join('')}</div>
 ${s&&!visible.length&&!all&&k!=='jobs'?t('Sense publicacions actives','Sin publicaciones activas'):''}
 ${k==='jobs'||all?jobsRows65().slice(0,all?2:12).map(x=>`<article><small>${label90('jobs')} · ${esc(x.published)}</small><strong>${jobText65(x.title)}</strong>${esc(x.place)} · <a href="${esc(x.url)}" rel="noopener" target="_blank">${t('Oferta','Oferta')} ↗</a></article>`).join('')+'<button onclick="go(\'jobs\')">'+t('Totes les ofertes','Todas las ofertas')+'</button>':''}
 ${local?`<details ${(k==='ride'?rideForm57:form55)?'open':''}><summary>${t('Prova local · només en aquest dispositiu','Prueba local · solo en este dispositivo')}</summary><div id="legacy90"></div></details>`:''}
 ${page==='youth'?feedItems('agenda').filter(x=>x.date>=localDate()&&/jove|juvenil|esport|taller|lleure/i.test(x.title)).map(x=>event67(x)).join('')+'<details><summary>'+t('Més opcions','Más opciones')+'</summary>'+youthMenu62()+'</details>':''}`
 if(local)root.querySelector('#legacy90').innerHTML=k==='ride'?carpool57():youth55()
 const board=document.querySelector('#board90')
 if(all&&!board.firstChild)feed83(board)
 board.hidden=!all
 const find=root.querySelector('#find90')
 if(find)find.oninput=()=>root.querySelectorAll('[data-item]').forEach(a=>{
  const val=n=>find.querySelector('[name='+n+']')
  a.hidden=!a.querySelector('strong').textContent.toLowerCase().includes(find.firstChild.value.toLowerCase())||['mode','cat'].some(n=>val(n)?.value&&val(n).value!==a.dataset[n])||['mine','star'].some(n=>val(n)?.checked&&a.dataset[n]!=='1')
 })
 for(const box of root.querySelectorAll('[data-pics]'))api90('photos',{id:+box.dataset.pics}).then(r=>{for(const photo of r.photos){const img=new Image();img.src='data:image/webp;base64,'+photo;img.alt=box.parentNode.querySelector('strong').textContent;box.append(img)}}).catch(()=>{})
 root.onclick=click90
 root.onsubmit=submit90
}
function error90(el,e){
 el.textContent=e.message==='409'?t('Sense places o amb reserves actives. Actualitza.','Sin plazas o con reservas activas. Actualiza.'):t('No s’ha desat. Revisa les dades, els permisos i la connexió.','No se ha guardado. Revisa datos, permisos y conexión.')
}
async function submit90(e){
 const f=e.target
 if(!f.dataset.op)return
 e.preventDefault()
 if(f.photoError){f.querySelector('output').textContent=t('Revisa les fotos','Revisa las fotos');return}
 if(f.busy||f.sending)return
 const fd=new FormData(f)
 f.sending=true
 try{
  await api90(f.dataset.op,{...Object.fromEntries(fd),id:+f.dataset.id||null,peer:f.dataset.peer,kind:f.dataset.kind,days:fd.getAll('days'),photos:f.photos})
  await refresh90()
 }catch(err){error90(f.querySelector('output'),err)}finally{f.sending=false}
}
async function click90(e){
 const b=e.target.closest('button[data-op]')
 if(!b)return
 const {op,peer,kind}=b.dataset,id=+b.dataset.id
 if(!shared90)return open79()
 const x=shared90.items.find(x=>x.id===id),out=document.querySelector('#compose90')
 if(op==='new'){
  out.innerHTML=keys90.map(v=>`<button data-op="edit" data-kind="${v}">${label90(v)}</button>`).join('')+`<button onclick="tab79='neighbor';open79()">${t('Tauler','Tablón')}</button>`
  return
 }
 if(op==='edit'){out.innerHTML=editor90(kind||x.kind,x);out.scrollIntoView({block:'nearest'});return}
 if(op==='star'){
  const key='stars90-'+shared90.scope,stars=new Set(read63(key,[]))
  stars.has(id)?stars.delete(id):stars.add(id);save63(key,[...stars]);paint90();return
 }
 if(op==='join'&&!confirm(t('Confirmes que ets major d’edat?','¿Confirmas que eres mayor de edad?')))return
 if(['delete','report','block','no','hide','leave'].includes(op)&&!confirm(b.textContent+'?'))return
 b.disabled=true
 try{await api90(op,{id,peer,updated:x.updated,adult:op==='join'?'on':undefined});await refresh90()}
 catch(err){error90(b.closest('article').querySelector('output:last-child'),err);b.disabled=false}
}
function wasteTile90(){return `<section class="block781"><strong>${ico('waste')} ${t('Porta a porta','Puerta a puerta')}</strong>${zonePicker781()}<button class="waste781" onclick="go('waste')">${wasteChips(wasteDay(localDate()))}${labelWaste91(localDate())}<small>${t('Demà','Mañana')} · ${esc(wasteDay(dateOffset(1)))}</small>${labelWaste91(dateOffset(1))}</button></section>`}
