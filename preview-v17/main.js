/* The Royal Gateway — Redesign V16 · THE ROYAL ARRIVAL
   The owner's master directive (ROYAL-ARRIVAL-MASTER-PROMPT.md)
   governs. One signature idea: the released golden ribbon becomes
   the ceremonial pathway that leads through the gateway into the
   celebration — entrance, story, events and finale are one thread.
   Colour architecture is exact: emerald #073B32, forest #062B26,
   near-black #031D19, ivory #F5F0E6, champagne #D7BD82, antique
   gold #A88A53, highlights #F8E8C6; the couple's photographs keep
   their natural colours. The entrance is an authored SVG silk
   ribbon (never a bow PNG, never a film): tension → knot loosens
   → loops relax one before the other → tails slide away → bands
   glide off → the embossed M&A seal is revealed → camera push →
   the ribbon traces the gateway as a golden pathway → doors open
   → the couple revelation → the hero. Exactly seven signature
   interactions exist on the page (ribbon release, golden pathway,
   scratch, procession, diya lighting, editorial photo reveals,
   finale recall); everything else was retired on purpose.
   Engineering carried from V15: native scroll + sticky pins, one
   scene film decoding at a time, lazy posters, reduced-motion
   honoured, watchdog + skip so the ceremony can never hang. */
