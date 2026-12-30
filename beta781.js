// Presentation helpers for the single-page shell. No network or storage on import.
function zonePicker781(full=false){
 return `<label class="picker781">${full?`${mark93('pin','gold')}<span><small>${t('La teva zona','Tu zona')}</small><strong>${esc(zoneName(prefs.zone))}</strong></span><b>${t('Canviar','Cambiar')} ⌄</b>`:t('Zona','Zona')}<select aria-label="${t('Canviar zona','Cambiar zona')}" onchange="prefs.zone=this.value;viewedZone13=null;save()">${zones.map(z=>`<option value="${esc(z)}" ${prefs.zone===z?'selected':''}>${esc(zoneName(z))}</option>`).join('')}</select></label>`
}
function waste781(){
 return `<div class="waste93">${zonePicker781(true)}${days94(prefs.zone,true)}${codes86(dateOffset(1))?'':`<small>${esc(nextWaste78())}</small>`}</div>`
}
function shiftRows781(){
 return Object.entries(shifts78()).flatMap(([day,ids])=>ids.map(id=>[day,pharmacies[id]]))
 .filter(([day,p])=>p&&(day>localDate()||day===localDate()&&clock78()<'21:00')).sort(([a],[b])=>a.localeCompare(b))
}
function guardNote891(active){
 const last=Object.keys(municipal?.guards||{}).sort().at(-1)
 const today=localDate()
 if(guardNetworkError||municipal?.guardsStatus==='fetch_error')
  return t('Ha fallat la consulta del calendari. Confirma la guàrdia abans de sortir.','Falló la consulta del calendario. Confirma la guardia antes de salir.')
 if(municipal?.guardsStatus==='unverified')
  return t('No hem pogut validar el calendari nou. Consulta la font municipal.','No se ha podido validar el calendario nuevo. Consulta la fuente municipal.')
 if(!last||!municipal.guardsUpdated)return t('Calendari pendent de verificar.','Calendario pendiente de verificar.')
 if(last<today||last===today&&clock78()>='21:00')
  return t('Últim torn publicat finalitzat. No hi ha dates posteriors confirmades.','Último turno publicado finalizado. No hay fechas posteriores confirmadas.')
 if(municipal.guardsUpdated<dateOffset(-2))
  return t('Còpia antiga. Confirma el torn amb la farmàcia.','Copia antigua. Confirma el turno con la farmacia.')
 if(active)return ''
 if(clock78()<'09:00'||clock78()>='21:00')
  return t('Fora de l’horari de guàrdia municipal (9–21 h).','Fuera del horario de guardia municipal (9–21 h).')
 return t('El calendari municipal no indica cap torn local avui.','El calendario municipal no indica ningún turno local hoy.')
}
function guard781(home=false){
 const college=college91(home);if(home&&college)return college
 const rows=shiftRows781(),active=active78()!==undefined
 const note=college?'':guardNote891(active)
 const heading=active&&note?t('Torn publicat · cal confirmar','Turno publicado · confirmar'):active?t('De guàrdia ara','De guardia ahora'):t('Propera guàrdia local','Próxima guardia local')
 const list=rows.slice(0,home?1:6).map(([day,[name,phone,address]])=>`
 <div class="shift781"><small>${esc(prettyDate19(day))} · 09–21 h</small><strong>${esc(name)}</strong>
 <a href="${map40(address)}" target="_blank" rel="noopener">${esc(address)}</a>
 <a class="phone781" href="tel:${phone}">☎ ${phone}</a></div>`).join('')
 if(college&&!rows.length)return college
 return college+`<section class="block781 guard781"><strong>${ico('health')} ${rows.length?heading:t('Farmàcies','Farmacias')}</strong>
 ${note?`<small>${note}</small>`:''}
 ${list}${home&&rows.length?`<button onclick="go('health')">${t('Calendari','Calendario')} →</button>`:`<a href="https://vidreres.cat/farmacies-de-guardia/">${t('Consulta oficial','Consulta oficial')} ↗</a>`}
 ${home?'':`<small>${t('Calendari municipal','Calendario municipal')} · ${esc(fmt91(municipal?.guardsUpdated||'—'))}</small>`}</section>`
}
function market781(){
 const offset=(4-new Date(localDate()+'T12:00Z').getUTCDay()+7)%7
 const dates=marketDates89(offset),day=dates[0]
 const streets=['Carrer Pau Casals','Plaça Lluís Companys','Plaça de l’Església','Passatge Casino','Carrer Catalunya']
 return `<h1>${t('Mercat de Vidreres','Mercado de Vidreres')}</h1><p class="sub891">${t('Comerç de proximitat · Cada dijous','Comercio de proximidad · Cada jueves')}</p>
 <div class="hero891"><small>${t('Pròxim mercat previst · horari habitual','Próximo mercado previsto · horario habitual')}</small>
 <h2>${new Intl.DateTimeFormat(prefs.lang==='es'?'es-ES':prefs.lang==='oc'?'oc':'ca-ES',{weekday:'long',day:'numeric',month:'long',timeZone:'Europe/Madrid'}).format(new Date(day+'T12:00Z'))}</h2><strong>08:00 – 14:00</strong>
 <p>${t('Algunes parades pleguen a les 13 h. Confirma els canvis per festius.','Algunos puestos cierran a las 13 h. Confirma los cambios por festivos.')}</p>
 <button class="cta891" onclick="reminder86('${day}')">${t('Afegeix al calendari','Añadir al calendario')}</button></div>
 ${stalls88()}
  <details><summary>${t('Properes dates previstes','Próximas fechas previstas')}</summary>
 ${dates.slice(1,5).map(d=>'<p>'+prettyDate19(d)+'</p>').join('')}
 <small>${t('Confirma els canvis per festius amb l’Ajuntament.','Confirma los cambios por festivos con el Ayuntamiento.')}</small></details>${place82('market')}
 <div class="block781"><h3>${t('Parades','Puestos')}</h3><div class="products781">
 ${[['🍐','Alimentació','Alimentación'],['🧵','Tèxtil','Textil'],['👞','Calçat','Calzado'],['🧺','Artesania','Artesanía']].map(([symbol,a,b])=>`<span><i aria-hidden="true">${symbol}</i>${t(a,b)}</span>`).join('')}</div>
 <h3>${t('Circuit del mercat','Circuito del mercado')}</h3>
 <p>${streets.join(' · ')}</p>
 <details><summary>${t('Referències del centre històric','Referencias del centro histórico')}</summary>${['casino','santa-maria'].map(key=>photo35(photos35.findIndex(x=>x[1]==='media/'+key+'.webp'))).join('')}</details>
 <button onclick="this.outerHTML='<iframe class=marketMap88 title=OpenStreetMap src=https://www.openstreetmap.org/export/embed.html?bbox=2.776,41.787,2.785,41.793></iframe>'">${t('Mapa del centre','Mapa del centro')} · OpenStreetMap</button>
 <p><a href="${map40(streets[1])}">${t('Com arribar a','Cómo llegar a')} ${streets[1]} ↗</a></p>
 <p>${t('Confirma els canvis per festius abans de sortir.','Confirma los cambios por festivos antes de salir.')}</p>
 ${link('https://vidreres.cat/wp-content/uploads/2024/03/Ordenanca-reguladora-de-la-venda-no-sedentaria.pdf','Ordenança municipal','Ordenanza municipal')}</div>
 <button onclick="go('shops')">${t('Comerç local','Comercio local')} →</button>`
}
function weekend781(teams){
 const day=new Date(localDate()+'T12:00Z').getUTCDay()
 const sat=dateOffset(-((day+1)%7)),sun=dateOffset(1-((day+1)%7))
 const rows=teams.flatMap(x=>['results','pending'].flatMap(k=>(k==='results'?matches63(x,k):pending63(x)).filter(r=>r.date===sat||r.date===sun).map(r=>[x,r,k])))
 return `<details class="week781"><summary>${t('Cap de setmana','Fin de semana')} · ${prettyDate19(sat)} · ${rows.length}</summary>
 ${rows.map(([x,r,k])=>`<button onclick="open63('${token63(x)}')">${esc(name63(x))} · ${esc(short63(x.club))}</button>${match63(x,r,k)}`).join('')||t('Sense partits confirmats','Sin partidos confirmados')}</details>`
}
function libraryHours781(){
 for(let n=0;n<8;n++){
  const date=dateOffset(n),day=new Date(date+'T12:00Z').getUTCDay(),summer=['07','08'].includes(date.slice(5,7))
  const slots=summer?(day===1?['15:00–20:00']:day>=2&&day<=5?['09:30–13:30']:[]):[...(day>=2?['10:00–13:00']:[]),...(day>=1&&day<=5?['16:00–20:00']:[])]
  for(const slot of slots){
   const [start,end]=slot.split('–')
   if(!n&&end<=clock78())continue
   const open=!n&&start<=clock78()
   return `<p class="hours781">${open?t('Tanca a les','Cierra a las'):t('Propera obertura','Próxima apertura')} · <strong>${open?end:(n?prettyDate19(date):t('Avui','Hoy'))+' · '+start}</strong></p><small>${t('Horari habitual, excepte festius i canvis puntuals.','Horario habitual, salvo festivos y cambios puntuales.')}</small>`
  }
 }
}
function agenda781(x){
 const when=[prettyDate19(x.date)+(x.end&&x.end!==x.date?' – '+prettyDate19(x.end):''),x.time,x.place].filter(Boolean).join(' · ')
 return `<details class="block781 story781"><summary><small>${esc(when)}</small><strong>${esc(prefs.lang==='es'&&x.es?x.es:x.title)}</strong></summary>
 ${note781(x)?`<p>${esc(note781(x))}</p>`:''}
 ${x.endTime?`<p>${t('Final','Fin')} · ${esc(x.endTime)}</p>`:''}
 ${x.place?`<a href="${map40(x.place)}">${t('Mapa','Mapa')}</a> · `:''}
 <a href="${esc(x.url)}" target="_blank" rel="noopener">${t('Fitxa municipal','Ficha municipal')} ↗</a></details>`
}
function libraryEvents781(){
 const seen=new Set()
 return feedItems('agenda').filter(x=>x.date>=localDate()||eventDay781(x,localDate()))
 .filter(x=>/biblioteca|biblio|club de lectura/i.test(x.place+' '+x.title))
 .filter(x=>{
  const key=[x.date,x.time,norm(x.title)].join('|')
  if(seen.has(key))return false
  seen.add(key)
  return true
 }).sort((a,b)=>(a.date+(a.time||'')).localeCompare(b.date+(b.time||''))).slice(0,6).map(agenda781).join('')||`<p>${t('Sense activitats confirmades','Sin actividades confirmadas')}</p>`
}
function shopStar781(index,name){
 const selected=read63('shopStars781',[]).includes(name)
 return `<button class="star781" aria-label="${t('Preferit','Favorito')} · ${esc(name)}" aria-pressed="${selected}" onclick="toggleShop781(${index})">${selected?'♥':'♡'}</button>`
}
let shopNames781=[]
function toggleShop781(i){
 const name=shopNames781[i],items=new Set(read63('shopStars781',[]))
 if(items.has(name))items.delete(name);else items.add(name)
 save63('shopStars781',[...items]);drawShops()
}
function opening781(phone,check=false){
 const time=clock78(),day=new Date(localDate()+'T12:00Z').getUTCDay()
 let open
 if(phone==='611425515')open=(day===0||day>=3)&&time>='12:00'&&time<'16:00'||[5,6].includes(day)&&time>='19:00'&&time<'23:30'
 if(phone==='972851182')open=time>='06:00'||time<'01:00'
 if(open===undefined)return ''
 const holiday=['12-24','12-25','12-26','12-31','01-01','01-05','01-06'].includes(localDate().slice(5))
 if(check)return open&&!holiday
 return `<small class="hours781">${holiday?t('Confirma l’horari especial','Confirma el horario especial'):open?t('Obert segons horari habitual','Abierto según horario habitual'):t('Tancat segons horari habitual','Cerrado según horario habitual')}</small>`
}
function zoneNews781(z){
 const term=norm(z).replace(/^(la |el )/,'').replace(/ park$/,'')
 return [...feedItems('news'),...feedItems('agenda')].filter(x=>!/(mercat setmanal|mercado semanal)/.test(norm(x.title))&&norm(x.title+' '+(x.place||'')).includes(term)).slice(0,4).map(agenda781).join('')
}

