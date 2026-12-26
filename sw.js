/* opens from the saved copy, so it works offline; a newer version is fetched quietly and shows on the next opening */
const CACHE='machberet-app',FILES=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','rubik-hebrew.woff2','rubik-latin.woff2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  const key=e.request.mode==='navigate'?'./':e.request;
  e.respondWith(caches.open(CACHE).then(async c=>{
    const old=await c.match(key,{ignoreSearch:true});
    const fresh=fetch(e.request.url,{cache:'no-cache'}).then(async r=>{if(r.ok)await c.put(key,r.clone());return r});
    if(old){e.waitUntil(fresh.catch(()=>{}));return old}
    return fresh}));
});
