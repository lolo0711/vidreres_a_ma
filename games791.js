const play791=(()=>{
 const R=Rules791,day=()=>Date.parse(new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid'}).format(new Date()))/86400000
 const names=['Trivial de Vidreres','On és?|¿Dónde está?','Sudoku','Sopa de lletres|Sopa de letras','Memòria|Memoria','Trencaclosques|Puzle','Paraula del dia|Palabra del día']
 const icons=['?','⌖','▦','Aa','◫','◩','✎']
 const tr=x=>x.split('|')[prefs.lang==='es'?1:0]||x.split('|')[0]
 const title=g=>tr(names[g])
 const key=(g,d)=>'j791-'+g+'-'+(d?'day':'free')
 const dateLabel=x=>new Date(x*86400000).toISOString().slice(0,10)
 const load=(g,d)=>read63(key(g,d),null)
 const stats=()=>read63('j791-history',[])
 const btn=(fn,label,cls='')=>`<button class="${cls}" onclick="play791.${fn}">${label}</button>`
 const pack=s=>({seed:s.seed,g:s.g,es:s.es,level:s.level,size:s.size,moves:s.moves})
 let s=null,ranked=false,selected=-1,notice='',check=false,peek=[],timer,cloudTimer,week=1,category=-1
 function streak(){
  const dates=new Set(stats().filter(x=>x.daily&&x.g===x.day%7&&x.win).map(x=>x.day))
  let end=day(),n=0
  if(!dates.has(end))end--
  while(dates.has(end--))n++
  return n
 }
 function menu(){
  const today=day(),g=today%7,done=load(g,true)
  const played=done?.seed===today&&done.done
  return `<div id="play791"><section class="challenge791"><small>${tr('REPTE DEL DIA|RETO DEL DÍA')} · ${dateLabel(today)}</small>
   <h2>${title(g)}</h2><p>${tr('Ratxa|Racha')} · ${streak()} ${tr('dies|días')}</p>
   ${btn('start('+g+',true)',played?(done.win?'✓ '+tr('Superat|Superado'):tr('Veure resultat|Ver resultado')):tr('Juga ara|Jugar ahora'),'primary')}</section>
   <div class="tools791">${btn('history()',tr('Estadístiques|Estadísticas'))}${btn('board()',tr('Classificació|Clasificación'))}</div>
   <div class="tiles791">${names.map((n,i)=>btn('start('+i+')','<span aria-hidden="true">'+icons[i]+'</span>'+title(i)+(load(i,false)&&!load(i,false).done?'<small>'+tr('Continua|Continuar')+'</small>':''),'game'+i)).join('')}</div>
   <p>${tr('Juga al teu ritme. Només compta la primera ronda diària de cada joc per al rànquing.|Juega a tu ritmo. Solo cuenta la primera ronda diaria de cada juego para la clasificación.')}</p>
   <details><summary>${tr('Sabies que…?|¿Sabías que…?')}</summary>${t(culture[0][2],culture[0][3])} ${link(culture[0][4],'Més informació','Más información')}<p>${tr('Encerts anteriors|Aciertos anteriores')}: ${Object.values(read63('vidQuiz',{})).filter(Boolean).length}</p></details></div>`
 }
 function push(){
  if(!history.state?.playing)history.pushState({page:'daily',playing:true,depth:(history.state?.depth||0)+1},'','#daily-game')
  resetScroll20()
 }
 function paint(html){
  if(page==='daily')document.getElementById('content').innerHTML='<div id="play791">'+html+'</div>'
 }
 function historyView(){
  push()
  const a=stats()
  paint('<h2>'+tr('Les meves partides|Mis partidas')+'</h2>'+names.map((n,i)=>{
   const list=a.filter(x=>x.g===i)
   return `<p class="score791"><b>${title(i)}</b> ${list.filter(x=>x.win).length} / ${list.length} · ★ ${Math.max(0,...list.map(x=>x.score))}</p>`
  }).join('')+'<small>'+tr('Victòries / partides · rècord|Victorias / partidas · récord')+'</small><h3>'+tr('Historial|Historial')+'</h3>'+a.slice(-30).reverse().map(x=>`<p>${dateLabel(x.day)} · ${title(x.g)} · ${x.score} ${x.daily?'☀':''}</p>`).join(''))
 }
 async function sync(round){
  if(!read63('sync791',false)||!round)return
  try{await request79({action:'sync',round})}
  catch(err){if(page==='daily'&&s?.g===round.g&&ranked){
   notice=err.message==='409'?tr('Ja registrada en un altre dispositiu|Ya registrada en otro dispositivo'):tr('Desat en aquest dispositiu|Guardado en este dispositivo')
   const el=document.querySelector('#note791');if(el)el.textContent=notice
  }}
 }
 async function restore(){
  const data=await request79({action:'progress'})
  const a=stats()
  for(const x of data.history){
   const index=a.findIndex(v=>v.daily&&v.g===x.game&&v.day===x.day)
   const result={day:x.day,g:x.game,daily:true,score:x.score,win:x.score>0}
   if(index===-1)a.push(result);else a[index]=result
  }
  save63('j791-history',a.sort((x,y)=>x.day-y.day).slice(-1000))
  for(const x of data.saved){
   const local=load(x.g,true),remote=R.replay(x)
   if(remote&&(remote.done||local?.seed!==day()||local.moves.length<=x.moves.length))save63(key(x.g,true),remote)
  }
 }
 async function board(mode){
  if(location.hostname==='lolo0711.github.io'){
   push()
   paint(`<h2>${tr('Classificacions|Clasificaciones')}</h2><p>${tr('Entra amb el perfil veïnal per jugar les rondes sincronitzades i consultar les classificacions. Les partides locals es queden en aquest dispositiu.|Entra con el perfil vecinal para jugar las rondas sincronizadas y consultar las clasificaciones. Las partidas locales se quedan en este dispositivo.')}</p><a class="club79" href="https://vidreres-a-ma-080.singledeck32.chatgpt.site/?jocs=1" rel="noreferrer">${tr('Entrar als jocs compartits|Entrar a los juegos compartidos')} →</a>`)
   return
  }
  push()
  paint('<p role="status">…</p>')
  try{
   if(mode==='leave'&&!confirm(tr('Esborrar les dades de joc del servidor?|¿Borrar los datos de juego del servidor?')))mode=''
   if(mode)await request79({action:mode==='leave'?'leave':'join',ranked:mode==='rank'})
   const result=await request79({action:'board',month:week===0,record:week===2,game:category})
   save63('sync791',!!result.player)
   if(result.player)await restore()
   if(!history.state?.playing)return
   paint(`<h2>${tr('Classificacions|Clasificaciones')}</h2>
   <div class="period80">${[1,0,2].map((k,i)=>btn('period('+k+')',tr(['Setmana|Semana','Mes|Mes','Rècords|Récords'][i]),week===k?'primary':'')).join('')}</div>
   <p>${week===2?tr('Millor puntuació individual de cada participant en una ronda diària.|Mejor puntuación individual de cada participante en una ronda diaria.'):tr('Suma de punts de les rondes diàries del període actual.|Suma de puntos de las rondas diarias del periodo actual.')}</p>
   <select aria-label="${tr('Joc|Juego')}" onchange="play791.filter(+this.value)"><option value="-1">${tr('Tots|Todos')}</option>${names.map((n,i)=>`<option value="${i}" ${category===i?'selected':''}>${title(i)}</option>`).join('')}</select>
   ${result.rows.map((v,i)=>`<p class="score791"><b>${i+1} · ${esc(v.alias)}${v.mine?tr(' (tu)| (tú)'):''}</b> ${v.points} pts</p>`).join('')||'<p>'+tr('Encara sense puntuacions|Todavía sin puntuaciones')+'</p>'}
   <p>${tr('Sincronitza les rondes diàries. Participar mostra només el teu àlies i els punts.|Sincroniza las rondas diarias. Participar muestra solo tu alias y los puntos.')}</p>
   ${result.player?.ranked?'✓ '+tr('Participant|Participando'):btn("board('rank')",tr('Participa|Participar'),'primary')}
   ${result.player&&!result.player.ranked?'✓ '+tr('Sincronització privada|Sincronización privada'):btn("board('private')",tr('Només sincronitzar|Solo sincronizar'))}
   ${result.player?btn("board('leave')",tr('Sortir i esborrar dades del servidor|Salir y borrar datos del servidor')):''}`)
  }catch{paint('<p>'+tr('Cal un perfil i connexió per veure el rànquing.|Necesitas un perfil y conexión para ver la clasificación.')+'</p><button onclick="tab79=&quot;profile&quot;;open79()">'+tr('Obre el perfil|Abrir perfil')+'</button>')}
 }
 async function start(g,d=false,fresh=false,level=0,size=0,es=Number(prefs.lang==='es')){
  clearTimeout(timer);selected=-1;peek=[];notice='';check=false
  push()
  if(d&&read63('sync791',false)){
   paint('<p>…</p>')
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
   save63('j791-history',a.slice(-1000))
  }
  if(ranked){
   clearTimeout(cloudTimer)
   const round=pack(s)
   if(s.done)sync(round);else cloudTimer=setTimeout(()=>sync(round),700)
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
  paint(`<h2>${title(g)}</h2><div class="tools791">${controls}</div>
  ${g<2?quiz():g===6?word():grid()}
  <div id="note791" role="status">${notice}</div>
  ${s.done?'<h3>'+(s.win?tr('Ben fet!|¡Bien hecho!'):tr('Ronda acabada|Ronda terminada'))+' · '+s.score+' pts</h3>':''}
  <div class="tools791">${btn('again()',tr('Joc lliure|Juego libre')+' ↻')}${!ranked?btn('start('+g+',true)',tr('Ronda diària|Ronda diaria')):''}</div>`)
 }
 return {menu,start,move,cell,board,history:historyView,filter(v){category=v;board()},period(v){week=v;board()},
  again(){start(s.g,false,true,s.level,s.size,s.es)},
  change(k,v){const opts={...s,[k]:v};start(s.g,false,s.g!==6,opts.level,opts.size,opts.es)},
  check(){check=true;notice=s.cells.some((v,i)=>v&&v!==s.solution[i])?tr('Revisa les caselles marcades|Revisa las casillas marcadas'):tr('Tot correcte fins ara|Todo correcto hasta ahora');draw()},
  digit(j){if(selected<0){notice=tr('Tria una casella|Elige una casilla');draw()}else move([selected,j])},
  guess(f){const val=f.elements.guess.value.trim().toUpperCase();if(/^[A-ZÇÑ]{5}$/.test(val))move(val);else document.getElementById('note791').textContent=tr('Escriu cinc lletres|Escribe cinco letras');return false}}
})()

addEventListener('DOMContentLoaded',()=>{
 if(location.hostname==='vidreres-a-ma-080.singledeck32.chatgpt.site'&&new URLSearchParams(location.search).get('jocs')==='1'){
  go('daily')
  play791.board()
 }
})
