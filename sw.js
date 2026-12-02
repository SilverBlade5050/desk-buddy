// Change the version number below every time you publish a new index.html, so phones refresh their saved copy.
const C='deskbuddy-v3',F=['./','index.html','vendor/react.production.min.js','vendor/react-dom.production.min.js','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png','favicon.ico'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
