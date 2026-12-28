// Static times are local to Europe/Madrid. Never infer live arrivals from them.
const transit89={date:'',stop:'',destination:'',reverse:false,stars:false}
function departures89(trips,date,stop,reverse){
 const rows=new Map()
 for(const {calls,line,dates,id} of trips){
  for(let i=0;i<calls.length-1;i++){
   const [origin,local,time,,pickup]=calls[i]
   if(!pickup||!time||(!reverse&&(!local||(stop&&origin!==stop))))continue
   for(let j=calls.length-1;j>i;j--){
    const [end,inTown,,,,drop]=calls[j]
    if(!drop||(reverse?(!inTown||(stop&&end!==stop)||local):inTown))continue
    const destination=reverse?origin:end
    const [vh,vm]=(reverse?calls[j][3]||calls[j][2]:time).split(':').map(Number)
    const serviceDay=new Date(Date.parse(date)-Math.floor(vh/24)*86400000).toISOString().slice(0,10)
    if(!dates.includes(serviceDay))continue
    const minutes=vh%24*60+vm
    const key=JSON.stringify([minutes,line,destination,origin,end])
    if(!rows.has(key))rows.set(key,{id,serviceDay,minutes,line,destination,path:calls.slice(i,j+1)})
    if(!reverse)break
   }
  }
 }
 return [...rows.values()].sort((a,b)=>a.minutes-b.minutes)
}
let feed89, feedDay89
async function timetable89(){
 const valid=x=>Array.isArray(x?.trips)&&x.trips.length>0&&x.trips.every(r=>
  Array.isArray(r.line)&&Array.isArray(r.dates)&&Array.isArray(r.calls)&&r.calls.every(c=>Array.isArray(c)&&typeof c[0]==='string'))
 const r=await snapshot781('./transit89.json',{cache:'no-store'},valid)
 if(!r.ok)throw Error('GTFS')
 const data=await r.json()
 if(data.trips?.length&&!valid(data))throw Error('GTFS')
 data.trips=[...(data.trips||[]),...sagales90()]
 return data
}
async function board89(host){
 const s=transit89
 const hasFav=['busFavorites89','lines91','stops91'].some(k=>read63(k,[]).length)
 s.stars=hasFav
 if(hasFav){s.destination='';s.stop='';s.reverse=false}
 host.innerHTML='<div id="board89">'+loading87()+'</div><details id="operators89" class="block781"><summary>'+t('Línies, fonts i connexions','Líneas, fuentes y conexiones')+'</summary><section class="block781"><a href="https://www.sagales.com/uploads/imagenes/c74edf66d8a92fd26d8a4b8f9fee185f1a5beb55.pdf">Sagalés e4 / 663 · 30/11/2026 · PDF ↗</a><h3>TEISA · L018 / 101</h3>Olot ↔ Santa Coloma de Farners ↔ Vidreres ↔ Lloret de Mar<p>'+t('No admet viatgers entre Vidreres i Lloret.','No admite viajeros entre Vidreres y Lloret.')+'</p><p>L104 · Breda ↔ Vidreres ↔ Santa Coloma de Farners</p><p><a href="https://github.com/teisa-bus/teisa-dades-obertes">GTFS · TEISA (Transports Elèctrics Interurbans, SA)</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> · '+t('Selecció de parades i horaris','Selección de paradas y horarios')+'</p><p><a href="https://www.teisa-bus.com/">TEISA ↗</a> · <a href="tel:972260196">972 260 196</a></p></section>'+bus87()+'</details>'
 const root=host.querySelector('#board89')
 try{
  if(feedDay89!==localDate()){feed89=null;feedDay89=localDate()}
  feed89??=timetable89()
  const data=await feed89
  if(!root.isConnected||host.querySelector('#board89')!==root)return
  if(!data.trips.length)host.querySelector('#operators89').open=true
  const stops=[...new Set(data.trips.flatMap(x=>x.calls.filter(c=>c[1]).map(c=>c[0])))].sort()
  if(!stops.includes(s.stop))s.stop=stops.length===1?stops[0]:''
  root.innerHTML=`<div class="buscontrols">
  <div class="scopeR2"><button>☆ ${t('Preferits','Favoritos')}</button><button>${t('Tots','Todos')}</button></div>
  ${stops.length>1?`<select aria-label="Parada" id="stop89"><option value="">Vidreres · ${t('Totes les parades','Todas las paradas')}</option>${stops.map(x=>`<option ${s.stop===x?'selected':''}>${esc(x)}</option>`).join('')}</select>`:`<strong>${esc(s.stop||'Vidreres')} · ${t('parada de referència','parada de referencia')}</strong>`}
  <div class="busdays"><button>${t('Avui','Hoy')}</button><button>${t('Demà','Mañana')}</button><input id="busdate" type="date" aria-label="${t('Data','Fecha')}"></div>
  <details class="destR2"><summary>${t('Destinació','Destino')}</summary><div id="chips89"></div></details><div class="flags89"><label><input type="checkbox" ${s.reverse?'checked':''}>${t('Tornada','Vuelta')}</label></div></div>
  <section class="box891 pad891 busboard"></section>`
  const date=root.querySelector('#busdate'),list=root.querySelector('.busboard'),chips=root.querySelector('#chips89')
  function draw(){
   const day=s.date||localDate()
   date.value=day
   root.querySelectorAll('.busdays button').forEach((b,i)=>b.setAttribute('aria-pressed',day===dateOffset(i)))
   const all=departures89(data.trips,day,s.stop,s.reverse)
   const favorites=new Set(read63('busFavorites89',[]))
   const lines=read63('lines91',[]),favStops=read63('stops91',[])
   root.querySelectorAll('.scopeR2 button').forEach((btn,i)=>{
    btn.setAttribute('aria-pressed',String(i===0?s.stars:!s.stars))
    btn.onclick=()=>{s.stars=i===0;s.destination='';draw()}
   })
   const options=['',...new Set(all.map(x=>x.destination))]
   chips.hidden=!all.length
   if(!options.includes(s.destination))s.destination=''
   root.querySelector('.destR2 summary').textContent=s.destination||t('Destinació','Destino')
   chips.replaceChildren()
   for(const name of options){
    const b=document.createElement('button')
    b.textContent=name||t('Tots','Todos')
    b.setAttribute('aria-pressed',s.destination===name)
    b.onclick=()=>{s.destination=name;root.querySelector('.destR2').open=false;draw()}
    chips.append(b)
   }
   const [h,m]=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Madrid',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format().split(':').map(Number)
   const now=day===localDate()?h*60+m:day<localDate()?1440:-1
   const rows=all.filter(x=>(!s.destination||x.destination===s.destination)&&(!s.stars||((favorites.size||lines.length||favStops.length)&&(!favorites.size||favorites.has(x.destination))&&(!lines.length||lines.includes(x.line.join(' · ')))&&(!favStops.length||favStops.includes((s.reverse?x.path.at(-1):x.path[0])[0])))))
   const fmt=n=>String(n).padStart(2,'0')
   function row(x){
    const b=document.createElement('article')
    b.className='row89'
    const star=favorites.has(x.destination),n=x.minutes
    b.innerHTML=`<strong>${fmt(Math.floor(n/60))}:${fmt(n%60)}</strong>
    <details><summary>${esc(x.destination)}</summary><ol>${x.path.map(c=>'<li>'+esc(c[0])+'</li>').join('')}</ol></details>
    <button aria-label="${t('Preferit','Favorito')} · ${esc(x.destination)}" aria-pressed="${star}">${star?'★':'☆'}</button>
    <small>${esc(x.line.join(' · '))} · ${esc((s.reverse?x.path.at(-1):x.path[0])[0])}${now>=0&&n>=now?' · '+(n-now)+' min':''}</small>`
    b.querySelector('button').onclick=()=>{
     if(star)favorites.delete(x.destination);else favorites.add(x.destination)
     save63('busFavorites89',[...favorites]);draw()
    }
    if(!s.reverse){
     const details=b.querySelector('details')
     for(const [key,value,title] of [['lines91',x.line.join(' · '),t('Línia','Línea')],['stops91',x.path[0][0],'Parada']]){
      const btn=document.createElement('button'),saved=new Set(read63(key,[]))
      btn.textContent=(saved.has(value)?'★ ':'☆ ')+title+' · '+value
      btn.setAttribute('aria-pressed',String(saved.has(value)))
      btn.onclick=()=>{saved.has(value)?saved.delete(value):saved.add(value);save63(key,[...saved]);draw()}
      details.append(btn)
     }
    }
    return b
   }
   list.innerHTML=`<h3>${s.reverse?t('Tornada a','Vuelta a')+' '+esc(s.stop||'Vidreres'):t('Horaris de pas','Horarios de paso')}</h3><small>${prettyDate19(day)} · ${t('Horari programat','Horario programado')}</small>`
   if(rows.length)list.insertAdjacentHTML('beforeend',`<div class="buslabels891"><span>${t('Hora a Vidreres','Hora en Vidreres')}</span><span>${s.reverse?t('Origen','Origen'):t('Destinació','Destino')}</span></div>`)
   if(!rows.length&&data.teisa&&day>=data.teisa.start&&day<=data.teisa.end&&!all.length){
    const p=document.createElement('p')
    p.textContent=t('Cap expedició programada per a aquesta consulta a les dades disponibles.','Sin expediciones programadas para esta consulta en los datos disponibles.')
    list.append(p)
   }else if(!rows.length){
    const p=document.createElement('p')
    p.textContent=all.length?t('Cap coincidència amb els filtres.','Sin coincidencias con los filtros.'):t('Sense horaris verificats per a aquesta consulta. Consulta les línies i els operadors.','Sin horarios verificados para esta consulta. Consulta las líneas y los operadores.')
    list.append(p)
   }
   list.append(...rows.filter(x=>x.minutes>=now).map(row))
   if(rows.length&&rows.every(x=>x.minutes<now)&&day===localDate())list.insertAdjacentHTML('beforeend','<p>'+t('Sense més sortides avui','Sin más salidas hoy')+'</p>')
   const past=rows.filter(x=>x.minutes<now)
   if(past.length){
    const box=document.createElement('details')
    box.innerHTML='<summary>'+t('Hores anteriors','Horas anteriores')+'</summary>'
    box.open=day<localDate()
    box.append(...past.map(row));list.append(box)
   }
  }
  root.querySelectorAll('.busdays button').forEach((b,i)=>b.onclick=()=>{s.date=i?dateOffset(i):'';draw()})
  date.onchange=()=>{s.date=date.value;draw()}
  const select=root.querySelector('select')
  if(select)select.onchange=()=>{s.stop=select.value;draw()}
  root.querySelectorAll('.flags89 input').forEach((b,i)=>b.onchange=()=>{s.reverse=b.checked;draw()})
  draw()
  const timer=setInterval(()=>{
   if(!root.isConnected)clearInterval(timer)
   else if(!document.hidden&&feedDay89!==localDate())board89(host)
   else if(!document.hidden&&!root.querySelector('details[open]')&&!root.contains(document.activeElement))draw()
  },30000)
 }catch(error){
  feed89=null
  root.textContent=t('Horaris no disponibles','Horarios no disponibles')
  console.warn(error)
 }
}
