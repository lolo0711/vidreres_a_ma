// V10 screens use the application's existing history, storage and data sources.
function row891(icon,title,destination,value=''){
 return `<button class="item891" onclick="go('${destination}')"><span aria-hidden="true">${icon}</span><strong>${esc(title)}</strong>${value?'<small>'+esc(value)+'</small>':''}<span aria-hidden="true">›</span></button>`
}
function preferences891(){
 const user=document.getElementById('session83')?.textContent.trim()
 const theme={auto:t('Automàtic','Automático'),dark:t('Fosc','Oscuro'),light:t('Clar','Claro')}
 return `<h1>${t('Configuració','Configuración')}</h1>
 <p class="sub891">${t('Personalitza la teva experiència.','Personaliza tu experiencia.')}</p>
 ${transition88()}
 <h2>${t('El meu compte','Mi cuenta')}</h2>
 <div class="box891">${row891('♙',user||t('El meu perfil','Mi perfil'),'account891',zoneName(prefs.zone))}</div>
 <h2>${t('Personalització','Personalización')}</h2>
 <div class="box891">
 ${row891('◎','Idioma','language891',({ca:'Català',es:'Castellano',oc:'Aranés'})[prefs.lang])}
 ${row891('◐',t('Aparença','Apariencia'),'theme891',theme[prefs.theme])}
 ${row891('Aa',t('Accessibilitat','Accesibilidad'),'access891')}</div>
 <h2>${t('Aplicació','Aplicación')}</h2>
 <div class="box891">
 ${row891('?',t('Ajuda i instal·lació','Ayuda e instalación'),'help891')}
 <details class="advanced891"><summary>${t('Opcions avançades','Opciones avanzadas')}</summary>
 ${style82()}${transfer86()}</details>
 <button class="item891" onclick="inbox80()"><span aria-hidden="true">♧</span><strong>${t('Notificacions','Notificaciones')}</strong> ›</button>
 <button class="item891" onclick="checkUpdate()"><span aria-hidden="true">↻</span><strong>${t('Cercar actualitzacions','Buscar actualizaciones')}</strong><small>${VERSION}</small></button>
 <div id="updateStatus" role="status"></div></div>
 <p class="note891">MRG Studio · ${t('Aplicació independent no oficial','Aplicación independiente no oficial')}</p>`
}
function help891(){
 return `<h1>${t('Ajuda i instal·lació','Ayuda e instalación')}</h1>
 <div class="hero891"><h2>${t('Porta Vidreres sempre amb tu','Lleva Vidreres siempre contigo')}</h2>
 <p>${t('Accedeix a l’aplicació des de la pantalla d’inici del mòbil, sense passar per una botiga d’aplicacions.','Accede a la aplicación desde la pantalla de inicio del móvil, sin pasar por una tienda de aplicaciones.')}</p>
 <a class="cta891" href="https://vidreresama.mrgstudio.es/">${t('Obre','Abrir')} Vidreres a mà</a></div>
 <div id="install89">${installation89()}</div>
 <div class="box891 pad891"><a href="./Manual.pdf">Manual PDF · CA / ES ↗</a>
 <button onclick="welcome80()">${prefs.lang==='oc'?'Veir era presentacion':t('Torna a veure la presentació','Volver a ver la presentación')}</button></div>`
}
function render891(host){
 const screens={
  settings:preferences891,help891,farms891:rural87,
  routes:routeBox,library:library44,market:()=>market781()+market86()+alerts781(/mercat setmanal/),
  transport:()=>`<h1>${t('Autobusos','Autobuses')}</h1><p class="sub891">${t('Horaris de pas per Vidreres','Horarios de paso por Vidreres')}</p><div id="transit891"></div>`,
  ...preferenceScreens891()
 }
 const route=/^route891-(\d+)$/.exec(page)
 if(route){
  const i=Number(route[1]),x=[...routeList,...routeExtra42][i]
  if(x)screens[page]=()=>`<h1>${t(x[0],x[1])}</h1>${i===0?photo35(0):''}
   <div class="box891 pad891">${route88(i,x)}</div>
   <div class="box891 pad891"><h2>${t('Mapa i orientació','Mapa y orientación')}</h2>
   ${link('https://vidreres.cat/wp-content/uploads/2025/06/Vidreres-Rutes-a-peu-i-en-bicicleta.pdf','Mapa municipal de rutes (PDF)','Mapa municipal de rutas (PDF)')}</div>`
 }
 if(!Object.hasOwn(screens,page))return false
 host.innerHTML=`<div class="view891">${screens[page]()}</div>`
 for(const e of host.querySelectorAll('[data-pref891]')){
  if(e.type==='checkbox')e.checked=prefs[e.id]
  else e.value=prefs[e.id]
  e.onchange=()=>{prefs[e.id]=e.type==='checkbox'?e.checked:e.value;save()}
 }
 if(page==='transport')board89(host.querySelector('#transit891'))
 if(page==='routes')drawRoutes()
 if(page==='farms891')filter87()
 return true
}
function preferenceScreens891(){
 const sub=(title,body)=>`<h1>${title}</h1><div class="box891 pad891">${body}</div>`
 return {
  account891:()=>sub(t('Perfil i zona','Perfil y zona'),`<button onclick="tab79='profile';open79()">${t('El meu perfil','Mi perfil')} →</button><label for="zone">${t('Zona de residència','Zona de residencia')}</label><select data-pref891 id="zone">${zones.map(z=>`<option value="${esc(z)}">${esc(zoneName(z))}</option>`).join('')}</select><small>${t("Tria els avisos que vols rebre al perfil.","Elige en tu perfil los avisos que quieres recibir.")}</small>`),
  language891:()=>sub('Idioma',`<label for="lang">${t('Idioma','Idioma')}</label><select data-pref891 id="lang"><option value="ca">Català</option><option value="es">Castellano</option><option value="oc">Aranés (beta)</option></select>`),
  theme891:()=>sub(t('Aparença','Apariencia'),`<label for="theme">${t('Aparença','Apariencia')}</label><select data-pref891 id="theme"><option value="auto">${t('Automàtic','Automático')}</option><option value="light">${t('Clar','Claro')}</option><option value="dark">${t('Fosc','Oscuro')}</option></select>${pref82('classic82',t('Disseny clàssic sense festes','Diseño clásico sin fiestas'),prefs.classic82)}`),
  access891:()=>sub(t('Accessibilitat','Accesibilidad'),`<label for="font">${t('Mida del text','Tamaño de letra')}</label><select data-pref891 id="font"><option value="17">Normal</option><option value="21">${t('Gran','Grande')}</option><option value="25">${t('Molt gran','Muy grande')}</option></select><label class="simple32"><span><strong>${t('Mode senzill','Modo sencillo')}</strong><small>${t('Accessos essencials i interfície simplificada','Accesos esenciales e interfaz simplificada')}</small></span><input type="checkbox" role="switch" data-pref891 id="simple"></label>${pref82('still82',t('Redueix el moviment','Reducir movimiento'),prefs.still82)}`)
 }
}

