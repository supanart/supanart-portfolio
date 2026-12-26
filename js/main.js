/* Supanart Sukrason portfolio: scroll-snap sections, theme swap, reveals, parallax, particles.
   No dependencies and no build step. */
(function () {
  'use strict';

  // Section "worlds": background gradient, text tone, particle colours.
  // One navy or blue shade per page, all in the same family.
  var DUST = ['#BFDBFE', '#FFFFFF', '#60A5FA'];
  var THEMES = {
    n01: { bg: 'radial-gradient(circle at 30% 45%, #1E2A44 0%, #0B1222 48%, #04070F 100%)', tone: 'dark', dust: DUST },
    n02: { bg: 'radial-gradient(circle at center, #3B82F6 0%, #172554 48%, #020617 100%)', tone: 'dark', dust: DUST },
    n03: { bg: 'radial-gradient(circle at 32% 55%, #2456C9 0%, #14235C 48%, #030819 100%)', tone: 'dark', dust: DUST },
    n04: { bg: 'radial-gradient(circle at center, #4B79B8 0%, #1B3358 48%, #060D1A 100%)', tone: 'dark', dust: DUST },
    n05: { bg: 'radial-gradient(circle at 68% 45%, #2F5D9E 0%, #132849 48%, #050B16 100%)', tone: 'dark', dust: DUST },
    n06: { bg: 'radial-gradient(circle at center, #5B7FD6 0%, #1F2F6B 48%, #070B1F 100%)', tone: 'dark', dust: DUST },
    n07: { bg: 'radial-gradient(circle at 30% 50%, #4466C2 0%, #1A2A63 48%, #060A1C 100%)', tone: 'dark', dust: DUST },
    n08: { bg: 'radial-gradient(circle at center, #3A8BC4 0%, #134067 48%, #04121F 100%)', tone: 'dark', dust: DUST },
    n09: { bg: 'radial-gradient(circle at 68% 50%, #2E78AD 0%, #103656 48%, #030E19 100%)', tone: 'dark', dust: DUST },
    n10: { bg: 'radial-gradient(circle at center, #5C6FE0 0%, #232A78 48%, #080A24 100%)', tone: 'dark', dust: DUST },
    n11: { bg: 'radial-gradient(circle at 32% 50%, #4A5BC8 0%, #1D2468 48%, #06081E 100%)', tone: 'dark', dust: DUST },
    n12: { bg: 'radial-gradient(circle at center, #24364F 0%, #0E1828 48%, #04070D 100%)', tone: 'dark', dust: DUST },
    n13: { bg: 'radial-gradient(circle at 70% 40%, #1F3A5A 0%, #0C1B2E 48%, #03080F 100%)', tone: 'dark', dust: DUST },
    n14: { bg: 'radial-gradient(circle at 30% 40%, #1B2F52 0%, #0B1730 48%, #03070F 100%)', tone: 'dark', dust: DUST },
    n15: { bg: 'radial-gradient(circle at 35% 50%, #3F6FB5 0%, #17336A 48%, #050C1F 100%)', tone: 'dark', dust: DUST },
    n16: { bg: 'radial-gradient(circle at center, #2F7FB8 0%, #123A63 48%, #04101F 100%)', tone: 'dark', dust: DUST },
    n17: { bg: 'radial-gradient(circle at 68% 50%, #276B9E 0%, #0F3155 48%, #030D19 100%)', tone: 'dark', dust: DUST }
  };


  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var panels = Array.prototype.slice.call(document.querySelectorAll('.panel'));
  var layers = document.querySelectorAll('.bg__layer');
  var nav = document.getElementById('nav');
  var dots = document.getElementById('dots');
  var activeLayer = 0;
  var currentTheme = null;

  // ----- Theme swap (0.2s cross-fade between two fixed layers) -----
  function setTheme(name) {
    if (name === currentTheme || !THEMES[name]) return;
    currentTheme = name;
    var next = 1 - activeLayer;
    layers[next].style.background = THEMES[name].bg;
    layers[next].classList.add('is-on');
    layers[activeLayer].classList.remove('is-on');
    activeLayer = next;
    document.body.setAttribute('data-tone', THEMES[name].tone);
  }
  layers[0].style.background = THEMES[panels[0].dataset.theme].bg;
  currentTheme = panels[0].dataset.theme;

  // ----- Dots -----
  panels.forEach(function (p) {
    var a = document.createElement('a');
    a.href = '#' + p.id;
    a.setAttribute('aria-label', p.dataset.label || p.id);
    a.title = p.dataset.label || '';
    dots.appendChild(a);
  });
  var dotLinks = dots.querySelectorAll('a');

  // ----- Active section: theme + nav + dots (threshold-free so tall mobile sections still register) -----
  function updateActive() {
    var mid = window.innerHeight / 2;
    var idx = 0;
    for (var i = 0; i < panels.length; i++) {
      var r = panels[i].getBoundingClientRect();
      if (r.top <= mid && r.bottom > mid) { idx = i; break; }
    }
    setTheme(panels[idx].dataset.theme);
    for (var j = 0; j < dotLinks.length; j++) dotLinks[j].classList.toggle('is-active', j === idx);
    nav.classList.toggle('is-scrolled', window.scrollY > 50);
  }
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { updateActive(); ticking = false; });
  }, { passive: true });
  window.addEventListener('resize', updateActive);
  updateActive();

  // ----- Intro figures count up each time the first page comes into view -----
  var counters = Array.prototype.map.call(document.querySelectorAll('#intro .stats strong'), function (el) {
    var m = el.textContent.match(/^(\D*)(\d+)(.*)$/);
    return m ? { el: el, pre: m[1], n: +m[2], post: m[3] } : null;
  }).filter(Boolean);
  var counting = 0;
  function countUp() {
    if (reduceMotion || !counters.length) return;
    cancelAnimationFrame(counting);
    var start = performance.now(), DUR = 1500, DELAY = 700;
    (function frame(now) {
      var t = Math.min(Math.max((now - start - DELAY) / DUR, 0), 1), e = 1 - Math.pow(1 - t, 3);
      counters.forEach(function (c) { c.el.textContent = c.pre + Math.round(c.n * e) + c.post; });
      if (t < 1) counting = requestAnimationFrame(frame);
    })(start);
  }

  // ----- Photo slideshow: duplicate each row once so the loop is seamless -----
  Array.prototype.forEach.call(document.querySelectorAll('[data-marquee] .marquee__track'), function (track) {
    Array.prototype.slice.call(track.children).forEach(function (li) {
      var copy = li.cloneNode(true); copy.setAttribute('aria-hidden', 'true');
      var im = copy.querySelector('img'); if (im) im.alt = '';
      track.appendChild(copy);
    });
  });

  // ----- Entrance animations, re-triggered every time a section comes back into view -----
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        e.target.classList.toggle('in-view', e.isIntersecting);
        if (e.isIntersecting && e.target.id === 'intro') countUp();
        // Videos play only while their section is on screen.
        var vids = e.target.querySelectorAll('video');
        for (var k = 0; k < vids.length; k++) {
          if (reduceMotion) { vids[k].controls = true; continue; }
          if (e.isIntersecting) { var pr = vids[k].play(); if (pr && pr.catch) pr.catch(function () {}); }
          else { vids[k].pause(); }
        }
      });
    }, { threshold: 0.1 });
    panels.forEach(function (p) { io.observe(p); });
  } else {
    panels.forEach(function (p) { p.classList.add('in-view'); });
  }

  // ----- Particles: 25 per section -----
  function rand(a, b) { return a + Math.random() * (b - a); }
  panels.forEach(function (p) {
    var box = p.querySelector('.particles');
    var theme = THEMES[p.dataset.theme];
    if (!box || !theme || reduceMotion) return;
    for (var i = 0; i < 25; i++) {
      var d = document.createElement('i');
      var size = rand(2, 6);
      d.style.width = d.style.height = size + 'px';
      d.style.left = rand(0, 100) + '%';
      d.style.top = rand(5, 105) + '%';
      d.style.background = theme.dust[i % theme.dust.length];
      d.style.setProperty('--dx', rand(-60, 60) + 'px');
      d.style.animationDuration = rand(15, 30) + 's';
      d.style.animationDelay = -rand(0, 30) + 's';
      box.appendChild(d);
    }
  });

  // ----- CIP MES machine setup simulation (sample values, loops while on screen) -----
  // Three steps per order: order received, parameters calculated and sent, machine set up.
  (function () {
    var el = document.querySelector('[data-sim]');
    if (!el) return;
    var ORDERS = [
      { id: 'Order 01', size: '420 x 310 x 250', v: [3.2, 4.5, 310.0, 420.0, 182.5] },
      { id: 'Order 02', size: '560 x 380 x 300', v: [4.0, 5.2, 380.0, 560.0, 235.0] },
      { id: 'Order 03', size: '300 x 220 x 180', v: [2.8, 3.9, 220.0, 300.0, 128.0] },
      { id: 'Order 04', size: '480 x 340 x 260', v: [3.5, 4.8, 340.0, 480.0, 205.5] }
    ];
    var PARAMS = [
      { name: 'Feed gap', unit: 0 }, { name: 'Printing roll gap', unit: 1 },
      { name: 'Creaser position', unit: 2 }, { name: 'Slotter position', unit: 2 },
      { name: 'Folding bar position', unit: 3 }
    ];
    var UNITS = ['Feeder', 'Printer', 'Slotter', 'Folder'];
    var panel = el.closest('.panel');
    var queue = el.querySelector('[data-sim-queue]');
    var params = el.querySelector('[data-sim-params]');
    var units = el.querySelector('[data-sim-units]');
    var state = el.querySelector('[data-sim-state]');
    var ready = el.querySelector('[data-sim-ready]');
    var steps = el.querySelector('[data-sim-steps]').children;
    var cols = el.querySelectorAll('.sim__col');
    ORDERS.forEach(function (o) {
      var li = document.createElement('li');
      li.innerHTML = '<span>' + o.id + '</span><small>' + o.size + ' mm</small>';
      queue.appendChild(li);
    });
    PARAMS.forEach(function (p) {
      var li = document.createElement('li');
      li.innerHTML = '<div class="sim__row"><span>' + p.name + '</span><span class="sim__val">0.0 mm</span></div>' +
                     '<div class="sim__track"><div class="sim__fill"></div></div>';
      params.appendChild(li);
    });
    UNITS.forEach(function (u) { var li = document.createElement('li'); li.textContent = u; units.appendChild(li); });
    var qRows = queue.children, pRows = params.children, uRows = units.children;
    var prev = PARAMS.map(function () { return 0; });

    // i = -1: order just received; 0..n-1: parameter i being sent; n: machine ready
    function draw(k, i, t) {
      var o = ORDERS[k], n = PARAMS.length, done = i >= n;
      var step = i < 0 ? 0 : (done ? 2 : 1);
      for (var s = 0; s < steps.length; s++) {
        steps[s].className = done ? 'is-done' : (s < step ? 'is-done' : (s === step ? 'is-active' : ''));
      }
      for (var c = 0; c < cols.length; c++) cols[c].classList.toggle('is-live', !done && c === step);
      for (var q = 0; q < qRows.length; q++) qRows[q].className = q === k ? 'is-active' : (q < k ? 'is-done' : '');
      for (var m = 0; m < pRows.length; m++) {
        var f = m < i ? 1 : (m === i ? t : 0);
        var val = prev[m] + (o.v[m] - prev[m]) * f;
        pRows[m].className = f >= 1 ? 'is-set' : '';
        pRows[m].querySelector('.sim__val').textContent = val.toFixed(1) + ' mm';
        pRows[m].querySelector('.sim__fill').style.width = (f * 100) + '%';
      }
      for (var u = 0; u < uRows.length; u++) {
        var on = i >= 0;
        for (var x = 0; x < n; x++) if (PARAMS[x].unit === u && x >= i) on = false;
        uRows[u].className = on ? 'is-on' : '';
      }
      el.classList.toggle('is-ready', done);
      state.textContent = i < 0 ? 'Order received' : (done ? 'Setup complete' : 'Sending parameters');
      ready.textContent = i < 0 ? 'Waiting for parameters' : (done ? 'Machine ready, no manual input' : 'Setting up for ' + o.id);
    }

    if (reduceMotion) { draw(0, PARAMS.length, 1); return; }
    var k = 0, i = -1, t = 0, last = 0;
    var RECEIVE = 1100, STEP = 650, HOLD = 1800;   // ms
    function tick(now) {
      var dt = Math.min(now - last, 100); last = now;
      if (panel.classList.contains('in-view')) {
        var span = i < 0 ? RECEIVE : (i < PARAMS.length ? STEP : HOLD);
        t += dt / span;
        if (t >= 1) {
          t = 0;
          if (i < PARAMS.length) { i++; }
          else { prev = ORDERS[k].v.slice(); k = (k + 1) % ORDERS.length; i = -1; }
        }
        draw(k, i, i >= 0 && i < PARAMS.length ? t : 0);
      }
      requestAnimationFrame(tick);
    }
    draw(0, -1, 0);
    requestAnimationFrame(function (now) { last = now; tick(now); });
  })();

  // ----- 3D mouse parallax with a spring (stiffness 150, damping 25) -----
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (finePointer && !reduceMotion) {
    var MAX = 10; // degrees
    panels.forEach(function (p) {
      var el = p.querySelector('.tilt');
      if (!el) return;
      var s = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, raf: 0, last: 0 };
      function step(t) {
        var dt = Math.min((t - s.last) / 1000, 0.032); s.last = t;
        s.vx += (150 * (s.tx - s.x) - 25 * s.vx) * dt; s.x += s.vx * dt;
        s.vy += (150 * (s.ty - s.y) - 25 * s.vy) * dt; s.y += s.vy * dt;
        el.style.transform = 'rotateX(' + s.y.toFixed(2) + 'deg) rotateY(' + s.x.toFixed(2) + 'deg)';
        var resting = Math.abs(s.tx - s.x) < 0.01 && Math.abs(s.ty - s.y) < 0.01 &&
                      Math.abs(s.vx) < 0.01 && Math.abs(s.vy) < 0.01;
        s.raf = resting ? 0 : requestAnimationFrame(step);
      }
      function kick() { if (!s.raf) { s.last = performance.now(); s.raf = requestAnimationFrame(step); } }
      p.addEventListener('mousemove', function (e) {
        var r = p.getBoundingClientRect();
        var nx = (e.clientX - r.left) / r.width - 0.5;   // -0.5 .. 0.5
        var ny = (e.clientY - r.top) / r.height - 0.5;
        s.tx = nx * 2 * MAX;      // rotateY
        s.ty = -ny * 2 * MAX;     // rotateX
        kick();
      });
      p.addEventListener('mouseleave', function () { s.tx = 0; s.ty = 0; kick(); });
    });
  }
})();
