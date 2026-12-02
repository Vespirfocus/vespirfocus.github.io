/* Vespır · arayüz düzeltmeleri v58 (app.js'ten sonra yüklenir) */
(function () {
  'use strict';
  var panel = document.getElementById('notePanel');

  /* --- Odak notu ikonu: kalem yerine belge simgesi --- */
  var noteBtn = document.getElementById('noteBtn');
  if (noteBtn) {
    noteBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M8 13h8M8 17h5"/></svg>';
    noteBtn.setAttribute('aria-label', 'Odak notu');
    noteBtn.setAttribute('title', 'Odak notu');
  }

  if (!panel) return;

  function opened() {
    return panel.getAttribute('aria-hidden') === 'false' || panel.classList.contains('open');
  }

  /* --- Not paneli: her açılışta ekrana sığan kare --- */
  function fitSquare() {
    if (!opened()) return;
    var vw = window.innerWidth || 360;
    var vh = window.innerHeight || 640;
    var nav = document.getElementById('bottomNav');
    var navSpace = 0;
    if (nav) {
      var nr = nav.getBoundingClientRect();
      if (nr.height > 0 && nr.top > 0 && nr.top < vh) navSpace = Math.max(0, vh - nr.top);
    }
    var margin = 10;
    var side = Math.floor(Math.min(vw - margin * 2, vh - margin * 2 - Math.min(navSpace, 104), 560));
    side = Math.max(240, side);
    panel.style.width = side + 'px';
    panel.style.height = side + 'px';
    panel.style.right = 'auto';
    panel.style.bottom = 'auto';
    var left = parseFloat(panel.style.left);
    var top = parseFloat(panel.style.top);
    if (!isFinite(left)) left = Math.round((vw - side) / 2);
    if (!isFinite(top)) top = Math.round((vh - side) / 2);
    left = Math.min(Math.max(margin, left), Math.max(margin, vw - side - margin));
    top = Math.min(Math.max(margin, top), Math.max(margin, vh - side - margin - Math.min(navSpace * .35, 40)));
    panel.style.left = Math.round(left) + 'px';
    panel.style.top = Math.round(top) + 'px';
  }

  /* Odak notunda çizim kalktığı için panel her açıldığında "Yazı" aracı seçilir. */
  function pickText() {
    var btn = panel.querySelector('.note-tool[data-tool="text"]');
    if (btn && !btn.classList.contains('on')) btn.click();
  }
  function onOpen() {
    fitSquare();
    pickText();
  }
  new MutationObserver(function () {
    if (opened()) onOpen();
  }).observe(panel, { attributes: true, attributeFilter: ['aria-hidden', 'class'] });
  if (opened()) onOpen();

  var refit = 0;
  var queueRefit = function () {
    clearTimeout(refit);
    refit = setTimeout(fitSquare, 120);
  };
  window.addEventListener('resize', queueRefit, { passive: true });
  window.addEventListener('orientationchange', function () { setTimeout(fitSquare, 260); }, { passive: true });

  /* --- Bugün kartına mola sayacı --- */
  function injectBreaks() {
    var gs = document.getElementById('goalSessions');
    if (!gs || document.getElementById('goalBreaks')) return;
    var b = document.createElement('span');
    b.id = 'goalBreaks';
    b.textContent = '0 mola';
    gs.parentNode.insertBefore(b, gs.nextSibling);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', injectBreaks);
  else injectBreaks();

  /* --- Alt bar: panel kapanınca doğru sekmeye dön --- */
  function syncNav() {
    var nav = document.getElementById('bottomNav');
    if (!nav) return;
    var settings = document.getElementById('settings');
    var account = document.getElementById('account');
    var target = 'navOdak';
    if (account && account.classList.contains('open')) target = 'navHesap';
    else if (settings && settings.classList.contains('open')) target = 'navAyarlar';
    Array.prototype.forEach.call(nav.querySelectorAll('.item'), function (item) {
      var on = item.id === target;
      item.classList.toggle('active', on);
      if (on) item.setAttribute('aria-current', 'page');
      else item.removeAttribute('aria-current');
    });
  }
  ['settings', 'account'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el && 'MutationObserver' in window) {
      new MutationObserver(syncNav).observe(el, { attributes: true, attributeFilter: ['class', 'aria-hidden'] });
    }
  });
})();
