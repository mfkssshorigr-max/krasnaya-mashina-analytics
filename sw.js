const prefix = "km-pwa-shell:" + self.registration.scope + ":";
const cacheName = prefix + "sport-analytics-pro-v1";
const assets = ["./","./index.html","./portal.js","./sport.css","./shell.js","./fonts/anton.woff2","./fonts/inter.woff2","./fonts/inter-cyrillic.woff2","./bootstrap.mjs","./snapshot.mjs","./manifest.webmanifest","./atlant.png","./junior.png","./icon-192.png","./icon-512.png"];
const urls = new Set(assets.map(path=>new URL(path,self.registration.scope).href));
self.addEventListener("install", event=>event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(assets.map(path=>new Request(path,{cache:"reload"}))))));
self.addEventListener("activate", event=>event.waitUntil(caches.keys().then(keys=>Promise.all(
  keys.filter(key=>key.startsWith(prefix)&&key!==cacheName).map(key=>caches.delete(key))
)).then(()=>self.clients.claim())));
self.addEventListener("fetch", event=>{
  if (event.request.method!=="GET" || !urls.has(event.request.url)) return;
  event.respondWith(caches.open(cacheName).then(async cache=>
    (await cache.match(event.request)) ?? fetch(event.request)
  ));
});
