'use strict';
// Cache somente da tela pública de contingência. Nunca armazenar sessões,
// dados de clientes, pedidos, backups, respostas RPC ou páginas autenticadas.
const scope=new URL(self.registration.scope);
const prefix='pizzagestor-offline:'+scope.pathname+':';
const cacheName=prefix+'2.9.5';
const offlineUrl=new URL('offline.html',scope).href;
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{const cache=await caches.open(cacheName);await cache.add(new Request(offlineUrl,{cache:'reload'}));})());
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==cacheName)await caches.delete(key);await self.clients.claim();})());
});
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||req.mode!=='navigate'||url.origin!==scope.origin||![scope.pathname,scope.pathname+'index.html'].includes(url.pathname))return;
 event.respondWith((async()=>{try{return await fetch(req,{cache:'no-store'});}catch{const cache=await caches.open(cacheName);return await cache.match(offlineUrl)||new Response('PizzaGestor: conexão indisponível. Reconecte e tente novamente.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});}})());
});
