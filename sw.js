const C="scheda-20261208092056",S=["./","index.html","style.css","app.js","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(S)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url),f=/(^|\.)(googleapis|gstatic)\.com$/.test(u.hostname);if(u.origin!==location.origin&&!f)return;
e.respondWith(caches.open(C).then(c=>c.match(r,{ignoreSearch:true}).then(h=>{const n=fetch(r).then(x=>{if(x&&(x.ok||x.type==="opaque"))c.put(r,x.clone());return x}).catch(()=>h);return h||n})))});
