// Public editorial records. Static builds also work without accounts or D1.
const records87=new Map()
function seed87(id,fields){
 records87.set(id,{id,updated:Date.UTC(2026,11,27),...fields})
}
seed87('board-goba',{name:'La Goba – Sant Jaume',zone:'La Goba',
 ca:'Consulta les qüestions de conservació de la urbanització i els acords de les assemblees amb la Junta. Composició facilitada per la comunitat, pendent de contrast oficial.',
 es:'Consulta las cuestiones de conservación de la urbanización y los acuerdos de las asambleas con la Junta. Composición aportada por la comunidad, pendiente de contraste oficial.',
 members:'Isaac Sáez\nPep Casero\nSanti Moyano\nAram\nM. Jesús, José Luis, Lluís, Carmen i Montse',
 contact:'gobasantjaume@gmail.com',source:'https://gobasantjaume.com/contacto/',documents:'https://drive.google.com/drive/folders/16jg1j-cbbGe3Oa2w5kzX0m257bcGFSVM',news:'https://gobasantjaume.com/'})
for(const [id,name,ca,es,zone='',alias=''] of [
 [6662,'Can Fullà de Caulès','Al costat de Santa Susanna, una finestra duu l’any 1635. El portal conserva l’arc de mig punt i les finestres antigues, els ampits motllurats.','Junto a Santa Susanna, una ventana lleva la fecha de 1635. Se conservan el arco de medio punto del portal y los alféizares moldurados.','Caulès'],
 [6665,'Can Mundet','El mas dels dominis de Cabrera es coneixia com a Massades. Al segle XIX, un casal de tres plantes substituí l’edifici del XVI.','El mas de los dominios de Cabrera se conocía como Massades. En el siglo XIX, un caserón de tres plantas sustituyó al edificio del XVI.','Caulès','Massades'],
 [6660,'Can Canyet','1730 · Planta basilical amb cos central elevat i portal de mig punt.','1730 · Planta basilical con cuerpo central elevado y portal de medio punto.'],
 [6675,'Can Castells','Segle XVIII · Dues plantes sobre un nucli més antic.','Siglo XVIII · Dos plantas sobre un núcleo anterior.'],
 [6659,'Can Manlleu','Masia de tipus clàssic amb portal adovellat i finestres de pedra treballada.','Masía de tipo clásico con portal adovelado y ventanas de piedra labrada.'],
 [6673,'Can Pla','Planta baixa i pis, amb portal adovellat.','Planta baja y piso, con portal adovelado.','Sant Iscle'],
 [6664,'Mas Flassià','Documentat al segle XIII. L’edifici actual és del XVI.','Documentado en el siglo XIII. El edificio actual es del XVI.','','Bellveí'],
 ['llobet','Torre d’en Llobet','Segles XV–XVI · Torre defensiva de quatre plantes. Ampliacions als segles XVIII i XIX.','Siglos XV–XVI · Torre defensiva de cuatro plantas. Ampliaciones en los siglos XVIII y XIX.','Sant Iscle']
])seed87('farm-'+id,{name,ca,es,alias,zone:zone||'Vidreres',source:id==='llobet'?'https://vidreres.cat/la-torre-den-llobet/':'https://www.poblesdecatalunya.cat/element.php?e='+id})
const farms87=()=>[...records87.values()].filter(x=>x.id.startsWith('farm-')).sort((a,b)=>a.name.localeCompare(b.name,'ca'))
function fields87(){return {name:'Nom / Nombre',zone:'Zona',ca:'Català',es:'Castellano',source:'Font / Fuente (https)',alias:'Altres noms / Otros nombres',protection:'Protecció / Protección',members:t('Presidència, vicepresidència, secretaria, tresoreria i vocals · una línia per càrrec','Presidencia, vicepresidencia, secretaría, tesorería y vocales · una línea por cargo'),contact:'Contacte / Contacto',news:'Comunicats / Comunicados',meeting:'Assemblees / Asambleas',projects:'Projectes / Proyectos',documents:'Documents (https)',photo:'Foto · media/…'}}
function body87(x){
 const labels={contact:t('Contacte','Contacto'),news:t('Comunicats','Comunicados'),meeting:t('Assemblees','Asambleas'),projects:t('Projectes','Proyectos'),documents:t('Documents','Documentos')}
 return `${x.photo?`<img loading="lazy" src="${esc(x.photo)}" alt="${esc(x.name)}">`:''}<p>${esc(t(x.ca,x.es))}</p>
 ${x.members?x.members.split('\n').map((v,i)=>`<div class="member88"><b>${['President','Vicepresident','Secretari','Tresorer','Vocals'].map((a,j)=>t(a,['Presidente','Vicepresidente','Secretario','Tesorero','Vocales'][j]))[i]||''}</b><span>${esc(i===4&&prefs.lang==='es'?v.replace(' i Montse',' y Montse'):v)}</span></div>`).join(''):''}
 ${['contact','news','meeting','projects','documents'].filter(k=>x[k]).map(k=>`<p>${x[k].startsWith('https://')?`<a href="${esc(x[k])}">${labels[k]} ↗</a>`:k==='contact'&&/^[\w.+-]+@[\w.-]+$/.test(x[k])?`<a href="mailto:${esc(x[k])}">${esc(x[k])}</a>`:labels[k]+' · '+esc(x[k])}</p>`).join('')}
 <small><a href="${esc(x.source)}">${t('Font','Fuente')} ↗</a> · ${new Date(x.updated).toLocaleDateString('en-GB',{timeZone:'Europe/Madrid'})}</small>`
}
function board87(z){
 return `<div data-board87="${esc(z)}">${[...records87.values()].filter(x=>!x.id.startsWith('farm-')&&x.zone===z).map(x=>`<details class="block781 card87 board88"><summary>${x.id.startsWith('board-')?t('Junta de Conservació','Junta de Conservación'):t('Associació veïnal','Asociación vecinal')} · ${esc(x.name)}</summary>${body87(x)}</details>`).join('')}</div>`
}
function rural87(){
 const list=farms87(),filter=(key,title)=>`<select aria-label="${title}" onchange="filter87()" id="${key}87"><option value="">${title}</option>${[...new Set(list.map(x=>x[key]).filter(Boolean))].map(s=>`<option>${esc(s)}</option>`).join('')}<option value="?">${missing86()}</option></select>`
 return `<h1>${t('Masies i patrimoni rural','Masías y patrimonio rural')}</h1>
 <p class="sub891">${t('Descobreix la història del terme','Descubre la historia del municipio')}</p>
 <div class="hero891"><b>${list.length} ${t('fitxes documentades','fichas documentadas')}</b>
 <p>${t('El butlletí municipal de 2016 descrivia 146 immobles. Aquest catàleg és una selecció parcial. Respecta els habitatges privats.','El boletín municipal de 2016 describía 146 inmuebles. Este catálogo es una selección parcial. Respeta las viviendas privadas.')}</p>
 <a href="https://vidreres.cat/wp-content/uploads/2021/01/infovidreres3.pdf#page=10">${t('Consulta el butlletí','Consulta el boletín')}</a></div>
 <input id="q87" type="search" aria-label="${t('Cerca','Buscar')}" placeholder="${t('Cerca una masia o un nom antic','Busca una masía o un nombre antiguo')}" oninput="filter87()">
 <div class="chips891">${['',...new Set(list.map(x=>x.zone).filter(Boolean))].map(z=>`<button data-zone891="${esc(z)}" aria-pressed="${!z}" onclick="filter87(this)">${esc(z||t('Totes','Todas'))}</button>`).join('')}</div>
 ${list.some(x=>x.protection)?filter('protection',t('Protecció','Protección')):''}
 <small id="count87" aria-live="polite"></small>
 ${list.map(x=>`<article class="box891 pad891" data-farm87="${esc(x.id)}"><small>${esc(x.zone)} · ${esc(x.protection||t('Protecció pendent','Protección pendiente'))}</small><h2>${esc(x.name)}${x.alias?' · '+esc(x.alias):''}</h2>${body87(x)}
  ${x.zone==='Caulès'||x.zone==='Sant Iscle'?`<p><a href="https://www.openstreetmap.org/search?query=${encodeURIComponent((x.zone==='Caulès'?'Santa Susanna de Caulès':'Castell de Sant Iscle')+', Vidreres')}">${t('Referència de zona','Referencia de zona')} · ${x.zone==='Caulès'?'Santa Susanna':'Castell de Sant Iscle'} ↗</a></p>`:''}
 <button data-name="${esc(x.name)}" onclick="participate82('image',this.dataset.name)">${t('Aporta una foto o una història per revisar','Aporta una foto o una historia para revisar')}</button></article>`).join('')}
  <a href="https://vidreres.cat/wp-content/uploads/2021/01/infovidreres3.pdf#page=10">Infovidreres · 2016</a> · <a href="https://vidreres.cat/pgou/">${t('Planejament municipal','Planeamiento municipal')} ↗</a>
 <details><summary>${t('Mapa orientatiu del terme','Mapa orientativo del municipio')}</summary><button onclick="map87(this)">${t('Carrega','Cargar')} OpenStreetMap</button></details>
 <h3>${t('Masia destacada','Masía destacada')} · Mas Flassià</h3>
 ${photo35(photos35.findIndex(x=>x[1]==='media/mas-flassia.webp'))}
 <details><summary>${t('Galeria · el molí','Galería · el molino')}</summary>${photo35(photos35.findIndex(x=>x[1]==='media/moli.webp'))}</details>
`
}
function map87(b){
 b.outerHTML='<iframe title="Vidreres · OpenStreetMap" width="100%" height="260" src="https://www.openstreetmap.org/export/embed.html?bbox=2.74,41.73,2.88,41.83&amp;layer=mapnik"></iframe>'
}
function filter87(button){
 if(button)document.querySelectorAll('[data-zone891]').forEach(b=>b.setAttribute('aria-pressed',b===button))
 const zone=document.querySelector('[data-zone891][aria-pressed=true]')?.dataset.zone891

 const v=id=>document.getElementById(id+'87')?.value||''
 let count=0
 document.querySelectorAll('[data-farm87]').forEach(el=>{
  const x=records87.get(el.dataset.farm87)
  el.hidden=!norm(x.name+' '+x.alias).includes(norm(v('q')))||!!(zone&&zone!==x.zone)||!!(v('protection')&&v('protection')!==x.protection)
  if(!el.hidden)count++
 })
 document.querySelector('#count87').textContent=count+t(' resultats',' resultados')
}
function editor87(id=''){
 const x=records87.get(id)||{}
 return `<details class="card87" ${id?'open':''}><summary>${t('Edita juntes i masies','Editar juntas y masías')}</summary><select aria-label="Fitxa" onchange="this.parentElement.outerHTML=editor87(this.value)"><option>+</option>${[...records87.values()].map(r=>`<option value="${r.id}" ${r.id===id?'selected':''}>${esc(r.name)}</option>`).join('')}</select>
 <label>ID · farm- / board- / association-<input data-edit87="id" value="${id}" ${id?'readonly':''}></label>
 ${Object.entries(fields87()).map(([k,label])=>`<label>${label}<textarea data-edit87="${k}">${esc(x[k]||'')}</textarea></label>`).join('')}
 <button type="button" onclick="save87(this)">${t('Publica','Publicar')}</button><output></output></details>`
}
async function save87(b){
 const data={action:'editorial87'}
 b.parentElement.querySelectorAll('[data-edit87]').forEach(el=>data[el.dataset.edit87]=el.value)
 b.disabled=true
 try{await request79(data);location.reload()}catch{b.nextElementSibling.textContent=t('No s’ha desat. Revisa els camps i la connexió.','No guardado. Revisa los campos y la conexión.');b.disabled=false}
}
addEventListener('DOMContentLoaded',loadEditorial91)
async function loadEditorial91(){
 updateChanges91(read63('waste91',[]))
 if(typeof google81==='undefined')return
 try{
  const res=await fetch('./api/editorial',{cache:'no-store'})
  if(!res.ok)return
  const entries=await res.json()
  const before=JSON.stringify([...changes91.values()])
  updateChanges91(entries)
  save63('waste91',[...changes91.values()])
  if(before!==JSON.stringify([...changes91.values()])&&['home','waste'].includes(page)&&!document.querySelector('#configure90'))render()
  for(const x of entries)if(!x.id.startsWith('waste-'))records87.set(x.id,x)
  document.querySelectorAll('[data-board87]').forEach(el=>el.outerHTML=board87(el.dataset.board87))
  if(page==='farms891'&&!document.querySelector('#q87')?.value&&!document.querySelector('[data-zone891][aria-pressed=true]')?.dataset.zone891&&!document.querySelector('#protection87')?.value)render891(main)
 }catch{/* Offline seed */}
}
function guide87(){
 const items=[
 ['🟤','Orgànica','Orgánica','Peles i marro de cafè','Pieles y posos de café','Plàstic','Plástico'],
 ['⚫','Resta','Resto','Pols i burilles apagades','Polvo y colillas apagadas','Piles','Pilas'],
 ['🟡','Envasos','Envases','Llaunes i brics','Latas y briks','Joguines','Juguetes'],
 ['🔵','Paper i cartró','Papel y cartón','Caixes plegades','Cajas plegadas','Paper brut d’oli','Papel manchado de aceite'],
 ['🟢','Vidre','Vidrio','Pots i ampolles sense taps','Tarros y botellas sin tapas','Miralls o ceràmica','Espejos o cerámica'],
 ['','Tèxtil sanitari','Textil sanitario','Bolquers i compreses','Pañales y compresas','Roba','Ropa'],
 ['🛋','Voluminosos','Voluminosos','Mobles amb cita','Muebles con cita','Runa','Escombros'],
 ['🔋','Especials','Especiales','Piles i pintures a la deixalleria','Pilas y pinturas al punto limpio','Barrejar productes','Mezclar productos']]
 return `<section id="guide93" class="block781 card87"><h3>${t('On va cada cosa?','¿Dónde va cada cosa?')}</h3><input type="search" placeholder="${t('Cerca un residu','Buscar un residuo')}" oninput="for(const row of this.parentElement.querySelectorAll('details'))row.hidden=!norm(row.textContent).includes(norm(this.value))">${items.map(([i,a,b,c,d,e,f])=>`<details><summary>${bin94(a)} ${t(a,b)}</summary>✓ ${t(c,d)}<br>✕ No · ${t(e,f)}</details>`).join('')}</section>
 <section id="mobile93" class="block781"><h3>${t('Deixalleria mòbil','Punto limpio móvil')}</h3>
 <p>${t('Sense parades ni dates confirmades per a','Sin paradas ni fechas confirmadas para')} ${esc(zoneName(prefs.zone))}.</p>
 <a href="mailto:portaporta@vidreres.cat?subject=${encodeURIComponent('Deixalleria mòbil · '+prefs.zone)}">${t('Demana el calendari i les parades','Consultar calendario y paradas')} ↗</a></section>
 <section id="recycle93" class="block781"><h3>${t('Deixalleria municipal','Punto limpio municipal')}</h3>
 <p>${t('Servei diferent de l’aportació excepcional. Mobles, electrodomèstics, piles i pintures.','Servicio distinto de la aportación excepcional. Muebles, electrodomésticos, pilas y pinturas.')}</p>
 <a href="https://www.google.com/maps/search/?api=1&query=deixalleria+municipal+Vidreres">Camí Vell de Caldes, s/n ↗</a>
 <p>${t('Dl., dc. i dv.','Lun., mié. y vie.')} 8–15 h<br>${t('Dt. i dj.','Mar. y jue.')} 9–13 / 15–18 h<br>${t('Ds.','Sáb.')} 9–14 h</p>
 <a href="tel:637759060">637 759 060</a> · <a href="https://vidreres.cat/deixalleria/">Ajuntament ↗</a></section>`
}
let install89=null
function installation89(){
 const installed=matchMedia('(display-mode: standalone)').matches||navigator.standalone||sessionInstalled89
 const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1
 const guide=(title,open,steps)=>`<details ${open?'open':''}><summary>${mark93(title.includes('Chrome')||title.includes('Safari')?'phone':'screen')}<span><b>${title.split(' · ')[0]}</b><small>${title.split(' · ')[1]}</small></span></summary><ol>${steps.map(step=>'<li>'+step+'</li>').join('')}</ol></details>`
 return `${installed?'<p>'+t('Aplicació instal·lada','Aplicación instalada')+'</p>':install89?'<button class="cta891" onclick="promptInstall89()">＋ '+t('Instal·la l’aplicació','Instalar aplicación')+'</button>':''}
 <h2>${t('Com instal·lar l’aplicació','Cómo instalar la aplicación')}</h2><div class="box891">
 ${guide('Android · '+t('Guia pas a pas amb Chrome','Guía paso a paso con Chrome'),false,[
 t('Obre Vidreres a mà a Chrome.','Abre Vidreres a mà en Chrome.'),
 t('Prem els tres punts ⋮.','Pulsa los tres puntos ⋮.'),
 t('Tria «Instal·la l’aplicació» o «Afegeix a la pantalla d’inici».','Elige «Instalar aplicación» o «Añadir a pantalla de inicio».'),
 t('Confirma i busca la icona al mòbil.','Confirma y busca el icono en el móvil.')])}
 ${guide('iPhone · '+t('Guia pas a pas amb Safari','Guía paso a paso con Safari'),false,[
 t('Obre l’adreça a Safari.','Abre la dirección en Safari.'),
 t('Prem Compartir (quadrat amb fletxa).','Pulsa Compartir (cuadrado con flecha).'),
 t('Tria «Afegeix a la pantalla d’inici».','Elige «Añadir a pantalla de inicio».'),
 t('Prem Afegeix.','Pulsa Añadir.')])}
 ${guide(t('Ordinador · Des del navegador','Ordenador · Desde el navegador'),false,[t('Obre el web amb Chrome o Edge.','Abre la web en Chrome o Edge.'),t('Si apareix la icona d’instal·lació a la barra d’adreces, selecciona-la i confirma.','Si aparece el icono de instalación en la barra de direcciones, selecciónalo y confirma.')])}
 <details><summary>${t('Cal instal·lar-la?','¿Hay que instalarla?')}</summary>${t('No. També pots utilitzar-la des del navegador.','No. También puedes usarla desde el navegador.')}</details>
 <details><summary>${t('Ja tinc l’aplicació antiga','Ya tengo la aplicación anterior')}</summary>${t('Conserva-la fins que hagis comprovat el nou accés i les preferències.','Consérvala hasta comprobar el nuevo acceso y las preferencias.')}</details></div>`
}
let sessionInstalled89=false
function refreshInstall89(){
 const el=document.getElementById('install89')
 if(el)el.innerHTML=installation89()
}
addEventListener('beforeinstallprompt',event=>{
 event.preventDefault()
 install89=event
 refreshInstall89()
})
addEventListener('appinstalled',()=>{
 sessionInstalled89=true
 install89=null
 refreshInstall89()
})
async function promptInstall89(){
 if(!install89)return
 const event=install89
 install89=null
 try{await event.prompt()}finally{refreshInstall89()}
}
function phones87(){
 const extra=[
 ["Can Xiberta", "Can Xiberta", "972851328"],
 ["Can Turronet", "Can Turronet", "972851251"],
 ["Defensor del ciutadà", "Defensor del ciudadano", "633809029"],
 ["Llar d’infants Sant Iscle", "Guardería Sant Iscle", "972850917"],
 ["Llar d’infants El Sorrer", "Guardería El Sorrer", "646571809"],
 ["Escola Sant Iscle", "Escuela Sant Iscle", "972850103"],
 ["Preescolar Sant Iscle", "Preescolar Sant Iscle", "972850836"],
 ["Escola Salvador Espriu", "Escuela Salvador Espriu", "972850808"],
 ["Institut Vidreres", "Instituto Vidreres", "972850711"],
 ["Farmàcia Vilardell", "Farmacia Vilardell", "972875009"],
 ["Farmàcia Casanovas", "Farmacia Casanovas", "972851515"],
 ["Farmàcia Biraud", "Farmacia Biraud", "972875666"],
 ["Farmàcia Moré", "Farmacia Moré", "972850575"],
 ["Consell Comarcal", "Consejo Comarcal", "972842161"],
 ["Recaptació comarcal", "Recaudación comarcal", "972840178"],
 ["Recaptació Vidreres", "Recaudación Vidreres", "972851094"],
 ["Taxi Rafael Vico", "Taxi Rafael Vico", "972851139"],
 ["Taxi Rafael Vico", "Taxi Rafael Vico", "609316932"],
 ["Funerària La Selva 24 h", "Funeraria La Selva 24 h", "972850663"],
 ["Funerària La Selva 24 h", "Funeraria La Selva 24 h", "699460133"],
 ["Rectoria", "Rectoría", "972165272"],
 ["Bombers Maçanet", "Bomberos Maçanet", "972858828"],
 ["Veterinari", "Veterinario", "972850114"],
 ["Veterinari", "Veterinario", "972858785"],
 ["Correus", "Correos", "972851133"],
 ["Oficina de treball de Salt", "Oficina de empleo de Salt", "972942950"],
 ["Notaria Vidreres", "Notaría Vidreres", "972875958"],
 ['Policia local','Policía local','972850000'],['Biblioteca','Biblioteca','972851285'],['Piscina municipal','Piscina municipal','972850027'],['Pavelló','Pabellón','972058752'],['Llar de jubilats','Hogar de jubilados','972850907'],['Acollida d’animals','Acogida de animales','972342030'],['Mossos · Santa Coloma','Mossos · Santa Coloma','972181675'],['TEISA','TEISA','972260196'],['SARFA','SARFA','972850157'],['Sagalés','Sagalés','972365832']]
 return [...services,...extra.filter(x=>!services.some(y=>y[2]===x[2])).map(x=>[...x,'','','','https://vidreres.cat/'+(x[0]==='Sagalés'?'transport-public/':'informacio-dinteres/')])]
}
function bus87(){
 return `<section class="block781 bus88"><small>Sagalés · e4 / 663</small>
 <h3>Lloret de Mar ↔ Girona</h3>
 <p>${t('Per anar a l’estació de Sils, comprova que l’expedició de la 663 para a Ajuntament de Sils – Renfe.','Para ir a la estación de Sils, comprueba que la expedición de la 663 para en Ajuntament de Sils – Renfe.')}</p>
 <ol>${['Lloret de Mar','Vidreres','Ajuntament de Sils – Renfe','Girona'].map(x=>`<li>${x}</li>`).join('')}</ol>
 <p>${t('Dies feiners · reforç des del 30/11/2026. Els caps de setmana i festius, consulta la data concreta.','Laborables · refuerzo desde el 30/11/2026. En fines de semana y festivos consulta la fecha concreta.')}</p>
 <details><summary>${t('Horari de referència als extrems','Horario de referencia en las cabeceras')}</summary><p>${t('Feiners · des de Lloret a partir de les 05.30 h, des de Girona també després de les 22.30 h. Són sortides d’origen, no hores de pas per Vidreres.','Laborables · desde Lloret a partir de las 05:30, desde Girona también después de las 22:30. Son salidas de origen, no horas de paso por Vidreres.')}</p>
 <a href="https://www.sagales.com/noticia/866/sagales-reforca-les-linies-e4-i-663-per-millorar-la-connexio-entre-lloret-de-mar-i-girona">Sagalés · e4 / 663 ↗</a></details>
 <small>${t('Sense hores de pas verificades per a Vidreres.','Sin horas de paso verificadas para Vidreres.')}</small>
 <p><a href="https://www.sagales.com/linia/663?direction=1">663 · ${t('Horaris i parades','Horarios y paradas')} ↗</a> <a href="https://rodalies.gencat.cat/">Rodalies · Sils ↗</a></p>
 <a href="tel:972365832">Sagalés · 972 365 832</a></section>
 <section class="block781 bus88"><h3>Moventis · Sarfa</h3><a href="https://compras.moventis.es/">${t('Trajectes i bitllets','Trayectos y billetes')} ↗</a></section>${link('https://vidreres.cat/transport-public/','Transport municipal','Transporte municipal')}`
}
function star87(number){
 const old=read63('phones87',[])
 save63('phones87',old.includes(number)?old.filter(n=>n!==number):[...old,number])
 drawPhones()
 document.querySelector('#phonelist [data-tel="'+number+'"]')?.focus()
}
function drawPhones(){
 const q=norm(document.getElementById('phoneq').value),fav=read63('phones87',[])
 const tabs=document.querySelector('#phoneTabs93')
 const only=tabs?.lastElementChild.getAttribute('aria-pressed')==='true'
 if(tabs)tabs.querySelector('span').textContent='('+fav.length+')'
 const groups=[
 [/policia|mossos|bombers/,t('Seguretat','Seguridad')],[/salut|cap |hospital|farmacia|metge|sanitat/,t('Salut','Salud')],
 [/deixalleria|recollida|residu|porta a porta/,t('Residus','Residuos')],[/\baigua\b|llum|gas |avari|electric/,t('Avaries','Averías')],
 [/teisa|sarfa|sagales|bus|taxi|renfe/,t('Transport','Transporte')],[/./,t('Serveis i altres','Servicios y otros')]]
 const sections=new Map([['★ '+t('Favorits','Favoritos'),[]],...groups.map(g=>[g[1],[]])])
 const entities=new Map()
 for(const x of phones87()){
  if(/pendent de validar/i.test(x[0]))continue
  const key=norm(x[0]).trim()
  if(!entities.has(key))entities.set(key,new Map())
  entities.get(key).set(x[2].replace(/\s/g,''),x)
 }
 for(const records of entities.values()){
  const rows=[...records.values()].filter(x=>!only||fav.includes(x[2].replace(/\s/g,"")))
  if(!rows.some(x=>norm(x.join(' ')).includes(q)||x[2].includes(q.replace(/\s/g,''))))continue
  const entity=rows[0]
  const label=only?[...sections.keys()][0]:groups.find(g=>g[0].test(norm(entity[0]+' ')))[1]
  sections.get(label).push('<section class="entity089">'+rows.map((x,i)=>{
  const n=x[2].replace(/\s/g,''),star=fav.includes(n)
  return `<div class="tel87"><button data-tel="${esc(n)}" aria-label="${t('Favorit','Favorito')} · ${esc(t(x[0],x[1]))}" aria-pressed="${star}" onclick="star87(this.dataset.tel)">${star?'★':'☆'}</button>
  <details><summary>${i?t('Altres telèfons','Otros teléfonos'):esc(t(x[0],x[1]))}<small>${esc(n.replace(/^(\d{3})(\d{3})(\d{3})$/,'$1 $2 $3'))}</small></summary>${esc([x[3],t(x[4],x[5])].filter(Boolean).join(' · '))} <a href="${esc(x[6]||publicSource)}">${t('Font','Fuente')} ↗</a></details>
  <a aria-label="${t('Truca','Llamar')} ${esc(n)}" href="tel:${esc(n)}">${ico('phones')}</a></div>`
  }).join('')+'</section>')
 }
 document.getElementById('phonelist').innerHTML=[...sections].map(([label,rows],i)=>rows.length?`<details open class="group93"><summary>${mark93(['star','shield','heart','waste','charge','bus','tel'][i],['gold','blue','pink','green','orange','teal','gray'][i])}<h3>${label}</h3></summary>${rows.join('')}</details>`:'').join('')||t('Cap resultat','Sin resultados')
}
function transition88(){
 if(location.hostname!=='vidreres-pilot.lolo-claro.workers.dev')return ''
 return `<section><h3>${t('Canvi de domini','Cambio de dominio')}</h3>
 <p>${t('Desa les preferències. Obre el nou domini, importa el fitxer a Opcions avançades i torna a entrar amb el mateix compte. Instal·la la nova icona i activa els avisos abans de retirar l’anterior.','Guarda las preferencias. En el nuevo dominio importa el archivo en Opciones avanzadas y entra con la misma cuenta. Instala el nuevo icono y activa los avisos antes de retirar el anterior.')}</p>
 <button onclick="export86()">1 · ${t('Desa preferències','Guardar preferencias')}</button>
 <a href="https://vidreresama.mrgstudio.es/" target="_blank" rel="noopener">2 · vidreresama.mrgstudio.es ↗</a></section>`
}
function route88(i,x,preview=false){
 const detail={
  0:[240,'1 h',0,'Del poble al castell de Sant Iscle. Preveu també el camí de tornada.','Del pueblo al castillo de Sant Iscle. Cuenta también con la vuelta.'],
  1:[116,'2 h 30',1,'Volta a peu pels pantans amb sortida i arribada a Vidreres.','Vuelta a pie por los embalses con salida y llegada a Vidreres.'],
  2:[788,'4 h 30',1,'Puja a l’ermita de Caulès i al turó de Puig Ventós abans de tornar a Vidreres.','Sube a la ermita de Caulès y al cerro de Puig Ventós antes de volver a Vidreres.'],
  3:[900,'4 h',2,'Travessa de la serra de Marina fins a Lloret. Planifica la tornada.','Travesía de la sierra de Marina hasta Lloret. Planifica la vuelta.'],
  8:[122,'1 h 20',0,'Camí fins a Sils. Si continues en tren o autobús, consulta abans les connexions.','Camino hasta Sils. Si continúas en tren o autobús, consulta antes las conexiones.'],
  9:[543,'1 h 35',0,'A peu fins a Caldes de Malavella. El temps correspon només a l’anada.','A pie hasta Caldes de Malavella. El tiempo corresponde solo a la ida.']
 }[i]
 if(!detail)return preview?"":([5,6,7].includes(i)?link('https://www.wikiloc.com/wikiloc/find.do?q='+encodeURIComponent(x[0]+' Vidreres'),'Cerca de propostes · Wikiloc','Buscar propuestas · Wikiloc'):link('https://vidreres.cat/senders-locals-de-la-selva/','Senders locals','Senderos locales'))
 const [id,time,level,ca,es]=detail
 return `${routeStats47(i,time)} · <small>${t(['Fàcil','Mitjana','Alta'][level],['Fácil','Media','Alta'][level])}</small>
 ${preview?'':`<p>${t(ca,es)}</p>${link('https://www.laselvaturisme.com/es/que-hacer/naturaleza/'+id,'Recorregut · La Selva Turisme','Recorrido · La Selva Turisme')}`}`
}
