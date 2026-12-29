const V='trening-1';
const F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','fonts/barlow-condensed-latin-700-normal.woff2','fonts/barlow-condensed-latin-ext-700-normal.woff2','fonts/barlow-latin-400-normal.woff2','fonts/barlow-latin-500-normal.woff2','fonts/barlow-latin-600-normal.woff2','fonts/barlow-latin-ext-400-normal.woff2','fonts/barlow-latin-ext-500-normal.woff2','fonts/barlow-latin-ext-600-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('trening-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* strona: najpierw sieć, bez internetu z pamięci; reszta: najpierw pamięć */
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 if(r.mode==='navigate')e.respondWith(fetch(r).then(x=>{if(x.ok){const k=x.clone();e.waitUntil(caches.open(V).then(c=>c.put('./',k)))}return x}).catch(()=>caches.match('./')));
 else e.respondWith(caches.match(r).then(x=>x||fetch(r)))});
