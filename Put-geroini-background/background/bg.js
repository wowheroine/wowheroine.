/* Расставляет слои фона по всей высоте страницы и повторяет их (с зеркалом), если страница длиннее. */
(function () {
  var bg = document.querySelector('.bg'); if (!bg) return;
  /* Пути считаются от index.html (документа), а не от этого скрипта. */
  var BASE = 'Put-geroini-background/background/img/';
  var imgs = [BASE+'bg-1.webp',BASE+'bg-2.webp',BASE+'bg-3.webp',BASE+'bg-4.webp',BASE+'bg-5.webp'];
  function build() {
    var cs = getComputedStyle(document.documentElement);
    var h = parseFloat(cs.getPropertyValue('--bg-layer-h')), ov = parseFloat(cs.getPropertyValue('--bg-overlap'));
    var total = Math.max(document.documentElement.scrollHeight, window.innerHeight);
    var step = h - ov, n = Math.ceil((total - ov) / step) + 1;
    bg.innerHTML = '';
    for (var i = 0; i < n; i++) {
      var d = document.createElement('div');
      d.className = 'bg__layer' + (Math.floor(i / imgs.length) % 2 ? ' is-flip' : '');
      d.style.top = (i * step) + 'px';
      d.style.backgroundImage = 'url(' + imgs[i % imgs.length] + ')';
      bg.appendChild(d);
    }
  }
  build();
  var t; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(build, 200); });
  window.addEventListener('load', build);
})();
