/* Vldz Estudio — animaciones. Si este archivo no carga, la página se ve igual pero quieta. */
(function () {
  'use strict';
  if (!('IntersectionObserver' in window)) return;
  // Respeta "reducir movimiento" del sistema, salvo que la página fuerce las animaciones.
  if (!window.VLDZ_FORCE_ANIM && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.documentElement.classList.add('anim');

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var wait = function (ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); };

  // ---------- 1. Aparición suave al bajar ----------
  var groups = [
    ['.hero-copy > *', .08], ['.hero-demo', 0], ['.perks-grid li', .08], ['.sec-head', 0],
    ['.filters', 0], ['.svc', .1], ['.ptable', 0], ['.note', 0], ['.monthly', .1],
    ['.steps li', .12], ['.faq details', .05], ['.contact-main', 0], ['.contact-list', .1]
  ];
  var revealIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      revealIO.unobserve(e.target);
      countUp(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
  groups.forEach(function (g) {
    $$(g[0]).forEach(function (el, i) {
      el.classList.add('rv');
      el.style.setProperty('--d', Math.min(i, 6) * g[1] + 's');
      revealIO.observe(el);
    });
  });

  // Precios que "cuentan" hasta su valor al aparecer.
  function countUp(root) {
    $$('.price-main b, .monthly-price b', root).forEach(function (b) {
      var end = parseInt(b.textContent.replace(/\D/g, ''), 10);
      if (!end) return;
      var t0 = null;
      function step(t) {
        if (!t0) t0 = t;
        var k = Math.min(1, (t - t0) / 900);
        b.textContent = '$' + Math.round(end * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  // ---------- 2 y 3. Encabezado y barra inferior ----------
  var top = $('.top'), mbar = $('.mbar'), heroCta = $('.hero .actions'), contact = $('#contacto');
  var contactVisible = false;
  if (contact) new IntersectionObserver(function (e) { contactVisible = e[0].isIntersecting; onScroll(); }).observe(contact);
  function onScroll() {
    if (top) top.classList.toggle('scrolled', window.scrollY > 8);
    if (mbar && heroCta) {
      var past = heroCta.getBoundingClientRect().bottom < 0;
      mbar.classList.toggle('up', past && !contactVisible);
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---------- 4. Dedo ----------
  function makeFinger(host) {
    var f = document.createElement('span');
    f.className = 'finger';
    f.setAttribute('aria-hidden', 'true');
    host.appendChild(f);
    return f;
  }
  function moveFinger(f, host, target) {
    var h = host.getBoundingClientRect(), r = target.getBoundingClientRect();
    f.style.transform = 'translate(' + (r.left - h.left + r.width / 2) + 'px,' + (r.top - h.top + r.height / 2) + 'px)';
    f.classList.add('on');
  }
  function tapFinger(f) {
    f.classList.remove('tap'); void f.offsetWidth; f.classList.add('tap');
  }

  // ---------- 5. Vistas previas vivas: cada tarjeta actúa su propia historia ----------
  function enter(els) {
    els.forEach(function (el, i) {
      el.classList.remove('enter'); void el.offsetWidth;
      el.style.setProperty('--i', (i * 0.09) + 's');
      el.classList.add('enter');
    });
  }
  function press(el) { el.classList.remove('pressed', 'ready'); void el.offsetWidth; el.classList.add('pressed'); }
  function money(n) { return '$' + n.toLocaleString('es-MX'); }
  function countTo(el, from, to, ms) {
    var t0 = null;
    function f(t) {
      if (!t0) t0 = t;
      var k = Math.min(1, (t - t0) / ms);
      el.textContent = money(Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3))));
      if (k < 1) requestAnimationFrame(f);
    }
    requestAnimationFrame(f);
  }
  function bump(em, n) {
    em.textContent = n;
    em.classList.toggle('zero', n === 0);
    if (n) { em.classList.remove('pop'); void em.offsetWidth; em.classList.add('pop'); }
  }

  var flows = {
    menu: {
      steps: ['Tu cliente elige', 'Revisa su pedido', 'Te llega a WhatsApp'],
      reset: function (c) {
        $$('.pv-item', c.pv).forEach(function (x) { x.classList.remove('added'); });
        bump($('.pv-cart em', c.pv), 0);
        $('.pv-go', c.pv).textContent = 'Ver pedido · $0';
      },
      run: async function (c) {
        var items = $$('.pv-item', c.pv), go = $('.pv-go', c.pv), em = $('.pv-cart em', c.pv);
        var prices = [72, 55, 35], total = 0;
        enter(items); await c.wait(700);
        for (var i = 0; i < items.length; i++) {
          await c.tap($('i', items[i]));
          items[i].classList.add('added');
          total += prices[i]; bump(em, i + 1);
          go.textContent = 'Ver pedido · ' + money(total);
          await c.wait(200);
        }
        go.classList.add('ready'); await c.wait(500);
        await c.tap(go); press(go); await c.wait(250);
        c.screen(2); c.step(2); enter($$('.s2 > *', c.pv)); await c.wait(1300);
        var send = $('.pv-send', c.pv); send.classList.add('ready'); await c.wait(400);
        await c.tap(send); press(send); await c.wait(250);
        c.screen(3); c.step(3); c.fingerOff(); await c.wait(3600);
      }
    },
    agenda: {
      steps: ['Elige día y hora', 'Deja sus datos', 'Te llega a WhatsApp'],
      reset: function (c) {
        $$('.pv-days span, .pv-slots span', c.pv).forEach(function (x) { x.classList.remove('on'); });
        $('.pv-slots', c.pv).classList.add('wait');
        $$('.pv-type', c.pv).forEach(function (x) { x.textContent = ''; });
      },
      run: async function (c) {
        var days = $$('.pv-days span', c.pv), slots = $$('.pv-slots span', c.pv);
        enter(days); await c.wait(700);
        await c.tap(days[2]); days[2].classList.add('on');
        $('.pv-slots', c.pv).classList.remove('wait'); enter(slots); await c.wait(700);
        await c.tap(slots[4]); slots[4].classList.add('on'); await c.wait(300);
        var go = $('.pv-go', c.pv);
        await c.tap(go); press(go); await c.wait(250);
        c.screen(2); c.step(2); c.fingerOff(); await c.wait(500);
        var fields = $$('.pv-type', c.pv);
        for (var i = 0; i < fields.length; i++) await c.type(fields[i]);
        var send = $('.pv-send', c.pv);
        await c.tap(send); press(send); await c.wait(250);
        c.screen(3); c.step(3); c.fingerOff(); await c.wait(3600);
      }
    },
    catalogo: {
      steps: ['Agrega al carrito', 'Revisa su carrito', 'Te llega a WhatsApp'],
      reset: function (c) {
        $$('.pv-prods span', c.pv).forEach(function (x) { x.classList.remove('picked'); });
        bump($('.pv-cart em', c.pv), 0);
        $('.pv-go', c.pv).textContent = 'Ver carrito · 0';
      },
      run: async function (c) {
        var prods = $$('.pv-prods span', c.pv), go = $('.pv-go', c.pv), em = $('.pv-cart em', c.pv);
        enter(prods); await c.wait(800);
        for (var i = 0; i < 2; i++) {
          await c.tap(prods[i]); prods[i].classList.add('picked');
          bump(em, i + 1); go.textContent = 'Ver carrito · ' + (i + 1);
          await c.wait(400);
        }
        go.classList.add('ready'); await c.wait(400);
        await c.tap(go); press(go); await c.wait(250);
        c.screen(2); c.step(2); enter($$('.s2 > *', c.pv)); await c.wait(1300);
        var send = $('.pv-send', c.pv);
        await c.tap(send); press(send); await c.wait(250);
        c.screen(3); c.step(3); c.fingerOff(); await c.wait(3600);
      }
    },
    crm: {
      steps: ['Ves a quién cobrar', 'Te paga y lo mueves', 'Tus cuentas al día'],
      reset: function (c) {
        var m = $('.pv-mover', c.pv), colA = $('.pv-col-a', c.pv);
        m.classList.remove('picked', 'paid');
        colA.insertBefore(m, $('p', colA).nextSibling);
        $$('.pv-sum b', c.pv).forEach(function (b) { b.textContent = money(+b.getAttribute('data-a')); });
      },
      run: async function (c) {
        var m = $('.pv-mover', c.pv), colB = $('.pv-col-b', c.pv);
        enter($$('.pv-cols span', c.pv)); await c.wait(800);
        await c.tap(m); m.classList.add('picked'); await c.wait(900);
        c.step(2);
        // Mueve la tarjeta a "Pagado" con una transición suave (técnica FLIP)
        var r0 = m.getBoundingClientRect();
        colB.insertBefore(m, $('p', colB).nextSibling);
        var r1 = m.getBoundingClientRect();
        c.finger.style.transform = 'translate(' + (r1.left - c.pv.getBoundingClientRect().left + r1.width / 2) + 'px,' + (r1.top - c.pv.getBoundingClientRect().top + r1.height / 2) + 'px)';
        m.style.transition = 'none';
        m.style.transform = 'translate(' + (r0.left - r1.left) + 'px,' + (r0.top - r1.top) + 'px)';
        void m.offsetWidth;
        m.style.transition = 'transform .8s cubic-bezier(.65,0,.35,1)';
        m.style.transform = '';
        await c.wait(800);
        m.classList.remove('picked'); m.classList.add('paid'); c.fingerOff();
        $$('.pv-sum b', c.pv).forEach(function (b) { countTo(b, +b.getAttribute('data-a'), +b.getAttribute('data-b'), 900); });
        await c.wait(1100);
        c.step(3); await c.wait(3600);
        m.style.transition = '';
      }
    },
    medida: {
      steps: ['Te encuentran en internet', 'Te piden cita', 'Te llega la solicitud'],
      reset: function (c) {
        $('.pv-site', c.pv).style.transform = '';
        $$('.pv-tiles span', c.pv).forEach(function (x) { x.classList.remove('picked'); });
        $$('.pv-type', c.pv).forEach(function (x) { x.textContent = ''; });
      },
      run: async function (c) {
        var site = $('.pv-site', c.pv), view = $('.pv-view', c.pv);
        function scrollTo(el) {
          var max = Math.max(0, site.scrollHeight - view.clientHeight);
          site.style.transform = 'translateY(-' + Math.min(max, Math.max(0, el.offsetTop - 12)) + 'px)';
        }
        await c.wait(900);
        var tile = $$('.pv-tiles span', c.pv)[1];
        scrollTo($('.pv-tiles', c.pv)); await c.wait(1200);
        await c.tap(tile); tile.classList.add('picked'); await c.wait(500);
        c.step(2); scrollTo($('.pv-form', c.pv)); c.fingerOff(); await c.wait(1300);
        var fields = $$('.pv-type', c.pv);
        for (var i = 0; i < fields.length; i++) await c.type(fields[i]);
        var send = $('.pv-send', c.pv);
        await c.tap(send); press(send); await c.wait(300);
        c.step(3); c.fingerOff(); await c.wait(3600);
      }
    }
  };

  $$('.pv[data-flow]').forEach(function (pv) {
    var cfg = flows[pv.getAttribute('data-flow')];
    if (!cfg) return;
    var card = pv.closest('.svc');
    var label = document.createElement('span');
    label.className = 'pv-step';
    label.innerHTML = '<b>1</b><span></span>';
    var dots = document.createElement('span');
    dots.className = 'pv-dots';
    dots.innerHTML = '<i></i><i></i><i></i>';
    pv.appendChild(label); pv.appendChild(dots);
    var finger = makeFinger(pv);
    var visible = false, running = false;

    var c = {
      pv: pv, finger: finger,
      wait: wait,
      step: function (n) {
        pv.setAttribute('data-step', String(n));
        label.classList.add('swap');
        setTimeout(function () {
          label.querySelector('b').textContent = n;
          label.querySelector('span').textContent = cfg.steps[n - 1];
          label.classList.remove('swap');
        }, 160);
        $$('i', dots).forEach(function (d, i) { d.classList.toggle('on', i === n - 1); });
      },
      screen: function (n) { pv.setAttribute('data-screen', String(n)); },
      tap: async function (el) { moveFinger(finger, pv, el); await wait(650); tapFinger(finger); await wait(200); },
      fingerOff: function () { finger.classList.remove('on'); },
      type: async function (el) {
        var text = el.getAttribute('data-text'); el.textContent = ''; el.classList.add('typing');
        for (var i = 1; i <= text.length; i++) { el.textContent = text.slice(0, i); await wait(55); }
        el.classList.remove('typing'); await wait(250);
      }
    };

    new IntersectionObserver(function (e) {
      visible = e[0].isIntersecting;
      if (visible && !running) loop();
    }, { threshold: .3 }).observe(pv);

    async function loop() {
      running = true;
      while (visible) {
        if (card && card.hidden) { await wait(600); continue; }
        c.fingerOff(); c.screen(1); cfg.reset(c); c.step(1);
        await wait(400);
        await cfg.run(c);
      }
      running = false;
    }
    c.screen(1); cfg.reset(c); c.step(1);
  });

  // ---------- 7. Cinta de negocios (se duplica para que el giro no tenga cortes) ----------
  var bizTrack = $('.biz-track'), bizList = $('.biz-list');
  if (bizTrack && bizList) {
    // Pone tantas copias como hagan falta para cubrir cualquier ancho de pantalla
    // y recorre exactamente el ancho de una copia, así nunca queda un hueco vacío.
    var fillBiz = function () {
      var w = bizList.offsetWidth;
      if (!w) return;
      var need = Math.ceil(window.innerWidth / w) + 1;
      var have = bizTrack.children.length;
      for (; have < need; have++) {
        var copy = bizList.cloneNode(true);
        copy.setAttribute('aria-hidden', 'true');
        bizTrack.appendChild(copy);
      }
      bizTrack.style.setProperty('--biz-w', w + 'px');
      bizTrack.style.animationDuration = Math.round(w / 40) + 's';
    };
    fillBiz();
    window.addEventListener('resize', fillBiz);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fillBiz);
  }

  // ---------- 8. Pastilla que se desliza entre pestañas ----------
  var fwrap = $('.filters');
  if (fwrap) {
    var pill = document.createElement('span');
    pill.className = 'filter-pill';
    pill.setAttribute('aria-hidden', 'true');
    fwrap.insertBefore(pill, fwrap.firstChild);
    fwrap.classList.add('has-pill');
    var placePill = function () {
      var on = $('[aria-pressed="true"]', fwrap);
      if (!on) return;
      pill.style.width = on.offsetWidth + 'px';
      pill.style.height = on.offsetHeight + 'px';
      pill.style.top = on.offsetTop + 'px';
      pill.style.transform = 'translateX(' + on.offsetLeft + 'px)';
    };
    $$('button', fwrap).forEach(function (b) {
      b.addEventListener('click', function () {
        setTimeout(placePill, 0);
        if (fwrap.scrollWidth > fwrap.clientWidth) fwrap.scrollTo({ left: b.offsetLeft - (fwrap.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' });
      });
    });
    window.addEventListener('resize', placePill);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(placePill);
    placePill();
  }

  // ---------- 9. Línea entre los pasos ----------
  var stepsEl = $('.steps');
  if (stepsEl) {
    var stepsIO = new IntersectionObserver(function (e) {
      if (e[0].isIntersecting) { stepsEl.classList.add('go'); stepsIO.disconnect(); }
    }, { threshold: .4 });
    stepsIO.observe(stepsEl);
  }

  // ---------- 6. Portada: pedido que se arma solo ----------
  var menu = $('#hero-menu'), phone = $('.hero-demo .phone'), waCard = $('.wa-card');
  if (!menu || !phone || !waCard) return;

  // Mensaje "escribiendo…" al cargar
  var typing = document.createElement('div');
  typing.className = 'typing';
  typing.innerHTML = '<i></i><i></i><i></i>';
  $('.wa-title', waCard).after(typing);
  waCard.classList.add('is-typing');
  setTimeout(function () { waCard.classList.remove('is-typing'); }, 1600);

  var heroFinger = makeFinger(phone);
  var userTouched = false;
  menu.addEventListener('click', function (e) { if (e.isTrusted) { userTouched = true; heroFinger.classList.remove('on'); } });

  var heroVisible = true;
  new IntersectionObserver(function (e) { heroVisible = e[0].isIntersecting; }, { threshold: .3 }).observe(phone);

  // Secuencia: agrega uno de cada platillo y luego los regresa, en bucle.
  var rows = $$('li', menu);
  var seq = [];
  rows.forEach(function (li) { seq.push([li, '1']); });
  rows.forEach(function (li) { seq.push([li, '-1']); });

  (async function auto() {
    await wait(2600);
    var i = 0;
    while (!userTouched) {
      if (!heroVisible) { await wait(800); continue; }
      var li = seq[i % seq.length][0], op = seq[i % seq.length][1];
      var btn = $('button[data-op="' + op + '"]', li);
      moveFinger(heroFinger, phone, btn);
      await wait(800);
      if (userTouched) break;
      tapFinger(heroFinger);
      btn.click();
      var name = li.getAttribute('data-name');
      $$('#hero-lines li').forEach(function (l) {
        if (l.textContent.indexOf(name) > -1) {
          l.classList.add('flash');
          setTimeout(function () { l.classList.remove('flash'); }, 60);
        }
      });
      i++;
      await wait(1800);
    }
    heroFinger.classList.remove('on');
  })();
})();
