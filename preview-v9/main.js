/* The Royal Gateway — Redesign V9 · the entry, without photographs
   Owner's order (9 Dec 2026 ~10:40 IST): the photos appearing in the
   entry come out — all of them. The four framed Lohagarh photographs,
   their float-out, and the bride & groom rising in the entry are
   gone. The couple's real photographs remain only in the couple
   section, further down the page, untouched.
   Ceremony now: cover on the living gate scene → the gold wax seal
   slides away → the knot unties slowly → the ribbon glides to the
   sides → the maroon doors part onto the golden hall → the names
   settle over the hall → the title settles → the veil lifts.
   Every remaining beat keeps V8's exact timing, watchdogs and skip;
   only the two photo beats (frames at 7300, float at 10400) are cut,
   so the meet beat takes the 7300 slot and the title follows it at
   the same +1900 interval V8 kept between float and title.
   ────────────────────────────────────────────────────────────────
   The Royal Gateway — Redesign V6 · the living night, deepened
   Entry ceremony (Garvitisha manner, our artwork):
     cover on the living gate scene → the gold wax seal slides away →
     the knot unties slowly → the ribbon glides to the sides → the
     maroon doors part onto the golden hall → the title settles → the
     veil lifts, slower still.
   Every beat has a watchdog: a tap or a timeout always finishes.
   Scene films load lazily — a generous margin loads and starts the
   next scene before it enters, so seams crossfade instead of cutting —
   and play only while on screen. Scenes now crossfade for real: the
   outgoing film stays on the fixed #xfade layer and dissolves over
   the incoming one (V4's colour dissolve remains only as a net).
   Each event rests directly on its own painted world, graded to its
   hour; the Sangeet road's calm zone is baked into the painting. */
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

  /* ── true scene crossfade: the outgoing film stays on the fixed
     #xfade layer and dissolves over the incoming scene, so a seam is
     a fade, never a cut. One fade at a time; a fling restarts it with
     the latest outgoing scene. The couple's small framed film never
     crossfades — only the full-screen scene paintings do. ── */
  var xfade = document.getElementById('xfade');
  var currentScene = null, xfadeTimer = null;
  function crossfadeFrom(outgoing) {
    if (reduced || !xfade || !outgoing) return;
    var src = outgoing.getAttribute('src') || outgoing.dataset.src;
    if (!src) return;
    if (xfadeTimer) clearTimeout(xfadeTimer);
    xfade.classList.remove('fading');
    if (xfade.getAttribute('src') !== src) xfade.setAttribute('src', src);
    try { xfade.currentTime = outgoing.currentTime || 0; } catch (e) {}
    xfade.style.opacity = '1';
    playSafe(xfade);
    /* let the new scene start beneath, then dissolve the old one away */
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        xfade.classList.add('fading');
        xfade.style.opacity = '0';
      });
    });
    xfadeTimer = setTimeout(function () {
      xfade.pause();
      xfade.removeAttribute('src');
      xfade.load();
      xfade.classList.remove('fading');
    }, 1600);
  }
  if (!reduced && 'IntersectionObserver' in window) {
    var xio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.target.classList.contains('scene-video')) return;
        if (e.isIntersecting) {
          if (currentScene && currentScene !== e.target) crossfadeFrom(currentScene);
          currentScene = e.target;
        }
      });
    }, { rootMargin: '45% 0px 45% 0px', threshold: 0 });
    sceneVideos.forEach(function (v) { xio.observe(v); });
  }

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
    later(7300, function () { add('s-meet'); });      /* the names settle over the hall */
    later(9200, function () { add('s-title'); });     /* the title settles        */
    later(11200, finish);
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
