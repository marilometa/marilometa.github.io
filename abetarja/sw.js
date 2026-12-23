self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(caches.delete('abetarja-1').then(()=>self.registration.unregister())));
