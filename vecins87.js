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
 const labels=fields87()
 return `${x.photo?`<img loading="lazy" src="${esc(x.photo)}" alt="${esc(x.name)}">`:''}<p>${esc(t(x.ca,x.es))}</p>
 ${x.members?x.members.split('\n').map((v,i)=>`<p><b>${['President','Vicepresident','Secretari','Tresorer','Vocals'].map((a,j)=>t(a,['Presidente','Vicepresidente','Secretario','Tesorero','Vocales'][j]))[i]||''}</b> · ${esc(v)}</p>`).join(''):''}
 ${['contact','news','meeting','projects','documents'].filter(k=>x[k]).map(k=>`<p>${x[k].startsWith('https://')?`<a href="${esc(x[k])}">${labels[k]} ↗</a>`:labels[k]+' · '+esc(x[k])}</p>`).join('')}
 <small><a href="${esc(x.source)}">${t('Font','Fuente')} ↗</a> · ${new Date(x.updated).toLocaleDateString('ca')}</small>`
}
function board87(z){
 return `<div data-board87="${esc(z)}">${[...records87.values()].filter(x=>!x.id.startsWith('farm-')&&x.zone===z).map(x=>`<details class="block781 card87"><summary>${x.id.startsWith('board-')?t('Junta de Conservació','Junta de Conservación'):t('Associació veïnal','Asociación vecinal')} · ${esc(x.name)}</summary>${body87(x)}</details>`).join('')}</div>`
}
function rural87(){
 const list=farms87(),filter=(key,title)=>`<select aria-label="${title}" onchange="filter87()" id="${key}87"><option value="">${title}</option>${[...new Set(list.map(x=>x[key]).filter(Boolean))].map(s=>`<option>${esc(s)}</option>`).join('')}<option value="?">${missing86()}</option></select>`
 return `<details class="block781 card87" id="rural87"><summary>${t('Masies i patrimoni rural','Masías y patrimonio rural')} · ${list.length}</summary>
 <h3>${t('Masia destacada','Masía destacada')} · Mas Flassià</h3>
 ${photo35(photos35.findIndex(x=>x[1]==='media/mas-flassia.webp'))}
 <details><summary>${t('Galeria · el molí','Galería · el molino')}</summary>${photo35(photos35.findIndex(x=>x[1]==='media/moli.webp'))}</details>
 <p>${t('De les masies medievals a les torres de defensa. El butlletí de 2016 descrivia 146 immobles. Aquesta selecció és parcial. Respecta els habitatges privats.','De las masías medievales a las torres de defensa. El boletín de 2016 describía 146 inmuebles. Esta selección es parcial. Respeta las viviendas privadas.')}</p>
 <a href="https://vidreres.cat/wp-content/uploads/2021/01/infovidreres3.pdf#page=10">Infovidreres · 2016</a> · <a href="https://vidreres.cat/pgou/">${t('Planejament municipal','Planeamiento municipal')} ↗</a>
 <details><summary>${t('Mapa orientatiu del terme','Mapa orientativo del municipio')}</summary><button onclick="map87(this)">${t('Carrega','Cargar')} OpenStreetMap</button></details>
 <input id="q87" type="search" aria-label="${t('Cerca','Buscar')}" placeholder="Can Pla…" oninput="filter87()">
 <div class="pair87">${filter('zone','Zona')}${filter('protection',t('Protecció','Protección'))}</div>
 <small id="count87" aria-live="polite"></small>
 ${list.map(x=>`<details data-farm87="${x.id}"><summary>${esc(x.name)}${x.alias?' · '+esc(x.alias):''}<small>${esc(x.zone)} · ${esc(x.protection||t('Protecció pendent','Protección pendiente'))}</small></summary>${body87(x)}
 <button data-name="${esc(x.name)}" onclick="participate82('image',this.dataset.name)">${t('Aporta una foto o una història per revisar','Aporta una foto o una historia para revisar')}</button></details>`).join('')}</details>`
}
function map87(b){
 b.outerHTML='<iframe title="Vidreres · OpenStreetMap" width="100%" height="260" src="https://www.openstreetmap.org/export/embed.html?bbox=2.74,41.73,2.88,41.83&amp;layer=mapnik"></iframe>'
}
function filter87(){
 const v=id=>document.getElementById(id+'87').value
 let count=0
 document.querySelectorAll('[data-farm87]').forEach(el=>{
  const x=records87.get(el.dataset.farm87)
  el.hidden=!norm(x.name+' '+x.alias).includes(norm(v('q')))||['zone','protection'].some(k=>v(k)&&v(k)!==(x[k]||'?'))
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
addEventListener('DOMContentLoaded',async()=>{
 if(typeof google81==='undefined')return
 try{
  const res=await fetch('./api/editorial')
  if(!res.ok)return
  for(const x of await res.json())records87.set(x.id,x)
  document.querySelectorAll('[data-board87]').forEach(el=>el.outerHTML=board87(el.dataset.board87))
  const panel=document.querySelector('#rural87')
  if(panel&&!panel.open)panel.outerHTML=rural87()
 }catch{/* Offline seed */}
})
function guide87(){
 const items=[
 ['🟤','Orgànica','Orgánica','Peles i marro de cafè','Pieles y posos de café','Plàstic','Plástico'],
 ['⚫','Resta','Resto','Pols i burilles apagades','Polvo y colillas apagadas','Piles','Pilas'],
 ['🟡','Envasos','Envases','Llaunes i brics','Latas y briks','Joguines','Juguetes'],
 ['🔵','Paper i cartró','Papel y cartón','Caixes plegades','Cajas plegadas','Paper brut d’oli','Papel manchado de aceite'],
 ['🟢','Vidre','Vidrio','Pots i ampolles sense taps','Tarros y botellas sin tapas','Miralls o ceràmica','Espejos o cerámica'],
 ['🛋','Voluminosos','Voluminosos','Mobles amb cita','Muebles con cita','Runa','Escombros'],
 ['🔋','Especials','Especiales','Piles i pintures a la deixalleria','Pilas y pinturas al punto limpio','Barrejar productes','Mezclar productos']]
 return `<section class="block781 card87"><h3>${t('On va cada cosa?','¿Dónde va cada cosa?')}</h3>${items.map(([i,a,b,c,d,e,f])=>`<details><summary>${i} ${t(a,b)}</summary>✓ ${t(c,d)}<br>✕ No · ${t(e,f)}</details>`).join('')}</section>
 <section class="block781"><h3>${t('Deixalleria municipal','Punto limpio municipal')}</h3>
 <p>${t('Servei diferent de l’aportació excepcional. Mobles, electrodomèstics, piles i pintures.','Servicio distinto de la aportación excepcional. Muebles, electrodomésticos, pilas y pinturas.')}</p>
 <a href="https://www.google.com/maps/search/?api=1&query=deixalleria+municipal+Vidreres">Camí Vell de Caldes, s/n ↗</a>
 <p>${t('Dl., dc. i dv.','Lun., mié. y vie.')} 8–15 h<br>${t('Dt. i dj.','Mar. y jue.')} 9–13 / 15–18 h<br>${t('Ds.','Sáb.')} 9–14 h</p>
 <a href="tel:637759060">637 759 060</a> · <a href="https://vidreres.cat/deixalleria/">Ajuntament ↗</a></section>`
}
function help87(){
 return `<details class="block781 card87"><summary>${t('Ajuda i instal·lació','Ayuda e instalación')}</summary>
 <p>Android · Chrome → ⋮ → ${t('Instal·la l’aplicació','Instalar aplicación')}</p>
 <p>iPhone · Safari → ${t('Comparteix → Afegeix a la pantalla d’inici','Compartir → Añadir a pantalla de inicio')}</p>
 <p>${t('També pots fer servir el navegador. Si canvies de domini, exporta primer les preferències.','También puedes usar el navegador. Si cambias de dominio, exporta primero las preferencias.')}</p>
 <a href="./Manual.pdf">Manual PDF · CA / ES</a></details>`
}
function phones87(){
 const extra=[['Policia local','Policía local','972850000'],['Biblioteca','Biblioteca','972851285'],['Piscina municipal','Piscina municipal','972850027'],['Pavelló','Pabellón','972058752'],['Llar de jubilats','Hogar de jubilados','972850907'],['Acollida d’animals','Acogida de animales','972342030'],['Mossos · Santa Coloma','Mossos · Santa Coloma','972181675'],['TEISA','TEISA','972260196'],['SARFA','SARFA','972850157'],['Sagalés','Sagalés','972365832']]
 return [...services,...extra.filter(x=>!services.some(y=>y[2]===x[2])).map(x=>[...x,'','','','https://vidreres.cat/'+(x[0]==='Sagalés'?'transport-public/':'informacio-dinteres/')])]
}
function bus87(){
 return `<section class="block781"><h3>e4 · 663</h3><p>Girona ↔ Vidreres ↔ Lloret de Mar<br>663 · Sils (Renfe)</p><p>${t('Consulta les parades i el sentit per a la data del viatge.','Consulta las paradas y el sentido para la fecha del viaje.')}</p><a href="https://www.sagales.com/linia/663?direction=1">663 · ${t('Horaris','Horarios')} ↗</a> · <a href="tel:972365832">972 365 832</a><p><a href="https://compras.moventis.es/">Moventis · ${t('Bitllets','Billetes')} ↗</a></p></section>`
}
function star87(number){
 const old=read63('phones87',[])
 save63('phones87',old.includes(number)?old.filter(n=>n!==number):[...old,number])
 drawPhones()
 document.querySelector('#phonelist [data-tel="'+number+'"]')?.focus()
}
function drawPhones(){
 const q=norm(document.getElementById('phoneq').value),fav=read63('phones87',[])
 const groups=[
 [/policia|mossos/,t('Seguretat','Seguridad')],[/salut|cap |hospital|farmacia|metge|sanitat/,t('Salut','Salud')],
 [/deixalleria|recollida|residu|porta a porta/,t('Residus','Residuos')],[/aigua|llum|gas |avari|electric/,t('Avaries','Averías')],
 [/teisa|sarfa|sagales|bus|taxi|renfe/,t('Transport','Transporte')],[/./,t('Serveis i altres','Servicios y otros')]]
 const sections=new Map([['★ '+t('Favorits','Favoritos'),[]],...groups.map(g=>[g[1],[]])])
 for(const x of phones87()){
  const n=x[2].replace(/\s/g,''),star=fav.includes(n)
  if(!norm(x.join(' ')).includes(q)&&!n.includes(q.replace(/\s/g,'')))continue
  const label=star?[...sections.keys()][0]:groups.find(g=>g[0].test(norm(x[0]+' ')))[1]
  sections.get(label).push(`<div class="tel87"><button data-tel="${esc(n)}" aria-label="${t('Favorit','Favorito')} · ${esc(t(x[0],x[1]))}" aria-pressed="${star}" onclick="star87(this.dataset.tel)">${star?'★':'☆'}</button>
  <details><summary>${esc(t(x[0],x[1]))}<small>${esc(n.replace(/^(\d{3})(\d{3})(\d{3})$/,'$1 $2 $3'))}</small></summary>${esc([x[3],t(x[4],x[5])].filter(Boolean).join(' · '))} <a href="${esc(x[6]||publicSource)}">${t('Font','Fuente')} ↗</a></details>
  <a aria-label="${t('Truca','Llamar')} ${esc(n)}" href="tel:${esc(n)}">${ico('phones')}</a></div>`)
 }
 document.getElementById('phonelist').innerHTML=[...sections].map(([label,rows])=>rows.length?`<h3>${label}</h3>${rows.join('')}`:'').join('')||t('Cap resultat','Sin resultados')
}
