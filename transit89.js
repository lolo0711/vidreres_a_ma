// Static times are local to Europe/Madrid. Never infer live arrivals from them.
const transit89={date:'',stop:'',destination:'',reverse:false,stars:false}
function departures89(trips,date,stop,reverse){
 const rows=new Map()
 for(const {calls,line,dates,id} of trips){
  for(let i=0;i<calls.length-1;i++){
   const [origin,local,time,,pickup]=calls[i]
   if(!pickup||!time||(!reverse&&(!local||origin!==stop)))continue
   const [h,m]=time.split(':').map(Number)
   const serviceDay=new Date(Date.parse(date)-Math.floor(h/24)*86400000).toISOString().slice(0,10)
   if(!dates.includes(serviceDay))continue
   for(let j=calls.length-1;j>i;j--){
    const [end,inTown,,,drop]=calls[j]
    if(!drop||(reverse?(!inTown||end!==stop||local):inTown))continue
    const destination=reverse?origin:end
    const minutes=h%24*60+m
    const key=JSON.stringify([minutes,line,destination,origin,end])
    if(!rows.has(key))rows.set(key,{id,serviceDay,minutes,line,destination,path:calls.slice(i,j+1)})
    if(!reverse)break
   }
  }
 }
 return [...rows.values()].sort((a,b)=>a.minutes-b.minutes)
}
let feed89
async function board89(host){
 const s=transit89
 host.innerHTML='<div id="board89">'+loading87()+'</div><details id="operators89" class="block781"><summary>'+t('Línies, fonts i connexions','Líneas, fuentes y conexiones')+'</summary><section class="block781"><h3>TEISA · L0537</h3>Olot ↔ Santa Coloma de Farners ↔ Vidreres ↔ Lloret de Mar<p><a href="https://www.teisa-bus.com/">TEISA ↗</a> · <a href="tel:972260196">972 260 196</a></p></section>'+bus87()+'</details>'
 const root=host.querySelector('#board89')
 try{
  feed89??=fetch('transit89.json').then(r=>r.json())
  const data=await feed89
  if(!root.isConnected||host.querySelector('#board89')!==root)return
  if(!data.trips.length)host.querySelector('#operators89').open=true
  const stops=[...new Set(data.trips.flatMap(x=>x.calls.filter(c=>c[1]).map(c=>c[0])))].sort()
  if(!stops.includes(s.stop))s.stop=stops[0]||'Vidreres'
  root.innerHTML=`<div class="buscontrols">
  ${stops.length>1?`<select aria-label="Parada" id="stop89">${stops.map(x=>`<option ${s.stop===x?'selected':''}>${esc(x)}</option>`).join('')}</select>`:`<strong>${esc(s.stop)} · ${t('parada de referència','parada de referencia')}</strong>`}
  <div class="busdays"><button>${t('Avui','Hoy')}</button><button>${t('Demà','Mañana')}</button><input id="busdate" type="date" aria-label="${t('Data','Fecha')}"></div>
  <div id="chips89"></div><div class="flags89"><label><input type="checkbox" ${s.stars?'checked':''}>${t('Només preferits','Solo favoritos')}</label><label><input type="checkbox" ${s.reverse?'checked':''}>${t('Tornada','Vuelta')}</label></div></div>
  <section class="box891 pad891 busboard"></section>`
  const date=root.querySelector('#busdate'),list=root.querySelector('.busboard'),chips=root.querySelector('#chips89')
  function draw(){
   const day=s.date||localDate()
   date.value=day
   root.querySelectorAll('.busdays button').forEach((b,i)=>b.setAttribute('aria-pressed',day===dateOffset(i)))
   const all=departures89(data.trips,day,s.stop,s.reverse)
   const favorites=new Set(read63('busFavorites89',[]))
   const options=['',...new Set(all.map(x=>x.destination))]
   chips.hidden=!all.length
   if(!options.includes(s.destination))s.destination=''
   chips.replaceChildren()
   for(const name of options){
    const b=document.createElement('button')
    b.textContent=name||t('Tots','Todos')
    b.setAttribute('aria-pressed',s.destination===name)
    b.onclick=()=>{s.destination=name;draw()}
    chips.append(b)
   }
   const [h,m]=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Madrid',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format().split(':').map(Number)
   const now=day===localDate()?h*60+m:day<localDate()?1440:-1
   const rows=all.filter(x=>(!s.destination||x.destination===s.destination)&&(!s.stars||favorites.has(x.destination)))
   const fmt=n=>String(n).padStart(2,'0')
   function row(x){
    const b=document.createElement('article')
    b.className='row89'
    const star=favorites.has(x.destination),n=x.minutes
    b.innerHTML=`<strong>${fmt(Math.floor(n/60))}:${fmt(n%60)}</strong>
    <details><summary>${esc(x.destination)}</summary><ol>${x.path.map(c=>'<li>'+esc(c[0])+'</li>').join('')}</ol></details>
    <button aria-label="${t('Preferit','Favorito')} · ${esc(x.destination)}" aria-pressed="${star}">${star?'★':'☆'}</button>
    <small>${esc(x.line.join(' · '))}${now>=0&&n>=now?' · '+(n-now)+' min':''}</small>`
    b.querySelector('button').onclick=()=>{
     if(star)favorites.delete(x.destination);else favorites.add(x.destination)
     save63('busFavorites89',[...favorites]);draw()
    }
    return b
   }
   list.innerHTML=`<h3>${s.reverse?t('Tornada a','Vuelta a')+' '+esc(s.stop):t('Horaris de pas','Horarios de paso')}</h3><small>${prettyDate19(day)} · ${t('Horari programat','Horario programado')}</small>`
   if(rows.length)list.insertAdjacentHTML('beforeend',`<div class="buslabels891"><span>${s.reverse?t('Hora de sortida','Hora de salida'):t('Hora a Vidreres','Hora en Vidreres')}</span><span>${s.reverse?t('Origen','Origen'):t('Destinació','Destino')}</span></div>`)
   if(!rows.length){
    const p=document.createElement('p')
    p.textContent=all.length?t('Cap coincidència amb els filtres.','Sin coincidencias con los filtros.'):t('Sense horaris verificats per a aquesta consulta. Consulta les línies i els operadors.','Sin horarios verificados para esta consulta. Consulta las líneas y los operadores.')
    list.append(p)
   }
   list.append(...rows.filter(x=>x.minutes>=now).map(row))
   const past=rows.filter(x=>x.minutes<now)
   if(past.length){
    const box=document.createElement('details')
    box.innerHTML='<summary>'+t('Hores anteriors','Horas anteriores')+'</summary>'
    box.append(...past.map(row));list.append(box)
   }
  }
  root.querySelectorAll('.busdays button').forEach((b,i)=>b.onclick=()=>{s.date=i?dateOffset(i):'';draw()})
  date.onchange=()=>{s.date=date.value;draw()}
  const select=root.querySelector('select')
  if(select)select.onchange=()=>{s.stop=select.value;draw()}
  root.querySelectorAll('.flags89 input').forEach((b,i)=>b.onchange=()=>{s[i?'reverse':'stars']=b.checked;draw()})
  draw()
  const timer=setInterval(()=>{
   if(!root.isConnected)clearInterval(timer)
   else if(!document.hidden&&!root.querySelector('details[open]')&&!root.contains(document.activeElement))draw()
  },30000)
 }catch(error){
  feed89=null
  root.textContent=t('Horaris no disponibles','Horarios no disponibles')
  console.warn(error)
 }
}
