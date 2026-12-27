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
