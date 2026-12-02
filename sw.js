/* Vespır çevrimdışı kabuğu.
   Önbellek adı uygulama sürümüyle aynı numarayı taşır (vespir-offline-v64);
   sayfa, kendi sürümünden yüksek bir önbellek görürse kendini yeniler. */
const CACHE_NAME = 'vespir-offline-v64';
const V = '?v=64';
const STATIC_ASSETS = [
  './',
  './index.html',
  './app.css' + V,
  './ui-fixes.css' + V,
  './sw.js',
  './manifest.webmanifest',
  './icon-round-192.png',
  './icon-192.png',
  './icon-512.png',
  './icon-apple-180.png',
  './icon-maskable-512.png',
  './assets/vespir-noel.webp',
  './js/boot.js' + V,
  './js/install-prompt.js' + V,
  './js/bottom-bar.js' + V,
  './js/in-app-guard.js' + V,
  './js/update-screen.js' + V,
  './js/firebase-auth.js' + V,
  './js/app.js' + V,
  './ui-fixes.js' + V,
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      /* 'vespir-prefs' güncellemeyle silinmez: arka plan mesaj tercihleri
         (son mesaj zamanı, hava uyarısı işaretleri) kaybolmasın. */
      Promise.all(
        keys
          .filter((k) => k !== CACHE_NAME && k !== 'vespir-prefs')
          .map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

/* Sayfadan gelen iki mesaj: beklemeden devral ve açılış HTML'ini tazele. */
self.addEventListener('message', (e) => {
  const data = (e && e.data) || {};
  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
    return;
  }
  if (data.type === 'CACHE_SHELL' && typeof data.url === 'string') {
    e.waitUntil((async () => {
      try {
        const res = await fetch(data.url, { cache: 'reload' });
        if (res && res.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(data.url, res.clone());
          await cache.put('./index.html', res.clone());
        }
      } catch (err) { /* çevrimdışıyken sessizce geç: elimizdeki kabuk yeter */ }
    })());
  }
});

self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.protocol !== 'https:' && url.protocol !== 'http:') return;

  /* HTML her zaman ağdan: yeni sürüm anında görünür. Ağ yoksa önbellekteki
     kabuk devreye girer; böylece çevrimdışı açılışta boş sayfa görünmez. */
  if (request.mode === 'navigate' || request.destination === 'document') {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const fresh = await fetch(request);
        if (fresh && fresh.ok) cache.put(request, fresh.clone()).catch(() => {});
        return fresh;
      } catch (err) {
        const cached = (await cache.match(request))
          || (await cache.match('./index.html'))
          || (await cache.match('./'));
        if (cached) return cached;
        throw err;
      }
    })());
    return;
  }

  /* Kendi alan adımız dışındaki istekler (Firebase, hava durumu) doğrudan ağa
     gider: önbelleği şişirmez, çevrimdışıyken zaten kodda sessizce geçilir. */
  if (url.origin !== self.location.origin) return;

  e.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    if (cached) return cached;
    try {
      const fresh = await fetch(request);
      if (fresh && fresh.ok) cache.put(request, fresh.clone()).catch(() => {});
      return fresh;
    } catch (err) {
      /* Sürüm etiketi değişmiş olabilir: sorgu dizesini yok sayıp son çare. */
      const loose = await cache.match(request, { ignoreSearch: true });
      if (loose) return loose;
      throw err;
    }
  })());
});
