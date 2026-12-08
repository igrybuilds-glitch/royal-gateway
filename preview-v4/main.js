/* The Royal Gateway — Redesign V4 · the living scene, elevated
   Entry ceremony (Garvitisha manner, our artwork):
     cover on the living gate scene → the gold wax seal slides away →
     the knot unties slowly → the ribbon glides to the sides → the
     maroon doors part onto the golden hall → four real Lohagarh
     photographs cascade in → they float out → the real bride & groom
     rise in the same flow → the title settles → the veil lifts.
   Every beat has a watchdog: a tap or a timeout always finishes.
   Scene films load lazily — a generous margin loads and starts the
   next scene before it enters, so seams crossfade instead of cutting —
   and play only while on screen. Each event rests directly on its own
   painted world, graded to its hour. */
(function () {
  'use strict';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var entry = document.getElementById('entry');
  var page = document.getElementById('page');

  /* ── scene film manager: lazy src, play on screen, pause off it ── */
  var sceneVideos = Array.prototype.slice.call(document.querySelectorAll('.scene-video'));
  var coupleVideo = document.getElementById('couple-video');
  if (coupleVideo) sceneVideos.push(coupleVideo);
  var visible = new WeakSet();
  function playSafe(v) {
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
  }
  function manage(v) {
    if (document.hidden || !visible.has(v)) { v.pause(); return; }
    if (!v.getAttribute('src') && v.dataset.src) v.src = v.dataset.src;
    playSafe(v);
  }
  if (!reduced && 'IntersectionObserver' in window) {
    var vio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) visible.add(e.target); else visible.delete(e.target);
        manage(e.target);
      });
    }, { rootMargin: '45% 0px 45% 0px', threshold: 0 });
    sceneVideos.forEach(function (v) { vio.observe(v); });
    document.addEventListener('visibilitychange', function () {
      sceneVideos.forEach(manage);
    });
  }
  /* reduced motion: posters stay, no film ever loads */

  /* ── entry ceremony ── */
  var timers = [];
  var started = false, finished = false;
  function later(ms, fn) { timers.push(setTimeout(fn, ms)); }
  function add(cls) { entry.classList.add(cls); }

  function startArchScene() {
    var av = document.getElementById('arch-video');
    if (!av || reduced) return;
    if (!av.getAttribute('src') && av.dataset.src) av.src = av.dataset.src;
    playSafe(av);
  }
  /* warm the hall scene while the guest is still reading the cover,
     so the doors never part onto black */
  function preloadArch() {
    var av = document.getElementById('arch-video');
    if (!av || reduced) return;
    if (!av.getAttribute('src') && av.dataset.src) { av.src = av.dataset.src; av.load(); }
  }

  function finish() {
    if (finished) return;
    finished = true;
    timers.forEach(clearTimeout);
    entry.classList.add('done');
    document.body.classList.remove('locked');
    var gv = document.getElementById('gate-video');
    if (gv) gv.pause();
    var av = document.getElementById('arch-video');
    if (av) av.pause();
    setTimeout(function () { if (entry.parentNode) entry.parentNode.removeChild(entry); }, 1100);
  }

  function open() {
    if (started || finished) return;
    started = true;
    entry.classList.add('opened');
    if (reduced) { finish(); return; }
    startArchScene();
    add('s-seal');                                    /* the seal leaves, slowly */
    later(1500, function () { add('s-untie'); });     /* then the knot loosens    */
    later(2700, function () { add('s-ribbon'); });    /* the band glides away     */
    later(3900, function () { add('s-gateout'); });   /* we step up to the doors  */
    later(5000, function () { add('s-doors'); });     /* the doors part           */
    later(7300, function () { add('s-frames'); });    /* four photographs         */
    later(10400, function () { add('s-float'); });    /* they float out, the couple rises */
    later(12300, function () { add('s-title'); });    /* the title settles        */
    later(14300, finish);
    later(19000, finish);                             /* watchdog: never stalls   */
  }

  var seal = document.getElementById('seal');
  seal.addEventListener('click', function (e) { e.stopPropagation(); open(); });
  entry.addEventListener('click', open);              /* a tap anywhere opens     */
  setTimeout(function () {
    if (!started) document.getElementById('skip').classList.add('show');
  }, 2000);
  document.getElementById('skip').addEventListener('click', function (e) {
    e.stopPropagation();
    if (!started) started = true;
    finish();
  });
  /* if the cover film cannot play, the ceremony still opens */
  var gateVideo = document.getElementById('gate-video');
  gateVideo.addEventListener('error', function () { /* poster carries the cover */ }, true);
  gateVideo.addEventListener('canplay', function () { setTimeout(preloadArch, 600); });
  setTimeout(preloadArch, 3500);

  /* ── section reveals: one small rise, then still ── */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduced) {
    var rio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('revealed'); rio.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { rio.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('revealed'); });
  }

  /* ── countdown — LAST section — to 25 Jan 2027, 7:00 PM IST ── */
  var target = Date.UTC(2027, 0, 25, 13, 30, 0);
  var dEl = document.getElementById('cd-d'), hEl = document.getElementById('cd-h'),
      mEl = document.getElementById('cd-m'), sEl = document.getElementById('cd-s');
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function tick() {
    var diff = Math.max(0, target - Date.now());
    var d = Math.floor(diff / 86400000),
        h = Math.floor(diff / 3600000) % 24,
        m = Math.floor(diff / 60000) % 60,
        s = Math.floor(diff / 1000) % 60;
    dEl.textContent = pad(d); hEl.textContent = pad(h);
    mEl.textContent = pad(m); sEl.textContent = pad(s);
  }
  tick();
  setInterval(tick, 1000);

  /* ── relive the opening ── */
  document.getElementById('relive').addEventListener('click', function () {
    window.scrollTo(0, 0);
    location.reload();
  });
})();
