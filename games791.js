const play791=(()=>{
 const R=Rules791,day=()=>Date.parse(new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid'}).format(new Date()))/86400000
 const names=['Trivial de Vidreres','On és?|¿Dónde está?','Sudoku','Sopa de lletres|Sopa de letras','Memòria|Memoria','Trencaclosques|Puzle','Paraula del dia|Palabra del día']
 const icons=['?','⌖','▦','Aa','◫','◩','✎']
 const tr=x=>x.split('|')[prefs.lang==='es'?1:0]||x.split('|')[0]
 const title=g=>g>=7?'Buscant el Ranxer':tr(names[g])
 let scope86=''
 const scoped86=k=>k+':'+(scope86||'guest')
 const key=(g,d)=>d?scoped86('j791-'+g+'-day'):'j791-'+g+'-free'
 const dateLabel=x=>new Date(x*86400000).toISOString().slice(0,10).split("-").reverse().join("/")
 const load=(g,d)=>read63(key(g,d),null)
 const stats=()=>read63(scoped86('j791-history'),[])
 const btn=(fn,label,cls='')=>`<button class="${cls}" onclick="play791.${fn}">${label}</button>`
 const pack=s=>({seed:s.seed,g:s.g,es:s.es,level:s.level,size:s.size,moves:s.moves})
 let s=null,ranked=false,selected=-1,notice='',check=false,peek=[],timer,cloudTimer,week=3,category=-1
 function streak(){
  const dates=new Set(stats().filter(x=>x.daily&&x.g===x.day%7&&x.win).map(x=>x.day))
  let end=day(),n=0
  if(!dates.has(end))end--
  while(dates.has(end--))n++
  return n
 }
 // The old client kept the score, misses and hint but not the final click.
 // Invert the scoring rule only for completed local rounds from today.
 function pending86(saved=[]){
  const seed=day(),out=[]
  for(const g of [7,8]){
   if(saved.some(r=>r.g===g&&r.seed===seed))continue
   const own=stats(),x=[...own,...read63('j791-history',[])].find(r=>r.daily&&r.day===seed&&r.g===g&&r.win)
   const scoped=own.includes(x)
   const local=read63(scoped?scoped86('hunt82-'+g):'hunt82-'+g,{})
   if(!x||local.seed!==seed||!Array.isArray(local.miss)||!Number.isInteger(x.score)||x.score<1)continue
   // At the one-point floor only the minimum equivalent duration is known.
   const elapsed=local.elapsed??Math.max(1,101-x.score-5*local.miss.length-20*local.hint)
   const d={seed,g,size:0,level:0,es:0,moves:[elapsed,local.hint,...local.miss,R.target82(seed,g)]}
   if(R.find82(d)?.score===x.score)out.push(d)
  }
  return out
 }
 function ranxerBoard(){category=7;week=3;return board()}
  const person=(n,win)=>`<svg viewBox="0 0 42 48" aria-hidden="true" stroke="#38231d" stroke-width="1.3">
   <path fill="${['#277569','#c45c31','#60538c','#8d583a'][n%4]}" d="M5 45V31Q20 16 35 31V45Z"/>
   <path fill="${win||n%2?'#fff5d5':'#e7b145'}" d="M13 44V29H27V44Z"/>
   <circle cx="20" cy="18" r="11" fill="${['#f5bc83','#c58960','#ffdbb0'][n%3]}"/>
   <path d="M16 17v2m8-2v2m-7 4q3 3 6 0" fill="none" stroke-width="2"/>
   <path fill="${win||n%3===0?'#d82d23':['#145859','#edac43'][n%2]}" d="M8 14Q6 1 19 3L34 7Q38 11 31 13Z"/>
   <path d="M8 14H32" stroke-width="3"/>
   ${win||n%3!==0?'<path d="M31 41L36 18" stroke="#42240d" stroke-width="3"/><ellipse cx="36" cy="16" rx="4" ry="6" fill="#c38a46"/>':''}</svg>`
  const model83=person(1,true)
 async function ranxer(){
  push()
  paint(loading87())
  let account
  try{account=await restore()}
  catch(e){if(['401','403'].includes(e.message))save63('sync791',false)}
  if(page!=='daily'||!history.state?.playing)return
  clearInterval(timer)
  const seed=day(),played=g=>stats().find(x=>x.g===g&&x.day===seed)
  const g=played(7)?8:7
  if(played(g))return paint(`<h2>✓ Buscant el Ranxer</h2><p>${played(7).score} + ${played(8).score} pts · ${tr('Torna demà|Vuelve mañana')}</p>${btn('ranxerBoard()',tr('Classificacions|Clasificaciones'))}`)
  const target=R.target82(seed,g),pic=[0,1,2,4,5,6][(seed+g)%6]
  const decoy87=i=>{
   const n=(i*17+seed+g*11)%29
   const variant=(Math.imul(i+1,2654435761)^(seed*97+g))>>>0
   if(variant%10>=(g===7?4:7))return person(n,false)
   return [model83.replace('#c45c31','#277569'),model83.replace('#d82d23','#145859'),
    model83.replace('#fff5d5','#e7b145'),model83.replace(/<path d="M31 41.*?<\/svg>/,'</svg>'),
    model83.replace('#c45c31','#60538c')][Math.floor(variant/10)%5]
  }
  const key=scoped86('hunt82-'+g)
  let round=read63(key,{})
  if(round.seed!==seed)round={seed,start:Date.now(),miss:[],hint:0}
  save63(key,round)
  paint(`<h2>Buscant el Ranxer · ${g-6}/2</h2>
   <div class="guide82">${model83}<strong>${tr('Barretina vermella, camisa taronja, davantal blanc i cullera|Barretina roja, camisa naranja, delantal blanco y cuchara')}</strong><b id="timer82"></b></div>
   <div class="view82"><div class="hunt82" style="background-image:url('${photos35[pic][1]}')">${Array.from({length:48},(_,i)=>`<button aria-label="${i+1}" data-pick="${i}" style="--tilt:${i===target?0:(i*seed%15)-7}deg" ${round.miss.includes(i)?'disabled':''}>${i===target?model83:decoy87(i)}</button>`).join('')}</div></div>
   ${photo(pic)}<div class="tools791"><button id="zoom82">＋ / −</button><button id="hint82">Pista −20</button></div><p role="status" id="answer82"></p>`)
  const grid=document.querySelector('.hunt82'),clock=document.querySelector('#timer82'),result=document.querySelector('#answer82')
  const elapsed=()=>Math.min(86400,Math.max(1,Math.ceil((Date.now()-round.start)/1000)))
  function tick(){if(!clock.isConnected){clearInterval(ownTimer);return}clock.textContent=elapsed()+' s'}
  const ownTimer=setInterval(tick,1000);timer=ownTimer;tick()
  document.querySelector('#zoom82').onclick=()=>grid.classList.toggle('zoom82')
  const hint=document.querySelector('#hint82')
  hint.onclick=()=>{round.hint=1;hint.disabled=true;save63(key,round);for(const b of grid.children)if(Math.floor(+b.dataset.pick/12)!==Math.floor(target/12))b.classList.add('dim82')}
  if(round.hint)hint.click()
  grid.onclick=async e=>{
   const b=e.target.closest('button')
   if(!b||b.disabled||played(g))return
   if(day()!==seed)return ranxer()
   const i=+b.dataset.pick
   if(i!==target){round.miss.push(i);b.disabled=true;save63(key,round);result.textContent='−5 pts · '+round.miss.length+' '+tr('errors|errores');return}
   clearInterval(timer);grid.onclick=null;hint.disabled=true;b.classList.add('found82')
   const d={seed,g,size:0,level:0,es:0,moves:[elapsed(),round.hint,...round.miss,i]}
   const {score}=R.find82(d)
   round.elapsed=d.moves[0];save63(key,round)
   save63(scoped86('j791-history'),[...stats(),{day:seed,g,daily:true,win:true,score}].slice(-1000))
   result.innerHTML='✓ '+score+' pts '+btn('ranxer()',g===7?tr('Segona ronda|Segunda ronda'):tr('Resultats|Resultados'),'primary')
   const status=document.createElement('p')
   status.setAttribute('role','status')
   status.textContent=account?tr('Desant…|Guardando…'):tr('Partida local. Identifica’t abans de jugar per puntuar.|Partida local. Identifícate antes de jugar para puntuar.')
   result.append(status)
   result.insertAdjacentHTML('beforeend',btn('ranxerBoard()',tr('Classificació del Ranxer|Clasificación del Ranxer')))
   result.scrollIntoView({block:'nearest'})
   if(account)try{
    await request79({action:'sync',round:d,scope:account.scope})
    status.textContent=tr('✓ Punts afegits a la classificació|✓ Puntos añadidos a la clasificación')
   }catch{status.textContent=tr('Obre la classificació per comprovar els punts.|Abre la clasificación para comprobar los puntos.')}
  }
 }
 let menuId=0
 function menu(ready=false,online=false,history=[],saved=[]){
  const id=++menuId
  if(!ready)queueMicrotask(async()=>{
   const root=document.querySelector('[data-rounds="'+id+'"]')
   if(!root)return
   let data
   try{data=await request79({action:'progress',preview:true})}catch{}
   if(!root.isConnected||id!==menuId)return
   scope86=data?.scope||''
   root.outerHTML=menu(true,!!scope86,data?.history,data?.saved)
  })
  const finished=history.filter(x=>x.day===day())
  const badge=i=>{
   const hit=finished.find(x=>x.game===i)
   const local=load(i,true)
   const active=saved.some(x=>x.g===i&&x.moves.length)||local?.seed===day()&&local.moves.length
   const label=!ready?'…':!online?tr('Local · no puntua|Local · no puntúa'):hit?tr('Completada|Completada')+' · '+hit.score+' pts':local?.seed===day()&&local.done?tr('Pendent de desar|Pendiente de guardar'):active?tr('En curs · puntua|En curso · puntúa'):tr('Puntua|Puntúa')
   const path=!online?'M5 5l14 14M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0':hit?'M6 3h12v5a6 6 0 0 1-12 0zM6 5H2v2q0 5 5 5m11-7h4v2q0 5-5 5m-5 2v6m-5 1h10':active?'M12 6v6l4 2M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0':'M5 12l4 4L19 6'
   return `<small class="tag101 ${!online?'free101':hit?'done101':active?'active101':''}"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="${path}"/></svg> ${label}</small>`
  }

  const today=day(),g=today%7,done=load(g,true)
  const played=finished.some(x=>x.game===g)||done?.seed===today&&done.done
  return `<div id="play791" data-rounds="${id}"><section class="challenge791"><small>${tr('REPTE DEL DIA|RETO DEL DÍA')} · ${dateLabel(today)}</small>
   <h2>${title(g)}</h2>${badge(g)}<p>${tr('Ratxa|Racha')} · ${streak()} ${tr('dies|días')}</p>
   ${btn('start('+g+',true)',played?(done?.win?'✓ '+tr('Superat|Superado'):tr('Veure resultat|Ver resultado')):tr('Juga ara|Jugar ahora'),'primary')}</section>
   <div class="tools791">${btn('history()',tr('Estadístiques|Estadísticas'))}${btn('board()',tr('Classificació|Clasificación'))}</div>
   <small>${tr('Amb perfil, els punts diaris es publiquen amb el teu àlies. Sense sessió, jugues en local.|Con perfil, los puntos diarios se publican con tu alias. Sin sesión, juegas en local.')}</small>
   <p class="progress101">${online?tr('Rondes d’avui|Rondas de hoy')+' · '+finished.length+'/9':ready?tr('Inicia sessió per puntuar|Inicia sesión para puntuar'):'…'}</p>
   <button class="launch82"  onclick="play791.ranxer()">
    <span class="portrait83">${model83}</span>
    <span><strong>${tr('Buscant el Ranxer|Buscando al Ranxer')}</strong><small>${tr('2 rondes al dia|2 rondas al día')}</small>${badge(finished.some(x=>x.game===7)?8:7)}</span>
    <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24"><path fill="#ffe395" d="M6 4Q6 2 8 3L21 11Q23 12 21 13L8 21Q6 22 6 20Z"/></svg>
   </button>
   <div class="tiles791">${names.map((n,i)=>`<article>${btn('start('+i+',true)','<b>'+title(i)+'</b>'+badge(i),'round101')}${btn('start('+i+')',(load(i,false)&&!load(i,false).done?tr('Continua|Continuar')+' ':'')+tr('Pràctica|Práctica'),'free101 game'+i)}</article>`).join('')}</div>
   <p>${tr('Juga al teu ritme. La pràctica no puntua. Compta una ronda diària per joc i dues del Ranxer.|Juega a tu ritmo. La práctica no puntúa. Cuenta una ronda diaria por juego y dos del Ranxer.')}</p>
   <details><summary>${tr('Sabies que…?|¿Sabías que…?')}</summary>${t(culture[0][2],culture[0][3])} ${link(culture[0][4],'Més informació','Más información')}<p>${tr('Encerts anteriors|Aciertos anteriores')}: ${Object.values(read63('vidQuiz',{})).filter(Boolean).length}</p></details></div>`
 }
 function push(){
  if(!history.state?.playing)history.pushState({page:'daily',playing:true,depth:(history.state?.depth||0)+1},'','#daily-game')
  resetScroll20()
 }
 function paint(html){
  if(page==='daily')document.getElementById('content').innerHTML='<div id="play791">'+html+'</div>'
 }
 async function historyView(){
  push()
  try{await restore()}catch{}
  const a=stats()
  paint('<h2>'+tr('Les meves partides|Mis partidas')+'</h2>'+[...names,'Ranxer'].map((n,i)=>{
   const list=a.filter(x=>x.g===i||(i===7&&x.g===8))
   return `<p class="score791"><b>${title(i)}</b> ${list.filter(x=>x.win).length} / ${list.length} · ★ ${Math.max(0,...list.map(x=>x.score))}</p>`
  }).join('')+'<small>'+tr('Victòries / partides · rècord|Victorias / partidas · récord')+'</small><h3>'+tr('Historial|Historial')+'</h3>'+a.slice(-30).reverse().map(x=>`<p>${dateLabel(x.day)} · ${title(x.g)} · ${x.score} ${x.daily?'☀':''}</p>`).join(''))
 }
 async function sync(round,scope=scope86){
  if(!scope||!round)return
  try{await request79({action:'sync',round,scope})}
  catch(err){if(page==='daily'&&s?.g===round.g&&ranked){
   notice=err.message==='409'?tr('Ja registrada en un altre dispositiu|Ya registrada en otro dispositivo'):tr('Desat en aquest dispositiu|Guardado en este dispositivo')
   const el=document.querySelector('#note791');if(el)el.textContent=notice
  }}
 }
 async function restore(){
  scope86=''
  const data=await request79({action:'progress',auto:true})
  scope86=data.scope
  save63('sync791',true)
  const a=stats()
  for(const x of data.history){
   const index=a.findIndex(v=>v.daily&&v.g===x.game&&v.day===x.day)
   const result={day:x.day,g:x.game,daily:true,score:x.score,win:x.score>0}
   if(index===-1)a.push(result);else a[index]=result
  }
  save63(scoped86('j791-history'),a.sort((x,y)=>x.day-y.day).slice(-1000))
  for(const x of data.saved){
   if(x.g>=7)continue
   const local=load(x.g,true),remote=R.replay(x)
   if(remote&&(remote.done||local?.seed!==day()||local.moves.length<=x.moves.length))save63(key(x.g,true),remote)
  }
  return data
 }
 async function board(mode){
  if(location.hostname==='lolo0711.github.io'){
   push()
   paint(`<h2>${tr('Classificacions|Clasificaciones')}</h2><p>${tr('Entra amb el perfil veïnal per jugar les rondes sincronitzades i consultar les classificacions. Les partides locals es queden en aquest dispositiu.|Entra con el perfil vecinal para jugar las rondas sincronizadas y consultar las clasificaciones. Las partidas locales se quedan en este dispositivo.')}</p><a class="club79" href="https://vidreresama.mrgstudio.es/?jocs=1" rel="noreferrer">${tr('Entrar als jocs compartits|Entrar a los juegos compartidos')} →</a>`)
   return
  }
  push()
  paint(loading87())
  try{
   let warning=''
   if(mode==='recover'){
    const current=await restore()
    const scope=current.scope
    for(const round of pending86(current.saved)){
     try{await request79({action:'sync',round,scope})}
     catch(err){if(err.message!=='409')warning=tr('No s’ha pogut sincronitzar. Torna-ho a provar.|No se ha podido sincronizar. Vuelve a intentarlo.')}
    }
    mode=''
   }
   const current=await restore()
   const result=await request79({action:'board',today:week===3,month:week===0,record:week===2,game:category})
   const pending=pending86(current?.saved)
   const localPoints=pending.reduce((sum,d)=>sum+R.find82(d).score,0)
   if(!history.state?.playing)return
   paint(`<h2>${tr('Classificacions|Clasificaciones')}</h2>
   ${warning?'<p role="alert">'+warning+'</p>':''}
   <small>${tr('Les rondes diàries amb sessió iniciada puntuen automàticament.|Las rondas diarias con sesión iniciada puntúan automáticamente.')}</small>
   ${pending.length?`<section class="rank86"><strong>Ranxer · ${localPoints} pts</strong>
    <p>${tr('Rondes d’avui en aquest dispositiu. Afegeix-les només si són teves.|Rondas de hoy en este dispositivo. Añádelas solo si son tuyas.')}</p>
    ${btn("board('recover')",tr('Afegeix les meves rondes|Añadir mis rondas'),'recover86')}</section>`:''}
   <div class="period80">${[3,1,0,2].map((k,i)=>btn('period('+k+')',tr(['Avui|Hoy','Setmana|Semana','Mes|Mes','Rècords|Récords'][i]),week===k?'primary':'')).join('')}</div>
   <p>${week===2?tr('Millor puntuació individual de cada participant en una ronda diària.|Mejor puntuación individual de cada participante en una ronda diaria.'):tr('Suma de punts de les rondes diàries del període actual.|Suma de puntos de las rondas diarias del periodo actual.')}</p>
   <select aria-label="${tr('Joc|Juego')}" onchange="play791.filter(+this.value)"><option value="-1">${tr('Tots|Todos')}</option>${[...names,"Ranxer"].map((n,i)=>`<option value="${i}" ${category===i?'selected':''}>${title(i)}</option>`).join('')}</select>
   ${result.rows.filter(v=>v.mine).map(v=>`<p class="mine101">${tr('La teva posició|Tu posición')} · ${v.position} · ${v.points} pts</p>`).join('')}
   <div class="ranks87">${result.rows.map((v,i)=>`<div class="row87 ${v.mine?'mine86':''}"><b class="position87">${v.position||i+1}</b>
   ${v.avatar?`<img class="avatar82" src="data:image/webp;base64,${v.avatar}" alt="">`:zone87(v.zone,v.alias)}
   <div><strong>${esc(v.alias)}${v.mine?tr(' (tu)| (tú)'):''}</strong>${v.zone?`<small>${esc(v.zone)}</small>`:''}</div>
   <b>${v.points} pts</b></div>`).join('')||'<p>'+tr('Encara sense puntuacions|Todavía sin puntuaciones')+'</p>'}</div>
   <h3>${tr('Classificació per zones|Clasificación por zonas')}</h3>
   <div class="ranks87">${(result.areas||[]).map((x,i)=>`<div class="row87"><b class="position87">${i+1}</b>${zone87(x.zone)}
   <div><strong>${esc(x.zone)}</strong><small>${x.members} ${x.members===1?tr('veí|vecino'):tr('veïns|vecinos')} · ${tr('Mitjana|Media')} ${x.average}</small></div>
   <b>${x.total} pts</b></div>`).join('')||tr('Sense participants amb zona visible|Sin participantes con zona visible')}</div>
   <p>${tr('Es mostren àlies i punts. La foto i la zona són opcionals a Perfil.|Se muestran alias y puntos. Foto y zona son opcionales en Perfil.')}</p>`)
  }catch{paint('<p>'+tr('Cal un perfil i connexió per veure el rànquing.|Necesitas un perfil y conexión para ver la clasificación.')+'</p><button onclick="tab79=&quot;profile&quot;;open79()">'+tr('Obre el perfil|Abrir perfil')+'</button>')}
 }
 async function start(g,d=false,fresh=false,level=0,size=0,es=Number(prefs.lang==='es')){
  clearTimeout(timer);selected=-1;peek=[];notice='';check=false
  push()
  if(!d)scope86=''
  if(d){
   paint(loading87())
   try{await restore()}catch{notice=tr('Mode local|Modo local')}
   if(!history.state?.playing)return
  }
  ranked=d
  const old=load(g,d)
  const seed=d||g===6&&!fresh?day():Math.floor(Math.random()*1e8)
  const reuse=!fresh&&old&&(d?old.seed===day():!old.done)
  s=reuse?R.replay(old):null
  if(!s)s=R.create(g,seed,d&&g===0?day()%2:level,es,size)
  save63(key(g,d),s)
  if(d&&s.done)sync(pack(s))
  draw()
 }
 function move(m){
  if(!R.play(s,m))return
  selected=-1
  save63(key(s.g,ranked),s)
  if(s.done){
   const a=stats()
   a.push({day:ranked?s.seed:day(),daily:ranked,g:s.g,win:s.win,score:s.score})
   save63(scoped86('j791-history'),a.slice(-1000))
  }
  if(ranked){
   clearTimeout(cloudTimer)
   const round=pack(s)
   if(s.done)sync(round);else {const scope=scope86;cloudTimer=setTimeout(()=>sync(round,scope),700)}
  }
  draw()
 }
 const photo=i=>`<small>${esc(photos35[i][3])} · <a href="${photos35[i][4]}">${photos35[i][5]==='CC0'?'CC0':'CC BY-SA '+photos35[i][5]}</a> · <a href="${photos35[i][2]}">Commons</a></small>`
 function quiz(){
  const q=R.questions[s.answer],place=s.g===1
  const split=q[2],choices=[...split]
  if(!place){
   const extra=R.questions[(s.answer+1)%R.questions.length][2][0]
   choices.push(extra)
  }
  const options=place?s.options:[...s.options].sort((a,b)=>a-b)
  const labels=place?options.map(i=>photos35[i][0]):options.map(i=>tr(choices[i===s.answer?0:1+options.filter(x=>x!==s.answer).indexOf(i)]))
  const notes=['Fortificació medieval|Fortificación medieval','Església parroquial|Iglesia parroquial','Vista del municipi el 2008|Vista del municipio en 2008','Seu municipal|Sede municipal','Patrimoni del poble|Patrimonio del pueblo','Edifici del carrer Catalunya|Edificio de la calle Catalunya','Mas documentat com a Bellveí|Masía documentada como Bellveí']
  return (place?`<img class="where791" src="${photos35[s.answer][1]}" alt="${tr('Lloc per identificar|Lugar por identificar')}">${photo(s.answer)}`:'<h3>'+t(q[0],q[1])+'</h3>')+
   options.map((v,i)=>`<button ${s.done?'disabled':''} class="answer791 ${s.done&&v===s.answer?'right791':''}" onclick="play791.move(${v})">${esc(labels[i])}</button>`).join('')+
   (s.done?'<p>'+tr(place?notes[s.answer]:q[3])+'</p>':'')
 }
 function grid(){
  const {g,cells:a,found=[],photo:pic}=s
  const n=s.n||(a.length===6?3:4)
  const desc={2:'Tria una casella i un número.|Elige una casilla y un número.',3:'Toca la primera i l’última lletra.|Toca la primera y la última letra.',4:'Destapa dues cartes iguals.|Descubre dos cartas iguales.',5:'Toca dues peces per intercanviar-les.|Toca dos piezas para intercambiarlas.'}
  let html='<p>'+tr(desc[g])+'</p>'
  if(g===3)html+='<p>'+s.words.map((w,i)=>found.includes(i)?'<s>'+w+'</s>':w).join(' · ')+'</p>'
  html+=`<div class="board791 b${g}" style="--n:${n}">`+a.map((v,i)=>{
   let val=v||'',style='',c=i===selected?'pick791 ':'',fixed=false
   if(g===2){
    fixed=!!s.fixed[i]
    if(fixed)c+='given791 '
    if(check&&v&&v!==s.solution[i])c+='wrong791 '
    if((i%n+1)%(n===4?2:3)===0&&i%n<n-1)style+='border-right:2px solid currentColor;'
    if((Math.floor(i/n)+1)%(n===9?3:2)===0&&Math.floor(i/n)<n-1)style+='border-bottom:2px solid currentColor;'
   }
   if(g===3&&found.some(k=>s.paths[k].includes(i)))c+='right791 '
   if(g===4){
    fixed=found.includes(i)
    val=fixed||i===selected||peek.includes(i)?`<img src="${photos35[v][1]}" alt="${esc(photos35[v][0])}">`:'✦'
   }
   if(g===5){
    style=`background-image:url(${photos35[pic][1]});background-size:${n*100}% ${n*100}%;background-position:${v%n*100/(n-1)}% ${Math.floor(v/n)*100/(n-1)}%`
    val=''
   }
   return `<button class="${c}" style="${style}" aria-label="${i+1} · ${g===4?val==='✦'?'?':photos35[v][0]:g===5?v+1:val}" ${s.done||fixed?'disabled':''} onclick="play791.cell(${i})">${val}</button>`
  }).join('')+'</div>'
  if(g===2&&!s.done)html+='<div class="digits791">'+R.seq(n+1).map(v=>btn('digit('+v+')',v||'⌫')).join('')+'</div><div class="tools791">'+btn('digit('+(n+1)+')',tr('Pista|Pista'))+btn('check()',tr('Comprova|Comprobar'))+'</div>'
  if(g===5)html+=photo(pic)+`<details><summary>${tr('Veure original|Ver original')}</summary>${photo35(pic)}</details>`
  if(g===4)html+='<details><summary>© Wikimedia Commons</summary>'+R.seq(a.length/2).map(i=>photo(i)).join('<br>')+'</details>'
  return html
 }
 function cell(i){
  if(peek.length||s.done)return
  notice=''
  if(selected<0||s.g===2||selected===i){selected=i;draw();return}
  const pair=[selected,i]
  if(s.g===4&&s.cells[i]!==s.cells[selected]){
   peek=pair;draw();timer=setTimeout(()=>{peek=[];move(pair)},700);return
  }
  move(pair)
 }
 function word(){
  return '<p>'+tr('Cinc lletres · sis intents|Cinco letras · seis intentos')+' · '+(s.es?'ES':'CA')+'</p><p>✓ '+tr('Posició correcta|Posición correcta')+' · ↔ '+tr('Altra posició|Otra posición')+'</p>'+
   s.moves.map(m=>{
    const pool=[...s.word].filter((v,i)=>m[i]!==v)
    return '<div class="letters791">'+[...m].map((v,i)=>{
     const j=pool.indexOf(v),hit=s.word[i]===v
     if(!hit&&j!==-1)pool.splice(j,1)
     return `<b class="${hit?'right791':j!==-1?'pick791':''}">${v}<small>${hit?'✓':j!==-1?'↔':'·'}</small></b>`
    }).join('')+'</div>'
   }).join('')+(s.done?'<h3>'+s.word+'</h3>':`<form onsubmit="return play791.guess(this)"><input aria-label="${title(6)}" autocomplete="off" autocapitalize="characters" maxlength="5" minlength="5" required name="guess"><button class="primary">${tr('Prova|Probar')}</button></form>`)
 }
 function draw(){
  if(page!=='daily'||!history.state?.playing)return
  const g=s.g
  const options=(list,value,field)=>`<select aria-label="${field}" onchange="play791.change('${field}',+this.value)">${list.map((x,i)=>`<option value="${i}" ${i===value?'selected':''}>${tr(x)}</option>`).join('')}</select>`
  const controls=ranked?'☀ '+dateLabel(s.seed):
    (g<6?options(['Fàcil|Fácil','Mitjà|Medio','Difícil|Difícil'].slice(0,g===0?2:3),s.level,'level'):'')+
    (g===2?options(['4 × 4','6 × 6','9 × 9'],s.size,'size'):g===3?options(['Vidreres','General'],s.size,'size'):g===6?options(['Català','Castellano'],s.es,'es'):'')
  paint(`<h2>${title(g)}</h2><small class="tag101 ${ranked&&scope86?'':'free101'}">${!ranked?tr('Entrenament · no puntua|Entrenamiento · no puntúa'):!scope86?tr('Local · no puntua|Local · no puntúa'):s.done?tr('Completada|Completada')+' · '+s.score+' pts':tr('Ronda diària · puntua|Ronda diaria · puntúa')}</small><div class="tools791">${controls}</div>
  ${g<2?quiz():g===6?word():grid()}
  <div id="note791" role="status">${notice}</div>
  ${s.done?'<h3>'+(s.win?tr('Ben fet!|¡Bien hecho!'):tr('Ronda acabada|Ronda terminada'))+' · '+s.score+' pts</h3>':''}
  <div class="tools791">${btn('again()',tr('Joc lliure|Juego libre')+' ↻')}${!ranked?btn('start('+g+',true)',tr('Ronda diària|Ronda diaria')):''}</div>`)
 }
 return {ranxer,ranxerBoard,menu,start,move,cell,board,history:historyView,filter(v){category=v;board()},period(v){week=v;board()},
  again(){start(s.g,false,true,s.level,s.size,s.es)},
  change(k,v){const opts={...s,[k]:v};start(s.g,false,s.g!==6,opts.level,opts.size,opts.es)},
  check(){check=true;notice=s.cells.some((v,i)=>v&&v!==s.solution[i])?tr('Revisa les caselles marcades|Revisa las casillas marcadas'):tr('Tot correcte fins ara|Todo correcto hasta ahora');draw()},
  digit(j){if(selected<0){notice=tr('Tria una casella|Elige una casilla');draw()}else move([selected,j])},
  guess(f){const val=f.elements.guess.value.trim().toUpperCase();if(/^[A-ZÇÑ]{5}$/.test(val))move(val);else document.getElementById('note791').textContent=tr('Escriu cinc lletres|Escribe cinco letras');return false}}
})()

addEventListener('DOMContentLoaded',()=>{
 if(['vidreres-pilot.lolo-claro.workers.dev','vidreresama.mrgstudio.es'].includes(location.hostname)&&new URLSearchParams(location.search).get('jocs')==='1'){
  go('daily')
  play791.board()
 }
})