// Read the validated main snapshot even when Pages skips bot commits.
async function snapshot781(file,options,validator){
 if(typeof google81!=='undefined'||['lolo0711.github.io','vidreres-a-ma-beta-078.singledeck32.chatgpt.site','vidreres-a-ma-0791.singledeck32.chatgpt.site','vidreres-a-ma-080.singledeck32.chatgpt.site'].includes(location.hostname)){
  try{
   const response=await fetch('https://raw.githubusercontent.com/lolo0711/vidreres_a_ma/main/'+file.slice(2),{
    ...options,credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(4500)})
   if(response.ok&&validator(await response.clone().json()))return response
  }catch{}
 }
 return fetch(file,options)
}
function eventDay781(x,day){
 return day>=localDate()&&x.date<=day&&(x.end||x.date)>=day&&!(day==='2027-01-01'&&x.url.endsWith('/piv-parc-infantil-de-nadal/'))
}
function note781(x){
 const slug=x.url.split('/').filter(Boolean).pop()
 const facts={
  'club-de-lectura-juvenil-14':['Lectura · Noceà, de Ricard Efa.','Lectura · Noceà, de Ricard Efa.'],
  'taller-fem-un-gran-pessebre-a-la-biblio':['A partir de 6 anys. Cal inscripció prèvia.','A partir de 6 años. Requiere inscripción previa.'],
  'taller-descriptura-creativa':['Amb Marta Masó, de l’Hivernacle.','Con Marta Masó, de L’Hivernacle.'],
  'obra-els-pastorets-2':['Dues funcions, a les 17 h i a les 19.30 h.','Dos funciones, a las 17 h y a las 19.30 h.'],
  'piv-parc-infantil-de-nadal':['Tancat l’1 de gener.','Cerrado el 1 de enero.'],
  'hora-del-conte-i-joc-de-pistes':['A partir de 5 anys. Cal inscripció prèvia.','A partir de 5 años. Requiere inscripción previa.'],
  'servei-de-recollida-porta-a-porta-durant-les-festes-de-nadal':['Sense servei domèstic el 24 i el 31 de desembre i el 5 de gener.','Sin servicio doméstico el 24 y 31 de diciembre y el 5 de enero.']
 }
 return facts[slug]&&x.date<'2027-01-07'?t(...facts[slug]):''
}
function place781(z){
 const water=['Aiguaviva Park','Puigventós','Terrafortuna','La Goba'].includes(z)
 const facts={
  'Mas Flassià':t('El mas, documentat al segle XIII com a Bellveí, dona nom a la urbanització. La casa actual és del segle XVI.','La masía, documentada en el siglo XIII como Bellveí, da nombre a la urbanización. La casa actual es del siglo XVI.'),
  'Aiguaviva Park':t('El local social és un punt de trobada veïnal. La biblioteca també acull activitats infantils.','El local social es un punto de encuentro vecinal. La biblioteca también acoge actividades infantiles.'),
  'La Goba':t('La piscina ha acollit activitats veïnals com la visita del patge reial el desembre de 2025.','La piscina ha acogido actividades vecinales como la visita del paje real en diciembre de 2025.')
 }
 return `<div class="block781"><button class="context85" data-place="${esc(z)}" onclick="participate82('image',this.dataset.place)">${t('Tens una foto d’aquesta zona? Envia-la!','¿Tienes una foto de esta zona? ¡Envíala!')} ›</button>
 ${facts[z]?`<p>${facts[z]}</p>`:''}
 ${z==='Mas Flassià'?link('https://vidreres.cat/mas-flassia/','Història municipal','Historia municipal'):''}
 ${z==='Aiguaviva Park'?'<a href="mailto:aiguavivaparc@gmail.com">AAVV · Aiguaviva Parc</a>':''}
 ${water?`<p>${t('Servei municipal d’aigua des de l’agost de 2024.','Servicio municipal de agua desde agosto de 2024.')}</p><a href="https://vidreres.cat/wp-content/uploads/2024/11/FAQS_Aigua-def.pdf" target="_blank" rel="noopener">${mark93('waterdrop','teal')} ${t('Gestió de l’aigua','Gestión del agua')} ↗</a>`:''}
 ${z==='Nucli urbà'?place82('town',''):''}
 ${z==='Aiguaviva Park'?'<p>AAVV Barri Aiguaviva Parc · Amics i Joves d’Aiguaviva</p>':''}
 ${z==='Mas Flassià'?photo35(6)+link(map40('Carrer de la Masia, Mas Flassià'),'Carrer de la Masia','Carrer de la Masia'):''}
 
 ${['Terrafortuna','Puigventós'].includes(z)?`<p>${t('Accés per la C-63','Acceso por la C-63')} · ${esc(z)}</p>${link(map40('C-63 '+z),'Mapa','Mapa')} ${link('https://vidreres.cat/visita-a-les-obres-de-la-carretera-c-63-a-vidreres/','Accessos i obres','Accesos y obras')}`:''}
 <a href="${map40('Can Turronet, Orient 40')}" target="_blank" rel="noopener">${mark93('waste','green')} ${t('Oficina de residus','Oficina de residuos')} · Orient, 40 ↗</a></div>`
}
function alerts781(pattern){
 const notices=feedItems('news').filter(x=>pattern.test(norm(x.title))&&x.date>=dateOffset(-45))
 return notices.length?'<h3>'+t('Avisos municipals','Avisos municipales')+'</h3>'+notices.map(agenda781).join(''):''
}
function schoolLinks781(name,phone,email,url){
 return '<div class="schoolLinks781">'+[[phone?'tel:'+phone:'',t('Trucar','Llamar'),'☎'],[email?'mailto:'+email:'',t('Correu','Correo'),'✉'],[map40(name),'Mapa','⌖'],[url,'Web','↗']].filter(v=>v[0]).map(([href,label,icon])=>`<a href="${esc(href)}" aria-label="${esc(label+' · '+name)}" ${href.startsWith('http')?'target="_blank" rel="noopener"':''}><b aria-hidden="true">${icon}</b>${label}</a>`).join('')+'</div>'
}
function localFest781(){
 const dates=[['2027-02-09','Dimarts del Ranxo','Martes del Ranxo'],['2027-09-06','Dilluns de Festa Major','Lunes de Fiesta Mayor']].filter(d=>d[0]>=localDate())
 return dates.length?`<div class="block781 fest781"><strong>${t('Festius locals','Festivos locales')} · 2027</strong>${dates.map(([date,a,b])=>`<div class="festival93"><time datetime="${date}"><b>${date.slice(8)}</b>${new Date(date+'T12:00:00').toLocaleString(prefs.lang==='es'?'es':'ca',{month:'long'})}</time><strong>${t(a,b)}</strong></div>`).join('')}${link('https://vidreres.cat/vidreres-fixa-els-dos-dies-festius-locals-per-a-lany-2027/','Acord del Ple','Acuerdo del Pleno')}</div>`:''
}
function stalls88(){
 const groups=new Map(),sources=new Set()
 let count=0
 for(const [name,x] of Object.entries(contacts79)){
  if(x.category!=='market')continue
  const street=x.address.replace('Lluis','Lluís').replace('C/ ','Carrer ')
  if(!groups.has(street))groups.set(street,[])
  groups.get(street).push(name.replace(/^Mercat · /,''))
  sources.add(x.source)
  count++
 }
 if(!count)return ''
 return `<div class="stalls88"><h2>${t('Troba la teva parada','Encuentra tu puesto')}</h2>
  <input type="search" placeholder="${t('Cerca producte, parada o carrer','Busca producto, puesto o calle')}" aria-label="${t('Cerca al mercat','Buscar en el mercado')}" oninput="filterMarket89(this)">
 <output aria-live="polite">${count} ${t("referències","referencias")}</output>
 ${[...groups].map(([street,rows])=>`<details data-street89 class="box891"><summary>${esc(street)} · ${rows.length}</summary><a href="${map40(street)}">${esc(street)} ↗</a><ul>${rows.map(n=>`<li>${esc(n)}</li>`).join('')}</ul></details>`).join('')}
 <small>${t('Les parades poden variar cada dijous.','Los puestos pueden variar cada jueves.')} Diputació de Girona · ${[...sources].map(url=>`<a href="${esc(url)}">${t('Pàg.','Pág.')} ${esc(new URL(url).searchParams.get('page'))}</a>`).join(' · ')}</small></div>`
}

