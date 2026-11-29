const CACHE = 'progress-clocks-v5';
const ASSETS = ['./', './index.html', './app.js', './manifest.json', './icon.svg'];
// Note: add any icon-*.png paths here if/when raster icons are generated

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

// Caches are shared with every site on seetee.github.io, so only delete our own old versions.
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('progress-clocks-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  // Cache-first for same-origin assets, network-first otherwise
  if (new URL(e.request.url).origin === self.location.origin) {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
  }
});
