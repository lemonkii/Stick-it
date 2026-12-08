/* Stick It offline cache: network first so updates always come through, the cached copy only when offline */
const CACHE='stick-it-v13';
const CORE=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','maps/city-day.jpg','maps/city-dusk.jpg','maps/city-night.jpg','maps/streets-day.jpg','maps/streets-dusk.jpg','maps/streets-night.jpg','maps/gym-day.jpg','maps/gym-night.jpg','maps/beach-day.jpg','maps/beach-sunset.jpg','maps/beach-night.jpg','maps/park-day.jpg','maps/park-sunset.jpg','maps/park-night.jpg','maps/temple-spring.jpg','maps/temple-autumn.jpg','maps/temple-winter.jpg','sounds/city-sfx.mp3','sounds/city-street.mp3','sounds/city-skyline.mp3','sounds/city-night.mp3','https://cdn.jsdelivr.net/npm/three@0.149.0/build/three.min.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>{})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
  e.respondWith(fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res})
    .catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('index.html'):Response.error()))))});
