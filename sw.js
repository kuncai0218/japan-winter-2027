const key='japan-00e3bade31',p=new URL('./index.html',self.location).href;
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.add(new Request(p,{cache:'reload'}))).then(()=>self.skipWaiting()));
self.onactivate=e=>e.waitUntil(caches.keys().then(a=>Promise.all(a.filter(x=>x.startsWith('japan-')&&x!==key).map(x=>caches.delete(x)))).then(()=>clients.claim()));
self.onfetch=e=>{if(e.request.mode==='navigate'&&e.request.url.startsWith(self.registration.scope))e.respondWith(fetch(e.request).then(r=>r.ok?r:caches.match(p)).catch(()=>caches.match(p)))};
