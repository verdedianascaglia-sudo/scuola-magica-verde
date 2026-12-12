'use strict';
const CACHE='scuola-magica-di-verde-v19-1';
const ASSETS=[
  './',
  './index.html',
  './app.js',
  './locale.js',
  './style.css',
  './manifest.webmanifest',
  './icon.png',
  './icon.svg'
];
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    await cache.addAll(ASSETS);
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(key=>key.startsWith('scuola-magica-')&&key!==CACHE).map(key=>caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  const url=new URL(request.url);
  if(url.origin!==self.location.origin)return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    const cached=await cache.match(request,{ignoreSearch:true});
    if(cached)return cached;
    try{
      const response=await fetch(request);
      if(response&&response.ok)cache.put(request,response.clone()).catch(()=>{});
      return response;
    }catch(error){
      if(request.mode==='navigate'){
        return (await cache.match('./index.html'))||Response.error();
      }
      return (await cache.match('./'))||Response.error();
    }
  })());
});
