/* THE ROYAL GATEWAY — Redesign V2
   Entry = a timer-driven state machine: every beat advances on a clock,
   never on transitionend, so no beat can stall. A global watchdog and a
   Skip button guarantee the guest always reaches the invitation. */
(function () {
  'use strict';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ─────────────── ENTRY CEREMONY ─────────────── */
  var entry = document.getElementById('entry');
  var ribbon = document.getElementById('ribbon');
  var skipBtn = document.getElementById('skip');
  var timers = [];
  var finished = false;
  var started = false;

  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function clearTimers() { timers.forEach(clearTimeout); timers = []; }

  function finish() {
    if (finished) return;
    finished = true;
    clearTimers();
    entry.classList.add('done');
    document.body.classList.remove('locked');
    startLiving();
    setTimeout(function () { if (entry.parentNode) entry.parentNode.removeChild(entry); }, 1100);
  }

  function open() {
    if (started) return;
    started = true;
    entry.classList.add('opened');
    if (reduced) { finish(); return; }
    later(function () { entry.classList.add('s-untie'); }, 60);
    later(function () { entry.classList.add('s-ribbon'); }, 1150);
    later(function () { entry.classList.add('s-doors'); }, 2400);
    later(function () { entry.classList.add('s-frames'); }, 4600);
    later(function () { entry.classList.add('s-float'); }, 7700);
    later(function () { entry.classList.add('s-title'); }, 9600);
    later(finish, 11600);
    later(finish, 16000); /* watchdog — can never stall dead */
  }

  ribbon.addEventListener('click', open);
  skipBtn.addEventListener('click', finish);
  setTimeout(function () { skipBtn.classList.add('show'); }, 2000);

  document.getElementById('relive').addEventListener('click', function () {
    window.scrollTo(0, 0);
    window.location.reload();
  });

  /* ─────────────── SCROLL REVEALS (pause off-screen by design) ─────────────── */
  var revealIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('revealed'); revealIO.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(function (el) { revealIO.observe(el); });

  /* ─────────────── COUPLE VIDEO — lazy, plays only in view ─────────────── */
  var video = document.getElementById('couple-video');
  if (video) {
    var videoIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          if (!video.getAttribute('src') && video.dataset.src) video.src = video.dataset.src;
          var p = video.play(); if (p) p.catch(function () {});
        } else { video.pause(); }
      });
    }, { threshold: 0.3 });
    videoIO.observe(video);
  }

  /* ─────────────── COUNTDOWN — 25 Jan 2027, 7:00 PM IST ─────────────── */
  var target = Date.UTC(2027, 0, 25, 13, 30, 0);
  var cd = {
    d: document.getElementById('cd-d'), h: document.getElementById('cd-h'),
    m: document.getElementById('cd-m'), s: document.getElementById('cd-s')
  };
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function tick() {
    var diff = Math.max(0, target - Date.now());
    var d = Math.floor(diff / 86400000);
    var h = Math.floor(diff % 86400000 / 3600000);
    var m = Math.floor(diff % 3600000 / 60000);
    var s = Math.floor(diff % 60000 / 1000);
    cd.d.textContent = pad(d); cd.h.textContent = pad(h);
    cd.m.textContent = pad(m); cd.s.textContent = pad(s);
  }
  tick(); setInterval(tick, 1000);

  /* ─────────────── LIVING BACKGROUND ───────────────
     One small canvas behind the light sections: a soft painted wash,
     a few drifting petals, and now and then a small flight of birds.
     ~30 fps, DPR-capped, runs only while a light section is on screen. */
  var canvas = document.getElementById('living-bg');
  var ctx = canvas.getContext('2d');
  var W = 0, H = 0, running = false, rafId = null, lastFrame = 0;
  var PETALS = 13;
  var petals = [], birds = [], nextFlock = 0, t0 = Date.now();

  function sizeCanvas() {
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function makePetal(seed) {
    return {
      x: Math.random() * W, y: seed ? Math.random() * H : -20 - Math.random() * 80,
      r: 3.5 + Math.random() * 4.5, a: Math.random() * Math.PI * 2,
      va: (Math.random() - 0.5) * 0.012, vy: 0.24 + Math.random() * 0.3,
      sway: 14 + Math.random() * 22, phase: Math.random() * Math.PI * 2,
      hue: Math.random() < 0.55 ? '196,116,138' : (Math.random() < 0.5 ? '179,137,46' : '146,164,110'),
      alpha: 0.16 + Math.random() * 0.22
    };
  }
  function spawnFlock(now) {
    var y = H * (0.1 + Math.random() * 0.16), dir = Math.random() < 0.5 ? 1 : -1;
    var n = 3 + Math.floor(Math.random() * 3);
    birds = [];
    for (var i = 0; i < n; i++) {
      birds.push({ x: dir > 0 ? -30 - i * 34 : W + 30 + i * 34, y: y + (i % 2) * 13 + Math.random() * 6, v: dir * (0.55 + Math.random() * 0.2), s: 5 + Math.random() * 3, ph: Math.random() * Math.PI * 2 });
    }
    nextFlock = now + 9000 + Math.random() * 9000;
  }
  function draw(now) {
    rafId = null;
    if (!running) return;
    rafId = requestAnimationFrame(draw);
    if (now - lastFrame < 33) return; /* ~30 fps */
    var dt = Math.min(50, now - lastFrame); lastFrame = now;
    var t = (now - t0) / 1000;

    /* painted wash — pale sky over ivory, breathing very slowly */
    var g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#F3EEE0'); g.addColorStop(0.45, '#FAF6EE'); g.addColorStop(1, '#F6EFE0');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    var lx = W * (0.5 + 0.16 * Math.sin(t * 0.021));
    var rg = ctx.createRadialGradient(lx, H * 0.16, 10, lx, H * 0.16, W * 0.75);
    rg.addColorStop(0, 'rgba(233,207,145,0.20)'); rg.addColorStop(1, 'rgba(233,207,145,0)');
    ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);

    /* petals */
    for (var i = 0; i < petals.length; i++) {
      var p = petals[i];
      p.y += p.vy * dt * 0.06; p.a += p.va * dt * 0.06;
      var x = p.x + Math.sin(t * 0.6 + p.phase) * p.sway * 0.4;
      if (p.y > H + 24) petals[i] = makePetal(false);
      ctx.save(); ctx.translate(x, p.y); ctx.rotate(p.a + Math.sin(t + p.phase) * 0.4);
      ctx.fillStyle = 'rgba(' + p.hue + ',' + p.alpha + ')';
      ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    }

    /* birds — a small flight, now and then */
    if (!birds.length && now > nextFlock) spawnFlock(now);
    if (birds.length) {
      ctx.strokeStyle = 'rgba(23,63,60,0.4)'; ctx.lineWidth = 1.4; ctx.lineCap = 'round';
      var alive = false;
      for (var j = 0; j < birds.length; j++) {
        var b = birds[j]; b.x += b.v * dt * 0.06;
        if (b.x > -50 && b.x < W + 50) alive = true;
        var flap = Math.sin(t * 6 + b.ph) * b.s * 0.55;
        ctx.beginPath();
        ctx.moveTo(b.x - b.s, b.y + flap * 0.4);
        ctx.quadraticCurveTo(b.x - b.s * 0.4, b.y - b.s * 0.6 - flap, b.x, b.y);
        ctx.quadraticCurveTo(b.x + b.s * 0.4, b.y - b.s * 0.6 - flap, b.x + b.s, b.y + flap * 0.4);
        ctx.stroke();
      }
      if (!alive) birds = [];
    }
  }
  function setRunning(on) {
    if (reduced) on = false;
    if (on && !running) { running = true; lastFrame = 0; rafId = requestAnimationFrame(draw); }
    if (!on && running) { running = false; if (rafId) cancelAnimationFrame(rafId); rafId = null; }
  }
  var lightVisible = 0, livingStarted = false;
  var lightIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { lightVisible += e.isIntersecting ? 1 : -1; });
    if (lightVisible < 0) lightVisible = 0;
    setRunning(livingStarted && lightVisible > 0 && !document.hidden);
  }, { rootMargin: '8% 0px' });
  document.querySelectorAll('.section.light').forEach(function (s) { lightIO.observe(s); });
  document.addEventListener('visibilitychange', function () {
    setRunning(livingStarted && lightVisible > 0 && !document.hidden);
  });
  window.addEventListener('resize', sizeCanvas);
  function startLiving() {
    if (livingStarted) return;
    livingStarted = true;
    sizeCanvas();
    petals = []; for (var i = 0; i < PETALS; i++) petals.push(makePetal(true));
    nextFlock = Date.now() + 2500;
    setRunning(lightVisible > 0 && !document.hidden);
  }
  if (reduced) { /* canvas stays still — the wash is painted once by CSS bg */ }
})();
