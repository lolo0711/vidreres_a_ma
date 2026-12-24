// Device-local introduction. Do not interrupt a link to a notification or a game.
function welcome80(){
 const key='vidWelcome-'+VERSION
 if(document.querySelector('#welcome80'))return
 const dialog=document.createElement('dialog')
 dialog.id='welcome80'
 dialog.setAttribute('aria-labelledby','welcomeTitle80')
 document.body.append(dialog)
 const lang=(ca,es,oc)=>prefs.lang==='es'?es:prefs.lang==='oc'?oc:ca
 const icons=[
  'M4 20V9l8-6 8 6v11H4Zm6 0v-7h4v7',
  'M3 4h18v13H9l-5 4v-4H3V4Zm5 5h8m-8 4h5',
  'M3 7h18v13H3V7Zm6 0V4h6v3M3 11q9 5 18 0m-9 1v3',
  'M7 3h10v6a5 5 0 0 1-10 0V3Zm0 2H3q0 6 5 6m9-6h4q0 6-5 6m-4 3v6m-5 1h10',
  'M4 4h16v16H4Zm4 4h.1M16 8h.1M12 12h.1M8 16h.1M16 16h.1'
 ]
 const paths82=icons.slice()
 icons.splice(0,icons.length,paths82[0],'M17 7a5 5 0 1 1-10 0 5 5 0 0 1 10 0M3 22a9 8 0 0 1 18 0','M3 8h5l2-4h5l2 4h4v12H3ZM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0',paths82[1],'M5 10a7 7 0 0 1 14 0l2 7H3ZM10 20q2 2 4 0','M3 10l2-6h14l2 6ZM5 11v9h14v-9M10 20v-6h4v6',paths82[2],paths82[3],paths82[4],'M16 9a7 7 0 1 1-14 0 7 7 0 0 1 14 0M14 14l8 8','M12 22S4 14 4 9a8 8 0 0 1 16 0c0 5-8 13-8 13M15 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0')
 const slides=()=>[
  ['Vidreres a mà',lang('Consulta la recollida, la farmàcia de guàrdia i l’agenda del poble en un sol lloc.','Consulta la recogida de residuos, la farmacia de guardia y la agenda del pueblo en un solo lugar.','Consulta era recuelhuda, era farmàcia de guàrdia e era agenda deth pòble.'),lang('Aquesta és una demo. Les imatges encara no són definitives.','Esta es una demo. Las imágenes aún no son definitivas.','Açò ei ua demostracion. Bères imatges son provisionaus e encara en manquen per definir.')],
  [lang('Participa amb Google','Participa con Google','Participa damb Google'),lang('Publica fotos, rep avisos i suma punts amb el teu àlies. També pots explorar i jugar sense compte.','Publica fotos, recibe avisos y suma puntos con tu alias. También puedes explorar y jugar sin cuenta.','Publica fòtos, recep avisi e soma punts damb eth tòn aliàs. Tanben pòs jogar sense compde.')],
  [lang('El teu perfil','Tu perfil','Eth tòn perfil'),lang('Toca la icona de persona per triar àlies, foto i zona. Decideix si vols mostrar la foto i la zona a la classificació.','Toca el icono de persona para elegir alias, foto y zona. Decide si quieres mostrar la foto y la zona en la clasificación.','Triga eth tòn aliàs, era fòto e era zòna en perfil.')],
  [lang('Avisos veïnals','Avisos vecinales','Avisi vesiaus'),lang('Has trobat unes claus? A Veïns, crea un perfil i publica un anunci amb fins a tres fotos. Els altres membres el podran veure i comentar.','¿Has encontrado unas llaves? En Vecinos, crea un perfil y publica un anuncio con hasta tres fotos. Los demás miembros podrán verlo y comentar.','As trobat ues claus? Crea un perfil e publica un anonci damb enquia tres fotos. Es auti membres lo poderàn veir e comentar.')],
  [lang('La campana','La campana','Era campana'),lang('Tria els recordatoris locals per quan obris l’app. Al perfil trobaràs els avisos veïnals.','Elige los recordatorios locales para cuando abras la app. En Perfil encontrarás los avisos vecinales.','Triga es rebrembes locaus. En perfil i trobaràs es avisi vesiaus.')],
  [lang('Comerç local','Comercio local','Comèrç locau'),lang('Troba botigues, restaurants i serveis. Desa els teus preferits.','Encuentra tiendas, restaurantes y servicios. Guarda tus favoritos.','Tròba botigues e restaurants. Sauva es tòns preferidi.')],
  [lang('Borsa de treball','Bolsa de trabajo','Borsa de trabalh'),lang('Busca feina a Vidreres i rodalia. Filtra les ofertes per sector o jornada, desa les preferides i consulta l’oferta original.','Busca empleo en Vidreres y alrededores. Filtra por sector o jornada, guarda tus ofertas favoritas y consulta la oferta original.','Cèrca trabalh en Vidreres e ena rodalia. Filtra per sector o jornada e sauva es aufèrtes preferides.')],
  [lang('Esports locals','Deportes locales','Espòrts locaus'),lang('Segueix els equips de futbol, bàsquet i futbol sala. Marca els teus preferits per trobar els resultats, els pròxims partits i les classificacions disponibles.','Sigue a los equipos de fútbol, baloncesto y fútbol sala. Marca tus favoritos para encontrar los resultados, próximos partidos y clasificaciones disponibles.','Seguís es equips de fotbòl, basquet e fotbòl sala. Marca es tòns preferidi entà consultar es resultats e es classificacions disponibles.')],
  [lang('Jocs i classificacions','Juegos y clasificaciones','Jòcs e classificacions'),lang('Juga sense registrar-te i prova el repte del dia. Amb el perfil veïnal pots participar amb el teu àlies en les classificacions setmanals, mensuals i de rècords.','Juega sin registrarte y prueba el reto del día. Con tu perfil vecinal puedes participar con tu alias en las clasificaciones semanales, mensuales y de récords.','Jòga sense registrar-te e pròva eth rèpte deth dia. Damb eth tòn perfil pòs participar enes classificacions setmanaus, mensuaus e de recòrds.')],
  [lang('Buscant el Ranxer','Buscando al Ranxer','Cèrca eth Ranxer'),lang('Dues rondes al dia entre indrets de Vidreres. Busca la barretina vermella, el davantal blanc i la cullera!','Dos rondas al día en rincones de Vidreres. ¡Busca la barretina roja, el delantal blanco y la cuchara!','Dues rondes cada dia. Cèrca era barretina ròia e era culhèra!')],
  [lang('Descobreix Vidreres','Descubre Vidreres','Descorbís Vidreres'),lang('Explora el patrimoni, les festes i el Ranxo. A Temps veuràs els canvis d’hora i d’estació.','Explora el patrimonio, las fiestas y el Ranxo. En Tiempo verás los cambios de hora y de estación.','Descobrís eth patrimòni, es hèstes e eth Ranxo.')]
 ]
 dialog.innerHTML=`<div class="welcomeBar"><select aria-label="Idioma"><option value="ca">Català</option><option value="es">Castellano</option><option value="oc">Aranés</option></select><button data-w="skip" autofocus></button></div>
 <div class="welcomePage" aria-live="polite" aria-atomic="true"></div>
 <div class="welcomeSteps" aria-hidden="true">${icons.map(()=>'<i></i>').join('')}</div>
 <div class="welcomeNav"><button data-w="prev"></button><button data-w="next"></button></div>`
 const get=s=>dialog.querySelector(s),prev=get('[data-w=prev]'),next=get('[data-w=next]'),content=get('.welcomePage')
 let index=0,start=null
 function show(i){
  if(i<0||i>=icons.length)return
  const direction=i-index
  index=i
  const [title,copy,note]=slides()[i]
  const [sky,hill]=[['#fff1c5','#91b297'],['#ffdfc8','#ae7961'],['#d8eee4','#639d87'],['#dceaff','#809cbc'],['#ece3ff','#9681b2']][i%5]
  content.innerHTML=`<svg aria-hidden="true" viewBox="0 0 340 142" style="background:${sky}" xmlns="http://www.w3.org/2000/svg">
   <circle cx="277" cy="33" r="18" fill="#f3bd4d"/>
   <path fill="${hill}" opacity=".45" d="M0 72Q55 39 134 88T340 53V142H0Z"/>
   <path fill="${hill}" d="M0 112Q129 50 235 98T340 78V142H0Z"/>
   <g fill="#fff6dc" stroke="#573e2a" stroke-width="2" stroke-linejoin="round">
    <path d="M12 134V98L33 84l21 14v36m0 0V82l20-13 22 13v52m-7 0V62l10-17 10 17v72m0 0V99l13-8 16 8v35M236 134V93l20-13 21 13v41m2 0v-25l21-16 22 16v25"/>
    <path fill="#d68051" d="M8 98l25-18 25 18Zm41-16 25-18 15 11v7Zm40-20 10-19 10 19Zm143 31 24-17 25 17Zm43 16 25-20 26 20Z"/>
    <path stroke-width="5" d="M27 109v6m12-6v6m27-20v6m12-6v6m21-32v8m153 32v7m45-1v6"/>
   </g>
   <path fill="#456955" d="M0 131Q126 120 212 129T340 122V142H0Z"/>
   <circle cx="174" cy="71" r="48" fill="#fffdf5" stroke="#efc357" stroke-width="4"/>
   <path transform="translate(145.2 42.2) scale(2.4)" d="${icons[i]}" fill="none" stroke="#493718" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"/>
  </svg><small>DEMO · ${i+1} / ${icons.length}</small><h2 id="welcomeTitle80">${title}</h2><p>${copy}</p>${note?'<p class="welcomeNote">'+note+'</p>':''}`
  if(i===1){
   const login=document.createElement('button')
   login.textContent=lang('Obre el perfil','Abrir perfil','Daurís eth perfil')
   login.onclick=()=>{dialog.close();tab79='profile';open79()}
   content.append(login)
  }
  if(direction&&!prefs.still82&&!matchMedia('(prefers-reduced-motion: reduce)').matches)content.animate([{opacity:.55,transform:'translateX('+Math.sign(direction)*18+'px)'},{opacity:1,transform:'none'}],{duration:180})
  get('select').value=prefs.lang
  get('[data-w=skip]').textContent=lang('Salta','Saltar','Sauta')
  prev.hidden=!i
  prev.textContent=lang('Enrere','Atrás','Entà darrèr')
  next.textContent=i===icons.length-1?lang('Entra a l’app','Entrar en la app','Entra ena app'):lang('Següent','Siguiente','Següent')+' →'
  dialog.querySelectorAll('i').forEach((el,k)=>el.classList.toggle('current',k===i))
  content.scrollTop=0
 }
 get('select').onchange=e=>{prefs.lang=e.target.value;save();show(index)}
 dialog.onclose=()=>{save63(key,true);dialog.remove()}
 get('[data-w=skip]').onclick=()=>dialog.close()
 next.onclick=()=>index===icons.length-1?dialog.close():show(index+1)
 prev.onclick=()=>show(index-1)
 dialog.onkeydown=e=>{
  if(e.target.tagName==='SELECT')return
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();show(index+(e.key==='ArrowRight'?1:-1))}
 }
 content.ontouchstart=e=>{start=e.touches.length===1?e.touches[0]:null}
 content.ontouchcancel=()=>{start=null}
 content.ontouchend=e=>{
  if(!start)return
  const end=e.changedTouches[0],x=end.clientX-start.clientX,y=end.clientY-start.clientY
  start=null
  if(Math.abs(x)>46&&Math.abs(x)>1.5*Math.abs(y))show(index+(x<0?1:-1))
 }
 show(0)
 dialog.showModal()
}
if(!read63('vidWelcome-'+VERSION,false)&&!document.querySelector('dialog[open]')&&!['espai','avisos','jocs'].some(k=>new URLSearchParams(location.search).get(k)==='1'))welcome80()
