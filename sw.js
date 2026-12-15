const files=["airports.json", "art0.jpg", "art1.jpg", "art2.jpg", "art3.jpg", "art4.jpg", "art5.jpg", "cities.bin", "icon180.png", "icon192.png", "icon512.png", "index.html", "manifest.json", "world.json"], version='12ffe266211a';
const base=self.registration.scope,prefix='travel:'+base, key=prefix+version;
const urls=files.map(name=>new URL(name,base).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(key);
 await cache.addAll(urls.map(url=>new Request(url,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==key)await caches.delete(name);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const url=new URL(event.request.url);url.search='';url.hash='';
 const target=url.href===base?base+'index.html':url.href;
 if(urls.includes(target))event.respondWith(caches.open(key).then(c=>c.match(target)).then(r=>r||fetch(event.request)));
});
