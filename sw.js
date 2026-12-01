// Minimal service worker: Android Chrome needs one (with a fetch handler) to offer "Install app".
// No caching yet: every request goes to the network as before.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()))
self.addEventListener('fetch', (e) => {
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request))
})
