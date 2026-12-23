export default {
 async fetch(request,env,ctx){
  const path=new URL(request.url).pathname
  if(path==='/api/charge'){try{return await charge791(request,env)}catch{return fail(503)}}
  if(path==='/api/community'){
   try{return await api(request,env.DB,activation,env,ctx)}
   catch{return fail(503)}
  }
  const key=path==='/'?'index.html':path.slice(1)
  if(!Object.hasOwn(files,key))return new Response('404',{status:404})
  const [type,payload]=files[key]
  return new Response(Uint8Array.from(atob(payload),c=>c.charCodeAt(0)),{headers:{
   'Content-Type':type,'Cache-Control':'no-cache','X-Content-Type-Options':'nosniff',
   'Referrer-Policy':'strict-origin-when-cross-origin'
  }})
 }
}
