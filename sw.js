const CACHE_NAME = 'vespir-offline-v10';
const V = '?v=51';
const STATIC_ASSETS = [
  './',
  './index.html',
  './app.css' + V,
  './sw.js',
  './manifest.webmanifest',
  './icon-round-192.png',
  './icon-192.png',
  './icon-512.png',
  './icon-apple-180.png',
  './icon-maskable-512.png',
  './js/boot.js' + V,
  './js/install-prompt.js' + V,
  './js/bottom-bar.js' + V,
  './js/in-app-guard.js' + V,
  './js/update-screen.js' + V,
  './js/firebase-auth.js' + V,
  './js/app.js' + V,
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k !== CACHE_NAME)
          .map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  const { request } = e;
  const url = new URL(request.url);
  if (url.protocol !== 'https:' && url.protocol !== 'http:') return;

  if (request.method !== 'GET') {
    e.respondWith(fetch(request));
    return;
  }

  const cache = caches.open(CACHE_NAME);
  const put = (r) => {
    if (r && r.ok) {
      const copy = r.clone();
      cache.then((c) => c.put(request, copy));
    }
    return r;
  };

  // Sayfa (HTML) her zaman ağdan gelir: yeni sürüm anında görünür, çevrimdışıyken önbellek devreye girer.
  if (request.mode === 'navigate' || request.destination === 'document') {
    e.respondWith(
      fetch(request)
        .then(put)
        .catch(() =>
          cache
            .then((c) => c.match(request))
            .then((m) => m || caches.match('./index.html'))
        )
    );
    return;
  }

  // Dosyalar sürüm etiketli (?v=48) olduğu için önbellekten hızlı sunulur.
  e.respondWith(
    cache
      .then((c) => c.match(request))
      .then((cached) => cached || fetch(request).then(put))
  );
});
