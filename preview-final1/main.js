/* The Royal Gateway — Redesign V23 · THE ROYAL FOLIO, COMPLETED
   A full re-art-direction on V21's proven technical base. One
   signature idea: a printed royal folio, come alive — thirteen
   plates, folio numerals, marginalia, one plate keyline, and
   the golden thread lengthening down the page's edge as the
   guest reads. The entry is the frontispiece (V20 · THE
   PAINTING WAKES, ceremony unchanged). The film manager holds
   exactly ONE decoder page-wide; every film is 720p-class,
   30fps, ≤2 MB; no source ever swaps on scroll.
   Tactile moments: touch-&-hold frontispiece, scratch-to-
   unveil, the Procession Pass (tap the frieze), Stir the Pond
   (tap the water), Phool Varsha, tap-to-light diyas, and Press
   the Seal in the colophon. Colour architecture is exact:
   emerald #073B32, forest #062B26, near-black #031D19, ivory
   #F5F0E6, champagne #D7BD82, antique gold #A88A53, highlights
   #F8E8C6; the couple's photographs keep natural colours. */
(function () {
  'use strict';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(document.fonts&&document.fonts.ready){var _fg=setTimeout(function(){document.documentElement.classList.add('fonts-ready');},500);document.fonts.ready.then(function(){clearTimeout(_fg);document.documentElement.classList.add('fonts-ready');});}else{document.documentElement.classList.add('fonts-ready');}
  var entry = document.getElementById('entry');

  /* ── scene film manager (V15/V21 priority): lazy src, and
     exactly ONE film decodes at a time page-wide. Priority:
     the blessing film while it plays > a framed centrepiece
     (the couple's film, the golden-route film) when truly on
     screen > the most visible scene painting. Two decoders
     running side by side was the scroll's heaviest load; now a
     seam hands the single decoder from one film to the next. ── */
  var sceneVideos = Array.prototype.slice.call(document.querySelectorAll('.scene-video'));
  var coupleVideo = document.getElementById('couple-video');
  var routeVideo = document.getElementById('route-video');
  var blessVideo = document.getElementById('bless-video');
  var blessActive = false;
  [coupleVideo, routeVideo, blessVideo].forEach(function (v) { if (v) sceneVideos.push(v); });
  var ratios = new WeakMap();
  var activeVideo = null;
  function playSafe(v) {
    try{v.playbackRate=1;}catch(e){}
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
  }
  function ensureSrc(v) {
    if (v && !v.getAttribute('src') && v.dataset.src) v.src = v.dataset.src;
  }
  /* corr8 preload: warm approaching films (poster + bytes) well
     before their slide arrives; warming never plays, so exactly
     one visible film still decodes. */
  function warmVideo(v) {
    if (!v || reduced || !document.body.classList.contains('entered')) return;
    if (v.dataset.poster && !v.getAttribute('poster')) v.poster = v.dataset.poster;
    if (!v.getAttribute('src') && v.dataset.src) {
      v.preload = 'auto';
      v.src = v.dataset.src;
      try { v.load(); } catch (e) {}
    }
  }
  var warmChainStarted = false;
  function startWarmChain() {
    if (warmChainStarted || reduced) return;
    warmChainStarted = true;
    var conn = navigator.connection || {};
    if (conn.saveData || /(^|-)2g$/.test(conn.effectiveType || '')) return;
    var queue = sceneVideos.filter(function (v) { return v.dataset && v.dataset.src; }).slice(0, 2);
    var i = 0;
    function next() {
      if (i >= queue.length) return;
      var v = queue[i++];
      var done = function () { setTimeout(next, 900); };
      if (window.fetch) {
        fetch(v.dataset.src, { priority: 'low' }).then(function (r) { return r.blob(); })
          .then(function () { warmVideo(v); done(); })
          .catch(function () { warmVideo(v); done(); });
      } else { warmVideo(v); done(); }
    }
    if ('requestIdleCallback' in window) requestIdleCallback(next, { timeout: 8000 });
    else setTimeout(next, 2500);
  }
  function manageAll() {
    if (document.hidden) {
      sceneVideos.forEach(function (v) { v.pause(); });
      activeVideo = null;
      return;
    }
    /* no film decodes behind the sealed entry — the page wakes
       only once the guest has entered (payload + ceremony
       smoothness both depend on this) */
    var entered = document.body.classList.contains('entered');
    if (!entered) {
      sceneVideos.forEach(function (v) { v.pause(); });
      activeVideo = null;
      return;
    }
    startWarmChain();
    /* while the blessing film plays, it holds the single decoder */
    if (blessActive && blessVideo) {
      sceneVideos.forEach(function (v) { if (v !== blessVideo) v.pause(); });
      activeVideo = null;
      return;
    }
    /* a framed centrepiece on screen outranks the paintings */
    var framed = null, framedR = 0;
    [coupleVideo, routeVideo].forEach(function (v) {
      if (!v) return;
      var r = ratios.get(v) || 0;
      if (r >= 0.3 && r > framedR) { framed = v; framedR = r; }
    });
    var best = null, bestR = 0.18;
    if (!framed) {
      sceneVideos.forEach(function (v) {
        if (v === coupleVideo || v === routeVideo || v === blessVideo) return;
        var r = ratios.get(v) || 0;
        if (r > bestR) { bestR = r; best = v; }
      });
    }
    var winner = framed || best;
    sceneVideos.forEach(function (v) { if (v !== winner) v.pause(); });
    if (winner) {
      ensureSrc(winner);
      if (winner !== activeVideo || winner.paused) playSafe(winner);
    }
    activeVideo = winner;
  }
  if (!reduced && 'IntersectionObserver' in window) {
    var vio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        ratios.set(e.target, e.intersectionRatio);
        /* posters are lazy too: a scene earns its poster the
           first time any of it is on screen, never at parse */
        if (e.intersectionRatio > 0 && e.target.dataset.poster && !e.target.getAttribute('poster')) {
          e.target.poster = e.target.dataset.poster;
        }
        /* REA5: warm the approaching film's bytes (poster already
           up) so the single decoder never waits on the network at
           the seam; only the winner ever plays. */
        /* fast1: sirf winner film load hota hai (manageAll), approaching films network nahi khaate */
      });
      manageAll();
    }, { rootMargin: '12% 0px 12% 0px', threshold: [0, 0.1, 0.25, 0.4, 0.55, 0.7, 0.85, 1] });
    sceneVideos.forEach(function (v) { vio.observe(v); });
    /* warm two screens ahead so the next slide's film is already
       buffered (poster instant, no black/freeze at the seam) */
    var warmIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) warmVideo(e.target); });
    }, { rootMargin: '60% 0px 60% 0px' });
    sceneVideos.forEach(function (v) { warmIO.observe(v); });
    document.addEventListener('visibilitychange', manageAll);
  }
  /* section visibility: decorative CSS loops rest off-screen */
  if ('IntersectionObserver' in window) {
    var secIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { e.target.classList.toggle('in-view', e.isIntersecting); });
    }, { rootMargin: '25% 0px 25% 0px' });
    document.querySelectorAll('main section').forEach(function (s) { secIO.observe(s); });
  }
  /* reduced motion: posters stay, no film ever loads.
     (The V5 video crossfade stays retired — V15's A/B put its
     second full-screen decoder at ~3 points of dropped scroll
     frames; the seams keep the colour-bleed gradient under
     every scene pin: a dissolve of light, not a cut.) */

  /* ── the golden thread — the folio's binding thread. One
     rAF-throttled scroll listener sets its scaleY from the
     reading progress; transform only, compositor-cheap. Under
     reduced motion the CSS rests it fully drawn. ── */
  var thread = document.getElementById('thread');
  var scrollTick = false;
  function onScroll() {
    if (scrollTick) return;
    scrollTick = true;
    requestAnimationFrame(function () {
      scrollTick = false;
      if (!thread || reduced) return;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      thread.style.transform = 'scaleY(' + p.toFixed(4) + ')';
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── entry ceremony — V20 · THE PAINTING WAKES ──
     Concept, in five words: touch the painting — it wakes.
     The cover is the wake film's own first frame hung as a
     framed miniature; the film itself (720p, 30fps, under
     2 MB in both its WebM and MP4 encodes) preloads behind
     it. The guest's touch places the iris: the film itself is
     clipped to a circle centred on their fingertip and the
     circle grows, a rim of light riding its edge, until the
     living fort fills the screen.
     The gates swing open, the camera walks the courtyard to
     Manuj & Angel, the close-up turns her toward him; the
     film ends, the names settle over its final frame, hold a
     breath, then the ivory veil hands over. 'ended' + timer
     + error failsafes, a watchdog and Skip so the ceremony
     can never hang; reduced motion never loads the film and
     settles the names over the painting itself. */
  var timers = [];
  var started = false, finished = false, ready = false, handedOff = false;
  function later(ms, fn) { timers.push(setTimeout(fn, ms)); }
  function add(cls) { entry.classList.add(cls); }

  var wakeFilm = document.getElementById('wake-film');
  var iris = document.getElementById('iris');
  var irisRim = document.getElementById('iris-rim');
  var touchLight = document.getElementById('touch-light');
  /* the film warms from the first paint, behind the painting:
     by the time a guest has read the plaque, it is buffered */
  function warmFilm() {
    if (!wakeFilm || reduced) return;
    /* the sources live in data attributes, not markup: under
       reduced motion this never runs and the film never loads */
    if (!wakeFilm.getAttribute('src') && !wakeFilm.querySelector('source')) {
      [['webm', 'video/webm'], ['mp4', 'video/mp4']].forEach(function (pair) {
        var src = wakeFilm.dataset[pair[0]];
        if (!src) return;
        var el = document.createElement('source');
        el.src = src; el.type = pair[1];
        wakeFilm.appendChild(el);
      });
    }
    /* corr26: src is in markup with preload=auto — never call
       load() here, it resets the buffer the browser already
       fetched and tap then waits on a cold download */
    try { wakeFilm.preload = 'auto'; } catch (e) {}
  }
  function stopEntryFilms() { if (wakeFilm) wakeFilm.pause(); }
  function finish() {
    /* plain finish — skip, watchdog, reduced motion */
    if (finished) return;
    finished = true;
    timers.forEach(clearTimeout);
    entry.classList.add('done');
    document.body.classList.remove('locked');
    document.documentElement.classList.remove('locked');
    document.body.classList.add('entered');document.documentElement.classList.add('entered');document.body.classList.remove('locked');document.documentElement.classList.remove('locked');
    manageAll();
    stopEntryFilms();
    setTimeout(function () { if (entry.parentNode) entry.parentNode.removeChild(entry); }, 1100);
  }
  function removeEntry() {
    timers.forEach(clearTimeout);
    document.body.classList.remove('locked');
    document.documentElement.classList.remove('locked');
    document.body.classList.add('entered');document.documentElement.classList.add('entered');document.body.classList.remove('locked');document.documentElement.classList.remove('locked');
    stopEntryFilms();
    if (entry.parentNode) entry.parentNode.removeChild(entry);
    manageAll();
  }
  /* the veil handoff — the ceremony's own ending: the ivory veil
     covers (650 ms), the entry is removed beneath it, then the
     veil lifts (1100 ms) onto the fully initialised hero */
  function veilFinish() {
    if (finished) return;
    finished = true;
    var veil = document.getElementById('veil');
    if (!veil) { finish(); return; }
    veil.classList.add('cover');
    setTimeout(removeEntry, 700);
    setTimeout(function () { veil.classList.add('lift'); }, 880);
    setTimeout(function () { if (veil.parentNode) veil.parentNode.removeChild(veil); }, 2400);
  }
  /* the film has ended on the couple: the names settle over its
     final frame, hold a breath, then the veil hands over */
  function arrivalHandoff() {
    if (finished || handedOff) return;
    handedOff = true;
    add('s-meet');
    add('logo-final'); /* entry khatam: logo visible + chamak */
    var lw = entry.querySelector('.entry-logo-wrap'), ov = entry.querySelector('.paint-overlay'), pt = entry.querySelector('.paint-top');
    if (lw) { lw.style.removeProperty('display'); lw.style.removeProperty('opacity'); lw.style.removeProperty('visibility'); }
    if (ov) { ov.style.removeProperty('display'); ov.style.removeProperty('opacity'); ov.style.removeProperty('visibility'); }
    if (pt) { pt.style.removeProperty('display'); pt.style.removeProperty('opacity'); pt.style.removeProperty('visibility'); }
    later(2000, veilFinish);
  }
  function hideEntryText() {
    ['.paint-top', '.paint-overlay', '.entry-logo-wrap'].forEach(function (sel) {
      var el = entry.querySelector(sel);
      if (el) { el.style.setProperty('display', 'none', 'important'); el.style.setProperty('opacity', '0', 'important'); el.style.setProperty('visibility', 'hidden', 'important'); }
    });
  }
  function ignite(x, y) {
    /* corr26: a second tap while waiting must NEVER skip the
       entry film straight to the first slide */
    if (finished || started) return;
    started = true;
    hideEntryText();
    entry.classList.add('opened');
    if (navigator.vibrate) { try{navigator.vibrate(10);}catch(err){} }
    if (reduced) {
      /* no film, no iris: the painting itself holds while the
         names settle over it, then the veil hands over */
      later(250, function () { add('s-meet'); });
      later(2600, veilFinish);
      later(9000, finish);
      return;
    }
    /* centre the iris on the fingertip: the film's clip circle
       starts at zero on the touch point and grows to 142vmax —
       past the farthest corner from any touch — while the rim
       of light, centred on the same point, grows with it */
    if (wakeFilm) { wakeFilm.style.clipPath='none'; wakeFilm.style.webkitClipPath='none'; }
    if (irisRim) {
      irisRim.style.left = x + 'px';
      irisRim.style.top = y + 'px';
    }
    touchLight.style.left = x + 'px';
    touchLight.style.top = y + 'px';
    touchLight.classList.add('lit');
    /* one motion at a time: the iris opens first, on the still
       painting (the poster's frame is identical); the film
       begins a breath later, inside the opening window */
    /* corr26: tap starts the film NOW. If play() is refused or
       the buffer is not ready, keep retrying on canplay — the
       poster (closed gate) holds meanwhile. Arrival only on
       real 'ended', or duration after playback truly began. */
    var playTries = 0, playingAt = 0;
    function tryPlay() {
      if (finished || handedOff || !wakeFilm) return;
      playTries++;
      try { wakeFilm.muted = true; wakeFilm.playbackRate = 1; } catch (e) {}
      var p = wakeFilm.play();
      if (p && p.catch) p.catch(function () {
        if (playTries < 12) later(500, tryPlay);
      });
    }
    if (wakeFilm) {
      wakeFilm.addEventListener('playing', function () {
        if (!playingAt) {
          playingAt = Date.now();
          var dur = (wakeFilm.duration && isFinite(wakeFilm.duration)) ? wakeFilm.duration * 1000 : 9000;
          later(dur + 1500, arrivalHandoff);
        }
      });
      wakeFilm.addEventListener('canplay', function () { if (started && wakeFilm.paused) tryPlay(); });
      tryPlay();
    } else {
      later(700, arrivalHandoff);
    }
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { iris.classList.add('open'); });
    });
    later(20000, finish);          /* watchdog: never stalls forever */
  }
  if (wakeFilm) {
    wakeFilm.addEventListener('ended', arrivalHandoff);
    var entryErrRetried = false;
    wakeFilm.addEventListener('error', function () {
      if (!started || entryErrRetried) return;
      entryErrRetried = true;
      try { wakeFilm.load(); } catch (e) {}
      later(600, function () { var p = wakeFilm.play(); if (p && p.catch) p.catch(function () {}); });
    }, true);
  }
  /* readiness: fonts ready (capped) or the failsafe — the first
     frame itself needs nothing to render beautifully */
  function setReady() {
    if (ready) return;
    ready = true;
    entry.classList.add('is-ready');
  }
  if (document.fonts && document.fonts.ready) {
    var fontsDone = false;
    document.fonts.ready.then(function () { fontsDone = true; setReady(); });
    setTimeout(function () { if (fontsDone) setReady(); }, 700);
    setTimeout(setReady, 350);
  } else {
    setTimeout(setReady, 600);
  }
  setTimeout(setReady, 6000);                         /* failsafe: never a dead cover */

  /* touch & hold is the ceremony; a plain tap is forgiven and
     ignites too — the touch only has to begin, never be proven */
  entry.addEventListener('pointerdown', function (e) {
    if (e.target && e.target.id === 'skip') return;
    var r = entry.getBoundingClientRect();
    ignite(e.clientX - r.left, e.clientY - r.top);
  });
  setTimeout(function () {
    if (!started) document.getElementById('skip')?.classList.add('show');
  }, 2000);
  document.getElementById('skip')?.addEventListener('click', function (e) {
    e.stopPropagation();
    if (!started) started = true;
    finish();
  });
  warmFilm();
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

  /* ── scratch to unveil the dates — SCRATCHFIX2 ──
     Smooth: pre-rendered brush sprite (no per-stamp gradients),
     coalesced pointer points batched per frame, direction-lock
     (vertical = page scroll with momentum, else scratch), gold
     progress line, petal burst + staggered blur-fade on reveal. */
  (function scratch() {
    var plaque = document.getElementById('scratch-plaque');
    var canvas = document.getElementById('foil');
    var tapBtn = document.getElementById('scratch-tap');
    if (!plaque || !canvas) return;
    var done = false, built = false, scratched = false;
    var ctx = null, W = 0, H = 0, dpr = 1, brush = null, brushR = 34;
    var COLS = 24, ROWS = 28, cells = null, hit = 0;
    function complete() {
      if (done) return;
      done = true;
      plaque.style.setProperty('--sp', '1');
      plaque.classList.add('done'); document.body.classList.remove('scratching');
      if (navigator.vibrate) { try { navigator.vibrate([8, 40, 14]); } catch (e) {} }
    }
    if (tapBtn) tapBtn.addEventListener('click', complete);
    canvas.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); complete(); }
    });
    canvas.addEventListener('contextmenu', function (e) { e.preventDefault(); });

    function makeBrush() {
      brushR = Math.max(38, Math.min(50, W * 0.14));
      var s = Math.ceil(brushR * 2 * dpr);
      brush = document.createElement('canvas'); brush.width = s; brush.height = s;
      var b = brush.getContext('2d');
      var g = b.createRadialGradient(s/2, s/2, 0, s/2, s/2, s/2);
      g.addColorStop(0, 'rgba(0,0,0,1)');
      g.addColorStop(.62, 'rgba(0,0,0,.96)');
      g.addColorStop(.85, 'rgba(0,0,0,.55)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      b.fillStyle = g; b.fillRect(0, 0, s, s);
    }
    function paintFoil(texImg, lotusImg) {
      ctx.globalCompositeOperation = 'source-over';
      var g = ctx.createLinearGradient(0, 0, W * .7, H);
      g.addColorStop(0, '#C9A24E'); g.addColorStop(.3, '#EFD98F');
      g.addColorStop(.52, '#F9EDBE'); g.addColorStop(.74, '#DDBE77');
      g.addColorStop(1, '#B3892E');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      if (texImg) {
        ctx.save(); ctx.globalAlpha = .5;
        var sc = Math.max(W / texImg.naturalWidth, H / texImg.naturalHeight);
        ctx.drawImage(texImg, (W - texImg.naturalWidth * sc) / 2, (H - texImg.naturalHeight * sc) / 2,
                      texImg.naturalWidth * sc, texImg.naturalHeight * sc);
        ctx.restore();
        ctx.fillStyle = 'rgba(233,201,120,.22)'; ctx.fillRect(0, 0, W, H);
      }
      /* engraved jaali diamonds pressed into the gold */
      ctx.save();
      ctx.strokeStyle = 'rgba(122,85,20,.16)'; ctx.lineWidth = 1;
      var step = 26;
      ctx.beginPath();
      for (var x = -H; x < W + H; x += step) {
        ctx.moveTo(x, 0); ctx.lineTo(x + H, H);
        ctx.moveTo(x + H, 0); ctx.lineTo(x, H);
      }
      ctx.stroke();
      /* inner engraved arch line */
      ctx.strokeStyle = 'rgba(122,85,20,.4)'; ctx.lineWidth = 1.4;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(12, 12, W - 24, H - 24, [W * .42, W * .42, 18, 18]);
      else ctx.rect(12, 12, W - 24, H - 24);
      ctx.stroke();
      ctx.restore();
      if (lotusImg) {
        ctx.save(); ctx.globalAlpha = .14;
        var lw = W * .54, lh = lw * lotusImg.naturalHeight / Math.max(1, lotusImg.naturalWidth);
        ctx.drawImage(lotusImg, (W - lw) / 2, (H - lh) / 2 - 34, lw, lh);
        ctx.restore();
      }
      for (var i = 0; i < 800; i++) {
        ctx.fillStyle = Math.random() < .5 ? 'rgba(255,248,220,.15)' : 'rgba(124,90,20,.13)';
        ctx.fillRect(Math.random() * W, Math.random() * H, 1.5, 1.5);
      }
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(62,40,4,.95)';
      ctx.font = '700 19px Cinzel, serif';
      ctx.fillText('✦  SCRATCH OR TAP  ✦', W / 2, H / 2 + 26);
      ctx.font = 'italic 700 18px "Cormorant Garamond", serif';
      ctx.fillStyle = 'rgba(62,40,4,.92)';
      ctx.fillText('The dates are hidden beneath the gold', W / 2, H / 2 + 50);
      /* little finger-arc cue above the words */
      ctx.save();
      ctx.strokeStyle = 'rgba(84,58,8,.55)'; ctx.lineWidth = 2; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(W / 2, H / 2 - 18, 17, Math.PI * .15, Math.PI * .95); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(W / 2 + 15, H / 2 - 24); ctx.lineTo(W / 2 + 21, H / 2 - 13); ctx.lineTo(W / 2 + 9, H / 2 - 12);
      ctx.stroke(); ctx.restore();
    }
    /* gold grains, capped + short-lived */
    var gCan = document.getElementById('grains');
    var gtx = gCan ? gCan.getContext('2d') : null;
    var grains = [], grainRun = false, lastG = 0, lastSpawn = 0;
    var GOLD = ['#F6E7B4', '#EAD28C', '#D7BD82', '#FFF8DC'];
    function spawnGrains(x, y) {
      if (!gtx || reduced) return;
      var now = Date.now();
      if (now - lastSpawn < 55 || grains.length > 80) return;
      lastSpawn = now;
      for (var i = 0; i < 3; i++) grains.push({
        x: (x + Math.random() * 30 - 15) * dpr, y: (y + Math.random() * 30 - 15) * dpr,
        vx: (Math.random() * 26 - 13) * dpr, vy: (-Math.random() * 18 - 3) * dpr,
        r: (Math.random() * 1.5 + .7) * dpr, a: 1,
        c: GOLD[(Math.random() * GOLD.length) | 0]
      });
      if (!grainRun) { grainRun = true; lastG = 0; requestAnimationFrame(grainTick); }
    }
    function grainTick(ts) {
      if (!gtx) { grainRun = false; return; }
      var dt = Math.min(.04, lastG ? (ts - lastG) / 1000 : .016); lastG = ts;
      gtx.clearRect(0, 0, gCan.width, gCan.height);
      grains = grains.filter(function (gr) { return gr.a > .03; });
      for (var i = 0; i < grains.length; i++) {
        var gr = grains[i];
        gr.vy += 140 * gr.r * dt; gr.x += gr.vx * dt; gr.y += gr.vy * dt; gr.a -= dt * .6;
        gtx.globalAlpha = Math.max(0, gr.a); gtx.fillStyle = gr.c;
        gtx.beginPath(); gtx.arc(gr.x, gr.y, gr.r, 0, 7); gtx.fill();
      }
      gtx.globalAlpha = 1;
      if (grains.length) requestAnimationFrame(grainTick);
      else { grainRun = false; gtx.clearRect(0, 0, gCan.width, gCan.height); }
    }
    function build() {
      if (built || done) return;
      var r = canvas.getBoundingClientRect();
      if (r.width < 40) return;
      built = true;
      W = r.width; H = r.height;
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (gCan) { gCan.width = canvas.width; gCan.height = canvas.height; }
      cells = new Uint8Array(COLS * ROWS); hit = 0;
      makeBrush();
      paintFoil(null, null);
      var tex = new Image(), lot = new Image(), texOk = null, lotOk = null;
      function maybeRepaint() { if (!scratched && !done && (texOk || lotOk)) paintFoil(texOk, lotOk); }
      tex.onload = function () { texOk = tex; maybeRepaint(); };
      tex.src = 'assets/foil-texture.webp';
      lot.onload = function () { lotOk = lot; maybeRepaint(); };
      lot.src = 'assets/lotus.webp';
      if (reduced) complete();
    }
    var progQueued = false;
    function stamp(x, y) {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.drawImage(brush, x - brushR, y - brushR, brushR * 2, brushR * 2);
      ctx.globalCompositeOperation = 'source-over';
      var gx0 = Math.max(0, Math.floor((x - brushR * .8) / W * COLS));
      var gx1 = Math.min(COLS - 1, Math.floor((x + brushR * .8) / W * COLS));
      var gy0 = Math.max(0, Math.floor((y - brushR * .8) / H * ROWS));
      var gy1 = Math.min(ROWS - 1, Math.floor((y + brushR * .8) / H * ROWS));
      for (var gy = gy0; gy <= gy1; gy++) for (var gx = gx0; gx <= gx1; gx++) {
        var k = gy * COLS + gx;
        if (!cells[k]) { cells[k] = 1; hit++; }
      }
      scratched = true;
      spawnGrains(x, y);
      if (!progQueued) {
        progQueued = true;
        requestAnimationFrame(function () {
          progQueued = false;
          plaque.style.setProperty('--sp', Math.min(1, hit / (COLS * ROWS) / .30).toFixed(3));
        });
      }
      if (hit / (COLS * ROWS) >= .30) complete();
    }
    function stampLine(x0, y0, x1, y1) {
      var dx = x1 - x0, dy = y1 - y0, dist = Math.hypot(dx, dy);
      var n = Math.max(1, Math.floor(dist / 6));
      for (var i = 1; i <= n; i++) stamp(x0 + dx * i / n, y0 + dy * i / n);
    }
    /* pointer flow with direction-lock */
    var mode = null, downT = 0, startP = null, lastP = null, buffered = [], velY = 0, lastT = 0, lastVibe = 0, startC = null, lastC = null;
    function pos(e) {
      var b = canvas.getBoundingClientRect();
      return { x: e.clientX - b.left, y: e.clientY - b.top };
    }
    canvas.addEventListener('pointerdown', function (e) {
      if (done) return;
      build(); if (!built) return;
      e.preventDefault(); try{canvas.setPointerCapture(e.pointerId);}catch(err){}
      startP = lastP = pos(e); downT = performance.now(); startC = lastC = {x:e.clientX,y:e.clientY}; buffered = [startP];
      mode = 'scratch'; document.body.classList.add('scratching');
      velY = 0; lastT = performance.now();
      stamp(startP.x, startP.y);
    });
    canvas.addEventListener('pointermove', function (e) {
      if (!startP || done) return; e.preventDefault();
      var pts = (e.getCoalescedEvents && e.getCoalescedEvents().length) ? e.getCoalescedEvents() : [e];
      for (var i = 0; i < pts.length; i++) {
        var p = pos(pts[i]);
        if (mode === 'scratch') {
          stampLine(lastP.x, lastP.y, p.x, p.y);
          var t2 = Date.now();
          if (navigator.vibrate && t2 - lastVibe > 110) { try { navigator.vibrate(5); } catch (err) {} lastVibe = t2; }
        }
        lastP = p; lastC = {x:pts[i].clientX,y:pts[i].clientY};
      }
    });
    function endPointer(e) {
      /* corr32 tap-to-reveal: short tap with little movement reveals dates */
      if (startP && startC && e && !done && performance.now() - downT < 450 &&
          Math.hypot(e.clientX - startC.x, e.clientY - startC.y) < 14) { complete(); }
      else if (mode === null && startP && !done) stamp(startP.x, startP.y);
      document.body.classList.remove('scratching'); mode = null; startP = lastP = null; startC = lastC = null; buffered = [];
    }
    canvas.addEventListener('touchmove', function(e){ if(startP && !done) e.preventDefault(); }, {passive:false});
    canvas.addEventListener('pointerup', endPointer);
    canvas.addEventListener('pointercancel', endPointer);
    var rzT = null;
    window.addEventListener('resize', function () {
      clearTimeout(rzT);
      rzT = setTimeout(function () { if (!scratched && !done) { built = false; build(); } }, 250);
    });
    if ('IntersectionObserver' in window) {
      var sio = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { build(); sio.disconnect(); } });
      }, { rootMargin: '60% 0px 60% 0px' });
      sio.observe(plaque);
    } else build();
    var _st = setInterval(function () {
      if (document.body.classList.contains('entered')) { build(); clearInterval(_st); }
    }, 400);
    setTimeout(function () { clearInterval(_st); }, 20000);
  })();

  /* ── V22 · THE PROCESSION PASS — the frieze hangs still until
     the guest summons it. One tap: the panorama pans slowly
     across the frame (a single transform transition, 10s) and
     rests at the far side; the next tap sends it back. ── */
  (function frieze() {
    var btn = document.getElementById('frieze-btn');
    var hint = document.getElementById('frieze-hint');
    if (!btn) return;
    btn.addEventListener('click', function () {
      if (reduced) return;   /* stillness is the reduced-motion reading */
      var passed = btn.classList.toggle('passed');
      if (navigator.vibrate) navigator.vibrate(6);
      if (hint) hint.textContent = passed
        ? 'Tap again — it returns'
        : 'Tap the frame — the procession passes';
    });
  })();

  /* ── V22 · STIR THE POND — the lotus pond wakes at the
     guest's touch, not on its own: the fountain runs, ripples
     spread, the lotuses open, and the hint withdraws. ── */
  (function pond() {
    var pondEl = document.getElementById('pond');
    var hint = document.getElementById('pond-hint');
    if (!pondEl) return;
    pondEl.addEventListener('click', function () {
      if (pondEl.classList.contains('bloom')) return;
      pondEl.classList.add('bloom');
      if (hint) hint.classList.add('done');
      if (navigator.vibrate) navigator.vibrate(6);
    });
  })();

  /* ── tap-to-light diyas — each tap flares one flame and it
     stays lit; the mandap's glow (the --lit fraction driving
     .pheras-glow) brightens with every flame, until all seven
     burn and the night is fully lit for the pheras ── */
  (function diyas() {
    var row = document.getElementById('diya-row');
    var sec = document.getElementById('pheras');
    var hint = document.getElementById('diya-hint');
    if (!row || !sec) return;
    var taps = Array.prototype.slice.call(row.querySelectorAll('.diya-tap'));
    var lit = 0;
    taps.forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (btn.classList.contains('lit')) return;
        btn.classList.add('lit');
        lit++;
        sec.style.setProperty('--lit', (lit / taps.length).toFixed(3));
        if (hint) {
          if (lit === taps.length) hint.textContent = 'The mandap glows for Manuj & Angel';
          else if (lit === 1) hint.textContent = 'The first flame is lit — six to go';
          else hint.textContent = lit + ' flames lit — ' + (taps.length - lit) + ' to go';
        }
        if (navigator.vibrate) navigator.vibrate(8);
      });
    });
  })();

  /* ── Phool Varsha — the guest showers the couple with
     marigolds. One pre-rendered film, played once per tap; while
     it plays it holds the page's single decoder (manageAll
     yields). Reduced motion: no film loads — the settled frame
     is shown and the blessing line appears. ── */
  (function bless() {
    var btn = document.getElementById('bless-btn');
    var done = document.getElementById('bless-done');
    if (!btn || !blessVideo) return;
    if (reduced) {
      /* posters are manager-lazy in the motion path; here the
         framed films show their stills directly */
      if (routeVideo && routeVideo.dataset.poster) routeVideo.poster = routeVideo.dataset.poster;
      blessVideo.poster = 'assets/bless-settled.webp';
    }
    function complete() {
      blessActive = false;
      if (done) { done.classList.add('shown'); done.setAttribute('aria-hidden','false'); }
      btn.textContent = 'Shower Again';
      manageAll();
    }
    blessVideo.addEventListener('ended', complete);
    blessVideo.addEventListener('error', function () { if (blessActive) complete(); }, true);
    btn.addEventListener('click', function () {
      if (navigator.vibrate) navigator.vibrate(8);
      if (reduced) { if (done) { done.classList.add('shown'); done.setAttribute('aria-hidden','false'); } btn.textContent = 'Shower Again'; return; }
      if (done) { done.classList.remove('shown'); done.setAttribute('aria-hidden','true'); }
      ensureSrc(blessVideo);
      try { blessVideo.currentTime = 0; } catch (e) {}
      blessActive = true;
      manageAll();
      var p = blessVideo.play();
      if (p && p.catch) p.catch(function () { complete(); });
      /* failsafe: if 'ended' is ever lost, the beat still resolves */
      setTimeout(function () { if (blessActive && blessVideo.ended !== false) complete(); }, 9000);
    });
  })();

  /* ── V22 · PRESS THE SEAL — the colophon's act. The guest
     presses and holds the M&A seal for 1.1s (the ring fills
     with the press, in step with the CSS transition); the seal
     stamps and the families' closing line is impressed beneath
     it. An early release lets the ring drain. Reduced motion:
     a plain tap seals. Keyboard: Enter/Space hold via keydown. ── */
  (function sealPress() {
    var btn = document.getElementById('sealpress-btn');
    var hint = document.getElementById('sealpress-hint');
    var line = document.getElementById('sealpress-line');
    if (!btn) return;
    var HOLD = 1100, timer = null, sealed = false;
    function seal() {
      if (sealed) return;
      sealed = true;
      btn.classList.remove('pressing');
      btn.classList.add('sealed');
      if (line) { line.classList.add('shown'); line.setAttribute('aria-hidden','false'); }
      if (hint) hint.classList.add('done');
      if (navigator.vibrate) navigator.vibrate([10, 40, 14]);
    }
    function begin(e) {
      if (sealed) return;
      if (e && e.type === 'keydown' && e.repeat) return;
      btn.classList.add('pressing');
      if (reduced) { seal(); return; }
      timer = setTimeout(seal, HOLD);
    }
    function release() {
      if (sealed) return;
      btn.classList.remove('pressing');
      if (timer) { clearTimeout(timer); timer = null; }
    }
    btn.addEventListener('pointerdown', begin);
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (t) {
      btn.addEventListener(t, release);
    });
    btn.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); begin(e); }
    });
    btn.addEventListener('keyup', function (e) {
      if (e.key === 'Enter' || e.key === ' ') release();
    });
    /* a click without a hold must not leave the ring half-full */
    btn.addEventListener('click', function (e) { e.preventDefault(); });
  })();

  /* ── countdown — LAST section — to 25 Jan 2027, 7:00 PM IST ──
     Wedding data lives in ONE place (directive §9): EVENTS below
     mirrors the verified facts used by the hero, the calendar
     links, the directions links and the WhatsApp message. */
  var EVENTS = [
    { key: 'sangeet', name: 'Sangeet Ceremony', date: '2027-01-24', timeIST: '18:00' },
    { key: 'haldi',   name: 'Haldi Ceremony',   date: '2027-01-25', timeIST: '10:30' },
    { key: 'pheras',  name: 'Wedding Ceremony', date: '2027-01-25', timeIST: '19:00' }
  ];
  var target = Date.UTC(2027, 0, 25, 13, 30, 0);   /* Pheras, 19:00 IST */
  var dEl = document.getElementById('cd-d'), hEl = document.getElementById('cd-h'),
      mEl = document.getElementById('cd-m'), sEl = document.getElementById('cd-s');
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  var cdTimer = null;
  function tick() {
    var diff = target - Date.now();
    if (diff <= 0) {
      /* the day has arrived: say so, gracefully — the zeros are a
         state, never a frozen lie presented as a live countdown */
      dEl.textContent = '00'; hEl.textContent = '00';
      mEl.textContent = '00'; sEl.textContent = '00';
      var passed = document.getElementById('cd-passed');
      if (passed) passed.hidden = false;
      var cdDate = document.getElementById('cd-date');
      if (cdDate) cdDate.textContent = '25 January 2027 · Lohagarh Fort Resort, Kukas, Jaipur';
      if (cdTimer) clearInterval(cdTimer);
      return;
    }
    var d = Math.floor(diff / 86400000),
        h = Math.floor(diff / 3600000) % 24,
        m = Math.floor(diff / 60000) % 60,
        s = Math.floor(diff / 1000) % 60;
    dEl.textContent = pad(d); hEl.textContent = pad(h);
    mEl.textContent = pad(m); sEl.textContent = pad(s);
  }
  tick();
  cdTimer = setInterval(tick, 1000);


  /* ── V23 · THE GUEST'S LEAF — the guest inscribes the folio.
     Typeset live onto the ivory leaf; "Keep This Leaf" renders
     that leaf to a PNG on one canvas, only at the tap. Nothing
     is sent or recorded. No decoder, no loop, no scroll work. ── */
  (function guestLeaf() {
    var lineIn = document.getElementById('leaf-line');
    var nameIn = document.getElementById('leaf-name');
    var blessing = document.getElementById('leaf-blessing');
    var sign = document.getElementById('leaf-sign');
    var form = document.getElementById('leaf-form');
    if (!lineIn || !nameIn || !blessing || !sign || !form) return;
    var DEFAULT_LINE = 'Wishing you a lifetime of laughter, love and royal beginnings.';
    function sync() {
      blessing.textContent = lineIn.value.trim() || DEFAULT_LINE;
      sign.textContent = nameIn.value.trim() || 'With love';
    }
    lineIn.addEventListener('input', sync);
    nameIn.addEventListener('input', sync);
    function wrap(ctx, text, maxW) {
      var words = text.split(/\s+/), lines = [], cur = '';
      words.forEach(function (w) {
        var t = cur ? cur + ' ' + w : w;
        if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; }
        else cur = t;
      });
      if (cur) lines.push(cur);
      return lines;
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      sync();
      var draw = function () {
        var W = 1080, H = 1350, c = document.createElement('canvas');
        c.width = W; c.height = H;
        var x = c.getContext('2d');
        x.fillStyle = '#062B26'; x.fillRect(0, 0, W, H);
        x.fillStyle = '#FFFDF8'; x.fillRect(54, 54, W - 108, H - 108);
        x.strokeStyle = 'rgba(168,138,83,.8)'; x.lineWidth = 2;
        x.strokeRect(84, 84, W - 168, H - 168);
        x.strokeStyle = 'rgba(168,138,83,.45)'; x.lineWidth = 1;
        x.strokeRect(98, 98, W - 196, H - 196);
        x.textAlign = 'center';
        x.fillStyle = '#A88A53';
        x.font = '600 30px Cinzel, serif';
        x.fillText('F O R   M A N U J   &   A N G E L', W / 2, 230);
        x.fillStyle = '#123B31';
        x.font = 'italic 500 52px "Cormorant Garamond", Georgia, serif';
        var lines = wrap(x, blessing.textContent, W - 320);
        var y = 420;
        lines.forEach(function (l) { x.fillText(l, W / 2, y); y += 76; });
        y += 40;
        x.strokeStyle = 'rgba(168,138,83,.7)';
        x.beginPath(); x.moveTo(W / 2 - 130, y); x.lineTo(W / 2 - 24, y);
        x.moveTo(W / 2 + 24, y); x.lineTo(W / 2 + 130, y); x.stroke();
        x.fillStyle = '#A88A53'; x.font = '24px Georgia, serif';
        x.fillText('◆', W / 2, y + 8);
        x.fillStyle = '#073B32';
        x.font = '92px "Great Vibes", cursive';
        x.fillText(sign.textContent, W / 2, y + 150, W - 280);
        /* the M&A seal, impressed at the foot */
        var sy = H - 300;
        x.strokeStyle = '#A88A53'; x.lineWidth = 2;
        x.beginPath(); x.arc(W / 2, sy, 74, 0, Math.PI * 2); x.stroke();
        x.lineWidth = 1;
        x.beginPath(); x.arc(W / 2, sy, 64, 0, Math.PI * 2); x.stroke();
        x.fillStyle = '#062B26'; x.font = '600 40px Cinzel, serif';
        x.fillText('M&A', W / 2, sy + 14);
        x.fillStyle = '#77602F'; x.font = '500 25px Jost, sans-serif';
        x.fillText('24 – 25 JANUARY 2027 · LOHAGARH FORT RESORT, JAIPUR', W / 2, H - 150, W - 260);
        c.toBlob(function (blob) {
          if (!blob) return;
          var file = null;
          try { file = new File([blob], 'manuj-angel-guest-leaf.png', { type: 'image/png' }); } catch (err) {}
          if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
            navigator.share({ files: [file], title: 'Manuj & Angel — The Guest’s Leaf' }).catch(function () {});
          } else {
            var a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = 'manuj-angel-guest-leaf.png';
            document.body.appendChild(a); a.click(); a.remove();
            setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
          }
        }, 'image/png');
      };
      if (document.fonts && document.fonts.load) {
        Promise.all([
          document.fonts.load('600 30px Cinzel'),
          document.fonts.load('italic 500 52px "Cormorant Garamond"'),
          document.fonts.load('92px "Great Vibes"'),
          document.fonts.load('500 25px Jost')
        ]).then(draw).catch(draw);
      } else draw();
    });
  })();

  /* ── relive the opening ── */
  document.getElementById('relive').addEventListener('click', function () {
    window.scrollTo(0, 0);
    location.reload();
  });
})();


