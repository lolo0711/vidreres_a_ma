// Shared visual vocabulary. No data fetching or persistence.
function mark93(key,tone='blue'){
 const shapes={
 waterdrop:'M12 2C10 6 4 11 4 15a8 7 0 0 0 16 0c0-4-6-9-8-13ZM8 15q0 3 3 3',
 football:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 7l5 4-2 5H9l-2-5zM12 7V2M7 11 2.5 9.5M17 11l4.5-1.5M9 16l-3 4m9-4 3 4',
 basket:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2v20M5 5q7 7 0 14M19 5q-7 7 0 14',
 futsal:'M2 20V5h20v15M6 20V9h12v11M2 5l4 4m16-4-4 4M6 14h12M10 9v11m4-11v11',
 pool:'M2 16q2-2 5 0t5 0 5 0 5 0M2 21q2-2 5 0t5 0 5 0 5 0M4 13l6-6-4-3 2-2 7 6-5 5M21 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
 parasol:'M2 11a10 9 0 0 1 20 0ZM12 2q-4 4-4 9m4-9q4 4 4 9m-4 0v10m-6 0h12',
 user:'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21a8 7 0 0 1 16 0',
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2q-8 10 0 20 8-10 0-20Z',
 moon:'M20 14A9 9 0 0 1 10 3a9 9 0 1 0 10 11ZM17 3v6m-3-3h6',
 access:'M14 4a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM3 8l9 1 9-1m-9 1v5l-5 8m5-8 5 8',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 bell:'M6 9a6 6 0 0 1 12 0c0 6 3 6 3 9H3c0-3 3-3 3-9ZM10 21h4',
 pin:'M12 22S4 14 4 10a8 8 0 1 1 16 0c0 4-8 12-8 12ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
 shield:'M12 2l8 3v6q0 7-8 11-8-4-8-11V5Z',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM9 9a3 3 0 1 1 4 3l-1 1v1m0 3v.1',
 refresh:'M21 4v6h-6M3 20v-6h6M4 9a9 9 0 0 1 17 1M3 14a9 9 0 0 0 17 1',
 tel:'M4 3h4l2 5-3 2q2 5 7 7l2-3 5 2v4q0 2-4 1A19 19 0 0 1 3 7q-1-4 1-4Z',
 heart:'M12 21 3 12A6 6 0 0 1 12 4a6 6 0 0 1 9 8ZM4 12h5l2-4 3 8 2-4h5',
 school:'M2 9l10-5 10 5-10 5zM6 11v6q6 5 12 0v-6M22 9v7',
 book:'M12 6q-5-3-10-1v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 baby:'M21 13a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM11 4q6-5 2 2m-5 6h.1m7.8 0h.1M9 16q3 3 6 0',
 chart:'M4 20v-8h3v8zM11 20V4h3v16zM18 20V8h3v12z',
 town:'M2 9l10-6 10 6ZM3 21h18M5 18V9m5 9V9m4 9V9m5 9V9',
 group:'M11 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM1 21a6 6 0 0 1 12 0M15 4a4 4 0 0 1 0 8m1 3q6 0 6 6',
 phone:'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2Zm4 17h2',
 screen:'M2 4h20v13H2zM12 17v4m-5 0h10',
 news:'M5 3h16v16q0 2-2 2H5q-3 0-3-3V8h3Zm0 5v10M9 7h8m-8 4h8m-8 4h5',
 star:'m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z',
 vote:'M6 4h12v10H6zM9 8l2 2 4-4M4 12l-2 5v4h20v-4l-2-5M2 17h20'
 }
 const svg=shapes[key]?`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${shapes[key]}"/></svg>`:icon91(key)
 return `<span class="mark93" data-color="${tone}" aria-hidden="true">${svg}</span>`
}
function jump93(id){
 const node=document.getElementById(id)
 if(!node)return
 if(node.tagName==='DETAILS')node.open=true
 node.scrollIntoView({block:'start'})
}
function tiles93(items){
 return '<div class="tiles93">'+items.map(([key,tone,label,id])=>`<button data-color="${tone}" onclick="jump93('${id}')">${mark93(key,tone)}${label}</button>`).join('')+'</div>'
}
function options93(){
 const row=(icon,tone,label,action,value='')=>`<button class="item891" onclick="${action}">${mark93(icon,tone)}<strong>${esc(label)}</strong>${value?'<small>'+esc(value)+'</small>':''}<span aria-hidden="true">›</span></button>`
 const goTo=k=>"go('"+k+"891')"
 const zone=zoneName(prefs.zone)
 const alias=document.getElementById('session83')?.textContent.trim()
 return `<h1>${t('Configuració','Configuración')}</h1><p class="sub891">${t('Personalitza la teva experiència','Personaliza tu experiencia')}</p>${transition88()}
 <h2>${t('El meu compte','Mi cuenta')}</h2><div class="box891 profile93">${row('user','gold',alias||t('El meu perfil','Mi perfil'),goTo('account'),zone+' · '+t('Edita el perfil','Editar perfil'))}</div>
 <h2>${t('Personalització','Personalización')}</h2><div class="box891">
 ${row('globe','blue','Idioma',goTo('language'),({ca:'Català',oc:'Aranés',es:'Castellano'})[prefs.lang])}
 ${row('moon','purple',t('Aparença','Apariencia'),goTo('theme'),({auto:t('Automàtic','Automático'),dark:t('Fosc','Oscuro'),light:t('Clar','Claro')})[prefs.theme])}
 ${row('access','pink',t('Accessibilitat','Accesibilidad'),goTo('access'))}
 ${row('grid','gold',t('Personalitzar inici','Personalizar inicio'),"go('home');configure90()")}</div>
 <h2>${t('Preferències','Preferencias')}</h2><div class="box891">
 ${row('bell','gold',t('Notificacions','Notificaciones'),'inbox80()')}
 ${row('pin','green',t('La meva zona','Mi zona'),goTo('account'),zone)}
 ${row('shield','blue',t('Privacitat','Privacidad'),"go('privacy891')")}</div>
 <h2>${t('Aplicació','Aplicación')}</h2><div class="box891">
 ${row('help','blue',t('Ajuda i instal·lació','Ayuda e instalación'),goTo('help'))}
 ${row('refresh','green',t('Cercar actualitzacions','Buscar actualizaciones'),'checkUpdate()',VERSION)}
 <div id="updateStatus" role="status"></div>
 <details class="advanced891"><summary>${mark93('sliders','gray')}${t('Opcions avançades','Opciones avanzadas')}</summary>${transfer86()}</details></div>
 <p class="note891">MRG Studio · ${t('Aplicació independent no oficial','Aplicación independiente no oficial')}</p>`
}
function cardMark93(k){
 return mark93(k==='market'?'bag':k,({guard:'green',waste:'olive',bus:'blue',ride:'blue',meet:'purple',agenda:'purple',market:'orange',sport:'gold',charge:'green',library:'pink',jobs:'teal',neighbor:'green'})[k]||'blue')
}
function bindOrder93(el,move){
 const rows=[...el.querySelectorAll('.choice93')]
 rows.forEach((row,i)=>{
  const handle=row.querySelector('[data-move]')
  let start,over=i,drag=false
  handle.onpointerdown=e=>{
   start=e.clientY;drag=false;over=i
   handle.setPointerCapture(e.pointerId)
  }
  handle.onpointermove=e=>{
   if(start==null||Math.abs(start-e.clientY)<5&&!drag)return
   drag=true
   const dest=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-pos]')
   if(dest&&el.contains(dest))over=Number(dest.dataset.pos)
   rows.forEach((r,j)=>r.classList.toggle('over93',j===over))
  }
  handle.onpointercancel=()=>{start=null;drag=false;rows.forEach(r=>r.classList.remove('over93'))}
  handle.onpointerup=()=>{start=null;rows.forEach(r=>r.classList.remove('over93'));if(drag&&over!==i)move(i,over)}
  handle.onclick=()=>{if(!drag)move(i,i?i-1:rows.length-1);drag=false}
  handle.onkeydown=e=>{
   if(['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();move(i,(i+rows.length+(e.key==='ArrowDown'?1:-1))%rows.length)}
  }
 })
}
function sos93(){
 return `<div class="sos93"><a href="tel:112">${mark93('tel')}<b>112</b>${t('Emergències','Emergencias')}<small>${t('Emergències greus','Emergencias graves')}</small></a><a href="tel:061">${mark93('heart')}<b>061</b>Salut Respon<small>${t('Consultes sanitàries','Consultas sanitarias')}</small></a></div>`
}
function phonesTabs93(){
 return `<div class="chips93" id="phoneTabs93"><button aria-pressed="true" onclick="this.nextElementSibling.setAttribute('aria-pressed',false);this.setAttribute('aria-pressed',true);drawPhones()">${t('Tots','Todos')}</button><button aria-pressed="false" onclick="this.previousElementSibling.setAttribute('aria-pressed',false);this.setAttribute('aria-pressed',true);drawPhones()">${t('Preferits','Favoritos')} <span></span></button></div>`
}
function newsCards93(news){
 const cats=[['all','gray',t('Totes','Todas')],['book','purple','Cultura',/bibliotec|cultur|teatre|concert/],['school','blue',t('Educació','Educación'),/escol|institut|educa|alumn/],['waste','green',t('Serveis','Servicios'),/recollida|residu|servei|aigua|obres/],['star','orange',t('Festes','Fiestas'),/reis|nadal|festa|ranxo|carnestoltes/]]
 return `<h3>${t('Últimes notícies','Últimas noticias')}</h3><div class="chips93">${cats.map(([k,,n],i)=>`<button aria-pressed="${!i}" onclick="filterNews93(this,'${k}')">${n}</button>`).join('')}</div>
 <div id="news93">${news.map(x=>{
  const [key,tone,label]=cats.slice(1).find(c=>c[3].test(norm(x.title)))||['news','blue',t('Actualitat','Actualidad')]
  return agenda781(x).replace('<summary>',`<summary data-news="${key}">${mark93(key,tone)}<span class="tag93" data-color="${tone}">${label}</span>`).replace('</summary>',`<span class="read93">${t('Llegeix notícia','Leer noticia')} ›</span></summary>`)
 }).join('')}</div><p id="none93" hidden>${t('Cap notícia en aquesta categoria','No hay noticias en esta categoría')}</p>`
}
function filterNews93(button,k){
 for(const b of button.parentNode.children)b.setAttribute('aria-pressed',b===button)
 for(const s of document.querySelectorAll('#news93 summary[data-news]'))s.parentNode.hidden=k!=='all'&&s.dataset.news!==k
 document.querySelector('#none93').hidden=!!document.querySelector('#news93 details:not([hidden])')
}
function mandate93(){
 return `<section class="summary93"><small>${t('Mandat municipal','Mandato municipal')} 2023–2027</small><div>${[[13,t('Regidors','Concejales')],[8,t('Govern','Gobierno')],[5,t('Oposició','Oposición')]].map(([v,n])=>`<span><b>${v}</b>${n}</span>`).join('')}</div><i></i><small>${t('Ple de constitució · 2023','Pleno de constitución · 2023')}</small></section>`
}
function sportsTiles93(){
 return '<div class="sportTiles93">'+[['star','gold',t('Preferits','Favoritos'),'favorites'],['football','green',t('Futbol','Fútbol'),'football'],['basket','orange',t('Bàsquet','Baloncesto'),'basket'],['futsal','purple',t('Futbol sala','Fútbol sala'),'futsal']].map(([icon,tone,label,key])=>`<button data-color="${tone}" aria-pressed="${key==='favorites'?ST63.nav===key:ST63.kind===key&&ST63.nav==='competition'}" onclick="resetSports63();${key==='favorites'?"ST63.nav='favorites'":"ST63.kind='"+key+"'"};render()">${mark93(icon,tone)}${label}</button>`).join('')+'</div>'
}
function filterFeed93(){
 const field=document.querySelector('#searchFeed93')
 if(!field)return
 const query=norm(field.value.trim())
 for(const card of document.querySelectorAll('#list83 > [data-created],#items91 > [data-created],#social90 > article')){
  card.hidden=!!query&&!norm(card.textContent).includes(query)
 }
}
function toggleFeed93(button){
 const input=document.querySelector('#searchFeed93')
 input.hidden=!input.hidden
 button.setAttribute('aria-expanded',!input.hidden)
 if(input.hidden){input.value='';filterFeed93()}else input.focus()
}

function hour94(el,event){
 const raw=el.value
 if(!raw||event?.isComposing||event?.inputType?.startsWith('delete'))return
 let next=raw
 if(/^\d{4}$/.test(raw))next=raw.slice(0,2)+':'+raw.slice(2)
 else if(/^\d{3}$/.test(raw)&&(!event||Number(raw.slice(0,2))>23))next='0'+raw[0]+':'+raw.slice(1)
 else if(!event&&/^\d:\d\d$/.test(raw))next='0'+raw
 if(next!==raw)el.value=next
}
function toggleRide94(btn){
 const panel=document.querySelector('#find90')
 panel.hidden=!panel.hidden
 btn.setAttribute('aria-expanded',!panel.hidden)
}
function mobility94(){
 const get=k=>document.getElementById('mob-'+k)
 busRows94(get('bus'),cards90().find(c=>c.key==='bus')||{target:'',stop:''})
 const charge=get('charge'),rides=get('ride')
 const show=()=>{
  const text=chargeText90(cards90().find(c=>c.key==='charge')?.target)
  charge.innerHTML=text==='—'?t('Consulta els punts de recàrrega','Consulta los puntos de recarga'):text.split('<br>').slice(0,2).join('<br>')
 }
 show()
 loadCharging781().then(show).catch(show)
 api90('list').then(data=>{
  const rows=live90('ride',data).sort((a,b)=>(a.next||a.p.date).localeCompare(b.next||b.p.date)||a.p.time.localeCompare(b.p.time))
  rides.innerHTML=rows.slice(0,2).map(({p,next})=>`<span><b>${esc(p.time)}</b> ${esc(p.origin)} → ${esc(p.title)}<small>${esc(fmt91(next||p.date))}</small></span>`).join('')||t('Cap trajecte disponible','Sin trayectos disponibles')
 }).catch(()=>{rides.textContent=t('Consulta els trajectes i reserves','Consulta los trayectos y reservas')})
}
function bin94(label){
 const k=norm(label)
 const [tone,path]=/organ/.test(k)?['orange','M12 7C1 1 1 15 7 21l5-1 5 1C23 15 23 1 12 7ZM12 7q0-5 5-5']:
 /envas/.test(k)?['gold','M3 7l9-5 9 5v10l-9 5-9-5ZM3 7l9 5 9-5M12 12v10M8 4l9 5']:
 /paper|papel/.test(k)?['blue','M5 2h10l4 4v16H5ZM9 8h4m-4 5h6m-6 4h6']:
 /vidr/.test(k)?['green','M9 2h6v6l3 5v8H6v-8l3-5ZM9 6h6M6 14h12']:
 /textil|bolquers|pañal/.test(k)?['purple','M3 5h18v6q0 10-9 10T3 11ZM3 10q8 0 8 11m2 0q0-11 8-11']:
 /especial/.test(k)?['orange','M12 3 2 21h20ZM12 10v4m0 3v.1']:
 /volumin/.test(k)?['teal','M5 12V6h14v6M3 11h4v4h10v-4h4v9H3Z']:
 ['gray','M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7']
 return `<span class="mark93" data-color="${tone}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="${path}"/></svg></span>`
}
function days94(zone,full=false){
 return `<div class="waste93 days94">${[0,1].map(n=>{
  const date=dateOffset(n),value=wasteDay(date,zone),none=value===t('Sense servei','Sin servicio')
  return `<div class="day781"><small>${n?t('Demà','Mañana'):t('Avui','Hoy')} · ${fmt91(date)}</small>
   ${none?`<strong>${mark93('meet','gray')}${t('Sense recollida','Sin recogida')}</strong><small>${t('No cal treure cap cubell','No hay que sacar ningún cubo')}</small>`:value.split(' · ').map(v=>`<strong>${/org|envas|paper|papel|vidr|resta|tèxtil|textil|bolquer|pañal/i.test(v)?bin94(v):mark93('help','gray')}${esc(v)}</strong>`).join('')}
   ${full?labelWaste91(date,zone):''}</div>`
 }).join('')}</div>`
}
function rideActive94(panel){
 const active=!!(panel.querySelector('input[type=search]').value||panel.querySelector('select').value||panel.querySelector('[name=ownride]').checked)
 document.querySelector('.rideTools94 [aria-expanded]').classList.toggle('filtered94',active)
}

function mail95(){
 choice85=null
 tab79='news'
 open79()
}
async function loadChats95(host){
 const title=`<h3>${tr79('Missatges privats','Mensajes privados')}</h3>`
 host.innerHTML=title+'…'
 try{
  const {messages,items}=await api90('list')
  if(!host.isConnected)return
  const threads=new Map()
  for(const m of messages){
   const item=items.find(x=>x.kind==='market'&&x.id===m.item)
   if(!item)continue
   const key=JSON.stringify([item.id,m.peer])
   if(!threads.has(key))threads.set(key,{item,peer:m.peer,rows:[]})
   threads.get(key).rows.push(m)
  }
  host.innerHTML=title+([...threads.values()].map(({item,peer,rows})=>`
   <details><summary>${mark93('bag','orange')}<span><strong>${esc(item.p.title)}</strong><small>${esc(rows[0].body)}</small></span></summary>
    ${rows.reverse().map(m=>`<p class="${m.mine?'mine95':''}"><b>${m.mine?tr79('Tu','Tú'):tr79('Rebut','Recibido')}</b> · ${esc(m.body)}</p>`).join('')}
    ${item.state==='live'&&item.current?`<form data-id="${Number(item.id)}" data-peer="${esc(item.mine?peer:'')}"><label>${tr79('Resposta','Respuesta')}<textarea name="body" required maxlength="400"></textarea></label>${adult90()}<button class="primary">${tr79('Envia','Enviar')}</button><output></output></form>`:''}
   </details>`).join('')||`<p>${tr79('No tens converses disponibles','No tienes conversaciones disponibles')}</p>`)
  host.onsubmit=async e=>{
   e.preventDefault();e.stopPropagation()
   const f=e.target,b=f.querySelector('button')
   if(b.disabled)return
   b.disabled=true
   try{
    await api90('message',{...Object.fromEntries(new FormData(f)),id:Number(f.dataset.id),peer:f.dataset.peer})
    await loadChats95(host)
    if(host.isConnected&&panel79.open){
     const sent=[...host.querySelectorAll('form')].find(x=>x.dataset.id===f.dataset.id&&x.dataset.peer===f.dataset.peer)
     if(sent)sent.closest('details').open=true
    }
   }catch(err){error90(f.querySelector('output'),err);b.disabled=false}
  }
 }catch{
  host.innerHTML=title+`<button onclick="loadChats95(this.parentElement)">${tr79('No s’han pogut carregar. Torna-ho a provar','No se han podido cargar. Reintentar')}</button>`
 }
}
let agendaMode95='next'
function event95(x){
 const date=date67(x.date),locale=prefs.lang==='es'?'es':'ca'
 const title=esc(prefs.lang==='es'&&x.es?x.es:x.title)
 const tone=/biblioteca|conte|lectura/.test(norm(x.title+' '+x.place))?'purple':/esport|partit|cursa/.test(norm(x.title))?'green':'gold'
 const span=x.end&&x.end!==x.date?' · '+t('fins al ','hasta el ')+fmt91(x.end):''
 return `<details class="event95" data-color="${tone}"><summary>
  <time datetime="${esc(x.date)}"><b>${date.getDate()}</b>${date.toLocaleDateString(locale,{month:'short'})}</time>
  <span><small>${date.toLocaleDateString(locale,{weekday:'long'})}${esc(span)}</small>
  <strong>${title}</strong>${x.time?`<b>${esc(x.time)}${x.endTime?' – '+esc(x.endTime):''}</b>`:''}
  ${x.place?`<small>${esc(x.place)}</small>`:''}</span></summary>
  ${note781(x)?`<p>${esc(note781(x))}</p>`:''}
  ${x.place?`<a href="${map40(x.place)}">${t('Mapa','Mapa')}</a> · `:''}
  <a href="${esc(x.url)}" target="_blank" rel="noopener">${t('Fitxa municipal','Ficha municipal')} ↗</a></details>`
}
function agenda95(){
 const now=localDate(),month=agendaMode95==='month'
 const tabs=`<div class="switch29 agendaTabs95">${[['next',t('Pròxims actes','Próximos eventos')],['month',t('Calendari','Calendario')]].map(([k,n])=>`<button aria-pressed="${agendaMode95===k}" onclick="agendaMode95='${k}';render()">${n}</button>`).join('')}</div>`
 if(month)return tabs+calendar67()
 const items=feedItems('agenda').filter(x=>x.date>now||eventDay781(x,now)&&((x.end||x.date)>now||!x.endTime||x.endTime>=clock78())).sort((a,b)=>(a.date+(a.time||'')).localeCompare(b.date+(b.time||'')))
 let prev=''
 return tabs+`<div class="agenda95">${items.map(x=>{
  const group=x.date<=now?t('Avui','Hoy'):x.date===dateOffset(1)?t('Demà','Mañana'):date67(x.date).toLocaleDateString(prefs.lang==='es'?'es':'ca',{month:'long',year:'numeric'})
  const heading=group===prev?'':`<h3>${group}</h3>`
  prev=group
  return heading+event95(x)
 }).join('')||t('Sense actes publicats','Sin eventos publicados')}</div><small>${t('Actualització municipal','Actualización municipal')} · ${esc(fmt91(municipal?.agendaUpdated||municipal?.updated||'—'))}</small>`
}

function zone15(){
 const available=zones.slice(1,-1)
 const selected=viewedZone13||prefs.zone
 const z=available.includes(selected)?selected:available[0]
 const index=zones.indexOf(z),news=zoneNews781(z)
 const image=place82('zones'+index,index===6?photo35(8):index===1?photo35(1):aerial85(z))
 const map='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(z+' Vidreres Girona')
 const contacts=z==='Nucli urbà'?[0,2,4,6]:z==='Aiguaviva Park'?[5]:[]
 const service=(page,icon,tone,label)=>`<button class="tile69" data-tone="${tone}" onclick="go('${page}')">${ico(icon)}<span>${label}</span></button>`
 const sameSource=source91(localDate(),z)===source91(dateOffset(1),z)
 const source=sameSource?source91(localDate(),z):''
 return `<section class="zone96">
  <div class="cover96">${image}
   <label><span>${t('La meva zona','Mi zona')}</span>
    <strong>${esc(z)} <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2"/></svg></strong>
    <select aria-label="${t('Canviar zona','Cambiar zona')}" onchange="viewedZone13=this.value;render()">${available.map(n=>`<option value="${esc(n)}" ${n===z?'selected':''}>${esc(zoneName(n))}</option>`).join('')}</select>
   </label>
   <a class="map96" href="${map}" target="_blank" rel="noopener">${mark93('pin','green')}Mapa</a>
  </div>
  <div class="head96"><h3>${t('Recollida de residus','Recogida de residuos')}</h3>
   <button onclick="prefs.zone=zones[${index}];save();go('waste')">${t('Calendari','Calendario')} ›</button></div>
  ${z==='Aiguaviva Park'?`<div class="bins96">${mark93('waste','green')}${esc(wasteDay(localDate(),z))}</div>`:days94(z,!sameSource)}
  ${source.length?`<small class="source96">${esc(source)}</small>`:''}
  <div class="menu69">
   ${service('transport','transport','blue',t('Transport','Transporte'))}
   ${service('community','neighbors','green',t('Veïns','Vecinos'))}
   ${service('groups','groups','purple',t('Associacions','Asociaciones'))}
  </div>
  ${news?`<h3>${t('Actualitat de la zona','Actualidad de la zona')}</h3>${news}`:''}
  ${board87(z)}
  <h3>${t('Telèfons útils','Teléfonos útiles')}</h3>
  <div class="contacts96">${[...contacts,9,10,15].map(i=>serviceCard(services[i])).join('')}</div>
  ${fiesta86(z)}
  <h3>${t('Llocs i activitats','Lugares y actividades')}</h3>
  ${place781(z)}
  ${z==='La Goba'?`<div class="local96">${[['Piscina','Piscina'],['Xiringuito','Chiringuito'],['Activitats veïnals','Actividades vecinales']].map((x,i)=>i?`<span>${i===1?mark93('parasol','orange'):mark93('group','purple')}${t(...x)}</span>`:`<span>${mark93('pool','blue')}<a href="${map40('Piscina La Goba')}" target="_blank" rel="noopener">Piscina · Mapa ↗</a></span>`).join('')}<small>${t('Informació aportada per un veí · Horaris pendents','Información aportada por un vecino · Horarios pendientes')}</small></div>`:''}
  <section class="population96"><h3>${t('Evolució de la població','Evolución de la población')}</h3>
   <strong>${population14[z].toLocaleString('ca-ES')}</strong> ${t('habitants','habitantes')} · 2025
   ${evolution78(z)}
   <small>${t('Entitat singular','Entidad singular')} · <a href="https://idescat.cat/codis/?c=172137&id=50&n=9&t=01-01-2025">Idescat</a></small>
   <small>${t('Habitatges · Sense dada oficial','Viviendas · Sin dato oficial')}</small>
  </section>
 </section>`
}

// Shared, text-free art. Translated headings remain available to screen readers.
const art98={
 sports:'sports',schools:'schools',restaurants:'restaurants',shops:'shops',health:'health',library:'library',
 charging:'charging',transport:'bus',mobility:'bus',carpool:'car',waste:'waste',weather:'weather',market:'market',
 community:'community',drafts83:'community',youth:'youth',meetups:'youth',senior:'senior',jobs:'jobs',festes:'festes',agenda:'agenda',
 phones:'phones',participa:'volunteer',groups:'volunteer',news:'news',memory:'games',daily:'games',politics:'vote',elections:'vote',results29:'vote',
 figures:'town',settings:'town',quicksettings:'town',help891:'phones',account891:'community',language891:'news',theme891:'weather',access891:'volunteer',privacy891:'phones'
}
function illustration98(key,title,tag){
 return `<div class="cover85 art98"><img src="media/menu98-${key}.webp" alt="" decoding="async"><${tag}>${title}</${tag}></div>`
}
function cover97(key,title,original){
 const id=({routes:0,history:1,farms891:6})[key]
 const tag=original.startsWith('<h1')?'h1':'h2'
 const art=art98[key]
 if(!art&&id===undefined)return original
 const banner=art?illustration98(art,title,tag):familyPhoto85('',title,id).replaceAll('h3>',tag+'>')
 return '<div class="hero97">'+banner+'</div>'
}
function rating97(i){
 const root=document.getElementById('restresults53')
 if(!root?.scores)return root?.failed?'':'…'
 const score=root.scores.get(restData53[i][0])
 const hint=score?score.score.toLocaleString(prefs.lang==='es'?'es':'ca',{minimumFractionDigits:1})+' / 5 · '+score.total+' '+t('vots','votos'):t('Sigues el primer a valorar','Sé el primero en valorar')
 return `<details><summary>${[1,2,3,4,5].map(n=>n<=Math.round(score?.score||0)?'★':'☆').join('')} <small>${hint}</small></summary>
 ${t('La teva valoració','Tu valoración')} <div>${[1,2,3,4,5].map(n=>`<button aria-label="${n} / 5" aria-pressed="${score?.mine===n}" onclick="ratings97(${i},${n})">${n<=score?.mine?'★':'☆'}</button>`).join('')}</div><small role="status"></small></details>`
}
async function ratings97(i,stars){
 const root=document.getElementById('restresults53')
 if(root.pending)return
 root.pending=true
 try{
  const {ratings}=await api90(stars?'rate':'ratings',stars?{venue:restData53[i][0],stars}:{})
  root.scores=new Map(ratings.map(r=>[r.venue,r]))
 }catch{
  root.failed=true
  if(!stars&&root.isConnected){
   const note=document.createElement('small')
   note.textContent=t('Valoracions no disponibles. Comprova la connexió i el perfil.','Valoraciones no disponibles. Comprueba la conexión y el perfil.')
   root.before(note)
  }
  if(stars){
   const msg=root.querySelector('[data-score="'+i+'"] [role=status]')
   if(msg)msg.textContent=t('No s’ha desat el vot','No se ha guardado el voto')
   return
  }
 }finally{root.pending=false}
 if(!root.isConnected)return
 const top=document.getElementById('best97')
 top.disabled=!root.scores
 if(top.checked)drawRestaurants53()
 else root.querySelectorAll('[data-score]').forEach(el=>el.innerHTML=rating97(+el.dataset.score))
}

// Full waste view. Keep the two-day summary in Zona.
function collection100(zone){
 if(!Number.isInteger(catalog86.sectors[zone]))return `<div class="block781">${esc(wasteDay(dateOffset(0),zone))}</div>`
 const day=n=>{
  const date=dateOffset(n),v=wasteDay(date,zone),codes=codes86(date,zone)
  const none=v===t('Sense servei','Sin servicio')
  const labels=[t('Avui','Hoy'),t('Demà','Mañana'),t('Demà passat','Pasado mañana')]
  const items=v.includes(' · ')?v.split(' · '):v.split(/, | (?:i|y) (?=bolquers|pañales|orgànica|orgánica|envasos|envases)/i)
  return `<article class="pickup100"><div class="date100"><b>${labels[n]}</b><span>${fmt91(date)}</span></div>
  ${!n&&codes?`<h3>${t('Què toca treure?','¿Qué toca sacar?')}</h3>`:''}
  ${none?`<strong>${t('Sense recollida','Sin recogida')}</strong><small>${t('No cal treure cap cubell','No hay que sacar ningún cubo')}</small>`:!codes?esc(v):`<div class="bins100">${items.map(label=>`<div>${bin94(label)}<b>${esc(label)}</b></div>`).join('')}</div>`}
  ${labelWaste91(date,zone)}</article>`
 }
 return `<div class="collection100">${day(0)}${day(1)}${day(2)}<button onclick="jump93('cal86')">${t('Calendari de recollida','Calendario de recogida')} <b>${t('Veure mes','Ver mes')} ›</b></button></div>`
}
function degrees100(v,unit='°'){
 if(!Number.isFinite(v))return '—'
 const tone=v<=5?'blue':v<=15?'teal':v<24?'gold':v<30?'orange':'hot'
 return `<span class="temp100" data-color="${tone}">${Math.round(v)}${unit}</span>`
}
function sky100(code,max,wind){
 const [tone,label]=code>=95?['purple',t('Tempesta','Tormenta')]:
 (code>=71&&code<=77)||code===85||code===86?['ice',t('Neu','Nieve')]:
 code>=51?['blue',t('Pluja','Lluvia')]:
 [45,48].includes(code)?['gray',t('Boira','Niebla')]:
 wind>=35?['teal',t('Vent','Viento')]:max>=30?['hot','Calor']:
 code<=1?['gold','Sol']:['gray',t('Núvols','Nubes')]
 const glyph=tone==='teal'?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 8h12a3 3 0 1 0-3-3M2 12h17a3 3 0 1 1-3 3M3 16h6a3 3 0 1 1-3 3"/></svg>':weatherIcon(tone==='gold'?0:code)
 return `<span class="sky100" data-color="${tone}">${glyph}${label}</span>`
}
function week100(d){
 return `<section class="week100"><div class="row100"><span>${t('Dia','Día')}</span><span>${t('Temps','Tiempo')}</span><span>Precip.</span><span>Mín.</span><span>${t('Màx.','Máx.')}</span></div><div class="forecast">${d.time.map((date,i)=>`<div class="row100"><b>${dayName(date,i)}</b>${sky100(d.weather_code[i],d.temperature_2m_max[i],d.wind_speed_10m_max?.[i])}<span>${d.precipitation_probability_max[i]}%</span>${degrees100(d.temperature_2m_min[i])}${degrees100(d.temperature_2m_max[i])}</div>`).join('')}</div></section>`
}

function ask101(message,detail='',destructive=false){
 return new Promise(resolve=>{
  const dialog=document.createElement('dialog')
  dialog.className='ask101'
  dialog.setAttribute('aria-labelledby','question101')
  const remove=destructive||/eliminar|esborrar/i.test(message)
  dialog.innerHTML=`<form method="dialog">
   <svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="${remove?'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7':'M12 3a9 9 0 1 0 .01 0M12 8v5m0 3v.1'}"/></svg>
   <h2 id="question101"></h2><p></p>${remove?`<small>${t('Aquesta acció no es pot desfer.','Esta acción no se puede deshacer.')}</small>`:''}
   <footer><button autofocus value="cancel">${t('Cancel·lar','Cancelar')}</button><button class="${remove?'danger101':'primary'}" value="ok">${remove?t('Eliminar','Eliminar'):t('Confirma','Confirmar')}</button></footer></form>`
  dialog.querySelector('h2').textContent=message
  dialog.querySelector('p').textContent=detail
  dialog.onclose=()=>{dialog.remove();resolve(dialog.returnValue==='ok')}
  document.body.append(dialog)
  dialog.showModal()
 })
}

function graph16(rows,rain){
 const values=rows.flatMap(r=>rain?[r.rain]:[r.min,r.max])
 const hi=Math.ceil(Math.max(...values)/4)*4||4
 const lo=rain?0:Math.min(Math.floor(Math.min(...values)/4)*4,hi-4)
 const n=rows.length,step=280/n,x=i=>34+(i+.5)*step,y=v=>138-122*(v-lo)/(hi-lo)
 const avg=rows.reduce((s,r)=>s+r.rain,0)/n
 const label=r=>r.key.length===4?r.key:month17(r.key)
 const text=(x,y,v,anchor='middle')=>`<text x="${x}" y="${y}" font-size="10" text-anchor="${anchor}" fill="currentColor">${v}</text>`
 const grid=Array.from({length:5},(_,i)=>{
  const v=lo+i*(hi-lo)/4
  return `<path stroke="currentColor" opacity=".14" d="M34 ${y(v)}h280"/>${text(30,y(v)+3,v,'end')}`
 }).join('')
 const line=(key,color)=>{
  let path='M'+x(0)+' '+y(rows[0][key])
  rows.slice(1).forEach((r,i)=>{
   const mid=x(i)+step/2
   path+=` C${mid} ${y(rows[i][key])} ${mid} ${y(r[key])} ${x(i+1)} ${y(r[key])}`
  })
  return `<defs><linearGradient id="t101${key}" x2="0" y2="1"><stop stop-color="${color}" stop-opacity=".18"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs>
  <path d="${path} V138 H${x(0)}Z" fill="url(#t101${key})"/><path d="${path}" stroke="${color}" stroke-width="2.2" fill="none"/>
  ${rows.map((r,i)=>`<circle cx="${x(i)}" cy="${y(r[key])}" r="2.3" fill="${color}"/>`).join('')}`
 }
 const marks=rain?rows.map((r,i)=>`<rect x="${x(i)-step*.34}" y="${y(r.rain)}" width="${step*.68}" height="${138-y(r.rain)}" rx="3" fill="#227ebd" opacity="${.44+.56*r.rain/hi}" stroke="${r.rain&&r.rain===Math.max(...values)?'currentColor':'none'}"/>`).join('')+`<path d="M34 ${y(avg)}h280" stroke="currentColor" stroke-dasharray="4 4"/>`:line('max','#eb8038')+line('min','#358ad7')+line('mean','#299774')
 const detail=r=>label(r)+(r.key.length===7?' '+r.key.slice(0,4):'')+' · '+(rain?r.rain.toFixed(1)+' mm':[r.max,r.mean,r.min].map(v=>v.toFixed(1)+'°').join(' / '))
 const targets=rows.map((r,i)=>`${i%Math.ceil(n/7)===0?text(x(i),155,label(r)):''}<rect class="hit101" tabindex="0" role="button" aria-label="${detail(r)}" x="${x(i)-step/2}" y="0" width="${step}" height="160" fill="transparent"/>`).join('')
 return `<svg viewBox="0 0 324 162" role="group" aria-label="${rain?'mm':'°C'}">${grid}${marks}${targets}</svg>
 <small>${rain?'┄ '+t('Mitjana','Media')+' '+avg.toFixed(1)+' mm':`<i style="background:#eb8038"></i>${t('Màx.','Máx.')} · <i style="background:#299774"></i>${t('Mitjana','Media')} · <i style="background:#358ad7"></i>${t('Mín.','Mín.')}`}</small>
 <output>${detail(rows[n-1])}</output>`
}
function highlight101(e){
 const target=e.target.closest?.('.hit101')
 if(!target)return
 const fig=target.closest('figure')
 fig.querySelector('.selected101')?.classList.remove('selected101')
 target.classList.add('selected101')
 fig.querySelector('output').textContent=target.getAttribute('aria-label')
}
for(const type of ['click','focusin','pointerover'])document.addEventListener(type,highlight101)