function filterMarket89(input){
 const q=norm(input.value)
 let total=0
 for(const group of input.parentElement.querySelectorAll('[data-street89]')){
  const street=group.querySelector('a').textContent
  for(const item of group.querySelectorAll('li')){
   item.hidden=!norm(street+' '+item.textContent).includes(q)
   if(!item.hidden)total++
  }
  group.open=!!q
  group.hidden=!group.querySelector('li:not([hidden])')
 }
 input.nextElementSibling.textContent=q?total+' '+(total===1?t('parada','puesto'):t('parades','puestos')):total+' '+t('referències','referencias')
}
function college91(home){
 const d=municipal?.daily91,now=clock78(),today=localDate()
 const rows=d?.date===today?d.rows:[]
 const prior=[municipal?.previous91,d].find(x=>x?.date===dateOffset(-1))
 const active=[...(prior?.rows||[]).filter(x=>x.end<=x.start&&now<x.end),...rows.filter(x=>x.start<=now&&(x.end<=x.start||now<x.end))]
 const local=active.filter(x=>x.town==='VIDRERES')
 const upcoming=rows.filter(x=>x.town==='VIDRERES'&&x.start>now)
 const list=local.length?local:active.length?active:upcoming
 if(!list.length||!rows.length&&active78()!==undefined)return ''
 const label=!active.length?t('Propera guàrdia local','Próxima guardia local'):local.length?t('De guàrdia ara','De guardia ahora'):rows.length?t('Sense torn local ara · a prop','Sin turno local ahora · cerca'):t('Torn local sense confirmar · a prop','Turno local sin confirmar · cerca')
 return `<section class="block781 guard781"><strong>${ico('health')} ${label}</strong>
 ${list.slice(0,home?1:6).map(x=>`<div class="shift781"><small>${esc(x.town)} · ${esc(x.start)}–${esc(x.end)}</small><strong>${esc(x.name)}</strong><a href="${map40(x.address+', '+x.town)}">${esc(x.address)}</a><a class="phone781" href="tel:${esc(x.phone)}">${t('Truca abans','Llama antes')} · ${esc(x.phone)}</a></div>`).join('')}
 <a href="https://www.cofgi.org/farmacies/farmacies-de-guardia">COFGI ↗</a> ${home?`<button onclick="go('health')">${t('Calendari','Calendario')} →</button>`:''}</section>`
}