(function () {
  'use strict';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var entry = document.getElementById('entry');

  /* ── scene film manager (V15): lazy src, and only ONE film
     decodes at a time — the most visible scene plays, every
     other film pauses. Two decoders running side by side was
     the scroll's heaviest load; now a seam hands the single
     decoder from the outgoing scene to the incoming one. ── */
  var sceneVideos = Array.prototype.slice.call(document.querySelectorAll('.scene-video'));
  var coupleVideo = document.getElementById('couple-video');
  if (coupleVideo) sceneVideos.push(coupleVideo);
  var ratios = new WeakMap();
  var activeVideo = null;
  function playSafe(v) {
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
  }
  function manageAll() {
    if (document.hidden) {
      sceneVideos.forEach(function (v) { v.pause(); });
      activeVideo = null;
      return;
    }
    /* no scene film decodes behind the sealed entry — the page
       wakes only once the guest has entered (payload + ceremony
       smoothness both depend on this) */
    var entered = document.body.classList.contains('entered');
    var best = null, bestR = 0.18;
    if (entered) {
      sceneVideos.forEach(function (v) {
        if (v === coupleVideo) return;
        var r = ratios.get(v) || 0;
        if (r > bestR) { bestR = r; best = v; }
      });
    }
    sceneVideos.forEach(function (v) { if (v !== best && v !== coupleVideo) v.pause(); });
    if (best) {
      if (!best.getAttribute('src') && best.dataset.src) best.src = best.dataset.src;
      if (best !== activeVideo || best.paused) playSafe(best);
    }
    activeVideo = best;
    /* the couple's own film is a centrepiece, not a scene: it
       plays whenever it is truly on screen, entry or no entry
       is irrelevant — it sits far below the fold */
    if (coupleVideo) {
      var cr = ratios.get(coupleVideo) || 0;
      if (entered && cr >= 0.3) {
        if (!coupleVideo.getAttribute('src') && coupleVideo.dataset.src) coupleVideo.src = coupleVideo.dataset.src;
        if (coupleVideo.paused) playSafe(coupleVideo);
      } else coupleVideo.pause();
    }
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
  /* reduced motion: posters stay, no film ever loads */

  /* ── true scene crossfade: the outgoing film stays on the fixed
     #xfade layer and dissolves over the incoming scene, so a seam is
     a fade, never a cut. One fade at a time; a fling restarts it with
     the latest outgoing scene. The couple's small framed film never
     crossfades — only the full-screen scene paintings do. ── */
  var xfade = document.getElementById('xfade');
  var currentScene = null, xfadeTimer = null;
  function crossfadeFrom(outgoing) {
    /* V15 retires the video crossfade: A/B measurement on the
       throttled rig put its second full-screen decoder at ~3
       points of dropped scroll frames (4.5% -> 1.6% without
       it). The seams keep the colour-bleed gradient that sits
       under every scene pin — a dissolve of light, not a cut. */
    return;
    if (reduced || !xfade || !outgoing) return;
    var src = outgoing.getAttribute('src') || outgoing.dataset.src;
    if (!src) return;
    if (xfadeTimer) clearTimeout(xfadeTimer);
    xfade.classList.remove('fading');
    if (xfade.getAttribute('src') !== src) xfade.setAttribute('src', src);
    try { xfade.currentTime = outgoing.currentTime || 0; } catch (e) {}
    xfade.style.opacity = '1';
    playSafe(xfade);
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
    }, 2000);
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

  /* ── entry ceremony — V17 · THE SEALED DOORS ──
     The Garvitisha-faithful cover, restored from the V11 base the
     owner accepted and rebuilt to the Royal Arrival tokens: a
     living painted gatehouse band (a real film loop — bougainvillea
     swaying on the parapet, petals drifting) above two grand
     emerald fort doors wrapped by ONE champagne satin band; our
     photographed silk bow on the band, the emerald M&A wax seal a
     button ON the knot, "Tap to Open" printed on the band's face.
     One tap: the seal lifts and slides away (3.2 s) → at +1.5 s
     the knot loosens, the left loop releases, the right loop
     follows, the tails glide out with the band to opposite sides
     → the doors slide apart onto the golden hall → the names
     settle → the ivory veil covers, swaps and lifts onto the
     hero. One motion at a time; skip + watchdog so the ceremony
     can never hang; reduced motion finishes at once. */
  var timers = [];
  var started = false, finished = false, ready = false;
  function later(ms, fn) { timers.push(setTimeout(fn, ms)); }
  function add(cls) { entry.classList.add(cls); }

  /* the living gatehouse band: a pre-rendered film loop of the
     fort's own gate painting — it plays only while the entry
     stands, and never under reduced motion (the poster carries
     the frame instead) */
  var gateFilm = document.getElementById('gate-film');
  function startGateFilm() {
    if (!gateFilm || reduced) return;
    if (!gateFilm.getAttribute('src') && gateFilm.dataset.src) gateFilm.src = gateFilm.dataset.src;
    playSafe(gateFilm);
  }
  function stopEntryFilms() {
    var av = document.getElementById('arch-video');
    if (av) av.pause();
    if (gateFilm) gateFilm.pause();
  }
  function startArchScene() {
    var av = document.getElementById('arch-video');
    if (!av || reduced) return;
    if (!av.getAttribute('src') && av.dataset.src) av.src = av.dataset.src;
    playSafe(av);
  }
  /* warm the hall scene while the guest is still reading the
     cover, so the doors never part onto black */
  function preloadArch() {
    var av = document.getElementById('arch-video');
    if (!av || reduced) return;
    if (!av.getAttribute('src') && av.dataset.src) { av.src = av.dataset.src; av.load(); }
  }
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
  function open() {
    if (started || finished || !ready) return;
    started = true;
    entry.classList.add('opened');
    if (reduced) { finish(); return; }
    /* the gatehouse painting goes still while the ritual runs —
       one motion at a time, and one less decoder on the ceremony;
       the hall film (warmed by preloadArch) starts only as the
       doors part, so the seal + untie beats carry no decoder */
    if (gateFilm) gateFilm.pause();
    add('s-seal');                                    /* beat 1: the seal leaves, 3.2 s */
    later(1500, function () { add('s-untie'); });     /* beat 2: knot loosens, loops release one then the other, band glides out */
    later(3900, function () { add('s-doors'); startArchScene(); });  /* the doors slide apart onto the hall */
    later(5000, function () { add('s-meet'); });      /* the names settle over the hall */
    later(6300, function () { add('s-title'); });     /* the date + venue settle */
    later(7500, veilFinish);                          /* beat 3: the ivory veil handoff */
    later(19000, finish);                             /* watchdog: never stalls */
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
  setTimeout(setReady, 6000);                         /* failsafe: never a dead seal */

  var sealBtn = document.getElementById('seal-btn');
  if (sealBtn) sealBtn.addEventListener('click', function (e) { e.stopPropagation(); open(); });
  entry.addEventListener('click', open);              /* a tap anywhere opens — the seal is the target */
  setTimeout(function () {
    if (!started) document.getElementById('skip').classList.add('show');
  }, 2000);
  document.getElementById('skip').addEventListener('click', function (e) {
    e.stopPropagation();
    if (!started) started = true;
    finish();
  });
  startGateFilm();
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
      /* V12: the foil is painted from a real crumpled-gold texture
         (assets/foil-texture.webp) under a whisper of the old
         gradient for tonal unity; until the texture lands — or if
         it fails — the gradient alone carries the foil, and the
         texture repaints only while the foil is still unscratched */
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
        /* V14: hammered-gold blotches — the foil is beaten metal,
           not a flat gradient */
        for (var b = 0; b < 34; b++) {
          var bx = Math.random() * W, by = Math.random() * H, br = 14 + Math.random() * 42;
          var bg = ctx.createRadialGradient(bx, by, 0, bx, by, br);
          bg.addColorStop(0, Math.random() < .5 ? 'rgba(255,246,214,.13)' : 'rgba(110,76,16,.12)');
          bg.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = bg;
          ctx.beginPath(); ctx.arc(bx, by, br, 0, 7); ctx.fill();
        }
        /* V14: a lotus watermark pressed into the gold */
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
      texImg.src = 'assets/foil-texture.webp';
      lotusImg.onload = function () { lotusReady = true; if (!scratched && !done) paintFoil(); };
      lotusImg.src = 'assets/lotus.webp';
      paintFoil();
      /* sand grains: as the brush lifts the foil, grains of it
         shake loose on the layer above, coloured from the foil
         itself (the reference's detail) — capped, short-lived,
         and the loop sleeps whenever no grains are alive */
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

  /* ── living beats: the baraat procession rides the scroll, the
     pheras flames grow as the night section approaches, and the
     lotus pond wakes when it arrives. (V16 retired the peacock
     and the doves — the anti-motif rule: no random animations.) ── */
  var procTrack = document.getElementById('proc-track');
  var baraatSec = document.getElementById('baraat');
  var pherasSec = document.getElementById('pheras');
  var scrollTick = false;
  function beatScroll() {
    if (scrollTick) return;
    scrollTick = true;
    requestAnimationFrame(function () {
      scrollTick = false;
      var vh = window.innerHeight;
      if (baraatSec) {
        var r = baraatSec.getBoundingClientRect();
        var p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - vh)));
        /* V15: the stage and its scene pin themselves now —
           position:sticky works since html scrolls natively.
           The driver only rides the procession across. */
        if (procTrack && !reduced) {
          procTrack.style.transform = 'translate3d(' + (21 - 125 * p).toFixed(2) + '%,0,0)';
        }
      }
      if (pherasSec) {
        var r2 = pherasSec.getBoundingClientRect();
        var p2 = Math.min(1, Math.max(0, (vh * 0.9 - r2.top) / Math.max(1, r2.height)));
        pherasSec.style.setProperty('--flame-s', (0.55 + 0.8 * p2).toFixed(3));
      }
    });
  }
  if (procTrack || pherasSec) {
    window.addEventListener('scroll', beatScroll, { passive: true });
    beatScroll();
  }
  function wakeBeat(el) {
    if (!el) return;
    if (el.id === 'pond') el.classList.add('bloom');
  }
  if ('IntersectionObserver' in window && !reduced) {
    var bio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { wakeBeat(e.target); bio.unobserve(e.target); }
      });
    }, { threshold: 0.3 });
    ['pond'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) bio.observe(el);
    });
  } else {
    ['pond'].forEach(function (id) {
      wakeBeat(document.getElementById(id));
    });
  }

  /* ── V15: tap-to-light diyas — each tap flares one flame and
     it stays lit; the mandap's glow (the --lit fraction driving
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

  /* ── relive the opening ── */
  document.getElementById('relive').addEventListener('click', function () {
    window.scrollTo(0, 0);
    location.reload();
  });
})();
