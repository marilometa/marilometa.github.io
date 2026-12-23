self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(caches.delete('abuela-1').then(()=>self.registration.unregister())));
