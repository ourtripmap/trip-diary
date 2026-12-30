/* 인터넷이 끊겨도 마지막에 본 화면이 열리도록 앱 파일만 보관한다. 같은 주소를 쓰는 다른 앱의 보관함은 건드리지 않는다 */
const C='ourdiary-1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ourdiary-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||/\.(mp3|txt)$/.test(u.pathname))return;
 const keep=r=>{if(r.ok&&r.status===200){const c=r.clone();e.waitUntil(caches.open(C).then(async k=>{if(u.search)for(const q of await k.keys()){const v=new URL(q.url);if(v.pathname===u.pathname&&v.search!==u.search)await k.delete(q)}await k.put(e.request,c)}))}return r};
 if(u.searchParams.has('v'))return e.respondWith(caches.match(e.request).then(h=>h||fetch(e.request).then(keep)));
 e.respondWith((e.request.mode==='navigate'?fetch(e.request.url,{cache:'no-cache'}):fetch(e.request)).then(keep).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(h=>h||Response.error())))});
