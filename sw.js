const C='ledger-shell-1',SHELL=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ledger-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
const net=(q,k)=>fetch(q).then(r=>{if(r.ok||r.type==='opaque'){const x=r.clone();caches.open(C).then(c=>c.put(k||q,x))}return r});
addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
 if(q.mode==='navigate')e.respondWith(net(q,'./').catch(()=>caches.match('./')));
 else if(u.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(u.host))e.respondWith(caches.match(q).then(r=>r||net(q)))});
