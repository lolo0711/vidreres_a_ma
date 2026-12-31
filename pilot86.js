// Dates use the existing Europe/Madrid helpers. Missing ≠ no service.
const symbols86={o:'🍂',p:'▤',e:'♻',s:'✚',r:'●',v:'♢'}
const missing86=()=>t('Pendent de verificar','Pendiente de verificar')
const changes91=new Map()
function week91(date){
 const d=new Date(date+'T00:00Z')
 d.setUTCDate(d.getUTCDate()+4-(d.getUTCDay()||7))
 return Math.ceil(((d-Date.UTC(d.getUTCFullYear(),0,1))/86400000+1)/7)
}
function collection91(date,z=prefs.zone){
 const sector=catalog86.sectors[z]
 if(!Number.isInteger(sector))return {}
 const change=changes91.get('waste-'+date+'-'+z)
 if(change)return {codes:change.codes,source:change.source,confirmed:true,exception:true}
 const sectorDay=catalog86.days[date]?.[sector]
 if(sectorDay!=null)return {codes:sectorDay,confirmed:true}
 const published=catalog86.byZone?.[z]?.[date]
 if(published!=null)return {codes:published,local:true,conflict:date in catalog86.exceptions}
 const general=catalog86.exceptions[date]
 if(general!=null)return {codes:general,confirmed:true,exception:true,general:true}
 // Preserve the two-week interval across ISO week 53 in La Goba.
 if(z==='La Goba'&&date>='2027-01-18'){
  const offset=(Date.parse(date)-Date.UTC(2027,0,4))/86400000
  const ref=new Date(Date.UTC(2027,0,4+offset%14)).toISOString().slice(0,10)
  return {codes:catalog86.byZone[z][ref==='2027-01-05'?'2027-01-12':ref],provisional:true}
 }
 if(date<'2026-02-01')return {}
 // February 2026 starts on Sunday of ISO week 5. Reuse the published
 // weekday for the corresponding ISO week parity, including week 53.
 const dow=new Date(date+'T00:00Z').getUTCDay()
 const ref=1+(week91(date)%2?7:0)+(dow+6)%7
 const key='2026-02-'+String(ref+1).padStart(2,'0')
 return {codes:catalog86.days[key]?.[sector],provisional:true}
}
function codes86(date,z=prefs.zone){return collection91(date,z).codes}
function source91(date,z=prefs.zone){
 const v=collection91(date,z)
 if(v.provisional)return t('Habitual · provisional','Habitual · provisional')
 if(v.conflict)return t('Calendari veïnal · pendent de confirmació municipal','Calendario vecinal · pendiente de confirmación municipal')
 if(v.local)return t('Calendari La Goba','Calendario La Goba')
 return v.confirmed?t('Municipal','Municipal'):''
}
function labelWaste91(date,z=prefs.zone){
 const name=source91(date,z)
 return name?'<small class="source91">'+name+'</small>':''
}
function updateChanges91(entries){
 changes91.clear()
 for(const x of entries)if(x.id?.startsWith('waste-')&&/^[oepsrv]{0,6}$/.test(x.codes))changes91.set(x.id,x)
}
function wasteAdmin91(){
 return `<details class="block781"><summary>${t('Excepcions de recollida','Excepciones de recogida')}</summary>
 <form data-act="waste91"><label>Zona<select name="zone">${Object.keys(catalog86.sectors).map(z=>'<option>'+esc(z)+'</option>').join('')}</select></label>
 <label>${t('Data','Fecha')}<input type="date" name="date" required></label>
 ${Object.keys(symbols86).map(k=>`<label><input type="checkbox" name="fraction" value="${k}">${t(...wasteLabels[k])}</label>`).join('')}
 <p>${t('Sense fraccions = sense servei','Sin fracciones = sin servicio')}</p>
 <label>${t('Font municipal','Fuente municipal')}<input type="url" name="source" placeholder="https://vidreres.cat/…"></label>
 <label><input name="resetRule" type="checkbox">${t('Restaurar calendari','Restaurar calendario')}</label>
 <button class="primary">${t('Desar','Guardar')}</button><output></output></form></details>`
}
async function submitWaste91(form){
 const fd=new FormData(form),msg=form.querySelector('output')
 try{
  const x={action:'waste91',zone:fd.get('zone'),date:fd.get('date'),codes:fd.getAll('fraction').join(''),source:fd.get('source'),reset:fd.has('resetRule')}
  await request79(x)
  const id='waste-'+x.date+'-'+x.zone
  if(x.reset)changes91.delete(id);else changes91.set(id,{...x,id})
  save63('waste91',[...changes91.values()])
  msg.textContent=t('Desat','Guardado')
  if(['home','waste'].includes(page))render()
 }catch{msg.textContent=t('Revisa la font municipal i els permisos','Revisa la fuente municipal y los permisos')}
}
function wasteDay(date,z=prefs.zone){
 if(z==='Aiguaviva Park')return t('Àrees de contenidors amb clau electrònica','Áreas de contenedores con llave electrónica')
 if(!Number.isInteger(catalog86.sectors[z]))return t('Selecciona la teva zona','Selecciona tu zona')
 const codes=codes86(date,z)
 if(codes==null)return missing86()
 const h=holiday.find(x=>x[0]===date)
 if(h&&collection91(date,z).general)return t(h[1],h[2])
 return codes?[...codes].map(k=>t(...wasteLabels[k])).join(' · '):t('Sense servei','Sin servicio')
}
function nextWaste78(){
 let d
 for(let n=1;n<=21;n++)if(codes86(dateOffset(n))){d=dateOffset(n);break}
 return d?source91(d)+' · '+fmt63(d)+' · '+wasteDay(d):''
}
let cursor86,year86=false
function exception91(){
 const point=catalog86.points[prefs.zone]
 return `<section class="block781" id="exception91"><h3>${t('Aportació excepcional','Aportación excepcional')}</h3>${point?`<a href="${esc(point.map)}">${esc(point.address)} ↗</a><p>${esc(t(...point.details))}</p>`:`<p>${t('Punt d’aportació excepcional pendent de confirmar.','Punto de aportación excepcional pendiente de confirmar.')}</p>`}
 </section><section id="office91" class="block781"><h3>${t('Oficina informativa','Oficina informativa')}</h3><strong>Can Turronet</strong>
 <small>${t('Només informació. No és un punt de dipòsit.','Solo información. No es un punto de depósito.')}</small>
<p>C. Orient, 40 · ${t('Dimarts i dijous ·','Martes y jueves ·')} 10–12 h</p><a href="tel:622330825">622 330 825</a> · <a href="mailto:portaporta@vidreres.cat?subject=${encodeURIComponent('Punt excepcional · '+prefs.zone)}&body=${encodeURIComponent('Ubicació, horaris, fraccions admeses i requisits d’accés?')}">portaporta@vidreres.cat</a></section>`
}
function calendar86(){
 if(!Number.isInteger(catalog86.sectors[prefs.zone]))return ''
 cursor86??=new Date(localDate().slice(0,7)+'-01T12:00Z')
 const y=cursor86.getUTCFullYear(),m=cursor86.getUTCMonth(),today=localDate()
 const locale=prefs.lang==='es'?'es':prefs.lang==='oc'?'oc':'ca'
 const name=j=>new Date(Date.UTC(y,j,1)).toLocaleDateString(locale,{month:'long',timeZone:'UTC'})
 const dots=c=>c==null?'':c?[...c].map(k=>`<i class="d86 ${k}">${symbols86[k]}</i>`).join(''):'—'
 function month(j){
  const first=new Date(Date.UTC(y,j,1)),n=new Date(Date.UTC(y,j+1,0)).getUTCDate()
  const dates=Array.from({length:n},(_,i)=>new Date(Date.UTC(y,j,i+1)).toISOString().slice(0,10))
  const known=dates.filter(d=>codes86(d)!=null).length
  const changes=dates.filter(d=>collection91(d).exception)
  return `<section class="month86">${year86?`<h4>${name(j)}</h4>`:''}
  <div class="grid86">${Array.from({length:7},(_,i)=>`<small>${new Date(Date.UTC(2026,1,2+i)).toLocaleDateString(locale,{weekday:'short',timeZone:'UTC'}).replace('.','')}</small>`).join('')}
  ${dates.map((date,i)=>{
   const c=codes86(date),change=changes.includes(date)
   const title=fmt63(date)+' · '+source91(date)+' · '+(change?t('Canvi','Cambio')+' · ':'')+wasteDay(date)
   return `<button class="${c==null?'pending86':c?'pickup86':'off86'}" ${!i?`style="grid-column:${(first.getUTCDay()+6)%7+1}"`:''} ${date===today?'aria-current="date"':''} aria-pressed="false" aria-label="${esc(title)}" onclick="selectDay86(this)">${i+1}<span aria-hidden="true">${dots(c)}</span></button>`
  }).join('')}</div>
  <output aria-live="polite"></output>
  ${dates.some(d=>collection91(d).provisional)?'<small>'+t('Horari habitual provisional. Les excepcions municipals tenen prioritat.','Horario habitual provisional. Las excepciones municipales tienen prioridad.')+'</small>':''}
  ${dates.some(d=>collection91(d).conflict)?'<small>'+t('Per a La Goba es mostra el calendari veïnal. L’avís de festes no especifica les zones.','Para La Goba se muestra el calendario vecinal. El aviso de fiestas no especifica las zonas.')+'</small>':''}
  ${known<dates.length?`<p class="note86">${known}/${dates.length} ${t('dies documentats','días documentados')} · ${t('Dies sense símbol · pendents de confirmar','Días sin símbolo · pendientes de confirmar')}</p>`:''}
  ${changes.length?`<h4>${t('Canvis de servei','Cambios de servicio')}</h4>${changes.map(d=>`<div class="change86"><b>${d.slice(-2)} ${name(j).slice(0,3)}</b><span>${esc(wasteDay(d))}</span></div>`).join('')}`:''}</section>`
 }
 return `<section class="block781" id="cal86"><div class="nav86"><button aria-label="Anterior" onclick="move86(-1)">‹</button><button onclick="year86=!year86;move86(0)">${year86?t('Veure mes','Ver mes'):t('Veure any','Ver año')}</button><button aria-label="${t('Següent','Siguiente')}" onclick="move86(1)">›</button></div>
 <div class="title86"><h3 aria-live="polite">${year86?y:name(m)+' '+y}</h3><button onclick="year86=false;cursor86=null;move86(0,true)">${t('Avui','Hoy')}</button></div>
 <details><summary>${t('Llegenda','Leyenda')}</summary><div class="key86">${Object.keys(symbols86).map(k=>`<span>${dots(k)} ${t(...wasteLabels[k])}</span>`).join('')}<span>— ${t('Sense servei','Sin servicio')}</span></div></details>
 ${year86?Array.from({length:12},(_,i)=>month(i)).join(''):month(m)}
 <a href="https://vidreres.cat/porta-a-porta/">Porta a porta ↗</a>${prefs.zone==='La Goba'?`<p><a href="https://gobasantjaume.com/porta-porta-goba/">La Goba ↗</a> · ${t('Calendari veïnal orientatiu. Prioritat als canvis municipals.','Calendario vecinal orientativo. Prevalecen los cambios municipales.')}</p>`:''}</section>`
}
function selectDay86(button){
 const section=button.closest('section')
 section.querySelector('[aria-pressed=true]')?.setAttribute('aria-pressed','false')
 button.setAttribute('aria-pressed','true')
 section.querySelector('output').textContent=button.getAttribute('aria-label')
}
function move86(n,reset=false){
 if(!reset)cursor86.setUTCMonth(cursor86.getUTCMonth()+n*(year86?12:1))
 const panel=document.querySelector('#cal86'),open=panel.querySelector('details').open
 panel.outerHTML=calendar86()
 document.querySelector('#cal86 details').open=open
 document.querySelectorAll('#cal86 button')[reset?3:n+1].focus({preventScroll:true})
}
function events86(base){
 const list=base.slice(),key=x=>[x.date,x.time||'',x.title.trim().toLowerCase()].join('|')
 for(const e of catalog86.confirmed)if(e.date>=localDate()&&e.confirmed===true&&/^https:\/\//.test(e.url)&&!list.some(x=>key(x)===key(e)||(e.url===x.url&&e.date===x.date&&e.time===x.time)))list.push(e)
 return list
}
function gallery86(items,label){
 return `<div class="photos86">${items.map((id,i)=>`<button onclick="zoom86(this)"><img loading="lazy" decoding="async" alt="${esc(label)} · ${i+1}" src="media/g86t${id}.webp"></button>`).join('')}</div>`
}
function zoom86(b){
 const d=document.createElement('dialog'),img=b.firstChild.cloneNode()
 img.src=img.src.replace('/g86t','/g86f');img.loading='eager'
 d.className='photo86';d.innerHTML=`<button onclick="this.parentNode.close()">× ${t('Tanca','Cerrar')}</button>`
 d.append(img);document.body.append(d);d.onclose=()=>{d.remove();b.focus()};d.showModal()
}
function festaLabel86(text){
 const es={'Infantil':'Infantil','Esport':'Deporte','Gastronomia':'Gastronomía','Festa':'Fiesta','Nadal · representacions i disfresses':'Navidad · representaciones y disfraces','Pare Noel':'Papá Noel','Disfresses i maquillatge':'Disfraces y maquillaje','Trobades a taula':'Encuentros en la mesa','Pessebre':'Belén','Graella':'Parrilla','Submarinisme':'Submarinismo','Paella i cuina':'Paella y cocina','Cartells · Sant Jaume':'Carteles · Sant Jaume'}
 return t(text,es[text]||text)
}
function fiesta86(z){
 const f=catalog86.festival[z];if(!f)return ''
 const next=events86([]).filter(e=>e.zone===z)
 return `<section class="block781"><h3>${t('Festes de','Fiestas de')} ${esc(z)} · ${esc(f.title)}</h3>
 <p>${t('Esport, música i activitats en família.','Deporte, música y actividades en familia.')} ${next.length?next.map(e=>esc(e.date+' '+e.title)).join(' · '):t('Proper programa pendent de confirmació.','Próximo programa pendiente de confirmación.')}</p>
 ${Object.entries(f.archive).map(([yr,rows])=>`<details><summary>${t('Arxiu','Archivo')} · ${yr} · ${t('programa històric','programa histórico')}</summary><small>${z==='La Goba'&&yr==='2026'?'<a href="https://gobasantjaume.com/2026/eventos/fiesta-mayor-de-la-goba-sant-jaume-2026/">24–26/07/2026 ↗</a>':''}</small>${rows.map(([d,h,k,v])=>`<p><b>${d}/07 · ${h}</b> · ${esc(festaLabel86(k))}<br>${esc(v)}</p>`).join('')}</details>`).join('')}
 ${z==='La Goba'?`<p>Aquazumba · ${t('Diumenges d’estiu a les 10 h. Temporada pendent de confirmació.','Domingos de verano a las 10 h. Temporada pendiente de confirmación.')}</p>`:''}
 <details><summary>${t('Galeria i cartells','Galería y carteles')}</summary><small>${t('Fotografies sense data confirmada','Fotografías sin fecha confirmada')}</small>${Object.entries(f.gallery).map(([k,a])=>`<h4>${esc(festaLabel86(k))}</h4>${gallery86(a,festaLabel86(k))}`).join('')}</details></section>`
}
function sportsHealth86(){
 const teams=data63.clubs.flatMap(c=>c.teams)
 const overdue=teams.filter(x=>!x.checkedAt||Date.now()-Date.parse(x.checkedAt)>7*86400000).length
 const rows=data63.clubs.flatMap(c=>c.teams.map(x=>`<li>${esc(c.name)} · ${esc(x.name)} · ${fmt63(x.checkedAt)} / ${fmt63(x.standingsCheckedAt)}</li>`))
 return `<details class="block781"><summary>${t('Cobertura parcial · revisió','Cobertura parcial · revisión')} ${fmt63(data63.updatedAt)}</summary><p>${teams.length} ${t('equips','equipos')} · ${overdue} ${t('sense revisió en 7 dies','sin revisión en 7 días')} · ${teams.filter(x=>!x.latestStandings?.length).length} ${t('sense classificació','sin clasificación')}</p><p>${t('Partits / classificació per equip. Un guió indica data desconeguda.','Partidos / clasificación por equipo. Un guion indica fecha desconocida.')}</p><ul>${rows.join('')}</ul></details>`
}
function marketDate86(offset){return marketDates89(offset)[0]||''}
function marketDates89(offset){
 const days=new Set()
 for(let i=offset-7;i<=offset+364;i+=7){
  const day=dateOffset(i),actual=catalog86.marketChanges[day]??day
  if(actual&&actual>=localDate()&&(actual!==localDate()||clock78()<'14:00'))days.add(actual)
 }
 return [...days].sort()
}
function download86(name,type,content){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([content],{type}));a.download=name;a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function reminder86(date){
 const d=date.replaceAll('-',''),stamp=new Date().toISOString().replace(/[-:]|\.\d+/g,'')
 download86('mercat.ics','text/calendar',['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//MRG Studio//Mercat//CA','BEGIN:VEVENT','UID:mercat-'+d+'@mrgstudio.es','DTSTAMP:'+stamp,'DTSTART;TZID=Europe/Madrid:'+d+'T080000','DTEND;TZID=Europe/Madrid:'+d+'T140000','SUMMARY:Mercat de Vidreres · previsió','LOCATION:Centre de Vidreres','BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Mercat de Vidreres','TRIGGER:-PT30M','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n'))
}
function market86(){
 return `<section class="block781"><h3>${t('Del camp al centre històric','Del campo al centro histórico')}</h3>
 <p>${t('Cada dijous hi predominen les parades d’alimentació, especialment els productes de l’hort i de proximitat.','Cada jueves predominan los puestos de alimentación, en especial los productos de huerta y de proximidad.')}</p>
 ${gallery86(catalog86.marketGallery,'Mercat')}
 <p>${t('La normativa permet muntar les parades a partir de les 6.30 h i exigeix deixar lliure el circuit a les 15 h.','La ordenanza permite montar los puestos desde las 6:30 y exige dejar libre el circuito a las 15:00.')}</p>
 <button onclick="participate82('image','Mercat setmanal')">${t('Aporta una foto del mercat','Aporta una foto del mercado')}</button>
 <p>${link('https://vidreres.cat/el-municipi/', 'Mapa d’aparcaments i mercat municipal','Mapa de aparcamientos y mercado municipal')}</p></section>`
}
function transfer86(){
 return `<details class="block781"><summary>${t('Opcions avançades · preferències','Opciones avanzadas · preferencias')}</summary><p>${t('Desa el fitxer i obre’l al nou domini. Només idioma, zona, tema, lletra i mode senzill. Torna a iniciar sessió i activa els avisos.','Guarda el archivo y ábrelo en el nuevo dominio. Solo idioma, zona, tema, letra y modo sencillo. Vuelve a iniciar sesión y activa las notificaciones.')}</p>
 <button onclick="export86()">${t('Desa el fitxer','Guardar archivo')}</button>
 <button type="button" onclick="this.nextElementSibling.click()">${prefs.lang==='oc'?'Importar preferéncies':t('Importa preferències','Importar preferencias')}</button>
 <input hidden type="file" accept=".json" onchange="import86(this)"><output role="status"></output></details>`
}
function export86(){
 const {lang,zone,theme,font,simple}=prefs
 download86('vidreres.json','application/json',JSON.stringify({lang,zone,theme,font,simple}))
}
async function import86(el){
 try{
  const file=el.files[0];if(!file)return
  el.value=''
  if(file.size>2048)throw Error()
  const {lang,zone,theme,font,simple}=JSON.parse(await file.text())
  if(!['ca','es','oc'].includes(lang)||!zones.includes(zone)||!['auto','light','dark'].includes(theme)||!['17','19','21','23','25'].includes(String(font))||typeof simple!=='boolean')throw Error()
  if(await ask101(t('Substituir les preferències?','¿Sustituir las preferencias?'))){Object.assign(prefs,{lang,zone,theme,font:String(font),simple});save()}
 }catch{el.closest('details').querySelector('output').textContent=t('Fitxer no vàlid','Archivo no válido')}
}
