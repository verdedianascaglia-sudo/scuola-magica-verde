'use strict';
const CACHE='scuola-magica-di-verde-v22-0';
const ASSETS=['./','./index.html','./app.js','./locale.js','./manifest.webmanifest','./icon.png'];
const CORE=new Set(['./','./index.html','./app.js','./locale.js','./manifest.webmanifest']);

self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  const results=await Promise.allSettled(ASSETS.map(asset=>cache.add(asset)));
  const failed=results.map((r,i)=>({r,asset:ASSETS[i]})).filter(x=>x.r.status==='rejected'&&CORE.has(x.asset));
  if(failed.length)throw new Error('Impossibile memorizzare le risorse essenziali: '+failed.map(x=>x.asset).join(', '));
  await self.skipWaiting();
})()));

self.addEventListener('activate',event=>event.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(key=>key.startsWith('scuola-magica-di-verde-')&&key!==CACHE).map(key=>caches.delete(key)));
  await self.clients.claim();
})()));

self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  const url=new URL(request.url);
  if(url.origin!==self.location.origin)return;
  event.respondWith((async()=>{
    const cached=await caches.match(request,{ignoreSearch:true});
    if(cached)return cached;
    try{
      const response=await fetch(request);
      if(response&&response.ok){
        const cache=await caches.open(CACHE);
        cache.put(request,response.clone()).catch(()=>{});
      }
      return response;
    }catch(error){
      if(request.mode==='navigate'){
        return (await caches.match('./index.html'))||Response.error();
      }
      return Response.error();
    }
  })());
});
