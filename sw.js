// Service worker : fonctionnement hors ligne de l'application AMM COSMOS
const CACHE='amm-cosmos-v25';
const FILES=['./','./index.html','./manifest.json','./i18n.js','./tinos-400.woff2','./tinos-700.woff2','./xlsx.full.min.js','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./qrcode.js','./pdf.min.js','./pdf-400.ttf','./pdf-700.ttf','./jsQR.js','./logo-uni.png','./logo-cosmos.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('amm-cosmos-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// Réseau d'abord (pour recevoir les mises à jour), cache si hors ligne
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  const same=new URL(e.request.url).origin===location.origin;
  e.respondWith(fetch(same?new Request(e.request,{cache:'no-cache'}):e.request).then(r=>{if(r.ok&&new URL(e.request.url).origin===location.origin){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.open(CACHE).then(x=>x.match(e.request,{ignoreSearch:true}).then(r=>r||x.match('./index.html')))))});
