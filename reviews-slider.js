/* Слайдер отзывов: стрелки, точки, свайп, клавиши ← →. Подключение: <script src="reviews-slider.js" defer></script> */
(function () {
  function init() {
    document.querySelectorAll('[data-rv]').forEach(function (root) {
      if (root.dataset.rvReady === '1') return;      // не инициализируем дважды
      var slides = [].slice.call(root.querySelectorAll('.rv__slide')), n = slides.length;
      if (!n) return;
      root.dataset.rvReady = '1';

      var track = root.querySelector('.rv__track'),
          stage = root.querySelector('.rv__stage'),
          dotsBox = root.querySelector('.rv__dots'),
          prevBtn = root.querySelector('.rv__prev'),
          nextBtn = root.querySelector('.rv__next'),
          mq = window.matchMedia('(max-width: 767px)'), dots = [], i = 0;

      if (dotsBox) slides.forEach(function (_, k) {
        var b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', 'Отзыв ' + (k + 1));
        b.addEventListener('click', function () { go(k); });
        dotsBox.appendChild(b); dots.push(b);
      });

      // Высота ряда: телефон — по активной карточке, компьютер — по самой высокой.
      function fit() {
        var card = slides[i] && slides[i].firstElementChild;
        var h = mq.matches
          ? (card ? card.offsetHeight : 0)
          : Math.max.apply(null, slides.map(function (s) {
              return s.firstElementChild ? s.firstElementChild.offsetHeight : 0;
            }));
        if (h) track.style.height = h + 'px';
      }

      function go(k) {
        i = ((k % n) + n) % n;
        root.style.setProperty('--i', i);
        slides.forEach(function (s, j) {
          s.classList.toggle('is-active', j === i);
          s.setAttribute('aria-hidden', j !== i ? 'true' : 'false');
        });
        dots.forEach(function (d, j) { d.classList.toggle('is-active', j === i); });
        fit();
      }

      if (prevBtn) prevBtn.addEventListener('click', function () { go(i - 1); });
      if (nextBtn) nextBtn.addEventListener('click', function () { go(i + 1); });
      root.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1); }
        if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1); }
      });

      // Свайп: pointer-события (мышь и палец), плюс запасной путь через touch.
      if (stage) {
        var x0 = null, y0 = null;
        stage.addEventListener('pointerdown', function (e) { x0 = e.clientX; y0 = e.clientY; });
        stage.addEventListener('pointerup', function (e) {
          if (x0 === null) return;
          var dx = e.clientX - x0, dy = e.clientY - (y0 || e.clientY);
          x0 = null; y0 = null;
          if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) go(i + (dx < 0 ? 1 : -1));
        });
        stage.addEventListener('pointercancel', function () { x0 = null; y0 = null; });

        var tx = null, ty = null;
        stage.addEventListener('touchstart', function (e) {
          var t = e.touches[0]; tx = t.clientX; ty = t.clientY;
        }, { passive: true });
        stage.addEventListener('touchend', function (e) {
          if (tx === null) return;
          var t = e.changedTouches[0], dx = t.clientX - tx, dy = t.clientY - ty;
          tx = null; ty = null;
          if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) go(i + (dx < 0 ? 1 : -1));
        }, { passive: true });
        stage.addEventListener('touchcancel', function () { tx = null; ty = null; }, { passive: true });
      }

      slides.forEach(function (s) {
        var im = s.querySelector('img');
        if (im && !im.complete) im.addEventListener('load', fit);
      });
      window.addEventListener('resize', fit);
      if (mq.addEventListener) mq.addEventListener('change', fit);

      go(0);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
