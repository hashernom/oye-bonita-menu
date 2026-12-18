/* Transición de entrada al menú del domingo: un círculo de achiote crece desde
   el botón «Domingo» hasta cubrir la pantalla y da paso a la página Al Barril.
   Con movimiento reducido, el enlace navega directo. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var overlay = null;
  var navegando = false;

  function crearOverlay(link) {
    var rect = link.getBoundingClientRect();
    var element = document.createElement('div');
    element.className = 'domingo-transicion';
    element.setAttribute('aria-hidden', 'true');
    element.style.setProperty('--domingo-x', (rect.left + rect.width / 2) + 'px');
    element.style.setProperty('--domingo-y', (rect.top + rect.height / 2) + 'px');
    element.innerHTML =
      '<div class="domingo-transicion__inner">' +
        '<p class="domingo-transicion__label">Menú del domingo</p>' +
        '<p class="domingo-transicion__title">Al Barril</p>' +
      '</div>';
    document.body.appendChild(element);
    return element;
  }

  function limpiar() {
    if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay);
    overlay = null;
    document.documentElement.classList.remove('domingo-saliendo');
    navegando = false;
  }

  document.querySelectorAll('.domingo-link').forEach(function (link) {
    link.addEventListener('click', function (event) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      // Deja que el enlace funcione normal si la persona no quiere animaciones.
      if (reduceMotion.matches) return;

      event.preventDefault();
      if (navegando) return;
      navegando = true;

      overlay = crearOverlay(link);
      document.documentElement.classList.add('domingo-saliendo');
      // Fuerza el estilo inicial para que el clip-path sí transicione.
      void overlay.offsetWidth;
      overlay.classList.add('is-activa');

      var destino = link.href;
      var saliendo = false;
      function ir() {
        if (saliendo) return;
        saliendo = true;
        window.location.assign(destino);
      }

      // Se deja la portada a la vista un momento antes de dar paso al menú.
      overlay.addEventListener('transitionend', function (e) {
        if (e.target === overlay && e.propertyName === 'clip-path') {
          setTimeout(ir, 900);
        }
      });
      setTimeout(ir, 2000);
    });
  });

  window.addEventListener('pageshow', function (event) {
    // Al volver con «atrás» desde la caché del navegador, retirar el telón.
    if (event.persisted) limpiar();
  });
})();
