/* Scuola Magica Verde 4.2 - cache aggiornata */
const CACHE_NAME = 'scuola-magica-verde-v4-2';
const CORE = ['./', './index.html', './index-4.0.html', './manifest.webmanifest', './icon.png'];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(CORE);
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('scuola-magica-verde-') && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    try {
      const response = await fetch(event.request);
      if (response && response.ok) cache.put(event.request, response.clone());
      return response;
    } catch (error) {
      const cached = await cache.match(event.request);
      if (cached) return cached;
      const fallback = await cache.match('./index.html');
      if (fallback) return fallback;
      return new Response('Sei offline. Riconnettiti e riapri Scuola Magica Verde.', {status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
    }
  })());
});
