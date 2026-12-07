/* Vldz Estudio — interacciones mínimas. El sitio funciona aunque este archivo no cargue. */
(function () {
  'use strict';

  // Número que recibe los mensajes (52 + 10 dígitos, sin +). Cámbialo aquí y en index.html.
  var WHATSAPP = '528123773646';
  var BASE_DEMOS = 'https://pato6676.github.io/';

  // 1. Enlaces de WhatsApp con mensaje prellenado según el botón (atributo data-wa).
  document.querySelectorAll('a[data-wa]').forEach(function (a) {
    a.href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(a.getAttribute('data-wa'));
  });

  // 2. Año del pie de página.
  var y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());

  // 3. "Pruébalo tú mismo": pestañas + demo cargado bajo demanda (ahorra datos en el celular).
  var frame = document.getElementById('demo-frame');
  var poster = document.getElementById('demo-poster');
  var loadBtn = document.getElementById('demo-load');
  var openLink = document.getElementById('demo-open');
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[data-demo]'));
  if (!frame || !poster || !loadBtn || !tabs.length) return;

  var current = tabs[0].getAttribute('data-demo');
  var live = false;

  function urlFor(repo) { return BASE_DEMOS + repo + '/'; }

  function showIframe() {
    var iframe = frame.querySelector('iframe');
    if (!iframe) {
      iframe = document.createElement('iframe');
      iframe.setAttribute('loading', 'lazy');
      iframe.setAttribute('referrerpolicy', 'no-referrer');
      frame.appendChild(iframe);
    }
    iframe.title = 'Demo en vivo: ' + current;
    iframe.src = urlFor(current);
    poster.hidden = true;
    loadBtn.hidden = true;
    live = true;
  }

  function select(tab) {
    current = tab.getAttribute('data-demo');
    tabs.forEach(function (t) { t.setAttribute('aria-selected', t === tab ? 'true' : 'false'); });
    if (openLink) openLink.href = urlFor(current);
    if (live) { showIframe(); return; }
    poster.src = 'img/demos/' + current + '.jpg';
  }

  tabs.forEach(function (t) {
    t.addEventListener('click', function () { select(t); });
  });
  loadBtn.addEventListener('click', showIframe);
})();
