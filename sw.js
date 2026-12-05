// Between the Pages 2.0 — cache only the public application shell.
// Bump RELEASE on every deployment that changes a cached file.
const RELEASE = '2.1.7';
const PREFIX = 'btp-shell:' + self.registration.scope + ':';
const CACHE = PREFIX + RELEASE;
const url = path => new URL(path,self.registration.scope).href;
const SHELL = ['./index.html','./assets/styles.css','./assets/reading-model.js','./assets/core.js','./assets/csv-import.js','./assets/universal-analytics.js','./assets/data-motion.js','./assets/literary-art.js','./assets/editorial.js','./assets/game.js','./assets/app.js','./assets/refinement.js','./assets/cover-match.js','./assets/illustrated.js','./assets/insights.js','./assets/library.js','./assets/localization.js','./assets/quick.js','./assets/motion-model.js','./assets/motion-sound.js','./assets/motion-video.js','./assets/motion.js','./assets/import-worker.js','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/maskable-512.png','./icons/apple-touch-icon.png'].map(url);
const INDEX = url('./index.html');
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(SHELL.map(path=>new Request(path,{cache:'reload'})));})());
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{for(const key of await caches.keys()){if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);}await self.clients.claim();})());
});
self.addEventListener('message',event=>{if(event.data?.type==='BTP_SKIP_WAITING')event.waitUntil(self.skipWaiting());});
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET')return;
 const parsed=new URL(req.url),scope=new URL(self.registration.scope);
 if(parsed.origin!==scope.origin)return;
 let key=req.url;
 if(req.mode==='navigate'&&(parsed.pathname===scope.pathname||parsed.pathname===new URL(INDEX).pathname))key=INDEX;
 if(!SHELL.includes(key))return;
 event.respondWith((async()=>{const cache=await caches.open(CACHE);const hit=await cache.match(key);if(hit)return hit;return fetch(req);})());
});
