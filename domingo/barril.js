// Al Barril: la hilera del acordeón sigue al plato que estás viendo.
(function () {
  var squeeze = document.querySelector('.squeeze');
  var tracks = Array.prototype.slice.call(document.querySelectorAll('.track'));
  var cuts = Array.prototype.slice.call(document.querySelectorAll('.cut'));
  if (!squeeze || !tracks.length) return;

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var ROWS = { a1: 1, a2: 1, a3: 1 };

  function select(id) {
    if (!ROWS[id]) return;
    squeeze.setAttribute('data-active', id);
    tracks.forEach(function (t) {
      if (t.getAttribute('data-track') === id) t.setAttribute('aria-current', 'true');
      else t.removeAttribute('aria-current');
    });
  }

  // Un apretón de fuelle y una pasada por los botones de la hilera.
  function play(id) {
    select(id);
    if (reduce.matches) return;
    var row = squeeze.querySelector('.acc__row[data-row="' + id + '"]');
    squeeze.classList.remove('is-push');
    if (row) row.classList.remove('is-pressing');
    void squeeze.offsetWidth;
    squeeze.classList.add('is-push');
    if (row) row.classList.add('is-pressing');
    window.setTimeout(function () {
      squeeze.classList.remove('is-push');
      if (row) row.classList.remove('is-pressing');
    }, 900);
  }

  cuts.forEach(function (c) { c.setAttribute('tabindex', '-1'); });

  tracks.forEach(function (t) {
    t.addEventListener('click', function (e) {
      var id = t.getAttribute('data-track');
      var target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      play(id);
      window.setTimeout(function () {
        target.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'start' });
        target.focus({ preventScroll: true });
        if (history.replaceState) history.replaceState(null, '', '#' + id);
      }, reduce.matches ? 0 : 520);
    });
  });

  if ('IntersectionObserver' in window) {
    // El plato que ocupa el centro de la pantalla enciende su hilera.
    // En pantallas anchas los tres platos van en una fila: ahí manda solo el toque.
    var wide = window.matchMedia('(min-width: 56rem)');
    var noteWatch = new IntersectionObserver(function (entries) {
      if (wide.matches) return;
      entries.forEach(function (en) {
        if (en.isIntersecting) select(en.target.getAttribute('data-track'));
      });
    }, { rootMargin: '-45% 0px -45% 0px' });
    cuts.forEach(function (c) { noteWatch.observe(c); });

    // El fuelle deja de respirar cuando no se ve.
    new IntersectionObserver(function (entries) {
      squeeze.classList.toggle('is-offscreen', !entries[0].isIntersecting);
    }).observe(squeeze);
  }

  var start = (location.hash || '').slice(1);
  if (!ROWS[start]) start = 'a1';
  select(start);
  if (!reduce.matches) {
    squeeze.classList.add('is-live');
    window.setTimeout(function () { play(start); }, 450);
  }
})();
