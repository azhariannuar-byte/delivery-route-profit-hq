/* Delivery Route & Profit HQ service worker · v32
   Cache shell update only. Does not read, write, or delete saved history. */
const CACHE_NAME = 'delivery-route-profit-hq-shell-v32';
const INDEX_URL = './index.html';
const SHELL_ASSETS = ['./index.html','./manifest.json','./icon-192.png','./icon-512.png','./icon-maskable-512.png'];
self.addEventListener('install', event => {
 event.waitUntil((async()=>{const cache=await caches.open(CACHE_NAME);await cache.add(INDEX_URL);await Promise.all(SHELL_ASSETS.filter(x=>x!==INDEX_URL).map(async x=>{try{await cache.add(x)}catch(_){}}));await self.skipWaiting();})());
});
self.addEventListener('activate', event => {
 event.waitUntil((async()=>{const names=await caches.keys();await Promise.all(names.filter(n=>n.startsWith('delivery-route-profit-hq-shell-')&&n!==CACHE_NAME).map(n=>caches.delete(n)));await self.clients.claim();})());
});
self.addEventListener('fetch', event => {
 const req=event.request;if(req.method!=='GET')return;const url=new URL(req.url);if(url.origin!==self.location.origin)return;
 if(req.mode==='navigate'){event.respondWith((async()=>{try{const fresh=await fetch(req);if(fresh&&fresh.ok){const c=await caches.open(CACHE_NAME);await c.put(INDEX_URL,fresh.clone());}return fresh;}catch(_){return await caches.match(INDEX_URL)||Response.error();}})());return;}
 event.respondWith((async()=>{const cached=await caches.match(req);const net=fetch(req).then(async res=>{if(res&&res.ok){const c=await caches.open(CACHE_NAME);await c.put(req,res.clone());}return res;}).catch(()=>null);return cached||await net||Response.error();})());
});
