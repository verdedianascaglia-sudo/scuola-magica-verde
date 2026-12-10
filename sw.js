const CACHE='scuola-magica-verde-v7-0';
const FILES=['./','./index.html','./app.js','./manifest.webmanifest','./icon.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(FILES);await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith('scuola-magica-verde-')&&k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim()})()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;e.respondWith((async()=>{const c=await caches.open(CACHE);try{const r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone());return r}catch(err){return await c.match(e.request)||await c.match('./index.html')||new Response('Sei offline. Riconnettiti e riapri la scuola.',{status:503})}})())});
