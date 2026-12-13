/* =========================================================================
   fx.js — подсветка кнопок/карточек под курсором и при касании.
   Свечение — отдельный слой .fx-glow (см. fx.css), поэтому не конфликтует
   с ::before / ::after кнопок (.btn--shine) и круглых стрелок.
   Класс .is-pressed держится 700 мс после касания / нажатия.
   Подключение: <script src="fx.js" defer></script> перед </body>.
   ========================================================================= */
(() => {
  'use strict';

  const HOLD_MS = 700;
  const SELECTOR = '.fx-btn, .fx-card, .fx-arrow';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const timers = new WeakMap();
  const prepared = new WeakSet();

  /* Слой свечения добавляем сами — разметка остаётся чистой. */
  function prepare(el) {
    if (!el || prepared.has(el)) return;
    prepared.add(el);
    el.classList.add('fx-ready');
    if (!el.querySelector(':scope > .fx-glow')) {
      const glow = document.createElement('span');
      glow.className = 'fx-glow';
      glow.setAttribute('aria-hidden', 'true');
      el.prepend(glow);
    }
  }

  /* Подсветить всё, что уже отрисовано, и далее — всё новое (модальные окна, панели). */
  function prepareAll(scope) {
    if (scope && scope.matches && scope.matches(SELECTOR)) prepare(scope);
    if (scope && scope.querySelectorAll) scope.querySelectorAll(SELECTOR).forEach(prepare);
  }
  prepareAll(document);

  if ('MutationObserver' in window) {
    const mo = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach((node) => {
          if (node.nodeType === 1) prepareAll(node);
        });
      });
    });
    mo.observe(document.documentElement, { childList: true, subtree: true });
  }

  /* ---------- Координаты точки касания внутри элемента ---------- */
  function setPoint(el, clientX, clientY) {
    if (typeof clientX !== 'number' || typeof clientY !== 'number') {
      el.style.setProperty('--fx-x', '50%');
      el.style.setProperty('--fx-y', '50%');
      return;
    }
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const x = Math.min(Math.max(clientX - r.left, 0), r.width);
    const y = Math.min(Math.max(clientY - r.top, 0), r.height);
    el.style.setProperty('--fx-x', x.toFixed(1) + 'px');
    el.style.setProperty('--fx-y', y.toFixed(1) + 'px');
  }

  function light(el, clientX, clientY, timed) {
    if (!el) return;
    prepare(el);
    setPoint(el, clientX, clientY);
    el.classList.add('is-pressed');

    const prev = timers.get(el);
    if (prev) clearTimeout(prev);
    if (!timed) return; /* держим, пока палец на элементе */
    timers.set(el, setTimeout(() => el.classList.remove('is-pressed'), HOLD_MS));
  }

  function release(el, delay) {
    if (!el) return;
    const prev = timers.get(el);
    if (prev) clearTimeout(prev);
    timers.set(el, setTimeout(() => el.classList.remove('is-pressed'), delay));
  }

  const targetOf = (e) => (e.target && e.target.closest ? e.target.closest(SELECTOR) : null);

  /* ---------- Курсор: свечение следует за мышью ---------- */
  document.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const el = targetOf(e);
    if (!el) return;
    prepare(el);
    setPoint(el, e.clientX, e.clientY);
  }, { passive: true });

  /* ---------- Нажатие мышью / пером ---------- */
  document.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const el = targetOf(e);
    if (!el) return;
    light(el, e.clientX, e.clientY, e.pointerType === 'mouse');
  }, { passive: true });

  document.addEventListener('pointerup', (e) => {
    const el = targetOf(e);
    if (!el) return;
    release(el, 120);
  }, { passive: true });

  document.addEventListener('pointercancel', (e) => {
    const el = targetOf(e);
    if (!el) return;
    release(el, 0);
  }, { passive: true });

  /* ---------- Касание: подсветка держится 700 мс ---------- */
  document.addEventListener('touchstart', (e) => {
    const el = targetOf(e);
    if (!el) return;
    const t = e.touches && e.touches[0];
    light(el, t ? t.clientX : null, t ? t.clientY : null, true);
  }, { passive: true });

  /* ---------- Клик: гарантированно доводим удержание до 700 мс ---------- */
  document.addEventListener('click', (e) => {
    const el = targetOf(e);
    if (!el) return;
    prepare(el);
    el.classList.add('is-pressed');
    release(el, HOLD_MS);
  }, { passive: true });

  /* ---------- Клавиатура ---------- */
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const el = targetOf(e);
    if (!el) return;
    light(el, null, null, true);
  });

  /* ---------- Уход курсора: мягко гасим ---------- */
  document.addEventListener('pointerout', (e) => {
    const el = targetOf(e);
    if (!el || el.classList.contains('is-pressed')) return;
    if (e.relatedTarget && el.contains(e.relatedTarget)) return;
    const prev = timers.get(el);
    if (prev) clearTimeout(prev);
    el.classList.remove('is-pressed');
  }, { passive: true });

  /* ---------- Уважаем prefers-reduced-motion ---------- */
  reduceMotion.addEventListener?.('change', () => {
    document.querySelectorAll('.is-pressed').forEach((el) => el.classList.remove('is-pressed'));
  });
})();
