/* Vespır çevrimdışı kabuğu.
   Önbellek adı uygulama sürümüyle aynı numarayı taşır (vespir-offline-v71);
   sayfa, kendi sürümünden yüksek bir önbellek görürse kendini yeniler. */
const CACHE_NAME = 'vespir-offline-v71';
const V = '?v=71';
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

/* ============================================================
   ARKA PLAN MESAJLARI VE HAVA UYARISI
   Uygulama kapalıyken çalışan tek yol budur: açık sayfa tercih kaydını
   (vespir-prefs) yazar, service worker uyandığında okur ve bildirimi gösterir.
   Hava uyarısı günde en fazla bir kez, 23.00–05.00 arası hiç gönderilmez.
   ============================================================ */
const PREFS_CACHE = 'vespir-prefs';
const PREFS_URL = new URL('./__vespir-message-prefs', self.registration.scope).href;
/* Günde tam 5 bildirim: 09:30, 12:30, 15:30, 18:30, 21:00. */
const DAILY_SLOTS = [9.5, 12.5, 15.5, 18.5, 21];
function slotNow(now = new Date()) {
  const h = now.getHours();
  if (h >= 23 || h < 5) return -1;
  const mins = h * 60 + now.getMinutes();
  let idx = -1;
  DAILY_SLOTS.forEach((slot, i) => { if (mins >= slot * 60) idx = i; });
  return idx;
}
function metSymbolKind(symbol) {
  const s = String(symbol || '').toLowerCase();
  const night = /_night$/.test(s);
  if (s.includes('thunder')) return { code: 95, night };
  if (s.includes('snow')) return { code: 73, night };
  if (s.includes('sleet')) return { code: 66, night };
  if (s.includes('rain')) return { code: /heavy/.test(s) ? 65 : /light/.test(s) ? 61 : 63, night };
  if (s.includes('drizzle')) return { code: 53, night };
  if (s.includes('fog')) return { code: 45, night };
  if (s.includes('partlycloudy')) return { code: 2, night };
  if (s.includes('cloudy')) return { code: 3, night };
  if (s.includes('fair')) return { code: 1, night };
  if (s.includes('clearsky')) return { code: 0, night };
  return { code: 2, night };
}
const WEATHER_ALERTS = {
  storm: {
    tr: ['Fırtına var', 'Gök gürlüyor. Dışarı çıkacaksan sağlam bir yağmurluk ve şemsiye al.'],
    en: ['Storm outside', 'Thunder is rolling. If you head out, take a sturdy raincoat and an umbrella.']
  },
  snow: {
    tr: ['Kar yağıyor', 'Kar başladı. Kalın giyin, patiler üşümesin.'],
    en: ['It’s snowing', 'Snow has started. Dress warmly so your paws stay cozy.']
  },
  fog: {
    tr: ['Sis var', 'Görüş azalmış. Yola çıkacaksan biraz daha dikkatli ol.'],
    en: ['Fog outside', 'Visibility is low. Take a little extra care if you’re heading out.']
  },
  rain: {
    tr: ['Şemsiyeni al', 'Dışarıda yağmur var. Şemsiyeni almayı unutma.'],
    en: ['Take an umbrella', 'It’s raining outside. Don’t forget your umbrella.']
  },
  drizzle: {
    tr: ['İnce bir çisenti var', 'Hafifçe çiseliyor; ince bir yağmurluk işini görür.'],
    en: ['A light drizzle', 'It’s drizzling; a thin raincoat will do the job.']
  },
  windy: {
    tr: ['Rüzgâr sert', 'Bugün rüzgâr kuvvetli. İnce bir mont almayı düşün.'],
    en: ['Strong wind', 'The wind is strong today. A light jacket might help.']
  },
  clear_hot: {
    tr: ['Hava çok sıcak', 'Güneş yakıyor. Suyunu ve güneş gözlüğünü yanına al.'],
    en: ['Very hot outside', 'The sun is strong. Take your water and sunglasses with you.']
  }
};
function dayKeyNow() {
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
function quietNow() {
  const h = new Date().getHours();
  return h >= 23 || h < 5;
}
function wKind(code, day) {
  if (code >= 95) return 'storm';
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snow';
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return 'rain';
  if (code >= 51 && code <= 57) return 'drizzle';
  if (code === 45 || code === 48) return 'fog';
  if (code >= 1 && code <= 3) return 'cloud';
  return day ? 'sun' : 'night';
}
/* Uygulamadaki weatherAlertKind ile aynı öncelik sırası. */
function alertKind(w) {
  const k = wKind(w.code, w.day);
  if (k === 'storm') return 'storm';
  if (k === 'snow') return 'snow';
  if (k === 'fog') return 'fog';
  if (k === 'rain') return 'rain';
  if (k === 'drizzle') return 'drizzle';
  if (Number.isFinite(w.wind) && w.wind >= 30) return 'windy';
  if (k === 'sun' && Number.isFinite(w.temp) && w.temp >= 28) return 'clear_hot';
  return '';
}
/* Uygulamadaki weatherSummaryMessage ile aynı: hava sakin olsa da günde bir
   kez kısa bir özet gönderilir, böylece hava bildirimi her gün ulaşır. */
function weatherSummary(w, lang) {
  const t = Math.round(Number(w.temp));
  const k = wKind(w.code, w.day);
  if (lang === 'en') {
    const name = { storm: 'storm', snow: 'snow', rain: 'rain', drizzle: 'drizzle', fog: 'fog', cloud: 'cloudy', sun: 'sunny', night: 'clear night' }[k] || 'calm';
    const advice = k === 'sun' ? 'A light layer is enough; keep some water nearby.'
      : k === 'night' ? 'The night is clear and cool; a jacket feels good.'
        : k === 'cloud' ? 'The sky is soft today; a calm day for focus.'
          : 'A gentle day outside; take it easy.';
    return ['Today ' + t + '\u00b0 \u00b7 ' + name, advice];
  }
  const name = { storm: 'f\u0131rt\u0131na', snow: 'kar', rain: 'ya\u011fmur', drizzle: '\u00e7isenti', fog: 'sis', cloud: 'par\u00e7al\u0131 bulutlu', sun: 'g\u00fcne\u015fli', night: 'a\u00e7\u0131k gece' }[k] || 'sakin';
  const advice = k === 'sun' ? '\u0130nce bir kat yeter; yan\u0131na su al.'
    : k === 'night' ? 'Gece a\u00e7\u0131k ve serin; ince bir mont iyi gelir.'
      : k === 'cloud' ? 'G\u00f6ky\u00fcz\u00fc bug\u00fcn yumu\u015fak; odaklanmak i\u00e7in sakin bir g\u00fcn.'
        : 'D\u0131\u015far\u0131s\u0131 sakin; acele etmeden ilerle.';
  return ['Bug\u00fcn ' + t + '\u00b0 \u00b7 ' + name, advice];
}
async function readPrefs() {
  try {
    const cache = await caches.open(PREFS_CACHE);
    const res = await cache.match(PREFS_URL);
    return res ? await res.json() : null;
  } catch (e) { return null; }
}
async function writePrefs(prefs) {
  try {
    const cache = await caches.open(PREFS_CACHE);
    await cache.put(PREFS_URL, new Response(JSON.stringify(prefs), { headers: { 'Content-Type': 'application/json' } }));
  } catch (e) {}
}
/* Hava kaynağı: MET Norway (api.met.no); resmi ve saatlik güncellenen veri. */
async function fetchWeather(geo) {
  const url = 'https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=' + geo.lat + '&lon=' + geo.lon;
  const res = await fetch(url, { credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store', headers: { Accept: 'application/json' } });
  if (!res.ok) return null;
  const data = await res.json();
  const ts = data && data.properties && data.properties.timeseries && data.properties.timeseries[0];
  const det = ts && ts.data && ts.data.instant && ts.data.instant.details;
  if (!det || !Number.isFinite(Number(det.air_temperature))) return null;
  const sym = (ts.data.next_1_hours && ts.data.next_1_hours.summary && ts.data.next_1_hours.summary.symbol_code)
    || (ts.data.next_6_hours && ts.data.next_6_hours.summary && ts.data.next_6_hours.summary.symbol_code) || '';
  const k = metSymbolKind(sym);
  const wind = Number.isFinite(Number(det.wind_speed)) ? Number(det.wind_speed) * 3.6 : 0;
  return { code: k.code, temp: Number(det.air_temperature), day: !k.night && !/_night$/.test(sym), wind };
}
async function notifyFromPrefs(prefs, title, body, tag) {
  try {
    await self.registration.showNotification(title, {
      body,
      icon: prefs.icon,
      badge: prefs.badge,
      tag,
      renotify: true,
      data: { url: prefs.url || self.registration.scope }
    });
    return true;
  } catch (e) { return false; }
}
async function backgroundHello() {
  const prefs = await readPrefs();
  if (!prefs || !prefs.enabled) return;
  if (quietNow()) return;
  const today = dayKeyNow();
  const idx = slotNow(new Date());
  if (idx < 0) return;
  if (prefs.slotDay !== today) { prefs.slotDay = today; prefs.slots = []; }
  if (!Array.isArray(prefs.slots)) prefs.slots = [];
  if (prefs.slots.includes(idx)) return;
  const lang = prefs.lang === 'en' ? 'en' : 'tr';
  let title = prefs.name || 'Vespır';
  let body = '';
  let weatherDone = false;
  const geo = prefs.geo;
  /* İlk dilim hava özeti/uyarısı taşır; diğer dilimler Vespır'dan not. */
  if (idx === 0 && geo && Number.isFinite(Number(geo.lat)) && Number.isFinite(Number(geo.lon)) && prefs.umbrellaDay !== today) {
    try {
      const w = await fetchWeather({ lat: Number(geo.lat), lon: Number(geo.lon) });
      const kind = w ? alertKind(w) : '';
      const alert = kind && WEATHER_ALERTS[kind];
      const copy = alert ? alert[lang] : (w ? weatherSummary(w, lang) : null);
      if (copy) {
        title = copy[0];
        body = copy[1];
        weatherDone = true;
        prefs.umbrellaDay = today;
      }
    } catch (e) { /* çevrimdışı: sessizce geç */ }
  }
  if (!body) {
    const lines = (Array.isArray(prefs.lines) && prefs.lines.length) ? prefs.lines
      : (Array.isArray(prefs.weatherLines) ? prefs.weatherLines : []);
    body = lines.length ? lines[Math.floor(Math.random() * lines.length)]
      : (lang === 'en' ? 'A little break for your eyes? I’m here.' : 'Gözlerine küçük bir mola iyi gelir. Ben buradayım.');
  }
  const ok = await notifyFromPrefs(prefs, title, body, 'vespir-slot-' + idx);
  if (ok) {
    /* Bir uyanışta tek bildirim: bu ve önceki kaçırılmış dilimler yandı sayılır. */
    for (let i = 0; i <= idx; i++) if (!prefs.slots.includes(i)) prefs.slots.push(i);
    prefs.lastMsgAt = Date.now();
    if (weatherDone) prefs.weatherAlertDay = today;
    await writePrefs(prefs);
  }
}
self.addEventListener('periodicsync', (e) => {
  if (!e.tag || e.tag === 'vespir-hello') e.waitUntil(backgroundHello());
});
/* Background Sync desteği olan tarayıcılarda aynı iş tek seferlik de çalışır. */
self.addEventListener('sync', (e) => {
  if (e.tag === 'vespir-hello') e.waitUntil(backgroundHello());
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const target = (e.notification.data && e.notification.data.url) || self.registration.scope;
  e.waitUntil((async () => {
    try {
      const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      for (const client of all) {
        if (client.url && client.url.indexOf(self.registration.scope) === 0) {
          try { await client.focus(); return; } catch (err) {}
        }
      }
      if (self.clients.openWindow) await self.clients.openWindow(target);
    } catch (err) {}
  })());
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
