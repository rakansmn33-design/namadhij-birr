const C='nmz-v1',F=['./','index.html','shared.css','shared.js','manifest.json','icon.svg','beneficiaries/index.html','beneficiaries/app.js','projects/index.html','projects/app.js','branches/index.html','branches/app.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(n=>{const x=n.clone();caches.open(C).then(c=>c.put(e.request,x));return n}).catch(()=>caches.match('index.html'))))});
