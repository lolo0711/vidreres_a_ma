import {connect91,probe91} from './schema91.mjs'
import {vapid82,charge82,collect82} from './services82.mjs'
import {createRemoteJWKSet,jwtVerify} from 'jose'
import {api,shops103} from './api.mjs'

const keys=createRemoteJWKSet(new URL('https://www.googleapis.com/oauth2/v3/certs'))
const session='__Host-vid81',challenge='__Host-vidChallenge'
const cookie=(name,v,age)=>name+'='+v+'; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age='+age
const random=()=>crypto.randomUUID()+crypto.randomUUID()
const hash=async s=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s))),v=>v.toString(16).padStart(2,'0')).join('')
function response(data,status=200,cookies=[]){
 const headers=new Headers({'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'})
 for(const c of cookies)headers.append('Set-Cookie',c)
 return Response.json(data,{status,headers})
}
export async function handle81(request,env,ctx,verifyKeys=keys){
 const url=new URL(request.url),path=url.pathname
 if(!path.startsWith('/api/'))return env.ASSETS.fetch(request)
 const reject=status=>response({error:status},status)
 if(request.headers.get('sec-fetch-site')==='cross-site')return reject(403)
 if(request.method==='POST'&&Number(request.headers.get('content-length'))>4*1024*1024)return reject(413)
 if(env.API_LIMIT&&(request.method==='POST'||path==='/api/charge')){
  const {success}=await env.API_LIMIT.limit({key:request.headers.get('CF-Connecting-IP')||'shared'})
  if(!success)return reject(429)
 }
 if(!env.GOOGLE_CLIENT_ID||!env.DB)return reject(503)
 if(path==='/api/ready90'&&request.method==='GET'){
  try{
   // Compile the joins without reading or returning any account records.
   await probe91(env.DB)
   return response({ready:true})
  }catch{return response({ready:false},503)}
 }
 if(path==='/api/community'&&request.method==='GET'&&url.searchParams.has('shops'))return shops103(env.DB)
 if(path==='/api/editorial'&&request.method==='GET'){
  try{
   const {results}=await env.DB.prepare('SELECT id,body,updated FROM editorial87').all()
   return response(results.map(({id,body,updated})=>({...JSON.parse(body),id,updated})))
  }catch{return reject(503)}
 }
 if(path==='/api/charge'&&request.method==='GET'){
  return response(await charge82(env,url.searchParams.get('manual')==='1'&&request.headers.get('sec-fetch-site')==='same-origin'))
 }
 if(path==='/api/place'&&request.method==='GET'){
  const slot=url.searchParams.get('slot')
  const pic=await env.DB.prepare('SELECT content FROM local_images82 WHERE slot=?').bind(slot).first()
  if(!pic)return reject(404)
  return new Response(Uint8Array.from(atob(pic.content),c=>c.charCodeAt(0)),{headers:{'Content-Type':'image/webp','Cache-Control':'public,max-age=120','X-Content-Type-Options':'nosniff'}})
 }
 if(path==='/api/places'&&request.method==='GET')return Response.json((await env.DB.prepare('SELECT slot,credit,updated FROM local_images82').all()).results,{headers:{'Cache-Control':'public,max-age=120'}})
 const post=request.method==='POST'
 if(!post&&request.method!=='GET')return reject(405)
 if(post&&(request.headers.get('Origin')!==url.origin||request.headers.get('content-type')!=='application/json'))return reject(403)
 if(request.headers.get('sec-fetch-site')==='cross-site')return reject(403)
 const read=name=>request.headers.get('Cookie')?.split(/;\s*/).find(v=>v.startsWith(name+'='))?.slice(name.length+1)
 const token=read(session),id=token?await hash(token):null
 const stmt=(sql,...args)=>env.DB.prepare(sql).bind(...args)
 const now=Date.now()
 if(post&&path==='/api/beta84'){
  if(Number(request.headers.get('content-length'))>2500)return reject(413)
  const vote=await request.json().catch(()=>null)
  if(!Array.isArray(vote?.stars)||vote.stars.length!==4||!vote.stars.every(n=>Number.isInteger(n)&&n>=1&&n<=5)||typeof vote.ballot!=='string'||!/^([a-f0-9-]{36})$/.test(vote.ballot))return reject(400)
  const feedback=vote.feedback??''
  if(typeof feedback!=='string'||feedback.length>300)return reject(400)
  const day=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid'}).format(now)
  await stmt('INSERT OR IGNORE INTO poll84 VALUES(?,?,?,?,?,?,?)',await hash(vote.ballot),day,...vote.stars,feedback.trim()).run()
  return response({ok:true})
 }
 if(path==='/api/auth/start'&&post){
  const nonce=random()
  return response({client:env.GOOGLE_CLIENT_ID,nonce},200,[cookie(challenge,nonce,300)])
 }
 if(path==='/api/auth/login'&&post){
  const nonce=read(challenge)
  if(!nonce||nonce.length!==72)return reject(401)
  if(Number(request.headers.get('content-length'))>10000)return reject(413)
  let claims
  try{
   const {credential}=await request.json()
   if(typeof credential!=='string'||credential.length>9000)return reject(400)
   const result=await jwtVerify(credential,verifyKeys,{
    algorithms:['RS256'],issuer:['https://accounts.google.com','accounts.google.com'],
    audience:env.GOOGLE_CLIENT_ID,requiredClaims:['sub','exp','iat','nonce'],maxTokenAge:'5m',clockTolerance:5
   })
   claims=result.payload
   if(claims.nonce!==nonce||claims.email_verified!==true||typeof claims.sub!=='string'||!claims.sub||
     (claims.azp&&claims.azp!==env.GOOGLE_CLIENT_ID))return reject(401)
  }catch{return reject(401)}
  const identity=await hash('google/'+claims.sub),value=random(),age=7*86400
  await env.DB.batch([
   stmt('DELETE FROM sessions81 WHERE expires<=? OR token=?',now,id||''),
   stmt('INSERT INTO sessions81 VALUES(?,?,?)',await hash(value),identity,now+age*1000)
  ])
  const picture=typeof claims.picture==='string'&&/^https:\/\/lh[0-9]+\.googleusercontent\.com\//.test(claims.picture)?claims.picture:''
  return response({ok:true,picture},200,[cookie(session,value,age),cookie(challenge,'',0)])
 }
 if(path==='/api/auth/logout'&&post){
  if(id)await stmt('DELETE FROM sessions81 WHERE token=?',id).run()
  return response({ok:true},200,[cookie(session,'',0),cookie(challenge,'',0)])
 }
 const row=id&&await stmt('SELECT identity FROM sessions81 WHERE token=? AND expires>?',id,now).first()
 if(!row)return reject(401)
 if(path==='/api/auth/me'&&!post)return response({account:row.identity})
 if(path!=='/api/community')return reject(404)
 // Only server-derived identifiers enter the community module. No forwarded auth headers.
 const headers=new Headers()
 for(const k of ['content-type','origin','content-length'])if(request.headers.has(k))headers.set(k,request.headers.get(k))
 headers.set('oai-authenticated-user-id','google/'+row.identity)
 const owner=env.ADMIN_ACCOUNT===row.identity
 if(owner)headers.set('oai-authenticated-user-email','owner@local.invalid')
 const req=new Request(request,{headers})
 const authEnv={OWNER80:'owner@local.invalid',PUSH80:env.PUSH80,PUBLIC80:env.PUBLIC80,googleIdentity:row.identity}
 if(!url.searchParams.has('badge')&&!url.searchParams.has('photo')){
  try{Object.assign(authEnv,await vapid82(env))}catch{console.warn('Push unavailable')}
 }
 if(post&&(await req.clone().json().catch(()=>null))?.action==='social90'){
  try{await connect91(env.DB)}catch{console.error('D1 social schema unavailable');return reject(503)}
 }
 return api(req,env.DB,'',authEnv,ctx)
}
export default {async scheduled(event,env){await Promise.all([connect91(env.DB),env.DB.prepare('DELETE FROM presence84 WHERE seen<?').bind(Date.now()-300000).run(),collect82(env)])},async fetch(request,env,ctx){
 // Initialise only the reviewed, additive release tables once per production binding.
 // Independent of the request body and never blocks the existing board or static assets.
 if(env.DB && ctx?.waitUntil)ctx.waitUntil(connect91(env.DB).catch(()=>console.error('0.91 schema unavailable')))
 try{return await handle81(request,env,ctx)}
 catch{return response({error:503},503)}
}}