// Vidreres only. Generalitat and Interior returns via RTVE, sources below.
const polls29={local:[[2023,[['Junts (CM)',1618,54.74,8],['Activa Vidreres (AV-AM)',972,32.88,4],['PSC-CP',204,6.90,1],['VOX',116,3.92,0]]],[2019,[['JxCAT-JUNTS',1838,54.06,8],['VST-ERC-AM',695,20.47,3],['PSC-CP',425,12.50,2],['VpTeC-ECG',156,4.59,0],['IV-IdSelva',148,4.35,0],['3e en acció',59,1.74,0]]],[2015,[['CiU',1670,54.08,8],['ERC / ESQUERRA',550,17.81,2],['CP',386,12.50,2],['VpT-E',240,7.77,1],['PP',107,3.47,0],['PxC',76,2.46,0]]]],...{"par":[["2024",[["CAT-JUNTS+",1063,39.6],["PSC",536,19.9],["ERC / ESQUERRA",320,11.9],["VOX",175,6.5],["PP",160,6],["ALIANÇA.CAT",154,5.7],["CUP - DT",106,3.9],["COMUNS SUMAR",85,3.2],["PACMA",24,0.9],["ALHORA",9,0.3],["FO",7,0.3],["PCTC",5,0.2],["Cs",4,0.1],["RECORTES CERO",4,0.1],["PUM+J",0,0]]],["2021",[["JxCat",963,37.7],["ERC",544,21.3],["PSC",363,14.2],["CUP-G",191,7.5],["VOX",161,6.3],["ECP-PEC",117,4.6],["Cs",68,2.7],["PDeCAT",55,2.2],["PP",35,1.4],["PNC",7,0.3],["FNC",5,0.2],["MPIC",5,0.2],["UEP",5,0.2],["PCTC",3,0.1],["PUM+J",2,0.1],["RECORTES CERO-GV-M",2,0.1],["ALIANZA C V",0,0],["IZQP",0,0]]],["2017",[["JUNTSxCAT",1507,35.1],["C's",1037,24.1],["ERC-CatSí",897,20.9],["PSC",317,7.4],["CUP",186,4.3],["CatComú-Podem",177,4.1],["PP",110,2.6],["PACMA",34,0.8],["RECORTES CERO-GRUPO VERDE",13,0.3],["PU M+J",1,0],["DIÀLEG",0,0]]],["2015",[["JxSí",2149,53.1],["C's",671,16.6],["PSC",326,8.1],["CUP",280,6.9],["PP",252,6.2],["CatSíqueesPot",232,5.7],["unio.cat",68,1.7],["PACMA",31,0.8],["GANEMOS",16,0.4],["RECORTES CERO-ELS VERDS",10,0.3],["PIRATA.CAT/XDT",4,0.1]]],["2012",[["CiU",1438,42.1],["ERC-Cat Sí",565,16.6],["PSC-PSOE",345,10.1],["PP",333,9.8],["ICV-EUiA",200,5.9],["C's",177,5.2],["CUP-Alt.Esq.",119,3.5],["SI",54,1.6],["PxC",42,1.2],["EB",24,0.7],["PACMA",18,0.5],["UPyD",17,0.5],["PIRATA.CAT",12,0.4],["FARTS.cat",12,0.4],["PRE-IR",9,0.3],["U.C.E.",3,0.1]]]],"o1":[["2023",[["PSC",908,27.1],["JxCAT - JUNTS",809,24.1],["ERC",401,12],["SUMAR - ECP",393,11.7],["PP",314,9.4],["VOX",275,8.2],["CUP-PR",119,3.6],["PACMA",63,1.9],["PDeCAT-E-CiU",17,0.5],["FO",10,0.3],["PCTC",5,0.1],["RECORTES CERO",5,0.1]]],["11/2019",[["JxCAT-JUNTS",937,25.8],["ERC-SOBIRANISTES",810,22.3],["PSC-PSOE",507,14],["ECP-GUANYEM EL CANVI",459,12.6],["CUP-PR",277,7.6],["VOX",254,7],["PP",170,4.7],["Cs",136,3.8],["PACMA",46,1.3],["PUM+J",5,0.1],["IZQP",4,0.1],["RECORTES CERO-GV",4,0.1],["PCPC",2,0.1],["PCTC",0,0]]],["04/2019",[["ERC-SOBIRANISTES",1081,27.1],["JxCAT-JUNTS",907,22.8],["PSC",664,16.7],["ECP-GUANYEM EL CANVI",463,11.6],["Cs",387,9.7],["FRONT REPUBLICÀ",139,3.5],["PP",132,3.3],["VOX",129,3.2],["PACMA",51,1.3],["IZQP",5,0.1],["RECORTES CERO-GV",4,0.1],["CNV",2,0.1],["PCPC",1,0]]],["2016",[["CDC",744,23.1],["ECP",693,21.5],["ERC-CATSÍ",682,21.2],["PP",373,11.6],["PSC-PSOE",371,11.5],["C's",256,8],["PACMA",54,1.7],["PxC",13,0.4],["RECORTES CERO-GRUPO VERDE",6,0.2],["PCPC",3,0.1]]],["2015",[["DL",876,24.9],["ERC-CATSÍ",682,19.4],["EN COMÚ",674,19.2],["PSC-PSOE",423,12],["C's",390,11.1],["PP",330,9.4],["unio.cat",54,1.5],["PACMA",44,1.3],["RECORTES CERO-GRUPO VERDE",14,0.4],["UPYD",7,0.2],["PCPC",6,0.2]]],["2011",[["CiU",1156,38.6],["PSC-PSOE",645,21.5],["P.P.",560,18.7],["ERC-RI.cat",308,10.3],["ICV-EUiA",164,5.5],["Eb",66,2.2],["UPyD",25,0.8],["PIRATA.CAT",22,0.7],["PxC",22,0.7],["PACMA",17,0.6],["ANTICAPITALISTES",5,0.2],["PCPC",5,0.2],["U.C.E.",4,0.1]]]]}}
let election29='local',year29=0
function switch29(kind,index=0){
 election29=kind
 year29=Number(index)
 document.getElementById('vote29').outerHTML=vote29()
 document.querySelector(index?'#vote29 select':'#vote29 [aria-pressed=true]')?.focus({preventScroll:true})
}
function vote29(){
 const k=election29,years=polls29[k],[year,rows]=years[year29]
 const local=k==='local',par=k==='par'
 const colors=['#36a5b4','#d6ad49','#df6269','#75a95b','#a18bc7','#8296a5']
 const seats=local?rows.flatMap((r,i)=>Array(r[3]).fill(colors[i])):[]
 const source=local?'municipales/2023':par?'autonomicas/2024':'generales/2023/congreso'
 const turnout=year29?'':local?'49,87':par?'52,5':'57,5'
 return `<section id="vote29">
 <h2>${t('Eleccions a Vidreres','Elecciones en Vidreres')}</h2>
 <div class="switch29">${['local','par','o1'].map((v,i)=>`<button aria-pressed="${v===k}" onclick="switch29('${v}')">${[t('Municipals','Municipales'),'Parlament',t('Generals','Generales')][i]}</button>`).join('')}</div>
 <article class="card29"><div class="line29"><b>${local?t('Resultats municipals','Resultados municipales'):par?'Parlament de Catalunya':t('Congrés dels Diputats','Congreso de los Diputados')}</b>
 <select aria-label="${t('Any','Año')}" onchange="switch29('${k}',this.value)">${years.map(([y],i)=>`<option value="${i}" ${y===year?'selected':''}>${y}</option>`).join('')}</select></div>
 ${local?`<svg class="arc29" viewBox="0 0 232 115" role="img" aria-label="${esc(rows.map(r=>r[0]+' '+r[3]).join(', '))}">${seats.map((c,i)=>`<circle cx="${116-100*Math.cos(i*Math.PI/12)}" cy="${105-94*Math.sin(i*Math.PI/12)}" r="9" fill="${c}"/>`).join('')}<text x="116" y="81" text-anchor="middle" fill="currentColor" font-size="29" font-weight="700">13</text><text x="116" y="101" text-anchor="middle" fill="currentColor" font-size="13">${t('regidors','concejales')}</text></svg><center>${t('Majoria absoluta','Mayoría absoluta')} · 7</center>`:''}</article>
 <article class="card29"><small class="cols29"><span>Candidatura</span><span>${t('Vots','Votos')}</span><span>%</span></small>
 ${rows.map(([name,v,p,r],i)=>`<div class="cols29"><b>${esc(name)}</b><span>${v.toLocaleString('ca-ES')}</span><b>${p.toFixed(local?2:1).replace('.',',')} %</b></div><div class="track29"><div style="width:${p}%;background:${local?colors[i]:'#358477'}"></div></div>`).join('')}</article>
 <div class="line29"><b>${t('Participació','Participación')}</b>${turnout?turnout+' %':t('Pendent de contrastar','Pendiente de contrastar')}</div>
 <p>${local&&year===2023?'<a href="https://www.boe.es/boe/dias/2023/09/22/pdfs/BOE-A-2023-19866.pdf#page=87">BOE · 22/09/2023</a>':`<a href="https://resultados-elecciones.rtve.es/${source}/catalunya/girona/vidreres/">${par?'Generalitat de Catalunya':t('Ministeri de l’Interior','Ministerio del Interior')} · RTVE</a>`}</p></section>`
}
function emergency29(){
 return `<div class="em29"><a href="tel:112">112 · ${t('Emergències','Emergencias')}</a><a href="tel:061">061 · Salut Respon</a></div>`
}
function news29(items){
 const all=items.slice(0,12)
 const notices=all.filter(x=>x.date>=dateOffset(-45)&&/avis|alerta|tall de|interrupcio|servei de recollida|restriccio|emergencia/.test(norm(x.title)))
 const news=all.filter(x=>!notices.includes(x))
 return (notices.length?`<div class="notice29"><h3>${t('Avisos municipals','Avisos municipales')}</h3>${notices.map(agenda781).join('')}</div>`:'')+(news.length?`<h3>${t('Últimes notícies','Últimas noticias')}</h3>${news.map(agenda781).join('')}`:'')
}
function enrol29(key='all'){
 const data={
  all:[t('Tots els centres','Todos los centros'),[['2024',1500],['2025',1238]]],
  eso:['Institut · ESO',[['2023/24',394],['2024/25',396]]],
  infant:[t('Llars d’infants','Escuelas infantiles'),[['El Sorrer',74],['Sant Iscle',30]]],
  primary:[t('Infantil i primària','Infantil y primaria'),[['Sant Iscle',230],['Salvador Espriu',373]]],
  courses:['Institut · ESO 2024/25',[['1r',90],['2n',101],['3r',103],['4t',102]]],
  bat:['Institut · '+t('Batxillerat','Bachillerato'),[['1r',111],['2n',44]]]
 }
 const rows=data[key][1],max=Math.max(...rows.map(x=>x[1]))
 const rec='<a href="https://vidreres.cat/wp-content/uploads/2023/11/AAFF_Rec_Clar_103_compressed-1.pdf#page=13">Rec Clar 103 · 2023/24</a>'
 const youth='<a href="https://vidreres.cat/wp-content/uploads/2025/10/PLA-LOCAL-DE-JOVENTUT-DE-VIDRERES-2025-2028.pdf#page=37">Pla local de joventut · 2024/25</a>'
 return `<article id="enrol29" class="card29"><div class="line29">${ico('schools')}<b>${t('Escolarització per curs','Escolarización por curso')}</b></div>
 <select aria-label="${t('Centre o etapa','Centro o etapa')}" onchange="this.parentNode.outerHTML=enrol29(this.value);document.querySelector('#enrol29 select').focus({preventScroll:true})">${Object.entries(data).map(([v,[n]])=>`<option value="${v}" ${key===v?'selected':''}>${n}</option>`).join('')}</select>
 ${rows.map(([name,total])=>`<div class="line29"><span>${name}</span><b>${total.toLocaleString('ca-ES')} ${t('alumnes','alumnos')}</b></div><div class="track29"><div style="width:${100*total/max}%"></div></div>`).join('')}
 <small>${key==='all'?'<a href="https://www.municipaldata.cat/municipis/vidreres/educacio/">Departament d’Educació · MunicipalData</a>':key==='eso'?rec+' · '+youth:['primary','infant'].includes(key)?rec:youth}</small></article>`
}
function education29(){
 function school(i){
  const [name,age,address,phone,email,url]=schools40[i]
  const photo=place82('school'+i,i===3?photo35(9):i===4?photo35(10):'')
  const info=`<small>${age} ${t('anys · orientatiu','años · orientativo')}</small><p>${esc(address)}</p>${schoolLinks781(name,phone,email,url)}`
  return i>=3?`<article class="card29 school29">${photo}<div><b>${esc(name)}</b>${info}</div></article>`:`<details class="card29"><summary>${esc(name)}</summary>${photo}${info}</details>`
 }
 return enrol29()+`<h2>${t('Centres educatius','Centros educativos')}</h2><details class="card29"><summary>Infantil · 0–3 ${t('anys','años')}</summary>${school(0)}${school(1)}</details>
 <h3>${t('Infantil i primària','Infantil y primaria')}</h3>${school(3)}${school(2)}
 <h3>${t('Secundària','Secundaria')}</h3>${school(4)}
 <details class="card29"><summary>${t('Altres opcions formatives','Otras opciones formativas')}</summary>${['Centre de Formació d’Adults','Escola Municipal de Música','Escola Municipal d’Arts plàstiques','Oficina Municipal d’Escolarització'].map(n=>`<p>${n}</p>`).join('')}${link('https://vidreres.cat/','Informació municipal','Información municipal')}</details>`
}
