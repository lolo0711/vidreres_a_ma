// Shared deterministic rules. The Worker reconstructs the board and replays moves.
globalThis.Rules791=(()=>{
 const words=[
 ['CASTELL','RANXO','GOBA','SELVA','PLAÇA','CAULES','ISCLE','PINS'],
 ['MAR','SOL','VENT','FULLA','PLUJA','BOSC','LLUNA','RIU'],
 ['MAR','SOL','AIRE','HOJA','LLUVIA','CAMPO','LUNA','RIO']]
 const dailyWords=[
 'PORTA PLUJA PEDRA PLAÇA LLUNA TAULA POBLE VERDA CASTA TERRA CAMPS FESTA ARBRE TARDA NUVOL RODES'.split(' ').filter(x=>x.length===5),
 'CALLE PLAZA CAMPO NOCHE LIBRO VERDE PUNTO REYES PERLA FUEGO FERIA RELOJ PLAYA LEYES PARED SALTO'.split(' ')]
 const questions=[
 ['Quin dia se celebra el Ranxo?','¿Qué día se celebra El Ranxo?',['Dimarts de Carnaval|Martes de Carnaval','Nadal|Navidad','Sant Joan'],'El Ranxo es cuina el dimarts de Carnaval.|El Ranxo se cocina el martes de Carnaval.'],
 ['Quin castell és de Vidreres?','¿Qué castillo está en Vidreres?',['Sant Iscle','Montjuïc','Cardona'],'El castell de Sant Iscle forma part del patrimoni local.|El castillo de Sant Iscle forma parte del patrimonio local.'],
 ['Quina festa honra Sant Iscle i Santa Victòria?','¿Qué fiesta honra a Sant Iscle y Santa Victòria?',['Festa Petita','Festa Major','Carnaval'],'Són els patrons de la Festa Petita.|Son los patronos de la Festa Petita.'],
 ['Què es prepara al Ranxo?','¿Qué se prepara en El Ranxo?',['Escudella','Paella','Crema catalana'],'És una escudella popular cuinada en peroles.|Es una escudella popular cocinada en grandes ollas.'],
 ['A quina comarca som?','¿En qué comarca estamos?',['La Selva','Osona','Garraf'],'Vidreres és un municipi de la Selva.|Vidreres es un municipio de La Selva.'],
 ['Quin dia hi ha mercat setmanal?','¿Qué día hay mercado semanal?',['Dijous|Jueves','Dilluns|Lunes','Diumenge|Domingo'],'El mercat habitual és el dijous al matí.|El mercado habitual es el jueves por la mañana.'],
 ['Quin nom rep el club de futbol local?','¿Cómo se llama el club de fútbol local?',['Sporting Vidrerenca','UE Figueres','Girona FC'],'El CF Sporting Vidrerenca representa el poble.|El CF Sporting Vidrerenca representa al pueblo.'],
 ['Quin barri pren el nom d’un mas?','¿Qué barrio toma su nombre de una masía?',['Mas Flassià','Terrafortuna','Aiguaviva Park'],'El mas es documenta com a Bellveí al segle XIII.|La masía está documentada como Bellveí en el siglo XIII.'],
 ['Quants habitants tenia la Goba el 2025?','¿Cuántos habitantes tenía La Goba en 2025?',['611','282','298'],'Idescat · 2024 → 2025: 615 → 611.'],
 ['Quina zona utilitza contenidors amb clau?','¿Qué zona utiliza contenedores con llave?',['Aiguaviva Park','La Goba','Mas Flassià'],'Aiguaviva Park té àrees amb accés electrònic.|Aiguaviva Park tiene áreas de acceso electrónico.'],
 ['Quina zona tenia 298 habitants el 2025?','¿Qué zona tenía 298 habitantes en 2025?',['Puigventós','Terrafortuna','La Goba'],'Idescat · Puigventós: 252 (2024) → 298 (2025).'],
 ['Quin és el nom antic del Mas Flassià?','¿Cuál es el nombre antiguo de Mas Flassià?',['Bellveí','Sant Iscle','Caulès'],'Bellveí apareix a la història municipal del mas.|Bellveí aparece en la historia municipal de la masía.']]
 function random(seed){let x=seed+937;return n=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return Math.floor(x/4294967296*n)}}
 const seq=n=>Array.from({length:n},(_,i)=>i)
 function mix(values,r){
  const a=values.slice()
  for(let i=a.length-1;i>0;i--){const j=r(i+1);[a[i],a[j]]=[a[j],a[i]]}
  return a
 }
 function count(a,n){
  const width=n===4?2:3,height=n/width,full=(1<<n)-1
  const rows=seq(n).fill(0),cols=rows.slice(),blocks=rows.slice()
  const cells=a.map((v,i)=>[Math.floor(i/n),i%n,Math.floor(i/n/height)*height+Math.floor(i%n/width)])
  const free=[]
  for(let i=0;i<a.length;i++){
   const [y,x,b]=cells[i],bit=1<<(a[i]-1)
   if(!a[i])free.push(i)
   else{
    if((rows[y]|cols[x]|blocks[b])&bit)return 0
    rows[y]|=bit;cols[x]|=bit;blocks[b]|=bit
   }
  }
  let solutions=0
  function visit(k){
   if(k===free.length){solutions++;return}
   let best=k,min=99,mask=0
   for(let j=k;j<free.length;j++){
    const [y,x,b]=cells[free[j]],m=full&~(rows[y]|cols[x]|blocks[b])
    if(!m)return
    let size=0;for(let t=m;t;t&=t-1)size++
    if(size<min){min=size;best=j;mask=m;if(size===1)break}
   }
   ;[free[k],free[best]]=[free[best],free[k]]
   const [y,x,b]=cells[free[k]]
   while(mask&&solutions<2){
    const bit=mask&-mask;mask-=bit
    rows[y]|=bit;cols[x]|=bit;blocks[b]|=bit
    visit(k+1)
    rows[y]^=bit;cols[x]^=bit;blocks[b]^=bit
   }
   ;[free[k],free[best]]=[free[best],free[k]]
  }
  visit(0);return solutions
 }
 function create(g,seed,level=0,es=0,size=0){
  const r=random(seed*37+g*97+level),s={g,seed,level,es,size,moves:[],done:false,win:false,penalty:0}
  if(g===0||g===1){
   const bank=g===0?questions.length:7
   s.answer=g===0?(Math.floor(seed/2)%6+6*(level?1:0)):Math.floor(seed/7+seed%7)%bank
   s.options=mix([s.answer,...mix(seq(bank).filter(i=>i!==s.answer),r).slice(0,level?3:2)],r)
  }
  if(g===2){
   const n=s.n=[4,6,9][size],w=n===4?2:3,h=n/w
   const digits=mix(seq(n).map(x=>x+1),r)
   s.solution=seq(n*n).map(i=>digits[(i%n+Math.floor(i/n)*w+Math.floor(i/n/h))%n])
   s.fixed=s.solution.slice()
   let remove=Math.ceil(n*n*[.37,.48,.59][level])
   for(const i of mix(seq(n*n),r)){
    const v=s.fixed[i];s.fixed[i]=0
    if(count(s.fixed,n)!==1)s.fixed[i]=v
    else if(!--remove)break
   }
   s.cells=s.fixed.slice();s.hints=[]
  }
  if(g===3){
   const n=s.n=[7,8,10][level]
   s.cells=seq(n*n).map(()=>'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[r(26)])
   s.words=mix(words[size?1+es:0],r).slice(0,4+level)
   s.found=[];s.paths=[];const used=new Set()
   const dirs=[[1,0],[0,1],[1,1],[-1,0],[0,-1]]
   for(const word of s.words){
    const paths=[]
    for(let i=0;i<n*n;i++)for(const [dx,dy] of dirs.slice(0,level===0?2:level===1?3:5)){
     const x=i%n+dx*(word.length-1),y=Math.floor(i/n)+dy*(word.length-1)
     if(x<0||x>=n||y<0||y>=n)continue
     const path=seq(word.length).map(j=>i+j*(dx+dy*n))
     if(path.every((k,j)=>!used.has(k)||s.cells[k]===word[j]))paths.push(path)
    }
    const path=paths[r(paths.length)]
    if(!path)return create(g,seed+101,level,es,size)
    path.forEach((k,j)=>{s.cells[k]=word[j];used.add(k)});s.paths.push(path)
   }
  }
  if(g===4){const a=seq([3,5,6][level]);s.cells=mix(a.concat(a),r);s.found=[]}
  if(g===5){
   s.n=level+2;s.photo=(Math.floor(seed/7)+seed%7)%7;s.cells=mix(seq(s.n*s.n),r)
   if(s.cells.every((v,i)=>v===i))s.cells.push(s.cells.shift())
  }
  if(g===6){const list=dailyWords[es];s.word=list[seed%list.length]}
  return s
 }
 function play(s,m){
  if(s.done||s.moves.length>=400)return false
  const {g,cells:a,n}=s
  if(g<2){
   if(!s.options.includes(m))return false
   s.done=true;s.win=m===s.answer
  }else if(g===6){
   if(typeof m!=='string'||!/^[A-ZÇÑ]{5}$/.test(m))return false
   s.win=m===s.word;s.done=s.win||s.moves.length===5;s.penalty=s.moves.length*12
  }else{
   if(!Array.isArray(m)||m.length!==2||!m.every(Number.isInteger))return false
   const [i,j]=m
   if(i<0||i>=a.length)return false
   if(g===2){
    if(s.fixed[i]||j<0||j>n+1)return false
    if(j===n+1){a[i]=s.solution[i];s.penalty+=15;s.hints.push(i)}
    else a[i]=j
    s.win=a.every((v,k)=>s.solution[k]===v)
   }else{
    if(i===j||j<0||j>=a.length)return false
    if(g===3){
     const x=j%n-i%n,y=Math.floor(j/n)-Math.floor(i/n)
     if(x&&y&&Math.abs(x)!==Math.abs(y))return false
     const path=seq(Math.max(Math.abs(x),Math.abs(y))+1).map(k=>i+k*(Math.sign(x)+n*Math.sign(y)))
     const word=path.map(k=>a[k]).join('')
     const idx=s.words.findIndex(w=>w===word||w===[...word].reverse().join(''))
     if(idx>=0&&!s.found.includes(idx)){s.found.push(idx);s.paths[idx]=path}else s.penalty+=3
     s.win=s.found.length===s.words.length
    }else if(g===4){
     if(s.found.includes(i)||s.found.includes(j))return false
     if(a[i]===a[j])s.found.push(i,j);else s.penalty+=4
     s.win=s.found.length===a.length
    }else{
     ;[a[i],a[j]]=[a[j],a[i]]
     s.penalty+=2;s.win=a.every((v,k)=>v===k)
    }
   }
   s.done=s.win
  }
  s.moves.push(m)
  if(s.done)s.score=s.win?Math.max(1,100+25*s.level-s.penalty):0
  return true
 }
 function replay({g,seed,level,es,size,moves}){
  if(![g,seed,level,es,size].every(Number.isSafeInteger)||g<0||g>6||seed<0||seed>2147483647||
   level<0||level>2||es<0||es>1||size<0||size>2||!Array.isArray(moves)||moves.length>400)return null
  const s=create(g,seed,level,es,size)
  return moves.every(m=>play(s,m))?s:null
 }
 return {create,play,count,replay,questions,seq}
})()

// Two distinct daily scenes. Recompute target and penalties on the server.
Rules791.target82=(seed,g)=>((Math.imul(seed+g*97,2654435761)>>>12)%48)
Rules791.find82=({moves,seed,g})=>{
 if(!Array.isArray(moves)||!moves.length||moves.length>50||![7,8].includes(g))return null
 const [elapsed,hint,...clicks]=moves
 if(!Number.isInteger(elapsed)||elapsed<1||elapsed>86400||![0,1].includes(hint)||!clicks.length||clicks.some(i=>!Number.isInteger(i)||i<0||i>47)||new Set(clicks).size!==clicks.length||clicks.at(-1)!==Rules791.target82(seed,g))return null
 return {score:Math.max(1,101-elapsed-5*(clicks.length-1)-20*hint)}
}
