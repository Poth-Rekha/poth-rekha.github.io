/* Pothrekha service worker: the app opens offline; content updates arrive on the next visit. */
const CACHE="pothrekha-v5";
const SHELL=["./","index.html","quiz.js","videos.js","favicon.svg","manifest.webmanifest","icons/icon-192.png",
  "paths/registry.js","paths/cyber-1.js","paths/cyber-2.js","paths/cyber-3.js","paths/cyber.js","paths/ml.js","paths/ds.js","paths/web.js","paths/devops.js","paths/foundation.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=="GET"||u.origin!==location.origin)return; /* accounts, fonts, videos go straight to the network */
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));}return r;})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match("index.html"))));
});
