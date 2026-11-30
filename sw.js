const CACHE_NAME = 'vespir-offline-v3';
const STATIC_ASSETS = [
  './',
  './index.html',
  './app.css',
  './sw.js',
  './manifest.webmanifest',
  './icon-round-192.png',
  './icon-192.png',
  './icon-512.png',
  './icon-apple-180.png',
  './icon-maskable-512.png',
  './js/boot.js',
  './js/install-prompt.js',
  './js/bottom-bar.js',
  './js/in-app-guard.js',
  './js/update-screen.js',
  './js/firebase-auth.js',
  './js/app.js',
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
  const network = fetch(request).then((r) => {
    if (r.ok) cache.then((c) => c.put(request, r));
    return r;
  }).catch(() => null);

  e.respondWith(
    cache.then((c) => c.match(request)).then((cached) => cached || network)
  );
});
