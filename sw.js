const CACHE = 'urx-glow-studio-v37';
const ASSETS = ['./', './index.html', './patterns.js?build=37', './prism.js?build=37', './colour.js?build=37', './response.js?build=37', './wireless.js?build=37', './clock.js?build=37', './shortcuts.js?build=37', './cadence.js?build=37', './playlists.js?build=37', './app.js?build=37', './styles.css?build=37', './manifest.webmanifest', './assets/studio-96.png', './assets/studio-192.png', './assets/studio-512.png'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('urx-glow-studio-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    if (event.request.mode === 'navigate') {
      try {
        const response = await fetch(event.request, { cache: 'no-store' });
        if (response.ok) {
          const cache = await caches.open(CACHE);
          cache.put('./index.html', response.clone());
          return response;
        }
      } catch {}
      return (await caches.match(event.request)) || caches.match('./index.html');
    }
    const cached = await caches.match(event.request);
    if (cached) return cached;
    const response = await fetch(event.request);
    if (response.ok) caches.open(CACHE).then(cache => cache.put(event.request, response.clone()));
    return response;
  })());
});
