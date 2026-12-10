/* The Royal Gateway — Redesign V25 · THE LIVING BACKGROUND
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
  var entry = document.getElementById('entry');

  var music=document.getElementById('music'),musicBtn=document.getElementById('music-btn');
  var musicStarted=false,musicMuted=false,musicFade=null,MUSIC_LEVEL=0.55;
  function musicFadeTo(target,ms,done){
    if(!music)return;
    if(musicFade)cancelAnimationFrame(musicFade);
    var from=music.volume,t0=performance.now();
    (function step(now){
      var p=Math.min(1,(now-t0)/ms);
      music.volume=from+(target-from)*(p*p*(3-2*p));
      if(p<1)musicFade=requestAnimationFrame(step);else if(done)done();
    })(t0);
  }
  function musicReflect(){
    if(!musicBtn)return;
    musicBtn.classList.toggle('muted',musicMuted||!musicStarted);
    musicBtn.setAttribute('aria-pressed',musicMuted?'true':'false');
    musicBtn.setAttribute('aria-label',!musicStarted?'Play the music':(musicMuted?'Unmute the music':'Mute the music'));
  }
  function startMusic(){
    if(!music||musicStarted)return;
    musicStarted=true;music.volume=0;
    var p=music.play();
    if(p&&p.catch)p.catch(function(){musicStarted=false;musicReflect();});
    musicFadeTo(MUSIC_LEVEL,2600);
    if(musicBtn)musicBtn.classList.add('show');
    musicReflect();
  }
  if(musicBtn)musicBtn.addEventListener('click',function(e){
    e.stopPropagation();
    if(!musicStarted){startMusic();return;}
    musicMuted=!musicMuted;
    if(musicMuted)musicFadeTo(0,450,function(){if(musicMuted)music.pause();});
    else{var p=music.play();if(p&&p.catch)p.catch(function(){});musicFadeTo(MUSIC_LEVEL,700);}
    musicReflect();
  });
  var musicShowWatch=setInterval(function(){
    if(document.body.classList.contains('entered')){
      if(musicBtn)musicBtn.classList.add('show');
      musicReflect();clearInterval(musicShowWatch);
    }
  },400);
  document.addEventListener('visibilitychange',function(){
    if(!music||!musicStarted||musicMuted)return;
    if(document.hidden)music.pause();
    else{var p=music.play();if(p&&p.catch)p.catch(function(){});}
  });
  musicReflect();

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
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
  }
  /* V25: the living paintings are 900x1600 now; VP9 WebM
     carries them at roughly two-thirds the H.264 weight, so
     capable phones fetch the lighter file. Same film, same
     decoder — only the container changes. */
  var canWebm = false;
  try { canWebm = !!document.createElement('video').canPlayType('video/webm; codecs="vp9"'); } catch (e) {}
  function ensureSrc(v) {
    if (!v || v.getAttribute('src')) return;
    var src = (canWebm && v.dataset.webm) ? v.dataset.webm : v.dataset.src;
    if (src) v.src = src;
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
      });
      manageAll();
    }, { threshold: [0, 0.1, 0.25, 0.4, 0.55, 0.7, 0.85, 1] });
    sceneVideos.forEach(function (v) { vio.observe(v); });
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
  var threadBead = document.getElementById('thread-bead');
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
      /* cinematic depth: the living painting drifts against
         the words — transform only, visible plates only */
      if (!reduced) {
        var vh = window.innerHeight;
        document.querySelectorAll('.section.in-view .scene-video').forEach(function (v) {
          var r = v.parentElement.getBoundingClientRect();
          var prog = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
          v.style.transform = 'scale(1.07) translateY(' + ((prog - 0.5) * -26).toFixed(1) + 'px)';
        });
      }
      if (threadBead) threadBead.style.transform =
        'translateY(' + (p * window.innerHeight).toFixed(1) + 'px) rotate(45deg)';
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
    try { wakeFilm.load(); } catch (e) {}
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
    document.body.classList.add('entered');
    manageAll();
    stopEntryFilms();
    setTimeout(function () { if (entry.parentNode) entry.parentNode.removeChild(entry); }, 1100);
  }
  function removeEntry() {
    timers.forEach(clearTimeout);
    document.body.classList.remove('locked');
    document.documentElement.classList.remove('locked');
    document.body.classList.add('entered');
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
    later(2400, veilFinish);
  }
  function ignite(x, y) {
    if (started || finished || !ready) return;
    started = true;
    if (!reduced) startMusic();
    entry.classList.add('opened');
    if (navigator.vibrate) navigator.vibrate(10);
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
    if (wakeFilm) {
      wakeFilm.style.transition = 'none';
      wakeFilm.style.clipPath = 'circle(0px at ' + x + 'px ' + y + 'px)';
      wakeFilm.style.webkitClipPath = 'circle(0px at ' + x + 'px ' + y + 'px)';
      void wakeFilm.offsetWidth;
      wakeFilm.style.transition = '';
      wakeFilm.style.clipPath = 'circle(142vmax at ' + x + 'px ' + y + 'px)';
      wakeFilm.style.webkitClipPath = 'circle(142vmax at ' + x + 'px ' + y + 'px)';
    }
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
    later(300, function () {
      if (finished) return;
      if (wakeFilm) {
        var p = wakeFilm.play();
        if (p && p.catch) p.catch(function () { later(700, arrivalHandoff); });
      } else {
        later(700, arrivalHandoff);
      }
    });
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { iris.classList.add('open'); });
    });
    later(9800, arrivalHandoff);   /* timer failsafe if 'ended' is ever lost */
    later(16000, finish);          /* watchdog: never stalls */
  }
  if (wakeFilm) {
    wakeFilm.addEventListener('ended', arrivalHandoff);
    wakeFilm.addEventListener('error', function () { if (started) later(500, arrivalHandoff); }, true);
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
    setTimeout(function () { if (fontsDone) setReady(); }, 1600);
    setTimeout(setReady, 2500);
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
    if (!started) document.getElementById('skip').classList.add('show');
  }, 2000);
  document.getElementById('skip').addEventListener('click', function (e) {
    e.stopPropagation();
    if (!started) started = true;
    if (!reduced) startMusic();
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

  /* ── scratch to unveil the dates ──
     An oval of gold foil over the dates. A soft round brush erases
     it; coverage is tracked on a coarse grid over the oval, and at
     45% the reveal completes itself — the foil fades and the dates
     glow in. A tap button and Enter/Space do the same for anyone
     who cannot scratch. A reveal, never a gate: the invitation
     below is never locked behind it. */
  (function scratch() {
    var plaque = document.getElementById('scratch-plaque');
    var canvas = document.getElementById('foil');
    var tapBtn = document.getElementById('scratch-tap');
    if (!plaque || !canvas) return;
    var done = false, built = false, scratched = false;
    function complete() {
      if (done) return;
      done = true;
      plaque.classList.add('done');   /* the petal curtain sweeps aside (CSS) */
    }
    tapBtn.addEventListener('click', complete);
    canvas.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); complete(); }
    });
    function build() {
      if (built || done) return;
      built = true;
      var r = plaque.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(r.width * dpr);
      canvas.height = Math.round(r.height * dpr);
      var ctx = canvas.getContext('2d');
      ctx.scale(dpr, dpr);
      var W = r.width, H = r.height;
      /* the foil is painted from a real crumpled-gold texture
         (../preview-v32/assets/foil-texture.webp) under a whisper of gradient
         for tonal unity; until the texture lands — or if it
         fails — the gradient alone carries the foil, and the
         texture repaints only while the foil is unscratched */
      var texImg = new Image(), texReady = false;
      var lotusImg = new Image(), lotusReady = false;
      function paintFoil() {
        ctx.globalCompositeOperation = 'source-over';
        if (texReady) {
          var tw = texImg.naturalWidth, th = texImg.naturalHeight;
          var sc = Math.max(W / tw, H / th);
          ctx.drawImage(texImg, (W - tw * sc) / 2, (H - th * sc) / 2, tw * sc, th * sc);
          ctx.fillStyle = 'rgba(216,182,102,.16)';
          ctx.fillRect(0, 0, W, H);
        } else {
          var g = ctx.createLinearGradient(0, 0, W, H);
          g.addColorStop(0, '#B08D4F'); g.addColorStop(.32, '#EAD28C');
          g.addColorStop(.52, '#F6E7B4'); g.addColorStop(.74, '#D7BD82');
          g.addColorStop(1, '#B3892E');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, W, H);
        }
        /* hammered-gold blotches — the foil is beaten metal,
           not a flat gradient */
        for (var b = 0; b < 34; b++) {
          var bx = Math.random() * W, by = Math.random() * H, br = 14 + Math.random() * 42;
          var bg = ctx.createRadialGradient(bx, by, 0, bx, by, br);
          bg.addColorStop(0, Math.random() < .5 ? 'rgba(255,246,214,.13)' : 'rgba(110,76,16,.12)');
          bg.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = bg;
          ctx.beginPath(); ctx.arc(bx, by, br, 0, 7); ctx.fill();
        }
        /* a lotus watermark pressed into the gold */
        if (lotusReady) {
          ctx.save();
          ctx.globalAlpha = 0.15;
          var lw = W * 0.52, lh = lw * (lotusImg.naturalHeight / Math.max(1, lotusImg.naturalWidth));
          ctx.drawImage(lotusImg, (W - lw) / 2, (H - lh) / 2, lw, lh);
          ctx.restore();
        }
        /* foil speckle — a few thousand quiet grains */
        for (var i = 0; i < 2600; i++) {
          ctx.fillStyle = Math.random() < .5 ? 'rgba(255,248,220,.16)' : 'rgba(124,90,20,.14)';
          ctx.fillRect(Math.random() * W, Math.random() * H, 1.6, 1.6);
        }
        ctx.fillStyle = 'rgba(87,58,10,.55)';
        ctx.font = '600 13px Cinzel, serif';
        ctx.textAlign = 'center';
        ctx.fillText('✦  ✦  ✦', W / 2, H / 2 + 5);
      }
      texImg.onload = function () { texReady = true; if (!scratched && !done) paintFoil(); };
      texImg.src = '../preview-v32/assets/foil-texture.webp';
      lotusImg.onload = function () { lotusReady = true; if (!scratched && !done) paintFoil(); };
      lotusImg.src = '../preview-v32/assets/lotus.webp';
      paintFoil();
      /* sand grains: as the brush lifts the foil, grains of it
         shake loose on the layer above, coloured from the foil
         itself — capped, short-lived, and the loop sleeps
         whenever no grains are alive */
      var gCan = document.getElementById('grains');
      var gtx = gCan ? gCan.getContext('2d') : null;
      var grains = [], grainRun = false, lastG = 0, lastSpawn = 0;
      var GOLD = ['#F6E7B4', '#EAD28C', '#D7BD82', '#A88A53', '#FFF8DC'];
      if (gCan) { gCan.width = canvas.width; gCan.height = canvas.height; }
      function spawnGrains(x, y) {
        if (!gtx || reduced) return;
        var now = Date.now();
        if (now - lastSpawn < 40) return;
        lastSpawn = now;
        for (var i = 0; i < 4; i++) {
          if (grains.length > 140) break;
          grains.push({
            x: (x + (Math.random() * 36 - 18)) * dpr,
            y: (y + (Math.random() * 36 - 18)) * dpr,
            vx: (Math.random() * 30 - 15) * dpr,
            vy: (-Math.random() * 22 - 4) * dpr,
            r: (Math.random() * 1.7 + 0.7) * dpr,
            a: 1, c: GOLD[Math.floor(Math.random() * GOLD.length)]
          });
        }
        if (!grainRun) { grainRun = true; lastG = 0; requestAnimationFrame(grainTick); }
      }
      function grainTick(ts) {
        if (!gtx) { grainRun = false; return; }
        var dt = Math.min(0.05, lastG ? (ts - lastG) / 1000 : 0.016);
        lastG = ts;
        gtx.clearRect(0, 0, gCan.width, gCan.height);
        grains = grains.filter(function (gr) { return gr.a > 0.02; });
        grains.forEach(function (gr) {
          gr.vy += 150 * gr.r * dt; gr.x += gr.vx * dt; gr.y += gr.vy * dt; gr.a -= dt * 0.55;
          gtx.globalAlpha = Math.max(0, gr.a);
          gtx.fillStyle = gr.c;
          gtx.beginPath(); gtx.arc(gr.x, gr.y, gr.r, 0, 7); gtx.fill();
        });
        gtx.globalAlpha = 1;
        if (grains.length) requestAnimationFrame(grainTick);
        else { grainRun = false; gtx.clearRect(0, 0, gCan.width, gCan.height); }
      }
      if (reduced) { complete(); return; }
      /* coverage grid over the oval */
      var COLS = 26, ROWS = 30, cells = {}, total = 0, hit = 0;
      for (var gy = 0; gy < ROWS; gy++) for (var gx = 0; gx < COLS; gx++) {
        var nx = (gx + .5) / COLS - .5, ny = (gy + .5) / ROWS - .5;
        if (nx * nx + ny * ny <= .25) total++;
      }
      var drawing = false, lastVibe = 0, lastP = null;
      function stampLine(x0, y0, x1, y1) {
        var dx = x1 - x0, dy = y1 - y0, dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 8) { stamp(x1, y1); return; }
        var n = Math.floor(dist / 8);
        for (var i = 1; i <= n; i++) stamp(x0 + dx * i / n, y0 + dy * i / n);
      }
      function stamp(x, y) {
        var rad = Math.max(22, W * 0.085);
        var grad = ctx.createRadialGradient(x, y, 0, x, y, rad);
        grad.addColorStop(0, 'rgba(0,0,0,1)');
        grad.addColorStop(.7, 'rgba(0,0,0,.85)');
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.globalCompositeOperation = 'destination-out';
        ctx.fillStyle = grad;
        ctx.beginPath(); ctx.arc(x, y, rad, 0, 7); ctx.fill();
        ctx.globalCompositeOperation = 'source-over';
        var gx0 = Math.floor((x - rad) / W * COLS), gx1 = Math.floor((x + rad) / W * COLS);
        var gy0 = Math.floor((y - rad) / H * ROWS), gy1 = Math.floor((y + rad) / H * ROWS);
        for (var gy2 = Math.max(0, gy0); gy2 <= Math.min(ROWS - 1, gy1); gy2++)
          for (var gx2 = Math.max(0, gx0); gx2 <= Math.min(COLS - 1, gx1); gx2++) {
            var key = gx2 + ':' + gy2;
            if (!cells[key]) {
              var nx = (gx2 + .5) / COLS - .5, ny = (gy2 + .5) / ROWS - .5;
              if (nx * nx + ny * ny <= .25) { cells[key] = 1; hit++; }
            }
          }
        scratched = true;
        spawnGrains(x, y);
        if (total && hit / total >= 0.45) complete();
      }
      function pos(e) {
        var b = canvas.getBoundingClientRect();
        return { x: e.clientX - b.left, y: e.clientY - b.top };
      }
      canvas.addEventListener('pointerdown', function (e) {
        if (done) return;
        drawing = true;
        canvas.setPointerCapture(e.pointerId);
        var p = pos(e); lastP = p; stamp(p.x, p.y);
      });
      canvas.addEventListener('pointermove', function (e) {
        if (!drawing || done) return;
        var p = pos(e);
        if (lastP) stampLine(lastP.x, lastP.y, p.x, p.y); else stamp(p.x, p.y);
        lastP = p;
        var now = Date.now();
        if (navigator.vibrate && now - lastVibe > 90) { navigator.vibrate(6); lastVibe = now; }
      });
      ['pointerup', 'pointercancel'].forEach(function (t) {
        canvas.addEventListener(t, function () { drawing = false; lastP = null; });
      });
    }
    if ('IntersectionObserver' in window) {
      var sio = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { build(); sio.disconnect(); } });
      }, { rootMargin: '60% 0px 60% 0px' });
      sio.observe(plaque);
    } else { build(); }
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
      blessVideo.poster = '../preview-v32/assets/bless-settled.webp';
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
      if (!reduced) {
        for (var i = 0; i < 14; i++) {
          var petal = document.createElement('span');
          petal.className = 'seal-petal';
          var ang = (i / 14) * Math.PI * 2 + (i % 3) * 0.35;
          var dist = 74 + (i % 4) * 26;
          petal.style.setProperty('--dx', (Math.cos(ang) * dist).toFixed(0) + 'px');
          petal.style.setProperty('--dy', (Math.sin(ang) * dist * 0.72 + 64).toFixed(0) + 'px');
          petal.style.setProperty('--rot', ((i * 67) % 260 - 130) + 'deg');
          petal.style.animationDelay = (i % 5) * 45 + 'ms';
          btn.appendChild(petal);
          (function (el) { setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 3000); })(petal);
        }
      }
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


  /* ── V25 signature: TOUCH THE PAINTING — IT ANSWERS ──
     A tap or drag anywhere on the living background releases
     a bloom of marigold petals and a ripple of golden light
     at the fingertip. Passive listeners (scroll never
     blocked), capped particles, rAF only while alive,
     nothing under reduced motion or behind the entry. */
  (function () {
    if (reduced) return;
    var cv = document.getElementById('bloom');
    if (!cv || !cv.getContext) return;
    var ctx = cv.getContext('2d');
    var W = 0, H = 0, DPR = Math.min(2, window.devicePixelRatio || 1);
    function size() {
      W = window.innerWidth; H = window.innerHeight;
      cv.width = W * DPR; cv.height = H * DPR;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    }
    size();
    window.addEventListener('resize', size, { passive: true });
    var COL = ['#E8912D','#F2A93B','#D96C2C','#C94F6D','#F5E3B8','#E8B84B'];
    var parts = [], rings = [], raf = 0, last = 0;
    function spawn(x, y, n, power) {
      for (var i = 0; i < n && parts.length < 150; i++) {
        var a = Math.random() * Math.PI * 2, sp = (0.25 + Math.random() * 0.9) * power;
        parts.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 0.55,
          r: 3.5 + Math.random() * 6.5, rot: Math.random() * 6.28,
          vr: (Math.random() - 0.5) * 0.14, life: 1, decay: 0.006 + Math.random() * 0.008,
          c: COL[(Math.random() * COL.length) | 0], sway: Math.random() * 6.28 });
      }
      rings.push({ x: x, y: y, r: 6, life: 1 });
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
    }
    function tick(now) {
      var dt = Math.min(32, now - last) / 16.7; last = now;
      ctx.clearRect(0, 0, W, H);
      rings = rings.filter(function (g) { return g.life > 0; });
      rings.forEach(function (g) {
        g.r += 2.6 * dt; g.life -= 0.022 * dt;
        ctx.beginPath(); ctx.arc(g.x, g.y, g.r, 0, 6.283);
        ctx.strokeStyle = 'rgba(248,232,198,' + (0.55 * Math.max(0, g.life)).toFixed(3) + ')';
        ctx.lineWidth = 1.6; ctx.stroke();
        var grad = ctx.createRadialGradient(g.x, g.y, 0, g.x, g.y, g.r * 1.9);
        grad.addColorStop(0, 'rgba(242,201,110,' + (0.20 * Math.max(0, g.life)).toFixed(3) + ')');
        grad.addColorStop(1, 'rgba(242,201,110,0)');
        ctx.fillStyle = grad;
        ctx.beginPath(); ctx.arc(g.x, g.y, g.r * 1.9, 0, 6.283); ctx.fill();
      });
      parts = parts.filter(function (q) { return q.life > 0 && q.y < H + 30; });
      parts.forEach(function (q) {
        q.sway += 0.045 * dt;
        q.x += (q.vx + Math.sin(q.sway) * 0.55) * dt;
        q.y += q.vy * dt; q.vy += 0.016 * dt; q.vx *= 0.992;
        q.rot += q.vr * dt; q.life -= q.decay * dt;
        ctx.save(); ctx.translate(q.x, q.y); ctx.rotate(q.rot);
        ctx.globalAlpha = Math.max(0, Math.min(1, q.life)) * 0.92;
        ctx.fillStyle = q.c;
        ctx.beginPath(); ctx.ellipse(0, 0, q.r, q.r * 0.58, 0, 0, 6.283); ctx.fill();
        ctx.restore();
      });
      ctx.globalAlpha = 1;
      if (parts.length || rings.length) raf = requestAnimationFrame(tick);
      else { raf = 0; ctx.clearRect(0, 0, W, H); }
    }
    function allowed(e) {
      /* V27: the fort answers even at the sealed entry */
      if (!document.body.classList.contains('entered'))
        return !!(e.target.closest && e.target.closest('#entry'));
      var t = e.target;
      return !(t.closest && t.closest('button,a,input,textarea,select,label'));
    }
    var lastSpawn = 0;
    document.addEventListener('pointerdown', function (e) {
      if (allowed(e)) spawn(e.clientX, e.clientY, document.body.classList.contains('entered') ? 26 : 46, document.body.classList.contains('entered') ? 2.6 : 3.4);
    }, { passive: true });
    document.addEventListener('pointermove', function (e) {
      if (!e.isPrimary || e.pointerType === 'mouse' && !e.buttons) return;
      var now = performance.now();
      if (now - lastSpawn < 90) return;
      lastSpawn = now;
      if (allowed(e)) spawn(e.clientX, e.clientY, 5, 1.1);
    }, { passive: true });
  })();


  /* ── V27 · 3D INTERACTIVE, LUXURY-RESTRAINED ── framed plates
     tilt in true 3D toward the guest's finger (max 5deg), light
     sweeping the gold keyline; transform/opacity only, rAF-throttled,
     off under reduced motion. Depth serves the story, never a gimmick. */
  (function () {
    if (reduced) return;
    var els = document.querySelectorAll('.seated-plate,.couple-film,.arrival-frieze,.route-frame,.folio-card');
    els.forEach(function (el) {
      el.classList.add('tilt3d');
      var raf = 0;
      el.addEventListener('pointermove', function (e) {
        if (raf) return;
        raf = requestAnimationFrame(function () {
          raf = 0;
          var r = el.getBoundingClientRect();
          var px = (e.clientX - r.left) / r.width - 0.5;
          var py = (e.clientY - r.top) / r.height - 0.5;
          el.style.transform = 'perspective(900px) rotateY(' + (px * 7).toFixed(2) + 'deg) rotateX(' + (-py * 6).toFixed(2) + 'deg)';
          el.style.setProperty('--sheen-x', ((px + 0.5) * 100).toFixed(1) + '%');
        });
      }, { passive: true });
      el.addEventListener('pointerleave', function () { el.style.transform = ''; });
    });
  })();


  /* ── V28 · HOLD THE JHULA — blessings creative ── press & hold
     the seated couple: the swing deepens, phool varsha rains over
     Manuj & Angel, the blessing line glows gold. Release and it
     settles. Transform/opacity only; reduced motion = gentle glow. */
  (function () {
    var seated = document.querySelector('#blessings .seated');
    if (!seated) return;
    var hint = document.getElementById('jhula-hint');
    var layer = document.createElement('div');
    layer.className = 'blessing-rain'; layer.setAttribute('aria-hidden', 'true');
    seated.appendChild(layer);
    var COL = ['#E8912D','#F2A93B','#D96C2C','#C94F6D','#F5E3B8','#E8B84B'];
    var timer = 0, holding = false;
    function drop() {
      if (layer.childElementCount > 90) return;
      var p = document.createElement('i');
      var sz = 7 + Math.random() * 9;
      p.style.left = (4 + Math.random() * 92) + '%';
      p.style.width = sz + 'px'; p.style.height = (sz * 0.62) + 'px';
      p.style.background = COL[(Math.random() * COL.length) | 0];
      p.style.animationDuration = (1.6 + Math.random() * 1.4) + 's';
      p.style.setProperty('--drift', ((Math.random() - 0.5) * 90).toFixed(0) + 'px');
      p.style.setProperty('--spin', ((Math.random() - 0.5) * 540).toFixed(0) + 'deg');
      layer.appendChild(p);
      setTimeout(function () { p.remove(); }, 3200);
    }
    function start(e) {
      if (holding) return; holding = true;
      seated.classList.add('blessing-held');
      document.getElementById('blessings').classList.add('blessing-lit');
      if (hint) hint.textContent = 'Blessings are raining — hold a little longer';
      if (!reduced) { for (var i = 0; i < 14; i++) setTimeout(drop, i * 45); timer = setInterval(drop, 55); }
    }
    function stop() {
      holding = false;
      seated.classList.remove('blessing-held');
      document.getElementById('blessings').classList.remove('blessing-lit');
      if (hint) hint.textContent = 'Press & hold the jhula — let blessings rain';
      clearInterval(timer);
    }
    seated.addEventListener('pointerdown', start);
    ['pointerup','pointerleave','pointercancel'].forEach(function (ev) {
      seated.addEventListener(ev, stop);
    });
  })();


  /* ── V33 · SCROLL PARALLAX DEPTH ── each living painting drifts
     at 0.92x the words: foreground text, background world. rAF
     throttled, transform only, off under reduced motion. */
  (function () {
    if (reduced) return;
    var pins = Array.prototype.slice.call(document.querySelectorAll('.scene-pin'));
    var ticking = false;
    function update() {
      ticking = false;
      var vh = window.innerHeight;
      pins.forEach(function (pin) {
        var r = pin.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        var prog = (r.top + r.height / 2 - vh / 2) / vh; /* -0.5..0.5 */
        pin.style.transform = 'translate3d(0,' + (prog * -26).toFixed(1) + 'px,0) scale(1.04)';
      });
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  })();

  /* ── relive the opening ── */
  document.getElementById('relive').addEventListener('click', function () {
    window.scrollTo(0, 0);
    location.reload();
  });
})();
