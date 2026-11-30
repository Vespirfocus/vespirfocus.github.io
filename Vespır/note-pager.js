/* Vespır · Odak Notu defteri
   - Ekranda tek sayfa görünür; ‹ Önceki / Sonraki › ve yatay kaydırma ile sayfa çevrilir.
   - Sayfa geçişinde menteşeli (kitap gibi) çevirme efekti çalışır.
   - Panel, üst başlık çubuğunun herhangi bir yerinden (kapatma butonu hariç) sürüklenir.
   Sayfaların çizim/yazı verisi ve odak bitince silinmesi js/app.js'te kalır; bu dosya yalnızca görünümü yönetir. */
(() => {
  'use strict';
  const panel = document.getElementById('notePanel');
  const stage = document.getElementById('noteScroll');
  const head = panel && panel.querySelector('.note-head');
  if (!panel || !stage || !head) return;

  const prevBtn = document.getElementById('notePrev');
  const nextBtn = document.getElementById('noteNext');
  const count = document.getElementById('noteCount');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = window.matchMedia('(max-width: 760px)');

  const pages = () => Array.from(stage.querySelectorAll('.note-page'));
  let index = 0, lastTotal = 0, raf = 0, writingCount = false;

  /* ---------- Boyut: tek sayfa, bulunduğu alana tam sığsın ---------- */
  function fit() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    const ratio = narrow.matches ? 1.25 : 4 / 3;      // kâğıt yüksekliği / genişliği
    const headH = 34, padY = 16;
    const pw = Math.max(160, Math.min(w - 28, (h - padY - headH) / ratio));
    stage.style.setProperty('--pw', pw + 'px');
    stage.scrollLeft = index * w;
    paint();
  }

  /* ---------- Sayfa çevirme efekti ---------- */
  function paint() {
    raf = 0;
    const list = pages(), w = stage.clientWidth || 1;
    const pos = stage.scrollLeft / w;
    index = Math.max(0, Math.min(list.length - 1, Math.round(pos)));
    list.forEach((el, i) => {
      const p = Math.max(-1, Math.min(1, i - pos));   // -1 sol, 0 ön, 1 sağ
      const a = Math.abs(p);
      if (a < 0.001) { el.style.transform = ''; el.style.opacity = ''; el.style.pointerEvents = ''; return; }
      el.style.transformOrigin = p > 0 ? 'left center' : 'right center';
      el.style.transform = 'perspective(1200px) rotateY(' + (-p * 38).toFixed(2) + 'deg) scale(' + (1 - a * 0.07).toFixed(3) + ')';
      el.style.opacity = (1 - a * 0.6).toFixed(3);
      el.style.pointerEvents = a > 0.5 ? 'none' : '';
    });
    label(list.length);
  }
  const schedule = () => { if (!raf) raf = requestAnimationFrame(paint); };

  function label(total) {
    const text = 'Sayfa ' + (index + 1) + ' / ' + Math.max(total, 1);
    if (count && count.textContent !== text) { writingCount = true; count.textContent = text; writingCount = false; }
    if (prevBtn) prevBtn.disabled = index <= 0;
    if (nextBtn) nextBtn.disabled = index >= total - 1;
  }

  function go(i, instant) {
    const list = pages();
    if (!list.length) return;
    index = Math.max(0, Math.min(list.length - 1, i));
    stage.scrollTo({ left: index * stage.clientWidth, behavior: instant || reduce.matches ? 'auto' : 'smooth' });
    schedule();
  }

  if (prevBtn) prevBtn.addEventListener('click', () => go(index - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => go(index + 1));
  stage.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', () => requestAnimationFrame(fit));
  if ('ResizeObserver' in window) new ResizeObserver(() => requestAnimationFrame(fit)).observe(stage);
  if (narrow.addEventListener) narrow.addEventListener('change', fit);

  /* Yeni sayfa eklenince ona geç; sayfa silinince sınırda kal. */
  new MutationObserver(() => {
    const total = pages().length;
    if (total > lastTotal && lastTotal > 0) requestAnimationFrame(() => { fit(); go(total - 1); });
    else requestAnimationFrame(() => { fit(); go(index, true); });
    lastTotal = total;
  }).observe(stage, { childList: true });
  lastTotal = pages().length;

  /* app.js sayacı "1 sayfa" diye yazarsa geri düzelt. */
  if (count) new MutationObserver(() => { if (!writingCount) label(pages().length); })
    .observe(count, { childList: true, characterData: true, subtree: true });

  /* Klavye: yazı alanı dışındayken ← → ile sayfa çevir. */
  document.addEventListener('keydown', (e) => {
    if (!panel.classList.contains('open') || e.altKey || e.ctrlKey || e.metaKey) return;
    const t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    if (e.key === 'ArrowLeft') go(index - 1);
    else if (e.key === 'ArrowRight') go(index + 1);
  });

  /* ---------- Başlık çubuğundan sürükleme ---------- */
  // Eski ⋮⋮ tutamacının kendi dinleyicileri çift hareket yapmasın diye temiz kopyayla değiştirilir.
  const oldGrip = head.querySelector('.note-drag-handle') || panel.querySelector('.note-drag-handle');
  if (oldGrip) oldGrip.replaceWith(oldGrip.cloneNode(true));

  let drag = null;
  const isControl = (el) => !!(el && el.closest && el.closest('button, a, input, textarea, select, [contenteditable="true"]'));

  head.addEventListener('pointerdown', (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    if (isControl(e.target)) return;
    const r = panel.getBoundingClientRect();
    drag = { id: e.pointerId, dx: e.clientX - r.left, dy: e.clientY - r.top, w: r.width, h: r.height };
    panel.style.transition = 'none';
    panel.style.width = r.width + 'px';
    panel.style.height = r.height + 'px';
    panel.style.left = r.left + 'px';
    panel.style.top = r.top + 'px';
    panel.style.right = 'auto';
    panel.style.bottom = 'auto';
    panel.classList.add('is-dragging');
    try { head.setPointerCapture(e.pointerId); } catch (_) {}
    e.stopPropagation();
    e.preventDefault();
  }, true);

  head.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const vw = window.innerWidth, vh = window.innerHeight;
    const x = Math.max(-drag.w + 90, Math.min(vw - 90, e.clientX - drag.dx));
    const y = Math.max(0, Math.min(vh - 52, e.clientY - drag.dy));
    panel.style.left = x + 'px';
    panel.style.top = y + 'px';
  });

  const end = (e) => {
    if (!drag || (e && e.pointerId !== drag.id)) return;
    try { head.releasePointerCapture(drag.id); } catch (_) {}
    drag = null;
    panel.style.transition = '';
    panel.classList.remove('is-dragging');
  };
  head.addEventListener('pointerup', end);
  head.addEventListener('pointercancel', end);

  // Eski mouse/touch tabanlı dinleyiciler başlıkta çakışmasın.
  ['mousedown', 'touchstart'].forEach((type) => head.addEventListener(type, (e) => {
    if (!isControl(e.target)) e.stopPropagation();
  }, true));

  new MutationObserver(() => { if (panel.classList.contains('open')) requestAnimationFrame(fit); })
    .observe(panel, { attributes: true, attributeFilter: ['class'] });
  fit();
})();
