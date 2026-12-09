/* Vldz Estudio — animaciones. Si este archivo no carga, la página se ve igual pero quieta. */
(function () {
  'use strict';
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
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

  // ---------- 5. Vistas previas de las tarjetas: 3 pasos en bucle ----------
  var flows = {
    'menu-qr': { pick: '.pv-item', press: '.pv-cta', steps: ['Tu cliente elige', 'Envía su pedido', 'Te llega a WhatsApp'] },
    'agenda': { pick: '.pv-slots .on', press: '.pv-cta', steps: ['Elige su horario', 'Confirma la cita', 'Te llega a WhatsApp'] },
    'catalogo': { pick: '.pv-prods span', press: '.pv-cta', steps: ['Agrega al carrito', 'Envía su pedido', 'Te llega a WhatsApp'] },
    'crm': { pick: '.pv-cols span', press: '.pv-cta', steps: ['Ves a quién seguir', 'Abres tu lista', 'Le escribes en un toque'] },
    'a-medida': { pick: '.pv-tiles span:nth-child(2)', press: '.pv-hero em', steps: ['Te encuentran en internet', 'Piden por WhatsApp', 'Te llega la solicitud'] }
  };

  Object.keys(flows).forEach(function (id) {
    var card = document.getElementById(id);
    var pv = card && $('.pv', card);
    if (!pv) return;
    var cfg = flows[id];
    var pick = $(cfg.pick, pv), press = $(cfg.press, pv);
    if (!pick || !press) return;

    var label = document.createElement('span');
    label.className = 'pv-step';
    label.innerHTML = '<b>1</b><span></span>';
    var dots = document.createElement('span');
    dots.className = 'pv-dots';
    dots.innerHTML = '<i></i><i></i><i></i>';
    pv.appendChild(label);
    pv.appendChild(dots);
    var finger = makeFinger(pv);

    var visible = false, running = false;
    new IntersectionObserver(function (e) {
      visible = e[0].isIntersecting;
      if (visible && !running) loop();
    }, { threshold: .35 }).observe(pv);

    function setStep(n) {
      pv.setAttribute('data-step', String(n));
      label.classList.add('swap');
      setTimeout(function () {
        label.querySelector('b').textContent = n;
        label.querySelector('span').textContent = cfg.steps[n - 1];
        label.classList.remove('swap');
      }, 180);
      $$('i', dots).forEach(function (d, i) { d.classList.toggle('on', i === n - 1); });
    }

    async function loop() {
      running = true;
      while (visible && document.contains(pv)) {
        if (card.hidden) { await wait(600); continue; }
        // Paso 1: el cliente elige
        pick.classList.remove('picked');
        setStep(1);
        await wait(500);
        moveFinger(finger, pv, pick);
        await wait(750);
        tapFinger(finger);
        pick.classList.add('picked');
        await wait(1300);
        // Paso 2: confirma
        setStep(2);
        moveFinger(finger, pv, press);
        await wait(750);
        tapFinger(finger);
        press.classList.remove('pressed'); void press.offsetWidth; press.classList.add('pressed');
        await wait(900);
        // Paso 3: llega el mensaje
        finger.classList.remove('on');
        setStep(3);
        await wait(3200);
      }
      running = false;
    }
    setStep(1);
  });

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
