const CACHE = 'vidreres-v098-portades-2'
const scope = self.registration.scope
const home = new URL('index.html', scope).href
const shell = ['sports','schools','restaurants','shops','health','library','charging','bus','car','waste','weather','market','community','youth','senior','jobs','festes','agenda','phones','volunteer','news','games','vote','town'].map(k=>'media/menu98-'+k+'.webp').concat(['ui93.js','ui93.css','social90.js','social90.css','sagales90.js','views891.js','views891.css','transit89.json','transit89.js','vecins87.js','vecins87.css','pilot86.js','catalog86.js','pilot86.css','media/aiguaviva.jpg','media/goba.jpg','media/puigventos.jpg','media/terrafortuna.jpg','vida82.js','media/ranxers.webp','media/moli.webp','media/espriu.webp','media/institut.webp','media/casanova.webp','media/pla.webp','index.html', 'manifest.json', 'beta781.css', 'beta781.js', 'charging781.js', 'community79.js','neighbors80.js','welcome80.js', 'directory79.js', 'rules791.js','games791.js','beta791.css','media/mas-flassia.webp', 'icon-maskable83.png', 'media/castell.webp', 'media/santa-maria.webp', 'media/vidreres.webp', 'media/ajuntament.webp', 'media/cal-pere.webp', 'media/casino.webp', 'icon.svg?v=83', 'icon-192-83.png', 'icon-512-83.png'])
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(CACHE)
  await cache.addAll(shell.map(file => new Request(new URL(file, scope), {cache:'reload'})))
  await self.skipWaiting()
})()))
self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const key of await caches.keys()) {
    if (/^vidreres-v\d+(?:-[a-z0-9]+)*$/.test(key) && key !== CACHE) await caches.delete(key)
  }
  await self.clients.claim()
  for (const client of await self.clients.matchAll({type:'window'})) {
    if (client.url.startsWith(scope)) client.postMessage({type:'UPDATE_READY'})
  }
})()))
self.addEventListener('fetch', event => {
  const request = event.request
  if (request.method !== 'GET' || !request.url.startsWith(scope)) return
  const path = request.url.slice(scope.length).split(/[?#]/)[0]
  if (!['', ...shell.map(k => k.split(/[?#]/)[0])].includes(path)) return
  event.respondWith((async () => {
    const cache = await caches.open(CACHE)
    const key = !path || path === 'index.html' ? home : request.url
    try {
      const response = await fetch(request, {cache:'no-store'})
      if (response.ok) {
        await cache.put(key, response.clone()).catch(() => {})
        return response
      }
      return await cache.match(key) || response
    } catch {
      return await cache.match(key) || Response.error()
    }
  })())
})
self.addEventListener('push',event=>event.waitUntil(self.registration.showNotification('Vidreres a mà',{
 body:self.navigator.language.startsWith('es')?'Novedades en el espacio vecinal':'Novetats a l’espai veïnal',
 icon:'./icon-192-83.png',tag:'community80'
})))
self.addEventListener('notificationclick',event=>{
 event.notification.close()
 event.waitUntil(self.clients.openWindow(new URL('?avisos=1',scope).href))
})
