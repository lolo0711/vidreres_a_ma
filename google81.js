// Loaded exclusively by the independent Worker build.
const google81=(()=>{
 let loading
 async function post(route,body={}){
  const r=await fetch('./api/auth/'+route,{method:'POST',cache:'no-store',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
  if(!r.ok)throw Error('auth')
  return r.json()
 }
 function sdk(){
  if(window.google?.accounts?.id)return Promise.resolve()
  return loading??=new Promise((resolve,reject)=>{
   const s=document.createElement('script')
   s.src='https://accounts.google.com/gsi/client'
   s.async=true;s.onload=resolve;s.onerror=()=>{loading=null;reject(Error('sdk'))}
   document.head.append(s)
  })
 }
 async function login(){
  const t=tr79
  panel79.innerHTML=`<div class="top79"><strong>Perfil</strong><button data-act="close">✕ ${t('Tanca','Cerrar')}</button></div>
   <section class="login81"><h2>${t('Participa a Vidreres a mà','Participa en Vidreres a mà')}</h2>
   <p>${t('Inicia sessió per publicar anuncis i participar en les classificacions. Tria un àlies. El correu no es mostra.','Inicia sesión para publicar anuncios y participar en las clasificaciones. Elige un alias. Tu correo no se muestra.')}</p>
   <div id="signin81" role="status">…</div><button data-act="close">${t('Continua sense compte','Seguir sin cuenta')}</button></section>`
  const host=panel79.querySelector('#signin81')
  const failed=()=>{host.innerHTML=`<p>${t('No s’ha pogut iniciar la sessió. Obre l’app al navegador i torna-ho a provar.','No se pudo iniciar sesión. Abre la app en el navegador y vuelve a intentarlo.')}</p><button data-act="refresh">${t('Torna-ho a provar','Reintentar')}</button>`}
  try{
   const {client,nonce}=await post('start')
   await sdk()
   if(!host.isConnected)return
   google.accounts.id.initialize({client_id:client,nonce,auto_select:false,callback:async ({credential})=>{
    if(!host.isConnected||!panel79.open)return
    try{
     picture82=(await post('login',{credential})).picture||''
     save63('sync791',false)
     await open79()
    }catch{failed()}
   }})
   host.textContent=''
   google.accounts.id.renderButton(host,{type:'standard',width:Math.min(320,host.clientWidth),shape:'pill',text:'continue_with',theme:'outline',size:'large',locale:prefs.lang==='es'?'es':'ca'})
  }catch{failed()}
 }
 async function logout(){
  try{
   await writing91
   await post('logout')
   shared90=null;loading90++
   window.google?.accounts?.id?.disableAutoSelect()
   state79={};save63('sync791',false);badge79()
   location.replace('./')
  }catch{panel79.querySelector('#feedback79').textContent=tr79('No s’ha tancat la sessió. Comprova la connexió.','No se ha cerrado la sesión. Comprueba la conexión.')}
 }
 return {login,logout}
})()
