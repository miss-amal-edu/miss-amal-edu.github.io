/* Minimal service worker so the site can be installed as an app.
   It does not cache anything: every request goes to the network as usual,
   so pages always stay fresh. */
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', () => {
  /* no respondWith: the browser handles the request normally */
});
