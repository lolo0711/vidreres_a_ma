let opening90=false
let shared90=null,filter90='all',draft90,loading90=0
const api90=(op,data={})=>request79({...data,action:'social90',op})
const names90=()=>({
 guard:t('Farmàcies','Farmacias'),waste:t('Porta a porta','Puerta a puerta'),bus:t('Autobusos','Autobuses'),
 sport:t('Equips','Equipos'),charge:t('Recàrrega','Recarga'),agenda:'Agenda',library:'Biblioteca',
 ride:t('Trajectes','Trayectos'),market:'De mà en mà',meet:t('Trobades','Quedadas'),
 neighbor:t('Veïnal','Vecinal'),announcements:t('Anuncis','Anuncios'),all:t('Tot','Todo'),jobs:t('Feina','Empleo'),gift:t('Regal','Regalo'),sale:t('Venda','Venta'),swap:t('Intercanvi','Intercambio'),wanted:t('Busco','Busco'),
 offer:t('Ofereixo places','Ofrezco plazas'),seek:t('Busco plaça','Busco plaza'),available:t('Disponible','Disponible'),reserved:t('Reservat','Reservado'),sold:t('Venut','Vendido'),
 pending:t('En revisió','En revisión'),hidden:t('Retirat','Retirado'),reported:t('Denunciat','Denunciado'),
 books:t('Llibres','Libros'),home:t('Llar','Hogar'),leisure:t('Lleure','Ocio'),other:t('Altres','Otros'),tech:'Tecnologia',youth:t('Joventut','Juventud'),sports:t('Esport','Deporte')
})
const label90=k=>Object.hasOwn(names90(),k)?names90()[k]:esc(k)
const options90=(values,selected)=>values.map(v=>`<option value="${esc(v)}" ${selected===v?'selected':''}>${label90(v)}</option>`).join('')
const live90=(k,data=shared90)=>data?.items.filter(x=>x.current&&x.state==='live'&&x.kind===k&&(k==='market'?x.p.status==='available':k==='ride'?x.joined<x.capacity:true))
const keys90=['meet','market','ride']
function start90(k){
 filter90=k
 if(page==='community')render()
 else {opening90=true;try{go('community')}finally{opening90=false}}
}
async function refresh90(){
 const seq=++loading90,route=page
 let data,status=''
 await writing91
 const rev=revision91
 try{
  data=await api90('list')
  if(!Number.isInteger(data.boardCount)||!Array.isArray(data.items))throw Error('schema')
 }catch(e){
  data=null
  status=['401','403'].includes(e.message)?'auth':'error'
  if(status==='error')console.warn('Comunitat · consulta fallida',/^\d+$/.test(e.message)?e.message:'network/schema')
 }
 if(seq!==loading90||route!==page)return
 if(rev!==revision91)return refresh90()
 status91=status
 shared90=data||null
 if(data&&hydrate91(data)&&page==='home'&&!document.querySelector('#configure90')){render();return}
 if(page==='home'){
  if(cards90().some(x=>x.key==='charge'))loadCharging781().then(updateCharge90)
  const el=document.querySelector('#tiles90')
  if(el&&!document.querySelector('#configure90'))el.innerHTML=tiles90()
  fill90()
 }else if(document.querySelector('#social90'))paint90()
}
const cards90=()=>read63('cards90',[{key:'guard'},{key:'waste'}])
function chargeText90(target){
 return cachedCharging781()?.points.filter(x=>read63('charge91',[]).length?read63('charge91',[]).includes(x.id):!target||x.id===target).map(x=>esc((x.name||x.address||x.operator||x.id)+' · '+state781(x)[1])).join('<br>')||'—'
}
function updateCharge90(){
 const el=document.querySelector('#tile-charge')
 if(el)el.innerHTML=chargeText90(cards90().find(x=>x.key==='charge')?.target)
}
setInterval(()=>{
 if(document.hidden||page!=='home')return
 updateCharge90()
 if(!document.querySelector('#configure90')&&!document.activeElement?.closest('#tiles90 select'))refresh90()
},60000)
function tiles90(cards=cards90()){
 return cards.map(({key:k,target,stop})=>{
  if(k==='guard')return guardCard()
  if(k==='waste')return wasteTile90()
  const route={bus:'transport',sport:'sports',charge:'charging',ride:'carpool',market:'community'}[k]||k
  let body=''
  if(k==='agenda'){const a=feedItems('agenda').find(x=>x.date>=localDate()&&(!target||x.title.toLowerCase().includes(target.toLowerCase())));if(a)body=`<time class="dateR2">${esc(fmt91(a.date))}</time><b>${esc(a.title)}</b>`}
  if(k==='library')body=libraryHours781()+' '+esc(feedItems('agenda').find(x=>x.date>=localDate()&&/biblioteca/i.test(x.title+' '+(x.place||''))&&(!target||x.title.toLowerCase().includes(target.toLowerCase())))?.title||'')
  if(k==='sport')body=all63().filter(x=>teamFav63.size?teamFav63.has(x.key):x.key===target).map(x=>esc(x.name+' · '+fmt91(matches63(x,'upcoming')[0]?.date||'—')+' · '+(matches63(x,'results')[0]?.m?.join(' ')||''))).join('<br>')
  if(k==='charge')body=chargeText90(target)
  if(keys90.includes(k))body=esc(live90(k)?.find(x=>!target||x.p.category===target||x.p.title.toLowerCase().includes(target.toLowerCase()))?.p.title||'—')
  return `<section class="block781 service91 ${k}91"><strong>${icon91(k)} ${label90(k)}</strong><button class="waste781" id="tile-${k}" onclick="${k==='market'?"start90('market')":"go('"+route+"')"}">${body||'—'}</button></section>`
 }).join('')
}
function summary90(){
 return `<div class="top90"><h2>${t('La comunitat avui','La comunidad hoy')}</h2><button class="club79" onclick="start90('all')">${t('Veure tot','Ver todo')} <span aria-hidden="true">›</span></button></div><div class="stats90">${keys90.map(k=>`<button onclick="start90('${k==='market'?'announcements':'active'+k}')">${icon91(k)}<b id="count-${k}">—</b>${k==='market'?t('Anuncis','Anuncios'):label90(k)}</button>`).join('')}</div><div id="state91" role="status"></div><div class="links90"><button onclick="mail95()">${t('Bústia','Buzón')} <span id="badge79"></span></button><button onclick="go('shops')">${t('Comerços','Comercios')}</button><button class="invite82" onclick="go('participa')">Participa</button></div>`
}
async function fill90(){
 const state=document.getElementById('state91')
 if(state)state.innerHTML=message91()
 for(const k of keys90){
  const el=document.getElementById('count-'+k)
  if(el)el.textContent=shared90?live90(k).length+(k==='market'?shared90.boardCount:0):'—'
 }
 const b=document.querySelector('#tile-bus'),cfg=cards90().find(x=>x.key==='bus')
 if(b&&cfg)await busRows94(b,cfg)
}
async function busRows94(b,cfg){
 try{
  const {trips}=await timetable89()
  const fav=read63('busFavorites89',[]),lines=read63('lines91',[]),stops=read63('stops91',[])
  const [h,m]=clock78().split(':').map(Number)
  const rows=departures89(trips,localDate(),stops.length?'':cfg.stop,false).filter(x=>x.minutes>=h*60+m&&
   (!lines.length||lines.includes(x.line.join(' · ')))&&(!stops.length||stops.includes(x.path[0][0]))&&
   (fav.length?fav.includes(x.destination):!cfg.target||x.destination===cfg.target))
  b.innerHTML=rows.filter((x,i)=>rows.findIndex(y=>y.id===x.id)===i).slice(0,2).map(x=>`<span class="busrow91"><b>${String(Math.floor(x.minutes/60)).padStart(2,'0')}:${String(x.minutes%60).padStart(2,'0')}</b> ${esc(x.destination.split(' - ')[0])}<small>${esc(x.path[0][0])} · ${esc(x.line.join(' · '))}</small></span>`).join('')||((fav.length||lines.length||stops.length||cfg.target)?t('Sense més sortides preferides avui','Sin más salidas favoritas hoy'):t('Sense més sortides avui','Sin más salidas hoy'))
  if(!fav.length&&!cfg.target)b.innerHTML+='<small>☆ '+t('Tria preferits','Elige favoritos')+'</small>'
 }catch{b.textContent=t('Consulta els horaris','Consulta los horarios')}
}
function message91(){
 if(status91==='auth')return `<button onclick="open79()">${t('Connecta el perfil','Conecta tu perfil')}</button>`
 if(status91==='error')return `<button onclick="refresh90();document.querySelector('#veins83 [data-act=refresh]')?.click()">${t('No s’ha pogut consultar la comunitat. Torna-ho a provar','No se pudo consultar la comunidad. Reintentar')}</button>`
 return ''
}
async function configure90(){
 draft90=cards90()
 const root=document.querySelector('#editor90')
 if(!root)return
 root.innerHTML='<section id="configure90" class="block781 ui90"></section>'
 if(!cachedCharging781())loadCharging781()
 let trips=[]
 try{trips=(await timetable89()).trips}catch{}
 function draw(open=-1){
  const el=root.firstChild
  if(!el)return
  const stopList=[...new Set(trips.flatMap(x=>x.calls.filter(c=>c[1]).map(c=>c[0])))]
  const targets=stop=>[...new Set(trips.filter(x=>!stop||x.calls.some(c=>c[0]===stop&&c[4])).filter(x=>x.calls.some(c=>c[1]&&c[4])&&x.calls.at(-1)[5]).map(x=>x.calls.at(-1)[0]).filter(v=>!stopList.includes(v)))]
  const available=['guard','waste','bus','sport','charge','agenda','library','ride','market']
  el.innerHTML=`<h2>${t('Personalitza el teu inici','Personaliza tu inicio')} ${icon91('sliders')}</h2>
  <p>${t('Tria la informació que vols veure cada dia.','Elige la información que quieres ver cada día.')}</p>
  <div class="line29"><h3>${t('Les meves targetes','Mis tarjetas')}</h3><span>${draft90.length} de 4</span></div><div class="chosen93">`+draft90.map(({key:k,target,stop},i)=>{
   const select=(key,values,v,title)=>`<label>${title}<select data-field="${key}" data-index="${i}"><option value="">—</option>${options90(values,v)}</select></label>`
   const fields=   (k==='market'?select('target',['home','books','tech','sports','other'],target,t('Categoria','Categoría')):['ride','agenda','library'].includes(k)?`<label>${t('Filtra per text','Filtra por texto')}<input maxlength="90" value="${esc(target||'')}" data-index="${i}" data-field="target"></label>`:k==='bus'?select('stop',stopList,stop,'Parada')+select('target',targets(stop),target,t('Destí','Destino')):k==='charge'?select('target',cachedCharging781()?.points.map(p=>p.id)||[],target,t('Punt','Punto')):k==='sport'?`<label>${label90(k)}<select onchange="draft90[${i}].target=this.value"><option value="">★ ${t('Preferits','Favoritos')}</option>${all63().map(x=>`<option value="${esc(x.key)}" ${x.key===target?'selected':''}>${esc(x.name)}</option>`).join('')}</select></label>`:'')
   const description=target?(k==='sport'?all63().find(x=>x.key===target)?.name:k==='market'?label90(target):target):null
   const sub=description||stop||({waste:zoneName(prefs.zone),guard:t('Farmàcia de guàrdia','Farmacia de guardia'),agenda:t('Tots els actes','Todos los actos'),bus:t('Els meus preferits','Mis favoritos'),sport:t('Equips preferits','Equipos favoritos')})[k]||t('Tots','Todos')
   return `<div class="choice93" data-pos="${i}"><button data-move="${i}" aria-label="${t('Mou amunt o arrossega','Subir o arrastrar')} · ${label90(k)}">⠿</button>
    <details ${open===i?'open':''}><summary>${cardMark93(k)}<span><strong>${label90(k)}</strong><small>${esc(sub)}</small></span></summary>
    ${fields||t('Utilitza les preferències del servei.','Utiliza las preferencias del servicio.')}</details>
    <button data-remove="${i}" ${draft90.length<=2?'disabled':''} aria-label="${t('Treure','Quitar')} · ${label90(k)}">⊖</button></div>`
  }).join('')+`</div><h3>${t('Altres targetes disponibles','Otras tarjetas disponibles')}</h3><div class="available93">`+available.filter(k=>!draft90.some(c=>c.key===k)).map(k=>`<button class="addR2" data-add="${k}" ${draft90.length===4?'disabled':''}>${cardMark93(k)} ${label90(k)} <span>＋</span></button>`).join('')+
  `</div><details><summary>${t('Vista prèvia','Vista previa')}</summary><div class="previewR2">${draft90.map(c=>`<span>${icon91(c.key)} ${label90(c.key)}</span>`).join('')}</div>
  </details><button class="primary" id="save90">${t('Desar preferències','Guardar preferencias')}</button>
  <button onclick="render()">${t('Cancel·lar','Cancelar')}</button>
  <button id="reset91">${t('Restaurar configuració original','Restaurar configuración original')}</button>`
  el.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{if(draft90.length<4){draft90.push({key:b.dataset.add});draw()}})
  el.querySelector('#reset91').onclick=()=>{draft90=[{key:'guard'},{key:'waste'}];draw()}
  el.querySelectorAll('[data-field]').forEach(field=>field.onchange=()=>{
   const card=draft90[+field.dataset.index]
   card[field.dataset.field]=field.value
   field.closest('details').querySelector('small').textContent=field.selectedOptions?.[0]?.textContent||field.value||'—'
   if(field.dataset.field==='stop'){card.target='';draw(+field.dataset.index)}
  })
  bindOrder93(el,(i,j)=>{draft90.splice(j,0,...draft90.splice(i,1));draw();el.querySelector('[data-move="'+j+'"]').focus({preventScroll:true})})
  el.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{draft90.splice(+b.dataset.remove,1);draw()})
  el.querySelector('#save90').onclick=async()=>{
   save63('cards90',draft90);save63('pending90',true)
   if(shared90)try{await api90('cards',{cards:draft90,scope:shared90.scope});save63('pending90',false)}catch{}
   render()
  }
 }
 draw()
 root.scrollIntoView({block:"start"})
}
const adult90=()=>`<label><input name="adult" type="checkbox" required>${t('Soc major de 18 anys','Tengo 18 años o más')}</label>`
function editor90(kind,x){
 const p=x?.p||{},ride=kind==='ride',market=kind==='market'
 const input=(key,title,type='text',extra='required')=>`<label>${title}<input name="${key}" type="${type}" value="${esc(p[key]||'')}" ${extra}></label>`
 const sel=(key,title,values)=>`<label>${title}<select name="${key}">${options90(values,p[key]||(key==='zone'?prefs.zone:''))}</select></label>`
 const hour=(name,title,req=true)=>input(name,title,'text',(req?'required ':'')+'inputmode="numeric" oninput="hour94(this,event)" onblur="hour94(this)" placeholder="HH:MM" maxlength="5" pattern="([01][0-9]|2[0-3]):[0-5][0-9]"')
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
 const date=new Date(x.created).toLocaleDateString('en-GB',{timeZone:'Europe/Madrid'})
 const favorite=read63('stars90-'+shared90.scope,[]).includes(id)
 const chat=market?shared90.messages.filter(m=>m.item===id):[]
 const peers=mine?[...new Set(chat.map(m=>m.peer))]:['']
 const info=`<p>${esc(p.body)}</p>`+(market||ride?'':`<p>${esc(p.point)} · ${x.joined}/${x.capacity} · ${x.capacity-x.joined} ${t('lliures','libres')}</p>`)
 return `<article data-kind93="${k}" data-created="${Number(x.created)}" data-item="${id}" data-mode="${esc(p.mode)}" data-cat="${esc(p.category)}" data-mine="${+!!mine}" data-star="${+favorite}" class="${fresh?'fresh90':''}">
 <div class="kind93">${cardMark93(k)} ${ride?t('Compartir cotxe','Compartir coche'):market?'De mà en mà':label90(k)} ${fresh?' · '+t('Nou','Nuevo'):''}</div>
 ${market?(p.images?`<div data-pics="${id}" data-total="${Number(p.images)}"></div>`:`<div class="placeholder90">${icon91('photo')}</div>`):''}
 <strong>${ride?esc(p.origin)+' → ':''}${esc(p.title)}</strong>
 ${market?`<b class="price93">${p.mode==='sale'?esc(p.price)+' €':label90(p.mode)}</b>`:''}
 <small>${market?'':esc(fmt91(x.next||p.date))+' · '}${esc(p.zone)}${market?' · '+label90(p.status):''} ${state!=='live'?' · '+label90(state):!current?t('· Finalitzat','· Finalizado'):''}</small>
 ${ride?`<div class="ride93"><div>${t('Anada','Ida')}<b>${esc(p.time)}</b></div><div>${t('Tornada','Vuelta')}<b>${esc(p.back||'—')}</b></div><div>${t('Aportació','Aportación')}<b>${Number(p.price)?esc(p.price)+' €':t('Gratuït','Gratis')}</b></div></div><div class="line29"><span>${esc(p.point)}</span><b>${x.capacity-x.joined} ${x.capacity-x.joined===1?t('plaça lliure','plaza libre'):t('places lliures','plazas libres')}</b></div>`:market?'':`<time>${esc(p.time)} · ${label90(p.category)}</time>`}
 ${!market&&p.days?.length?p.days.map(n=>t('dg dl dt dc dj dv ds','do lu ma mi ju vi sá').split(' ')[n]).join(' ')+' → '+esc(fmt91(p.until)):''}
 ${market?button('star',favorite?'♥':'♡')+'<details><summary>'+t('Veure article','Ver artículo')+'</summary>':''}
 <small>${esc(x.alias)} · ${market||ride?label90(p.mode)+' · ':''}${date}</small>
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
 host.innerHTML=(page==='community'?cover97(page,t('Veïns','Vecinos'),''):'')+'<section id="social90" class="ui90"></section><div id="board90"></div>'
 shared90=null
 paint90()
 refresh90()
}
function paint90(){
 const root=document.querySelector('#social90')
 if(!root)return
 const existing=root.querySelector('#board90')
 if(existing)root.after(existing)
 existing?.querySelectorAll('[data-item]').forEach(x=>x.remove())
 const k=page==='carpool'?'ride':['youth','meetups'].includes(page)?'meet':filter90,market=k==='market',all=k==='all',s=shared90
 if(s){
  const key='seen90-'+s.scope+'-'+k
  last90=read63(key,Date.now())
  save63(key,Date.now())
 }
 const visible=k==='announcements'?(live90('market')||[]):k.startsWith('active')?(live90(k.slice(6))||[]):s?.items.filter(x=>(all||x.kind===k)&&(x.current||x.mine||s.admin))||[]
 if(k==='meet'||k==='ride')visible.sort((a,b)=>(a.next||'9999').localeCompare(b.next||'9999'))
 const tabs=['all','neighbor','meet','market','ride','jobs']
 const picker=(name,values,title)=>`<select name="${name}" aria-label="${title}"><option value="">${title}</option>${options90(values)}</select>`
 const local=(page==='carpool'&&rides57().length)||(page==='meetups'&&events55().length)
 const type=k.replace(/^active/,'')
 const action={market:t('Publica un anunci','Publica un anuncio'),ride:t('Publica un trajecte','Publica un trayecto'),meet:t('Crea una trobada','Crea una quedada'),neighbor:t('Publica al tauler','Publica en el tablón')}[type]
 const rideView=k==='ride'||k==='activeride'
 const youth=page==='youth'
 const empty=type==='ride'?t('Encara no hi ha trajectes','Todavía no hay trayectos'):type==='meet'?t('Encara no hi ha trobades','Todavía no hay quedadas'):t('Encara no hi ha anuncis','Todavía no hay anuncios')
 const hint=type==='ride'?t('Ofereix places al teu cotxe o publica el trajecte que necessites.','Ofrece plazas en tu coche o publica el trayecto que necesitas.'):type==='meet'?t('Proposa un pla per compartir amb altres veïns.','Propón un plan para compartir con otros vecinos.'):t('Dona una segona vida al que ja no utilitzes.','Da una segunda vida a lo que ya no usas.')

 root.innerHTML=`<div class="top90"><h2>${page==='community'?t('Veïns','Vecinos'):k==='meet'?t('Pròximes trobades','Próximas quedadas'):t('Trajectes','Trayectos')}</h2><button onclick="mail95()"><svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="1.7" fill="none"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/></svg> ${t('Bústia','Buzón')}</button></div>
 ${page==='community'?`<div class="menu69 community95">${tabs.map(v=>`<button class="tile69" data-tone="${({neighbor:'green',meet:'purple',market:'orange',ride:'blue',jobs:'teal'})[v]||'slate'}" data-tab="${v}" aria-pressed="${v===k.replace(/^active/,'')}" onclick="start90('${v}')">${icon91(v==='market'?'bag':v).replace('<svg ','<svg class="icon69" ')}<span>${v==='market' ?'De mà en mà':v==='ride'?t('Cotxe','Coche'):label90(v)}</span></button>`).join('')}</div>`:''}
 ${market?`<small>${t('Compra, ven, regala i intercanvia entre veïns.','Compra, vende, regala e intercambia entre vecinos.')}</small>`:''}
 <div class="bar90 publish93 ${rideView?'rideTools94':''}">${k==='jobs'?'':`<button class="primary" data-op="new" data-type="${type}">＋ ${action||t('Nova publicació','Nueva publicación')}</button>`}${rideView?`<button aria-label="${t('Filtres','Filtros')}" aria-expanded="false" onclick="toggleRide94(this)">${icon91('sliders')}</button><button aria-label="${t('Actualitzar','Actualizar')}" onclick="refresh90()">${mark93('refresh','gold')}</button>`:''}</div><div class="line29 feedHead93" ${rideView?'hidden':''}><b>${t('Últimes publicacions','Últimas publicaciones')}</b><span>${all?`<button aria-label="${t('Filtra les publicacions','Filtrar publicaciones')}" aria-expanded="false" onclick="toggleFeed93(this)">${icon91('sliders')}</button>`:''}<button onclick="refresh90();document.querySelector('#veins83 [data-act=refresh]')?.click()" aria-label="${t('Actualitzar','Actualizar')}">${mark93('refresh','gold')}</button></span></div>
 ${all?`<input hidden type="search" id="searchFeed93" placeholder="${t('Cerca publicacions','Buscar publicaciones')}" oninput="filterFeed93()">`:''}
 ${page==='community'&&all?`<div class="extra29"><button onclick="go('youth')">${ico('youth')} Espai Jove</button><button onclick="go('community',true)">${t('Esborranys locals','Borradores locales')}</button></div>`:''}
 <div id="compose90"></div><div class="socialStatus29" role="status">${!s?message91():k==='announcements'?label90(k):''}</div>
 ${market||rideView?`<div id="find90" ${rideView?'hidden':''}><input type="search" aria-label="${t('Cerca','Buscar')}" placeholder="${k==='ride'?t('Destí','Destino'):t('Cerca','Buscar')}">${picker('mode',market?['sale','gift','swap','wanted']:['offer','seek'],t('Tipus','Tipo'))}${market?picker('cat',['home','books','tech','sports','other'],t('Categoria','Categoría'))+`<label><input type="checkbox" name="star">★ ${t('Preferits','Favoritos')}</label><label><input type="checkbox" name="mine">${t('Els meus anuncis','Mis anuncios')}</label>`:''}</div>`:''}
 ${youth?`<div class="quickR2" id="youthR2">${['all','sports','leisure','youth'].map(v=>`<button data-group="${v}" aria-pressed="${v==='all'}">${v==='all'?t('Totes','Todas'):label90(v)}</button>`).join('')}</div>`:''}
 <div id="items91"  class="${market?'grid90':''}">${visible.map(item90).join('')}</div>
 ${s&&!visible.length&&!all&&!['neighbor','announcements','jobs'].includes(k)?`<section class="emptyR2 ${type}R2">${icon91(market?'bag':type)}<strong>${empty}</strong><p>${hint}</p></section>`:''}
 ${type==='ride'?`<small>${t('Només per a majors de 18 anys. Trieu sempre punts de trobada públics.','Solo para mayores de 18 años. Elegid siempre puntos de encuentro públicos.')}</small>`:''}
 ${k==='jobs'||all?jobsRows65().slice(0,all?2:12).map(x=>`<article><small>${cardMark93("jobs")} ${label90('jobs')} · ${esc(fmt91(x.published))}</small><strong>${jobText65(x.title)}</strong>${esc(x.place)} · <a href="${esc(x.url)}" rel="noopener" target="_blank">${t('Oferta','Oferta')} ↗</a></article>`).join('')+'<button onclick="go(\'jobs\')">'+t('Totes les ofertes','Todas las ofertas')+'</button>':''}
 ${local?`<details ${(k==='ride'?rideForm57:form55)?'open':''}><summary>${t('Esborranys privats del dispositiu','Borradores privados del dispositivo')}</summary><div id="legacy90"></div></details>`:''}
 ${youth?'<h3>'+t('Agenda municipal','Agenda municipal')+'</h3>'+feedItems('agenda').filter(x=>x.date>=localDate()&&/jove|juvenil|esport|taller|lleure/i.test(x.title)).map(x=>event67(x)).join('')+'<details><summary>'+t('Altres serveis','Otros servicios')+'</summary>'+youthMenu62()+'</details>':''}`
 if(local)root.querySelector('#legacy90').innerHTML=k==='ride'?carpool57():youth55()
 const board=document.querySelector('#board90')
 board.hidden=!(all||k==='neighbor'||k==='announcements')
 board.dataset.filter=k
 if(!board.hidden&&!board.firstChild)feed83(board)
 if(!board.hidden){
  root.querySelector('#items91').after(board)
  mergeFeed91()
 }

 root.querySelector('.community95 [aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'nearest'})
 for(const b of root.querySelectorAll('#youthR2 button'))b.onclick=()=>{
  for(const opt of b.parentNode.children)opt.setAttribute('aria-pressed',String(opt===b))
  for(const a of root.querySelectorAll('[data-item]'))a.hidden=b.dataset.group!=='all'&&a.dataset.cat!==b.dataset.group
 }
 const find=root.querySelector('#find90')
 if(find){
  const mode=find.querySelector('select[name=mode]')
  const group=document.createElement('div')
  group.className='quickR2'
  mode.hidden=true
  for(const opt of mode.options){
   const b=document.createElement('button')
   b.textContent=opt.value?opt.textContent:t('Tots','Todos')
   b.setAttribute('aria-pressed',String(!opt.value))
   b.onclick=()=>{mode.value=opt.value;for(const btn of group.children)btn.setAttribute('aria-pressed',String(b===btn));find.oninput();if(rideView)rideActive94(find)}
   group.append(b)
  }
  find.firstChild.after(group)
  find.firstChild.placeholder=market?t('Cerca articles…','Busca artículos…'):t('On vols anar?','¿A dónde quieres ir?')
  if(!market)find.insertAdjacentHTML('beforeend',`<label class="mineR2"><input type="checkbox" name="ownride">${t('Els meus trajectes i reserves','Mis trayectos y reservas')}</label>`)
  if(rideView)find.addEventListener('input',()=>rideActive94(find))
  find.oninput=()=>root.querySelectorAll('[data-item]').forEach(a=>{
  const val=n=>find.querySelector('[name='+n+']')
  a.hidden=!!val('ownride')?.checked&&a.dataset.mine!=='1'&&!a.querySelector('[data-op=leave]')||!a.querySelector('strong').textContent.toLowerCase().includes(find.firstChild.value.toLowerCase())||['mode','cat'].some(n=>val(n)?.value&&val(n).value!==a.dataset[n])||['mine','star'].some(n=>val(n)?.checked&&a.dataset[n]!=='1')
 })
 }
 for(const a of root.querySelectorAll('[data-item]')){
  if(!a.querySelector('[data-op=star]'))continue
  a.classList.add('listingR2')
  a.onclick=e=>{if(!e.target.closest('button,details,a'))a.querySelector('details').open=!a.querySelector('details').open}
 }
 for(const box of root.querySelectorAll('[data-pics]'))api90('photos',{id:+box.dataset.pics}).then(r=>{for(const photo of r.photos){const img=new Image();img.src='data:image/webp;base64,'+photo;img.alt=box.parentNode.querySelector('strong').textContent;box.append(img)}}).catch(()=>{box.textContent=t('No s’ha pogut carregar la foto','No se pudo cargar la foto')})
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
 if(e.target.closest('#board90')&&!e.target.closest('[data-item]'))return
 const b=e.target.closest('button[data-op]')
 if(!b)return
 const {op,peer,kind}=b.dataset,id=+b.dataset.id
 if(!shared90){if(op==='new'&&document.querySelector('#board90 .composer80'))return composeBoard91();return open79()}
 const x=shared90.items.find(x=>x.id===id),out=document.querySelector('#compose90')
 if(op==='new'){
  const type=b.dataset.type
  if(type==='neighbor')return composeBoard91()
  if(keys90.includes(type)){out.innerHTML=editor90(type);out.scrollIntoView({block:'nearest'});return}
  out.innerHTML=keys90.map(v=>`<button data-op="edit" data-kind="${v}">${label90(v)}</button>`).join('')+`<button onclick="composeBoard91()">${t('Tauler','Tablón')}</button>`
  return
 }
 if(op==='edit'){out.innerHTML=editor90(kind||x.kind,x);out.scrollIntoView({block:'nearest'});return}
 if(op==='star'){
  const key='stars90-'+shared90.scope,stars=new Set(read63(key,[]))
  stars.has(id)?stars.delete(id):stars.add(id);save63(key,[...stars]);paint90();return
 }
 if(op==='join'&&!await ask101(t('Confirmes que ets major d’edat?','¿Confirmas que eres mayor de edad?')))return
 if(['delete','report','block','no','hide','leave'].includes(op)&&!await ask101(op==='delete'&&x?.kind==='market'?t('Vols eliminar aquest anunci?','¿Eliminar este anuncio?'):b.textContent+'?',op==='delete'?[x?.p.title,x?.p.mode==='sale'?x.p.price+' €':''].filter(Boolean).join(' · '):'',op==='delete'))return
 b.disabled=true
 try{await api90(op,{id,peer,updated:x.updated,adult:op==='join'?'on':undefined});await refresh90()}
 catch(err){error90(b.closest('article').querySelector('output:last-child'),err);b.disabled=false}
}
function wasteTile90(){
 const today=localDate(),tomorrow=dateOffset(1)
 return `<section class="block781 wasteR2"><strong>${icon91('waste')} ${t('Porta a porta','Puerta a puerta')}</strong>${zonePicker781()}<button class="waste781" onclick="go('waste')"><b>${t('Avui','Hoy')}</b>${wasteChips(wasteDay(today))}${source91(today)!==source91(tomorrow)?labelWaste91(today):''}<small>${t('Demà','Mañana')} · ${esc(wasteDay(tomorrow))}</small>${labelWaste91(tomorrow)}</button></section>`
}
let status91='',writing91=Promise.resolve(),revision91=0
const keys91=['busFavorites89','vidTeamFavorites','vidSportsFavorites','shopStars781','jobs65-favs','charge91','lines91','stops91']
const fmt91=s=>String(s??'').replace(/^(\d{4})-(\d{2})-(\d{2})/,'$3/$2/$1')
const display91=({lang,theme,font,simple})=>({lang,theme,font,simple})
function sync91(k,v){
 const owner=shared90?.scope||(status91!=='auth'&&read63('owner91',''))
 if(!owner)return
 if(k==='stars90-'+owner)k='stars'
 if(!keys91.includes(k)&&!['stars','vidPrefs'].includes(k))return
 const values=k==='vidPrefs'?{display:display91(v),zone:v.zone}:{[k]:v}
 queue91(owner,values)
}
function queue91(owner,values){
 const key='pending91-'+owner
 const change=++revision91
 save63(key,{...read63(key,{}),...values})
 writing91=writing91.then(async()=>{
  if(change!==revision91||shared90?.scope!==owner)return
  try{
   await api90('preferences',{values:read63(key,{}),scope:owner})
   if(change===revision91)localStorage.removeItem(key)
  }catch{console.warn('Preferències pendents de sincronitzar')}
 })
}
function hydrate91(data){
 const owner=data.scope,previous=read63('owner91',''),switching=previous&&previous!==owner
 const pending=read63('pending91-'+owner,{}),remote={...data.preferences,...pending}
 const seed={}
 const before=JSON.stringify(prefs)
 if(switching){
  save63('pending90',false)
  save63('cards90',data.cards||[{key:'guard'},{key:'waste'}])
  Object.assign(prefs,defaults)
 }
 save63('owner91',owner)
 if(remote.display)Object.assign(prefs,display91(remote.display))
 else seed.display=display91(prefs)
 if(remote.zone||data.zone)prefs.zone=remote.zone||data.zone
 else if(prefs.zone!==defaults.zone)seed.zone=prefs.zone
 try{localStorage.setItem('vidPrefs',JSON.stringify(prefs))}catch{}
 for(const k of [...keys91,'stars']){
  const key=k==='stars'?'stars90-'+owner:k
  const local=read63(key,[])
  const value=remote[k]??(switching?[]:local)
  if(!remote[k]&&value.length)seed[k]=value
  try{localStorage.setItem(key,JSON.stringify(value))}catch{}
  const set=k==='vidTeamFavorites'?teamFav63:k==='vidSportsFavorites'?clubFav63:null
  if(set){set.clear();value.forEach(x=>set.add(x))}
  if(k==='jobs65-favs')J65.favorites=value
 }
 if(Object.keys(seed).length||Object.keys(pending).length)queue91(owner,seed)
 if(!document.querySelector('#configure90')){
  if(read63('pending90',false)||(!data.cards&&read63('cards90',null))){
   const cards=cards90()
   api90('cards',{cards,scope:owner}).then(()=>{if(shared90?.scope===owner&&JSON.stringify(cards)===JSON.stringify(cards90()))save63('pending90',false)}).catch(()=>{})
  }else if(data.cards)save63('cards90',data.cards)
 }
 return before!==JSON.stringify(prefs)
}
function icon91(k){
 const path={
 guard:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z',waste:'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7',
 all:'M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5',
 bag:'M4 7h16l1 14H3ZM8 9V6a4 4 0 0 1 8 0v3',
 jobs:'M3 7h18v14H3ZM8 7V3h8v4M3 12l9 2 9-2M12 12v4',
 photo:'M3 3h18v18H3Zm0 15 6-7 4 4 3-3 5 5M15 7h.1',

 meet:'M8 2v4m8-4v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01 M5 4h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V6q0-2 2-2Z',
 market:'M15 5.5 21 3v16l-6-2.5a15 15 0 0 0-5.8-1.2H5A3 3 0 0 1 2 12v-2a3 3 0 0 1 3-3h4.2A15 15 0 0 0 15 5.5ZM6 15.5l2 5.5h4l-2-5.5',
 ride:'M2 10h20M4 10l2-5q.5-1 2-1h8q1.5 0 2 1l2 5M4 10q-1 1-1 3v4q0 1 1 1h16q1 0 1-1v-4q0-2-1-3M5 18v2m14-2v2M7 14h.01M17 14h.01',
 sliders:'M3 5h4m4 0h10M7 3v4M3 12h10m4 0h4m-4-2v4M3 19h2m4 0h12m-12-2v4',
 bus:'M5 18V5q0-2 2-2h10q2 0 2 2v13H5Zm0-7h14M8 15h.1m7.9 0h.1M7 18v3m10-3v3',
 sport:'M8 3h8v7a4 4 0 0 1-8 0ZM8 5H3q0 6 5 6m8-6h5q0 6-5 6m-4 3v6m-5 1h10',
 charge:'M14 2 4 14h7l-1 8 10-12h-7Z',library:'M4 3v18M9 3v18M14 3l6 18',neighbor:'M3 20v-9l9-8 9 8v9h-6v-7H9v7Z'
 }
 return `<svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${path[k]||path.meet}"/></svg>`
}
function composeBoard91(){
 if(filter90!=='neighbor')start90('neighbor')
 const out=document.querySelector('#compose90');if(out)out.innerHTML=''
 const board=document.querySelector('#board90')
 if(!board)return
 const show=()=>{
  const el=board.querySelector('.composer80')
  if(!el)return false
  el.open=true;el.querySelector('input[name=title]').focus();return true
 }
 if(show())return
 const obs=new MutationObserver(()=>{if(show())obs.disconnect()})
 obs.observe(board,{childList:true,subtree:true});setTimeout(()=>obs.disconnect(),5000)
}
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden&&page==='home')refresh90()
 if(!document.hidden&&['home','waste'].includes(page))loadEditorial91()
 if(!document.hidden&&page==='charging')loadCharging781()
})
function mergeFeed91(){
 if(!['all','announcements'].includes(filter90)||threadId83())return
 const list=document.querySelector('#list83'),items=document.querySelector('#items91')
 if(!list||!items)return
 const cards=[...list.querySelectorAll(':scope > [data-created]'),...items.children]
 if(!cards.length)return
 list.replaceChildren(...cards.sort((a,b)=>Number(b.dataset.created)-Number(a.dataset.created)))
 filterFeed93()
}