/* MUSICFIX1 — Isha & Garvitisha music: play on first tap, retry every gesture until playing, direct volume (no fade that can stall at 0) */
(function(){var a=document.getElementById('bg-music'),b=document.getElementById('music-toggle'),userPaused=false;
function sync(){if(!b||!a)return;var playing=!a.paused&&!a.ended;b.classList.toggle('muted',!playing);b.setAttribute('aria-label',playing?'Mute music':'Play music');}
function start(){if(!a||userPaused||!a.paused)return;a.muted=false;a.volume=0.9;var pr=a.play();if(pr&&pr.catch)pr.catch(function(){});sync();}
['pointerdown','touchend','click','keydown'].forEach(function(t){document.addEventListener(t,start,true);});
if(a){a.addEventListener('playing',sync);a.addEventListener('pause',sync);}
if(b)b.addEventListener('click',function(e){e.stopPropagation();e.preventDefault();if(!a)return;if(a.paused){userPaused=false;start();}else{userPaused=true;a.pause();sync();}});
sync();})();


/* SCROLLFIX failsafe: never leave page locked after entry */
(function(){var n=0;var iv=setInterval(function(){n++;var e=document.getElementById('entry');if(document.body.classList.contains('entered')||!e||n>40){document.body.classList.remove('locked');document.documentElement.classList.remove('locked');if(n>40||!e)clearInterval(iv);}},500);})();

/* corr31 adaptive entry: HQ default, slow network light */
(function(){var v=document.getElementById('wake-film');if(!v||v.getAttribute('src'))return;var c=navigator.connection||{};var slow=c.saveData||/(^|-)2g$/.test(c.effectiveType||'')||(c.downlink&&c.downlink<1.2);v.src=slow?v.dataset.light:v.dataset.hq;v.preload='auto';try{v.load();}catch(e){}})();
