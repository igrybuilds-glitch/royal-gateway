/* The Royal Gateway — Redesign V10 · the great gate
   Owner's new entry concept (voice call, 9 Dec 2026 ~10:45 IST):
   no ribbon, no seal, no photographs in the entry — the guest
   arrives at a giant royal gate and knocks. Ceremony now: the fort
   doors, closed, beneath the painted gatehouse band → one tap on
   the brass knocker: the ring knocks once → a beat of stillness →
   the two doors swing slowly inward, light spilling out, onto the
   golden hall → the names settle over the hall → the title settles
   → the veil lifts onto the hero. Watchdog and skip unchanged.
   Same call, second order: the venue section's resort photographs
   are replaced by the living painted gateway film in a gold frame;
   its video joins the scene manager below.
   ────────────────────────────────────────────────────────────────
   The Royal Gateway — Redesign V6 · the living night, deepened
   (The V6 entry ceremony described here was replaced in V10 by the
   great gate, above; what follows is the scene system it built.)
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
  var venueVideo = document.getElementById('venue-video');
  if (venueVideo) sceneVideos.push(venueVideo);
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
    add('s-knock');                                   /* the knocker knocks, once */
    later(1500, function () { add('s-doors'); });     /* a beat of stillness, then the doors swing inward */
    later(4900, function () { add('s-meet'); });      /* the names settle over the hall */
    later(6800, function () { add('s-title'); });     /* the title settles        */
    later(8800, finish);
    later(19000, finish);                             /* watchdog: never stalls   */
  }

  var knocker = document.getElementById('knocker');
  knocker.addEventListener('click', function (e) { e.stopPropagation(); open(); });
  entry.addEventListener('click', open);              /* a tap anywhere opens     */
  setTimeout(function () {
    if (!started) document.getElementById('skip').classList.add('show');
  }, 2000);
  document.getElementById('skip').addEventListener('click', function (e) {
    e.stopPropagation();
    if (!started) started = true;
    finish();
  });
  /* warm the hall scene early, so the doors never part onto black */
  setTimeout(preloadArch, 1200);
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
