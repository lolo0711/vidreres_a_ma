const CACHE = 'vidreres-v078'
const scope = self.registration.scope
const home = new URL('index.html', scope).href
const shell = ['index.html', 'manifest.json', 'icon.svg?v=72', 'icon-192-v72.png', 'icon-512-v72.png']
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(CACHE)
  await cache.addAll(shell.map(file => new Request(new URL(file, scope), {cache:'reload'})))
  await self.skipWaiting()
})()))
self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const key of await caches.keys()) {
    if (/^vidreres-v\d+$/.test(key) && key !== CACHE) await caches.delete(key)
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
