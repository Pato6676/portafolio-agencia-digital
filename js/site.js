/* Vldz Estudio — interacciones. El sitio funciona aunque este archivo no cargue. */
(function () {
  'use strict';

  // Número que recibe los mensajes (52 + 10 dígitos, sin +). Cámbialo aquí y en index.html.
  var WHATSAPP = '528123773646';

  // 1. Botones de WhatsApp con mensaje prellenado (atributo data-wa).
  document.querySelectorAll('a[data-wa]').forEach(function (a) {
    a.href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(a.getAttribute('data-wa'));
  });

  // 2. Año del pie de página.
  var y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());

  // 3. Selector de soluciones por necesidad.
  var grid = document.getElementById('svc-grid');
  var filters = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
  if (grid && filters.length) {
    var cards = Array.prototype.slice.call(grid.querySelectorAll('.svc'));
    filters.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var f = btn.getAttribute('data-filter');
        filters.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
        var shown = 0;
        cards.forEach(function (c) {
          var on = f === 'all' || c.getAttribute('data-cat') === f;
          c.hidden = !on;
          c.classList.remove('show');
          if (on) { shown++; void c.offsetWidth; c.classList.add('show'); }
        });
        grid.classList.toggle('single', shown === 1);
        // En celular, lleva la vista al inicio de la tarjeta elegida.
        if (f !== 'all' && window.innerWidth < 1024) {
          var first = grid.querySelector('.svc:not([hidden])');
          var r = first && first.getBoundingClientRect();
          if (r && (r.top < 0 || r.top > window.innerHeight * 0.6)) first.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  // 4. Menú interactivo de la portada: + / − actualiza el pedido que "llega" a WhatsApp.
  var menu = document.getElementById('hero-menu');
  if (!menu) return;
  var items = Array.prototype.slice.call(menu.querySelectorAll('li'));
  var lines = document.getElementById('hero-lines');
  var count = document.getElementById('hero-count');
  var totals = [document.getElementById('hero-total'), document.getElementById('hero-total-2')];
  var card = document.querySelector('.wa-card');

  function money(n) { return '$' + n.toLocaleString('es-MX'); }

  function render() {
    var total = 0, n = 0, html = '';
    items.forEach(function (li) {
      var q = +li.getAttribute('data-qty');
      var p = +li.getAttribute('data-price');
      li.querySelector('output').textContent = q;
      if (q > 0) {
        total += q * p; n += q;
        html += '<li>' + q + ' × ' + li.getAttribute('data-name') + ' — ' + money(q * p) + '</li>';
      }
    });
    lines.innerHTML = html || '<li class="empty">Agrega algo del menú…</li>';
    count.textContent = n;
    totals.forEach(function (t) { if (t) t.textContent = money(total); });
    if (card) { card.classList.remove('bump'); void card.offsetWidth; card.classList.add('bump'); }
  }

  items.forEach(function (li) {
    li.querySelectorAll('button[data-op]').forEach(function (b) {
      b.addEventListener('click', function () {
        var q = +li.getAttribute('data-qty') + +b.getAttribute('data-op');
        li.setAttribute('data-qty', Math.max(0, Math.min(9, q)));
        render();
      });
    });
  });
})();
