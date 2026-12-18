/* «Volver al menú original»: respeta la variante desde la que se entró
   (carta completa o menú de comidas). Si hoy es domingo, añade ?original=1
   para que la carta original no vuelva a redirigir al menú del domingo. */
(function () {
  'use strict';

  var link = document.getElementById('volver-menu-original');
  if (!link) return;

  var params = new URLSearchParams(window.location.search);
  var volver = params.get('volver');

  if (!volver && document.referrer) {
    try {
      var referrer = new URL(document.referrer);
      if (referrer.origin === window.location.origin) {
        if (/\/menu-comidas\.html$/.test(referrer.pathname)) {
          volver = 'comidas';
        } else if (/\/(index\.html)?$/.test(referrer.pathname)) {
          volver = 'completo';
        }
      }
    } catch (error) {
      // Sin referrer válido: se vuelve a la carta completa.
    }
  }

  var destino = volver === 'comidas' ? '../menu-comidas.html' : '../index.html';

  var esDomingo = false;
  try {
    var weekday = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Bogota',
      weekday: 'short'
    }).format(new Date());
    esDomingo = weekday.toLowerCase().indexOf('sun') === 0;
  } catch (error) {
    esDomingo = new Date().getDay() === 0;
  }

  if (esDomingo) destino += '?original=1';
  destino += '#menu-original';
  link.setAttribute('href', destino);
})();
