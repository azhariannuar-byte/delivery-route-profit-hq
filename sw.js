/* MyProfit v63 service worker. Cache-only lifecycle; never accesses localStorage. */
'use strict';
const CACHE_NAME='myprofit-v63';
const SHELL=['./','./index.html','./app-v63.js','./manifest.json','./icon-192.png','./icon-512.png','./icon-maskable-512.png'];
self.addEventListener('install',event=>event.waitUntil((async()=>{const c=await caches.open(CACHE_NAME);await Promise.all(SHELL.map(async u=>{try{await c.add(new Request(u,{cache:'reload'}));}catch(_){}}));await self.skipWaiting();})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>(k.startsWith('myprofit-')||k.startsWith('delivery-route-profit-hq-'))&&k!==CACHE_NAME).map(k=>caches.delete(k)));await self.clients.claim();})()));
self.addEventListener('fetch',event=>{const r=event.request;if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin)return;event.respondWith((async()=>{const c=await caches.open(CACHE_NAME);if(r.mode==='navigate'){try{const n=await fetch(r,{cache:'no-store'});if(n.ok)c.put('./index.html',n.clone());return n;}catch(_){return (await c.match('./index.html'))||(await c.match('./'))||Response.error();}}const hit=await c.match(r);if(hit)return hit;try{const n=await fetch(r);if(n.ok)c.put(r,n.clone());return n;}catch(_){return Response.error();}})());});
