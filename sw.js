const CACHE='javalab-v62-editor-20261220';
const APP=new URL('./index.html',self.registration.scope).href;
const ROOT=new URL('./',self.registration.scope).href;
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.add(APP)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin)return;
 if(r.url===APP||r.url===ROOT||(r.mode==='navigate'&&r.url.startsWith(ROOT))){
   e.respondWith(fetch(r).then(response=>{if(response.ok&&(r.url===APP||r.url===ROOT)){let copy=response.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(APP,copy)))}return response}).catch(async()=>await (await caches.open(CACHE)).match(APP)||Response.error()));
 }
});
