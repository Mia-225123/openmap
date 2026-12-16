// Retire the previous offline version without touching travel records.
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 const prefix='travel:'+self.registration.scope;
 try{for(const key of await caches.keys())if(key.startsWith(prefix))await caches.delete(key)}
 finally{await self.registration.unregister()}
})()));
