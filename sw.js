const id='japan-guide-c43c52ec90',home=new URL('./index.html',self.location).href;
self.oninstall=e=>e.waitUntil(caches.open(id).then(c=>c.add(home)).then(()=>self.skipWaiting()));
self.onactivate=e=>e.waitUntil(caches.keys().then(a=>Promise.all(a.filter(x=>x.startsWith('japan-')&&x!==id).map(x=>caches.delete(x)))).then(()=>clients.claim()));
self.onfetch=e=>{
 const r=e.request;if(!r.url.startsWith(self.registration.scope)||r.method!=='GET'||r.url.includes('/offline.html'))return;
 if(r.mode==='navigate')e.respondWith(caches.open(id).then(async c=>{try{let a=await fetch(r,{signal:AbortSignal.timeout(3500)});if(a.ok){await c.put(home,a.clone());return a}}catch{}return (await c.match(home))||fetch(r)}))
 else if(r.url.includes('/media/'))e.respondWith(caches.open(id).then(async c=>{let a=await c.match(r);if(a)return a;a=await fetch(r);if(a.ok)await c.put(r,a.clone());return a}))
};