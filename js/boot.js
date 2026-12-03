(function () {
  var html = document.documentElement;
  try {
    /* Liquid Glass alt bar yalnızca iPhone: iPad ve Mac bu sınıfı almaz,
       alt bar da bu cihazlarda hiç oluşturulmaz. */
    var isIPhone = /iPhone|iPod/.test(navigator.userAgent);
    html.classList.toggle('ios-glass', isIPhone);
  } catch (eG) {}
  /* Performans modu: html[data-lowfx="1"] ağır arka plan süslemelerini
     kapatır. Varsayılan kapalıdır, kullanıcı isterse açar. */
  try {
    var forced = '';
    try { forced = localStorage.getItem('vespir.lowfx') || ''; } catch (eF) {}
    /* Performans modu varsayılan olarak KAPALI. Yalnızca kullanıcı kendisi
       açtıysa ('1') devreye girer; cihaz gücüne göre kendiliğinden açılmaz. */
    html.dataset.lowfx = forced === '1' ? '1' : '0';
  } catch (eL) {}
  /* Ekran bozuk modu: görsel kasarı etkinleştir/kapat */
  try {
    var broken = '';
    try { broken = localStorage.getItem('vespir.brokenScreen') || ''; } catch (eB) {}
    html.dataset.brokenScreen = broken === '1' ? '1' : '0';
  } catch (eL) {}
  /* Tema renkleri (app.css ile aynı): durum çubuğu ve ilk boyanan zemin
     kayıtlı temanın rengiyle açılsın, eski tema bir an bile görünmesin. */
  var THEME_COLORS = {
    sakura:    { light: '#fdf3f7', dark: '#150c18' },
    midnight:  { light: '#f7f7f8', dark: '#050506' },
    forest:    { light: '#f1f7ee', dark: '#06110c' },
    sunset:    { light: '#fff5ec', dark: '#130b0a' },
    lavender:  { light: '#f8f4ff', dark: '#0c0817' },
    ocean:     { light: '#eefbff', dark: '#030d14' },
    peach:     { light: '#fff8f4', dark: '#170d0a' },
    mint:      { light: '#f1fdf8', dark: '#04110d' },
    cocoa:     { light: '#fbf6f1', dark: '#120d0a' },
    galaxy:    { light: '#f3f1ff', dark: '#07040f' },
    noel:      { light: '#eef6fb', dark: '#050e16' },
    halloween: { light: '#f1ecef', dark: '#07050a' }
  };
  /* Cadılar Bayramı 31 Ekim 2027'ye kadar kilitli: ilk karede de açılmaz. */
  var HALLOWEEN_UNLOCK_AT = new Date(2027, 9, 31, 0, 0, 0).getTime();
  var prefersDark = !!(window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
  function paintShell() {
    var theme = html.dataset.theme || 'midnight';
    var mode = html.dataset.mode === 'light' ? 'light' : 'dark';
    var pal = THEME_COLORS[theme] || THEME_COLORS.midnight;
    var color = mode === 'light' ? pal.light : pal.dark;
    html.style.colorScheme = mode;
    html.style.backgroundColor = color;
    var meta = document.getElementById('metaTheme');
    if (meta) meta.setAttribute('content', color);
  }
  try {
    var raw = localStorage.getItem('vespir.v1');
    if (raw) {
      var d = JSON.parse(raw);
      if (d.theme && THEME_COLORS[d.theme] && !(d.theme === 'halloween' && Date.now() < HALLOWEEN_UNLOCK_AT)) {
        html.dataset.theme = d.theme;
      }
      /* auto: sistem tercihi neyse o. Önceden sistem açıkken de koyu tema
         kalıyor, uygulama açılırken bir an eski tema görünüyordu. */
      if (d.mode === 'light' || d.mode === 'dark') html.dataset.mode = d.mode;
      else if (d.mode === 'auto') html.dataset.mode = prefersDark ? 'dark' : 'light';
      if (d.lang === 'en') { html.lang = 'en'; html.dataset.lang = 'en'; }
      else { html.lang = 'tr'; html.dataset.lang = 'tr'; }
      if (d.cat) {
        var vars = { fur: d.cat.fur, belly: d.cat.belly, eyes: d.cat.eyes, collar: d.cat.collar, patch: d.cat.patch, patch2: d.cat.patch2 };
        for (var k in vars) if (vars[k]) html.style.setProperty('--' + k, vars[k]);
        var sc = Number(d.cat.scale);
        if (sc >= .8 && sc <= 1.2) html.style.setProperty('--cat-scale', sc);
      }
    }
  } catch (e) {}
  /* Tek boyama: kayıtlı tema okunduktan sonra. Önceki sürüm burada koyu
     varsayılanı boyayıp sonra düzeltiyordu; açık temada koyu bir kıvılcım
     görünüyordu. */
  try { paintShell(); } catch (eS) {}
  /* PC dışı cihaz yatay açıldıysa ilk kare masaüstü düzeninde gelsin:
     CSS yüklenmeden data-layout yazıldığı için telefon arayüzü hiç görünmez. */
  try {
    var coarse = window.matchMedia && matchMedia('(pointer: coarse)').matches;
    var pc = coarse ? false : !/Android|iPhone|iPad|iPod|Mobile|Tablet|Silk|Kindle/i.test(navigator.userAgent || '');
    if (!pc && window.innerWidth > window.innerHeight && window.innerWidth >= 480) {
      html.dataset.layout = 'desktop';
      var fit = (window.innerHeight - 28) / 470;
      html.style.setProperty('--cat-fit', Math.max(.42, Math.min(1, fit)).toFixed(3));
    }
  } catch (eLay) {}
})();
