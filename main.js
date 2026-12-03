/* ================================================================
   THE ROYAL GATEWAY — hand-coded replica v2 (per BUILD-SPEC.md)
   ALL client-editable content lives in CONFIG below. Swap names,
   dates, venues, family, events and wishes here only — the later
   client phase depends on this. Demo content = template content,
   reproduced exactly for the ditto check.
   ================================================================ */
const CONFIG = {
  /* Which family's link this is: 'groom' (default, the template as filmed) or
     'bride' — swaps name order, couple-card order and family order so ONE build
     serves both sides' personalised links (?side=bride). Demo default: groom. */
  side: 'groom',
  groomName: 'Rahul', brideName: 'Priya',
  groomFull: 'RAHUL VERMA', brideFull: 'PRIYA SHARMA',
  groomParents: 'Son of Suresh Verma & Anita Verma',
  brideParents: 'Daughter of Rakesh Sharma & Sunita Sharma',
  monogram: 'R & P',
  hashtag: '#RahulWedsPriya',
  weddingDateISO: '2026-12-02T19:00:00+05:30',
  /* the same moment pinned as an absolute UTC instant (19:00 IST = 13:30 UTC),
     so every guest worldwide counts down to the identical second */
  weddingInstantUTC: Date.UTC(2026, 11, 2, 13, 30, 0),
  dateLine1: 'WEDNESDAY, 2', dateLine2: 'DECEMBER 2026',
  dateLong: 'Wednesday, 2 December 2026',
  closingDate: 'WEDNESDAY, 2 DECEMBER 2026',
  venueName: 'SHUBH VIVAH BANQUET HALL',
  venueAddress: 'MG Road, Gurugram',
  venueTime: '7:00 PM',
  mapsQuery: 'Shubh Vivah Banquet Hall MG Road Gurugram',
  inviteBody: 'request the honour of your presence to celebrate the wedding of two souls and the joining of two families.',
  scratchSub: 'Scratch the card below to reveal it',
  scratchReveal: ["We're Getting Married!", '2 December 2026', '7:00 PM onwards', 'Save the date and join us in celebration'],
  family: [
    { side: "The Groom's Family", members: [
      { name: 'ROHAN VERMA', role: 'BROTHER OF THE GROOM', art: 'brother' } ] },
    { side: "The Bride's Family", members: [
      { name: 'NISHA SHARMA', role: 'SISTER OF THE BRIDE', art: 'sister' } ] }
  ],
  events: [
    { n: 1, name: 'HALDI', icon: 'lotus', note: 'Family only', date: '29 Nov 2026', time: '10:00 AM', venue: 'Sharma Residence', mood: 'the golden morning' },
    { n: 2, name: 'MEHNDI', icon: 'palette', note: null, date: '30 Nov 2026', time: '4:00 PM', venue: 'The Grand Lawns', mood: 'henna & laughter' },
    { n: 3, name: 'SANGEET', icon: 'butterfly', note: null, date: '1 Dec 2026', time: '7:00 PM', venue: 'The Grand Lawns', mood: 'a night of music' },
    { n: 4, name: 'WEDDING', icon: 'rings', note: null, date: '2 Dec 2026', time: '7:00 PM', venue: 'Shubh Vivah Banquet Hall', mood: 'the sacred vows' },
    { n: 5, name: 'RECEPTION', icon: 'elephant', note: null, date: '3 Dec 2026', time: '8:00 PM', venue: 'Shubh Vivah Banquet Hall', mood: 'beneath a sky of stars' }
  ],
  galleryCaptions: ['The Wedding Mandap', 'The Jharokha', 'The Lake Palace', 'The Royal Mandapam', 'The Palace Gardens', 'The Sunset Terrace', 'The Grand Durbar Hall'],
  wishes: [
    { quote: 'So happy for you both! Wishing you a lifetime of love and laughter', by: "Anjali Mehta, Priya's college friend" },
    { quote: "Finally! Can't wait to dance at your sangeet bhai!", by: "Rohan Verma, Rahul's brother" },
    { quote: 'May your life together be as beautiful as your love story', by: 'A well-wisher' }
  ],
  /* Elders' call row (Pass 6 — Garv&Isha's one genuinely better idea): the
     client fills this with REAL numbers only, e.g.
     [{ name: "Rahul's Father", phone: '+91 98XXX XXXXX', whatsapp: '9198XXXXXXXX' }].
     Empty (the demo state) → the row simply never renders. Placeholder or
     invented numbers must NEVER be shipped here. */
  hosts: []
};

/* ---------------- helpers ---------------- */
const $ = (s, c) => (c || document).querySelector(s);
const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const lerp = (a, b, t) => a + (b - a) * t;
const REDUCED = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

/* ---------------- ONE motion system (Pass 4) ----------------
   A single shared ticker drives every scroll-linked value on the page —
   mandala rotation + saturation, the day→dusk grade, the progress ring,
   the baraat car, the gallery pendulum — so the whole invitation moves
   on one clock with one easing language instead of stitched loops.
   RG carries the shared scroll state (progress + velocity) that the
   petal wind and the mandala speed read from. */
const RG = { progress: 0, vel: 0, eco: false };
const TICKERS = [];
function onTick(fn) { TICKERS.push(fn); }
(function tickLoop() {
  let lastSY = scrollY, lastT = performance.now(), docH = 1, emaMs = 16.7, ecoFrames = 0;
  const cache = () => { docH = Math.max(1, document.documentElement.scrollHeight - innerHeight); };
  addEventListener('resize', cache); addEventListener('load', cache); cache();
  (function frame(now) {
    const dt = Math.min(0.05, (now - lastT) / 1000); lastT = now;
    const sy = scrollY;
    RG.vel = lerp(RG.vel, Math.abs(sy - lastSY) / Math.max(dt, 0.001), 0.18); // px per second
    lastSY = sy;
    RG.progress = clamp01(sy / docH);
    /* performance floor (research checklist #16): if a weak phone sustains
       >19.5 ms frames, detail drops before frames do — petal count halves,
       the baraat trail and the gallery pendulum rest, inner rings stop.
       It recovers automatically if the pressure passes. */
    emaMs = lerp(emaMs, dt * 1000, 0.04);
    if (++ecoFrames > 240) {
      ecoFrames = 0;
      const shouldEco = emaMs > 19.5;
      if (shouldEco !== RG.eco) { RG.eco = shouldEco; document.body.classList.toggle('eco', shouldEco); }
    }
    for (const f of TICKERS) { try { f(now, dt); } catch (e) {} }
    requestAnimationFrame(frame);
  })(performance.now());
})();

/* ---------------- preloader: EVERYTHING cached before the gateway is shown ----------------
   The hero used to paint while its art was still downloading ("the first thing
   just loads"). Now the preloader tracks every image + the webfonts + the music
   file; only when all of them have settled does it fade and reveal Tap to Open,
   so a guest never sees a pop-in anywhere on the page. A per-asset error still
   counts as settled (a broken asset must not trap the guest on the loader), and
   a 15 s failsafe guarantees the same. */
(function preloader() {
  const bar = $('#load-fill'), pct = $('#load-pct'), wrap = $('#preloader'), ring = $('#load-ring');
  if (!wrap) return;
  /* Prioritised phases — the gateway's own art loads first, then the page,
     then the music — but the gate still waits for ALL of it (the owner's
     rule: everything is in before the guest arrives). AVIF where the browser
     supports it (~45% lighter), WebP otherwise; the format is sniffed with a
     1-pixel test image so the preloader fetches exactly what the page will. */
  const AVIF_NAMES = ['gateway-wall-nodoor', 'palace-sunset', 'desert-footer', 'groom', 'bride',
    ...CONFIG.galleryCaptions.map((_, i) => `gallery-${i + 1}`)];
  const WEBP_NAMES = ['door-left', 'door-right', 'mandala-side', 'mandala-teal', 'jaali', 'lotus', 'seal', 'car-top',
    'brother', 'sister', 'banner-cloth', 'banner-hardware', 'gallery-frame', 'gallery-frame-bronze', 'map-fallback',
    'icon-lotus', 'icon-palette', 'icon-butterfly', 'icon-rings', 'icon-elephant',
    ...CONFIG.galleryCaptions.map((_, i) => `gallery-thumb-${i + 1}`)];
  const total = AVIF_NAMES.length + WEBP_NAMES.length + 2; // + fonts + music
  let done = 0, finished = false;
  const bump = () => {
    done++;
    const p = Math.min(1, done / total);
    if (bar) bar.style.transform = `scaleX(${p})`;
    if (pct) pct.textContent = Math.round(p * 100) + '%';
    if (ring) ring.style.strokeDashoffset = (339.3 * (1 - p)).toFixed(1); // the ring draws itself with real progress
  };
  const finish = () => {
    if (finished) return; finished = true;
    if (bar) bar.style.transform = 'scaleX(1)';
    if (pct) pct.textContent = '100%';
    if (ring) ring.style.strokeDashoffset = '0';
    setTimeout(() => {
      wrap.classList.add('done');
      document.body.classList.remove('is-loading');
      setTimeout(() => wrap.remove(), 1500); // the two panels part like gates (1.05s + .22s delay)
    }, 250);
  };
  const loadOne = (src) => new Promise((res) => {
    const i = new Image();
    i.onload = i.onerror = () => { bump(); res(); };
    i.src = src;
  });
  const AVIF_TEST = 'data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAAD5bWV0YQAAAAAAAAAvaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAFBpY3R1cmVIYW5kbGVyAAAAAA5waXRtAAAAAAABAAAAHmlsb2MAAAAARAAAAQABAAAAAQAAASEAAAAdAAAAKGlpbmYAAAAAAAEAAAAaaW5mZQIAAAAAAQAAYXYwMUNvbG9yAAAAAGppcHJwAAAAS2lwY28AAAAUaXNwZQAAAAAAAABAAAAAQAAAABBwaXhpAAAAAAMICAgAAAAMYXYxQ4EADAAAAAATY29scm5jbHgAAgACAAIAAAAAF2lwbWEAAAAAAAAAAQABBAECgwQAAAAlbWRhdAoGGBV//bAIMhMaAAAAUAAAADatYZemxnfcIjPw';
  const avifOK = new Promise((res) => {
    const t = new Image();
    t.onload = () => res(t.naturalWidth > 0);
    t.onerror = () => res(false);
    t.src = AVIF_TEST;
  });
  avifOK.then((ok) => {
    const fmt = (n) => `assets/${n}.${ok && AVIF_NAMES.includes(n) ? 'avif' : 'webp'}`;
    const phaseA = ['gateway-wall-nodoor', 'door-left', 'door-right', 'palace-sunset'].map(fmt);
    const phaseB = [...AVIF_NAMES, ...WEBP_NAMES].filter((n) => !phaseA.includes(fmt(n))).map(fmt);
    const fontsReady = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
    const musicReady = new Promise((res) => {
      const m = $('#bg-music');
      if (!m) { bump(); res(); return; }
      let mDone = false;
      const mBump = () => { if (!mDone) { mDone = true; bump(); res(); } };
      m.addEventListener('canplaythrough', mBump, { once: true });
      setTimeout(mBump, 5000); // slow networks: don't hold the gate for audio
      if (m.readyState >= 3) mBump();
    });
    // Fire in priority order within the same tick — the gateway's art is
    // requested first, the music last — but everything races in parallel over
    // HTTP/2 instead of waiting in a queue; the gate still waits for ALL of it.
    const all = [...phaseA.map(loadOne), ...phaseB.map(loadOne), fontsReady.then(bump, bump), musicReady];
    Promise.all(all).then(finish);
    setTimeout(finish, 15000); // failsafe: a stuck asset must never trap a guest
  });
})();

/* ---------------- reveal system (IO, .rv → .in) — gated on fonts ----------------
   No reveal fires before the webfonts are in: a heading that animates in a
   fallback serif and then reflows is the cheapest-looking frame on any site.
   Observers are created lazily once document.fonts.ready resolves (1.5 s cap,
   so a hung font can never trap the page). */
let revealIO = null;
const pendingReveals = new Set();
function ensureRevealIO() {
  if (revealIO) return;
  revealIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target); } });
  }, { threshold: 0.15 });
  pendingReveals.forEach((el) => revealIO.observe(el));
  pendingReveals.clear();
}
function watchReveals(root) {
  $$('.rv', root || document).forEach((el) => { if (revealIO) revealIO.observe(el); else pendingReveals.add(el); });
}
const fontsGate = (document.fonts && document.fonts.ready)
  ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1500))])
  : Promise.resolve();
fontsGate.then(ensureRevealIO);

/* ---------------- petals v2 (Pass 4): shaped petals, flutter, colour moods ----------------
   Real petal silhouettes (bezier teardrops) that spin and flutter as they
   fall — not dots. One system, five moods: the colour drifts rose →
   marigold → rose → dusk-gold with page progress, and a scroll gust
   (RG.vel) bends their sway, so the air itself answers the guest's hand. */
(function petals() {
  const cv = $('#petals'), ctx = cv.getContext('2d');
  let W, H; const dots = [];
  function size() { W = cv.width = innerWidth; H = cv.height = innerHeight; }
  size(); addEventListener('resize', size);
  for (let i = 0; i < 14; i++) dots.push({
    x: Math.random(), y: Math.random(), r: 3.5 + Math.random() * 4.5,
    fall: 11 + Math.random() * 8, sway: 12 + Math.random() * 22, ph: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 1.6, flut: 2 + Math.random() * 2.5
  });
  const STOPS = [[0, [232, 121, 168]], [0.5, [237, 169, 60]], [0.8, [232, 121, 168]], [1, [217, 164, 65]]];
  function mood(p) {
    for (let i = 1; i < STOPS.length; i++) {
      if (p <= STOPS[i][0]) {
        const t = (p - STOPS[i - 1][0]) / (STOPS[i][0] - STOPS[i - 1][0]);
        const a = STOPS[i - 1][1], b = STOPS[i][1];
        return `rgba(${Math.round(lerp(a[0], b[0], t))},${Math.round(lerp(a[1], b[1], t))},${Math.round(lerp(a[2], b[2], t))},.55)`;
      }
    }
    return 'rgba(217,164,65,.55)';
  }
  const t0 = performance.now();
  let frameNo = 0;
  (function draw(now) {
    frameNo++;
    if (RG.eco && frameNo % 2 === 0) { requestAnimationFrame(draw); return; } // eco: petals at half rate
    const t = (now - t0) / 1000;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = mood(RG.progress);
    const gust = Math.min(46, RG.vel * 0.05);
    const list = RG.eco ? dots.slice(0, 8) : dots;
    list.forEach((d) => {
      const y = ((d.y + t / d.fall) % 1) * H;
      const x = d.x * W + Math.sin(t * 0.7 + d.ph) * (d.sway + gust);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(d.ph + t * d.spin);
      ctx.scale(1, 0.72 + 0.28 * Math.sin(t * d.flut + d.ph)); // flutter: the petal tips toward and away
      ctx.beginPath();
      ctx.moveTo(0, -d.r);
      ctx.bezierCurveTo(d.r * 0.92, -d.r * 0.4, d.r * 0.7, d.r * 0.62, 0, d.r);
      ctx.bezierCurveTo(-d.r * 0.7, d.r * 0.62, -d.r * 0.92, -d.r * 0.4, 0, -d.r);
      ctx.fill();
      ctx.restore();
    });
    requestAnimationFrame(draw);
  })(t0);
})();

/* ---------------- side mandalas: LIVING ornament (Pass 4) ----------------
   The reference's side medallions turn; ours stood still — the single
   biggest "cheap" signal on the page. Now: the outer medallion rotates
   slowly and continuously (the CSS `rotate` property — composited, no
   layout, no paint), the inner ring counter-rotates on its own keyframes,
   and the rotation leans into the guest's hand: scroll velocity briefly
   multiplies the spin, then it settles back to a barely-alive drift.
   The pale↔saturated crossfade (spec §0) rides on top, unchanged.
   The same tick also drives the day→dusk grade and the progress mandala,
   so the whole page breathes on one clock. */
(function mandalas() {
  const fulls = $$('.side-mandala-full');       // full-colour overlays (outer + inner rings)
  const outerL = $$('.side-mandala--left'), outerR = $$('.side-mandala--right');
  const warm = $('.grade-warm'), dusk = $('.grade-dusk');
  const pm = $('#progress-mandala'), pmFg = $('#pm-fg'), pmImg = $('#pm-img');
  let s4top = 0, s13top = 0, target = 0, current = -1, angle = 0;
  let lastWarm = -1, lastDusk = -1, lastPm = -1, pmShown = false;
  function measure() {
    s4top = $('#s4').offsetTop; s13top = $('#s13').offsetTop;
    const inRamp = clamp01((scrollY + innerHeight - s4top) / innerHeight);
    const outRamp = 1 - clamp01((scrollY + innerHeight - s13top) / innerHeight);
    target = Math.min(inRamp, outRamp);
  }
  addEventListener('scroll', measure, { passive: true });
  addEventListener('resize', measure);
  addEventListener('load', measure);
  measure();
  onTick((now, dt) => {
    // saturation crossfade (lerped, writes only on change)
    const next = current < 0 ? target : lerp(current, target, 0.09);
    if (Math.abs(next - current) > 0.0015 || current < 0) {
      current = next;
      const o = (current * 0.95).toFixed(3);
      fulls.forEach((el) => { el.style.opacity = o; });
    }
    // continuous rotation, velocity-reactive (right side mirrored → sign flipped).
    // The speed itself breathes on two slow sine periods — a hand-turned
    // wheel, never a metronome (research checklist #15).
    if (!REDUCED) {
      const boost = 1 + Math.min(3, RG.vel * 0.004);
      const wobble = 1 + 0.16 * Math.sin(now / 7000) + 0.07 * Math.sin(now / 2300 + 1.7);
      angle = (angle + dt * 2.4 * boost * wobble) % 360; // ≈ one revolution in 150 s
      const a = angle.toFixed(2);
      outerL.forEach((el) => { el.style.rotate = a + 'deg'; });
      outerR.forEach((el) => { el.style.rotate = (-angle).toFixed(2) + 'deg'; });
    }
    // day → dusk grade across the whole journey
    const p = RG.progress;
    const w = Math.sin(clamp01((p - 0.02) / 0.9) * Math.PI) * 0.30;
    const d = clamp01((p - 0.62) / 0.3) * 0.55;
    if (Math.abs(w - lastWarm) > 0.008) { lastWarm = w; if (warm) warm.style.opacity = w.toFixed(3); }
    if (Math.abs(d - lastDusk) > 0.008) { lastDusk = d; if (dusk) dusk.style.opacity = d.toFixed(3); }
    // progress mandala: ring fills, medallion turns with the journey
    if (pm && Math.abs(p - lastPm) > 0.002) {
      lastPm = p;
      if (pmFg) pmFg.style.strokeDashoffset = (125.7 * (1 - p)).toFixed(1);
      if (pmImg && !REDUCED) pmImg.style.rotate = (p * 300).toFixed(1) + 'deg';
      const show = p > 0.02 && p < 0.995 && !document.getElementById('s1');
      if (show !== pmShown) { pmShown = show; pm.classList.toggle('show', show); }
    }
  });
})();

/* ---------------- layered music + micro sound design ----------------
   One CC0 loop, but presented in layers: the shehnai fades IN through a
   WebAudio gain stage as the gates open (never a hard start), a soft
   synthesised brass-bell chime marks each diya, and the mix swells briefly
   at the scratch reveal. If WebAudio is unavailable the element's own
   volume is ramped instead — same feel, no dependency. */
const music = $('#bg-music');
let actx = null, musicGain = null, musicLevel = 1;
try { musicLevel = localStorage.getItem('rg-muted') === '1' ? 0 : 1; } catch (e) {}
function audioGraph() {
  if (actx || !music) return;
  try {
    actx = new (window.AudioContext || window.webkitAudioContext)();
    const src = actx.createMediaElementSource(music);
    musicGain = actx.createGain(); musicGain.gain.value = 0;
    src.connect(musicGain); musicGain.connect(actx.destination);
  } catch (e) { actx = null; }
}
function rampMusic(to, secs) {
  if (musicGain && actx) {
    const t = actx.currentTime;
    musicGain.gain.cancelScheduledValues(t);
    musicGain.gain.setValueAtTime(musicGain.gain.value, t);
    musicGain.gain.linearRampToValueAtTime(to * musicLevel, t + secs);
  } else if (music) {
    music.volume = Math.max(0, Math.min(1, to * musicLevel));
  }
}
function whoosh() {
  // the pass-through moment gets a breath of air: filtered noise swelling
  // up and away as the camera crosses the doorway (Pass 6, gap-list row 4)
  if (!actx || musicLevel === 0) return;
  try {
    const t = actx.currentTime, dur = 1.15;
    const buf = actx.createBuffer(1, Math.floor(actx.sampleRate * dur), actx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const src = actx.createBufferSource(); src.buffer = buf;
    const bp = actx.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 1.1;
    bp.frequency.setValueAtTime(380, t);
    bp.frequency.exponentialRampToValueAtTime(2600, t + dur * 0.7);
    bp.frequency.exponentialRampToValueAtTime(500, t + dur);
    const g = actx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.045, t + dur * 0.45);
    g.gain.linearRampToValueAtTime(0, t + dur);
    src.connect(bp); bp.connect(g); g.connect(actx.destination);
    src.start(t); src.stop(t + dur + 0.05);
  } catch (e) {}
}
function bellChime(base) {
  // two inharmonic partials, fast decay — a small brass bell, synthesised
  if (!actx || musicLevel === 0) return;
  try {
    const t = actx.currentTime;
    [base, base * 1.34, base * 2.02].forEach((f, i) => {
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = 'sine'; o.frequency.value = f;
      const peak = 0.055 / (i + 1);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(peak, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.6 - i * 0.35);
      o.connect(g); g.connect(actx.destination);
      o.start(t); o.stop(t + 1.7);
    });
  } catch (e) {}
}
const muteBtn = $('#mute-toggle');
function applyMuteUI() { muteBtn.classList.toggle('muted', musicLevel === 0); }
muteBtn.addEventListener('click', function () {
  musicLevel = musicLevel === 0 ? 1 : 0;
  try { localStorage.setItem('rg-muted', musicLevel === 0 ? '1' : '0'); } catch (e) {}
  applyMuteUI();
  if (music && !music.paused) rampMusic(musicLevel === 0 ? 0 : 0.9, 0.4);
});
applyMuteUI();
/* music discipline: the equaliser bars dance only while the music actually
   plays; a hidden tab pauses the music, and returning resumes it ONLY if the
   tab-hide is what paused it — a guest's own mute is never overridden. */
let pausedByHide = false;
if (music) {
  music.addEventListener('play', () => document.body.classList.add('playing'));
  music.addEventListener('pause', () => document.body.classList.remove('playing'));
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (!music.paused) { pausedByHide = true; music.pause(); }
    } else if (pausedByHide) {
      pausedByHide = false;
      if (musicLevel > 0) { const p = music.play(); if (p) p.catch(() => {}); rampMusic(0.9, 0.8); }
    }
  });
}
function startMusic() {
  if (!music) return;
  audioGraph(); if (actx && actx.state === 'suspended') actx.resume();
  if (musicGain) musicGain.gain.value = 0; else music.volume = 0;
  const p = music.play();
  if (p) p.catch(() => {
    // browser refused the start — re-arm silently on the guest's next touch
    document.addEventListener('pointerdown', function retry() {
      document.removeEventListener('pointerdown', retry);
      const q = music.play(); if (q) q.catch(() => {});
      rampMusic(0.9, 1.2);
    });
  });
  rampMusic(0.9, 2.8); // the shehnai swells as the camera travels in
}

/* ---------------- nagada stem (Pass 4): the festivities procession ----------------
   Layered sound, not a flat loop: a soft synthesised nagada pattern fades
   in ONLY while the Festivities section is on screen and the music is
   actually playing — the baraat arrives with drums, the rest of the
   journey stays shehnai-quiet. Two voices (membrane bass + rim tick) on a
   kaherwa-style 8-step cycle at ~92 bpm, kept deliberately low. A guest's
   mute silences it instantly; it never starts on its own. */
(function nagada() {
  let timer = null, step = 0, s8Visible = false;
  function hit(freq, peak, dur) {
    const t = actx.currentTime;
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(freq, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(40, freq * 0.5), t + dur);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(peak, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(actx.destination);
    o.start(t); o.stop(t + dur + 0.05);
  }
  function tickStep() {
    if (!actx || !music || music.paused || musicLevel === 0 || !s8Visible) return;
    const s = step % 8; step++;
    // kaherwa-ish: dha ge na ti | na ke dhi na — bass on 0/2/4/6, rim between
    if (s === 0) hit(178, 0.05, 0.22);
    if (s === 2) { hit(148, 0.042, 0.2); hit(620, 0.014, 0.05); }
    if (s === 4) hit(196, 0.046, 0.22);
    if (s === 6) hit(132, 0.05, 0.26);
    if (s % 2 === 1) hit(620, 0.012, 0.05);
  }
  new IntersectionObserver((es) => {
    s8Visible = es[0].isIntersecting;
    if (s8Visible && !timer) { step = 0; timer = setInterval(tickStep, 326); }
    if (!s8Visible && timer) { clearInterval(timer); timer = null; }
  }, { threshold: 0.15 }).observe($('#s8'));
})();

/* ---------------- tanpura stem (Pass 6): the closing drone ----------------
   The third stem of the layered score: under the desert finale a tanpura
   breathes its four-string cycle — Pa, Sa, Sa, Sa below — plucked softly
   and left to ring, the way the drone sits under a closing raga. Same
   discipline as the nagada: it exists only while the finale is on screen
   and the music actually plays, and a guest's mute silences it. */
(function tanpura() {
  const finale = $('.finale');
  if (!finale) return;
  let timer = null, step = 0, finVisible = false;
  const CYCLE = [196.00, 261.63, 261.63, 130.81]; // Pa · Sa · Sa · Sa(low)
  function pluck(freq) {
    const t = actx.currentTime;
    const lp = actx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1100;
    const g = actx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.030, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 2.4);
    lp.connect(g); g.connect(actx.destination);
    [[1, 'triangle', 1], [2, 'sine', 0.35]].forEach(([mult, type, mix]) => {
      const o = actx.createOscillator(), og = actx.createGain();
      o.type = type; o.frequency.value = freq * mult; og.gain.value = mix;
      o.connect(og); og.connect(lp); o.start(t); o.stop(t + 2.5);
    });
  }
  function tickStep() {
    if (!actx || !music || music.paused || musicLevel === 0 || !finVisible) return;
    pluck(CYCLE[step % 4]); step++;
  }
  new IntersectionObserver((es) => {
    finVisible = es[0].isIntersecting;
    if (finVisible && !timer) { step = 0; timer = setInterval(tickStep, 1150); }
    if (!finVisible && timer) { clearInterval(timer); timer = null; }
  }, { threshold: 0.12 }).observe(finale);
})();

/* ---------------- guest personalisation (?to= / ?name=) ----------------
   The guest's name is engraved on a brass plate on the gateway and pre-fills
   the RSVP — the name lives inside the artwork, like the 3D makers do, at
   zero marginal cost. Absent or malformed → the plate simply stays hidden. */
let guestName = '';
(function guest() {
  try {
    const q = new URLSearchParams(location.search);
    const raw = (q.get('to') || q.get('name') || '').trim().slice(0, 42);
    if (!raw) return;
    guestName = raw.replace(/\s+/g, ' ');
    $('#guest-name').textContent = guestName;
    $('#guest-plate').hidden = false;
    const nameInput = $('#f-name');
    if (nameInput && !nameInput.value) nameInput.value = guestName;
  } catch (e) {}
})();

/* ---------------- side variants (one build, both families' links) ----------------
   ?side=bride (or CONFIG.side) swaps presentation order for the bride's
   family's link: her name first, her card first, her family first. The
   groom-side default is the template exactly as filmed — untouched. */
(function sideVariant() {
  try {
    const q = new URLSearchParams(location.search);
    if (q.get('side') === 'bride' || q.get('side') === 'groom') CONFIG.side = q.get('side');
  } catch (e) {}
  if (CONFIG.side !== 'bride') return;
  const G = CONFIG.groomName, B = CONFIG.brideName;
  document.title = `The Royal Gateway — ${B} & ${G}`;
  const set = (sel, txt) => { const el = $(sel); if (el) el.textContent = txt; };
  set('.pre-mono', 'P & R');
  set('.pre-names', `${B.toUpperCase()} & ${G.toUpperCase()}`);
  set('.hero-names', `${B} & ${G}`);
  set('.seal', 'P & R');
  set('.rsvp-names', `${B.toUpperCase()} & ${G.toUpperCase()}`);
  set('.closing-names', `${B.toUpperCase()} & ${G.toUpperCase()}`);
  const tc = $$('#title-1 .name-tc');
  if (tc.length === 2) { tc[0].textContent = B; tc[1].textContent = G; }
  const caps = $$('#title-2 .name-caps');
  if (caps.length === 2) { caps[0].textContent = B.toUpperCase(); caps[1].textContent = G.toUpperCase(); }
  const brideCard = $('.door-card--bride');
  if (brideCard) brideCard.style.order = '-1';
})();

/* ---------------- S1: diya ritual → dolly-through the gateway ----------------
   Template flow preserved (one tap opens), elevated: two diyas flank the
   gate; lighting both by hand activates the button. Tapping the button first
   lights the diyas in a quick cascade and then opens — the ritual always
   happens, nobody is ever trapped on the hero. */
let opened = false, diyasLit = 0, ritualDone = false;
const openBtn = $('#open-btn'), tapLabel = $('#tap-label');
function lightDiya(btn, silent) {
  if (!btn || btn.classList.contains('lit')) return;
  btn.classList.add('lit'); diyasLit++;
  // the world answers the rite: the gateway itself warms as the lamps catch
  const hero = $('#s1');
  if (hero) hero.classList.add(diyasLit >= 2 ? 'both-lit' : 'one-lit');
  if (!silent) bellChime(btn.id === 'diya-left' ? 1318 : 1568);
  if (diyasLit >= 2 && !ritualDone) {
    ritualDone = true;
    openBtn.classList.remove('is-waiting');
    tapLabel.textContent = 'TAP TO OPEN';
  }
}
/* Ritual physics (Pass 5, research checklist #1/#4): a diya is lit by
   BRINGING the flame to it — press and hold ~550 ms while the flame grows
   under your finger; release early and it falters, then catches slowly on
   its own (a plain tap still works — no elder is ever trapped). Keyboard
   lighting is instant. The rite is always skippable via the open button's
   cascade, and the lit state persists. */
$$('.diya').forEach((d) => {
  let raf = 0, t0 = 0, held = false;
  const HOLD_MS = 550;
  function grow(now) {
    const p = Math.min(1, (now - t0) / HOLD_MS);
    d.style.setProperty('--hold', p.toFixed(3));
    if (p >= 1) { held = true; d.classList.remove('holding'); lightDiya(d, false); return; }
    raf = requestAnimationFrame(grow);
  }
  d.addEventListener('pointerdown', (e) => {
    if (d.classList.contains('lit')) return;
    e.preventDefault();
    audioGraph(); if (actx && actx.state === 'suspended') actx.resume();
    held = false; t0 = performance.now();
    d.classList.add('holding');
    cancelAnimationFrame(raf); raf = requestAnimationFrame(grow);
  });
  const release = () => {
    if (d.classList.contains('lit') || !d.classList.contains('holding')) return;
    cancelAnimationFrame(raf);
    d.classList.remove('holding');
    d.style.setProperty('--hold', '0');
    if (!held) { // a tap: the flame still catches, just slowly and on its own
      d.classList.add('lighting');
      setTimeout(() => { d.classList.remove('lighting'); lightDiya(d, false); }, 650);
    }
  };
  d.addEventListener('pointerup', release);
  d.addEventListener('pointerleave', release);
  d.addEventListener('pointercancel', release);
  d.addEventListener('click', (e) => { if (e.detail === 0) lightDiya(d, false); }); // keyboard only — pointer clicks are handled above
});function openGateway() {
  if (opened) return; opened = true;
  const hero = $('#s1');
  hero.classList.add('open');
  $('#hero-zoom').classList.add('zooming');
  startMusic();
  setTimeout(() => { hero.classList.add('wipe'); whoosh(); }, 1950); // light bloom + the doorway breath, final stretch
  setTimeout(() => {                                            // dolly completes ≈2.6s
    // veil-dissolve handoff: an ivory veil covers the seam, the hero is
    // removed beneath it, and the veil lifts to reveal the sunrise scene
    const veil = $('#veil');
    if (veil) { veil.style.transition = 'none'; veil.style.opacity = '1'; }
    hero.remove();
    document.body.classList.remove('locked');
    scrollTo(0, 0);
    setTimeout(() => $('#s2').classList.add('written'), 350);   // the names write themselves in
    if (veil) requestAnimationFrame(() => requestAnimationFrame(() => {
      veil.style.transition = 'opacity 1.1s ease';
      veil.style.opacity = '0';
      setTimeout(() => veil.remove(), 1300);
    }));
  }, 2600);
}
openBtn.addEventListener('click', () => {
  if (opened) return;
  if (ritualDone) { openGateway(); return; }
  // guide, don't block: cascade the ritual, then open
  openBtn.classList.add('shake');
  $$('.diya').forEach((d) => d.classList.add('attention'));
  audioGraph(); if (actx && actx.state === 'suspended') actx.resume();
  setTimeout(() => lightDiya($('#diya-left'), false), 260);
  setTimeout(() => lightDiya($('#diya-right'), false), 720);
  setTimeout(() => { openBtn.classList.remove('shake'); openGateway(); }, 1250);
});

/* ---------------- S2: scroll-driven sunrise → palace → zoom ---------------- */
(function sunrise() {
  const sec = $('#s2'), palace = $('#palace-bg'), t1 = $('#title-1'), t2 = $('#title-2'), block = $('#title-block');
  const sky = $('#palace-sky'), fg = $('#palace-fg'), pdusk = $('#palace-dusk');
  let target = 0, current = 0;
  function measure() {
    const r = sec.getBoundingClientRect();
    const total = sec.offsetHeight - innerHeight;
    target = clamp01(-r.top / Math.max(1, total));
  }
  addEventListener('scroll', measure, { passive: true }); measure();
  let inView = false, lastCf = -1; // the 260 vh loop only paints while its section is near the viewport
  new IntersectionObserver((es) => { inView = es[0].isIntersecting; }, { rootMargin: '60% 0px' }).observe(sec);
  (function frame() {
    if (inView || Math.abs(target - current) > 0.0005) {
      current = lerp(current, target, 0.12);
      const p = current;
    // 0–40%: palace fades in, scale 1.15→1
    const ph1 = clamp01(p / 0.4);
    // 40–100%: palace zoom 1→2.6, origin 50% 62%
    const ph3 = clamp01((p - 0.4) / 0.6);
    const scale = p < 0.4 ? lerp(1.15, 1, ph1) : lerp(1, 2.6, ph3);
    palace.style.opacity = ph1.toFixed(3);
    palace.style.transform = `scale(${scale.toFixed(4)})`;
    palace.style.transformOrigin = '50% 62%';
    // Pass 4: the panorama is three masked bands of the same art scrubbed at
    // different rates — sky drifts least, the foreground terrace rushes most —
    // so the zoom travels THROUGH the scene instead of scaling a poster.
    // Feathered masks hide the seams where the bands part company.
    if (sky) { sky.style.opacity = ph1.toFixed(3); sky.style.transform = `scale(${lerp(1.06, 1.2, ph3).toFixed(4)})`; sky.style.transformOrigin = '50% 30%'; }
    if (fg) { fg.style.opacity = ph1.toFixed(3); fg.style.transform = `scale(${lerp(1, 3.3, ph3).toFixed(4)})`; fg.style.transformOrigin = '50% 88%'; }
    if (pdusk) pdusk.style.opacity = (ph3 * 0.55).toFixed(3); // the sky deepens toward dusk as the zoom completes
    // 40–70%: title State1 → State2; title gone by 80%
    const cross = clamp01((p - 0.4) / 0.3);
    const gone = 1 - clamp01((p - 0.7) / 0.1);
    t1.style.opacity = (1 - cross).toFixed(3);
    t2.style.opacity = (cross * gone).toFixed(3);
    t1.style.transform = `scale(${lerp(1, 0.92, cross)})`;
    t2.style.transform = `scale(${lerp(1.06, 1, cross)})`;
      block.style.opacity = gone.toFixed(3);
    // ink follows the light: deep maroon in the sunrise, crossfading to ivory
    // as the darkening palace facade closes around the caps state — the title
    // stays legible at every point of the journey (a brightness table, driven
    // by the same scroll progress as everything else in this scene)
    const cf = clamp01((p - 0.45) / 0.35);
    if (Math.abs(cf - lastCf) > 0.004) {
      lastCf = cf;
      block.style.setProperty('--ink', `rgb(${Math.round(lerp(110, 247, cf))},${Math.round(lerp(27, 240, cf))},${Math.round(lerp(27, 222, cf))})`);
      sec.classList.toggle('ink-light', cf > 0.5); // past halfway the names turn to foil (CSS shimmer)
    }
    }
    requestAnimationFrame(frame);
  })();
})();

/* ---------------- door-part observer (S3 50%, S6/S7 35%) ---------------- */
function doorObserver(threshold) {
  return new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('doors-open'); });
  }, { threshold });
}
const doorIO50 = doorObserver(0.5), doorIO35 = doorObserver(0.35);
doorIO50.observe($('#date-card'));
$$('#s6 .door-card__window').forEach((w) => {
  doorIO35.observe(w);
  w.addEventListener('click', () => w.classList.toggle('doors-open')); // spec: click toggle as harmless addition
});

/* ---------------- typewriter (S4 body, S5 sub) ---------------- */
function typewriter(el, caretEl, text, cps) {
  let i = 0; const stepMs = 1000 / cps;
  const iv = setInterval(() => {
    i++; el.textContent = text.slice(0, i);
    if (i >= text.length) { clearInterval(iv); setTimeout(() => caretEl.style.display = 'none', 2400); }
  }, stepMs);
}
const typeIO = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return; typeIO.unobserve(e.target);
    if (e.target.id === 's4') typewriter($('#typewriter'), $('#caret'), CONFIG.inviteBody, 28);
    if (e.target.id === 's5') typewriter($('#typewriter-2'), $('#caret-2'), CONFIG.scratchSub, 28);
  });
}, { threshold: 0.35 });
typeIO.observe($('#s4')); typeIO.observe($('#s5'));

/* ---------------- S4 countdown (live, from CONFIG date) ---------------- */
(function countdown() {
  /* absolute UTC instant — identical for every guest. A date that has
     already passed rolls to its next anniversary instead of reading dead
     zeros on a review link; a real client's future date is untouched. */
  let target = CONFIG.weddingInstantUTC;
  while (target <= Date.now()) { const d = new Date(target); d.setUTCFullYear(d.getUTCFullYear() + 1); target = d.getTime(); }
  const els = { days: $('[data-unit="days"]'), hours: $('[data-unit="hours"]'), minutes: $('[data-unit="minutes"]'), seconds: $('[data-unit="seconds"]') };
  const pad = (n) => String(n).padStart(2, '0');
  let primed = false;
  /* Tear-off calendar (Pass 6, gap-list row 11): when the day count rolls
     over, yesterday's page peels off the day plaque and flutters away —
     the new number is already standing underneath it. Fires only on a
     genuine rollover (never on the first paint, never under reduced
     motion); the other units keep their digit flip. */
  function tearDay(numEl, oldVal) {
    const tile = numEl.closest('.tile');
    if (!tile || tile.querySelector('.tear-leaf')) return;
    const leaf = document.createElement('span');
    leaf.className = 'tear-leaf'; leaf.textContent = oldVal; leaf.setAttribute('aria-hidden', 'true');
    tile.appendChild(leaf);
    setTimeout(() => leaf.remove(), 1050);
  }
  function setUnit(el, v, unit) {
    if (el.textContent === v) return;
    const old = el.textContent;
    el.textContent = v;
    el.classList.remove('flip'); void el.offsetWidth; el.classList.add('flip'); // the changed digit flips
    if (unit === 'days' && primed && !REDUCED) tearDay(el, old);
  }
  function tick() {
    let diff = Math.max(0, target - Date.now());
    const d = Math.floor(diff / 864e5); diff -= d * 864e5;
    const h = Math.floor(diff / 36e5); diff -= h * 36e5;
    const m = Math.floor(diff / 6e4); diff -= m * 6e4;
    const s = Math.floor(diff / 1e3);
    setUnit(els.days, pad(d), 'days'); setUnit(els.hours, pad(h));
    setUnit(els.minutes, pad(m)); setUnit(els.seconds, pad(s));
  }
  tick(); primed = true; setInterval(tick, 1000);
})();

/* ---------------- S5 scratch card ---------------- */
(function scratch() {
  const canvas = $('#scratch-canvas'), ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, '#F2600C'); grad.addColorStop(1, '#C22E12');
  ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(233,199,102,.28)'; ctx.lineWidth = 1;   // faint lattice underlay
  for (let x = -H; x < W; x += 18) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + H, H); ctx.stroke(); }
  for (let x = 0; x < W + H; x += 18) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x - H, H); ctx.stroke(); }
  function drawPill() {
    ctx.globalCompositeOperation = 'source-over';                   // never erase: the jaali overlay re-calls this after destination-out is armed
    ctx.fillStyle = 'rgba(94,20,16,.9)';                            // pill
    const pw = 196, ph = 26, px = (W - pw) / 2, py = H - ph - 12;
    ctx.beginPath(); ctx.roundRect(px, py, pw, ph, 13); ctx.fill();
    ctx.fillStyle = '#F7F0DE'; ctx.font = '11px Jost, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('✋ Scratch to reveal our date', W / 2, py + 17);
  }
  drawPill();
  // A5: overlay the real jaali texture at low alpha once it loads (only before any scratching)
  let interacted = false;
  const jimg = new Image();
  jimg.onload = () => {
    if (interacted) return;
    const pc = document.createElement('canvas'); pc.width = pc.height = 90;
    pc.getContext('2d').drawImage(jimg, 0, 0, 90, 90);
    ctx.save(); ctx.globalAlpha = 0.20; ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = ctx.createPattern(pc, 'repeat'); ctx.fillRect(0, 0, W, H);
    ctx.restore(); drawPill();
  };
  jimg.src = 'assets/jaali.webp';
  ctx.globalCompositeOperation = 'destination-out';

  let drawing = false, done = false, last = null, sampleBusy = false;

  /* --- sand grains that know the foil's colours: each grain's colour is
     sampled live from the foil canvas pixel it was scratched from, then it
     falls and fades on a small overlay canvas (the reference build's most
     expensive-feeling touch, adopted) --- */
  const pctx = $('#scratch-particles').getContext('2d');
  const grains = [];
  let grainLoop = false;
  function spawnSand(x, y) {
    let col = '233,199,102';
    try {
      const px = ctx.getImageData(Math.max(0, Math.min(W - 1, x | 0)), Math.max(0, Math.min(H - 1, y | 0)), 1, 1).data;
      if (px[3] > 40) col = `${px[0]},${px[1]},${px[2]}`;
    } catch (e) {}
    for (let k = 0; k < 2 && grains.length < 260; k++) {
      grains.push({ x: x + (Math.random() - 0.5) * 14, y: y + (Math.random() - 0.5) * 10,
        vx: (Math.random() - 0.5) * 1.6, vy: -Math.random() * 1.8 - 0.4,
        s: 1 + Math.random() * 2.2, life: 1, col });
    }
    if (!grainLoop) { grainLoop = true; requestAnimationFrame(grainFrame); }
  }
  function grainFrame() {
    pctx.clearRect(0, 0, W, H);
    for (let i = grains.length - 1; i >= 0; i--) {
      const g = grains[i];
      g.x += g.vx; g.y += g.vy; g.vy += 0.09; g.life -= 0.016;
      if (g.life <= 0 || g.y > H + 6) { grains.splice(i, 1); continue; }
      pctx.fillStyle = `rgba(${g.col},${(g.life * 0.9).toFixed(2)})`;
      pctx.fillRect(g.x, g.y, g.s, g.s);
    }
    if (grains.length) requestAnimationFrame(grainFrame);
    else { grainLoop = false; pctx.clearRect(0, 0, W, H); }
  }
  /* --- petals pre-spawned mid-air, so the reveal burst is visible the same
     frame the card completes (no spawn lag) --- */
  const petalHost = $('#petal-burst');
  const petalsPre = [];
  for (let i = 0; i < 9; i++) {
    const el = document.createElement('i');
    el.style.left = (38 + Math.random() * 24) + '%';
    petalHost.appendChild(el); petalsPre.push(el);
  }
  function burstPetals() {
    petalsPre.forEach((el, i) => {
      const dx = (Math.random() - 0.5) * 300, up = 46 + Math.random() * 52, drop = 110 + Math.random() * 70;
      el.animate([
        { transform: 'translate(0,0) rotate(0deg)', opacity: 1 },
        { transform: `translate(${(dx * 0.7).toFixed(0)}px,${(-up).toFixed(0)}px) rotate(${(Math.random() * 160 - 80).toFixed(0)}deg)`, opacity: 1, offset: 0.45 },
        { transform: `translate(${dx.toFixed(0)}px,${drop.toFixed(0)}px) rotate(${(Math.random() * 320 - 160).toFixed(0)}deg)`, opacity: 0 }
      ], { duration: 950 + i * 70, delay: i * 35, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'forwards' });
    });
  }
  /* --- one attention pulse when the card first enters view; dismissed
     forever on the first touch --- */
  const zone = $('#scratch-zone');
  new IntersectionObserver((es, io) => {
    if (!es[0].isIntersecting) return; io.disconnect();
    zone.classList.add('attn');
    setTimeout(() => zone.classList.remove('attn'), 3400);
  }, { threshold: 0.5 }).observe(zone);
  let vibAcc = 0; // haptic tick, throttled by stroke distance (Android only)
  function pos(e) { const r = canvas.getBoundingClientRect(); return { x: (e.clientX - r.left) * (W / r.width), y: (e.clientY - r.top) * (H / r.height) }; }
  function stroke(e) {
    const p = pos(e);
    spawnSand(p.x, p.y); // sample + shed grains BEFORE the foil is erased here
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineWidth = 46; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath();
    if (last) { ctx.moveTo(last.x, last.y); ctx.lineTo(p.x, p.y); } else { ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + 0.1, p.y + 0.1); }
    ctx.stroke();
    if (last && navigator.vibrate) {
      vibAcc += Math.hypot(p.x - last.x, p.y - last.y);
      if (vibAcc > 52) { vibAcc = 0; navigator.vibrate(6); }
    }
    last = p; check();
  }
  function check() {
    if (done || sampleBusy) return; sampleBusy = true;
    requestAnimationFrame(() => {
      sampleBusy = false; if (done) return;
      const d = ctx.getImageData(0, 0, W, H).data; let clear = 0, total = 0;
      for (let i = 3; i < d.length; i += 16) { total++; if (d[i] < 128) clear++; } // <128 ≈ visibly erased (anti-aliased stroke edges count, as in the video's ~55–70% area trigger)
      if (clear / total >= 0.55) complete();
    });
  }
  function complete() {
    if (done) return; done = true;
    canvas.style.opacity = '0';
    confetti($('#scratch-zone'));
    burstPetals();
    // the pandit's seal lands on the revealed date — a ceremony, not confetti alone
    const stamp = $('#muhurat-stamp');
    if (stamp) setTimeout(() => { stamp.classList.add('slam'); bellChime(147); }, 320);
    if (navigator.vibrate) navigator.vibrate(24);
    rampMusic(1, 0.5); setTimeout(() => rampMusic(0.9, 1.6), 1000); // a brief swell at the reveal
    setTimeout(() => canvas.remove(), 550);
    $('#reveal-tag').remove();
  }
  canvas.addEventListener('pointerdown', (e) => { interacted = true; drawing = true; last = null; zone.classList.add('touched'); stroke(e); });
  canvas.addEventListener('pointermove', (e) => { if (drawing) stroke(e); });
  addEventListener('pointerup', () => { drawing = false; last = null; });
  /* keyboard fallback: the card is focusable; Enter/Space reveals (the
     scratch stays OPTIONAL — nobody is ever gated behind it) */
  canvas.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); zone.classList.add('touched'); complete(); }
  });
  $('#reveal-tag').addEventListener('click', complete);

  function confetti(zone) {
    const c = document.createElement('canvas'); c.className = 'confetti-canvas';
    c.width = zone.clientWidth; c.height = zone.clientHeight; zone.appendChild(c);
    const g = c.getContext('2d'), colors = ['#C9962E', '#E9C766', '#6E1B1B', '#3a2a1a'];
    const parts = Array.from({ length: 80 }, () => ({
      x: c.width / 2, y: c.height / 2, vx: (Math.random() - 0.5) * 9, vy: -Math.random() * 8 - 2,
      s: 2 + Math.random() * 4, col: colors[Math.floor(Math.random() * colors.length)], rot: Math.random() * Math.PI
    }));
    const t0 = performance.now();
    (function anim(now) {
      const t = (now - t0) / 1000; g.clearRect(0, 0, c.width, c.height);
      parts.forEach((p) => {
        p.x += p.vx; p.y += p.vy + t * 3.4; p.rot += 0.1;
        g.save(); g.translate(p.x, p.y); g.rotate(p.rot); g.fillStyle = p.col; g.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 0.6); g.restore();
      });
      if (t < 1.6) requestAnimationFrame(anim); else c.remove();
    })(t0);
  }
})();

/* ---------------- S7 family (rendered from CONFIG) ---------------- */
(function family() {
  const host = $('#family-groups');
  const groups = CONFIG.side === 'bride' ? [...CONFIG.family].reverse() : CONFIG.family;
  groups.forEach((group) => {
    const wrap = document.createElement('div'); wrap.className = 'family-group';
    const cards = group.members.map((m) => `
      <figure class="member-card rv">
        <div class="member-frame">
          <div class="portrait portrait--flat" style="background-image:url('assets/${m.art}.webp')"></div>
          <div class="jaali-door jaali-door--left"></div>
          <div class="jaali-door jaali-door--right"></div>
        </div>
        <figcaption>
          <p class="ribbon">${m.role}</p>
          <p class="member-name">${m.name}</p>
        </figcaption>
      </figure>`).join('');
    wrap.innerHTML = `<h3 class="family-subhead rv"><span>${group.side}</span></h3><div class="member-grid">${cards}</div>`;
    host.appendChild(wrap);
  });
  $$('.member-frame', host).forEach((f) => doorIO35.observe(f));
  watchReveals(host);
})();

/* ---------------- S8 festivities (rendered from CONFIG) ---------------- */
(function festivities() {
  const host = $('#event-rows');
  CONFIG.events.forEach((ev, i) => {
    const row = document.createElement('div');
    row.className = 'event-row' + (i % 2 === 1 ? ' event-row--flip' : '');
    row.innerHTML = `
      <div class="banner-wrap">
        <div class="banner banner--ev${ev.n}">
          <div class="banner-rod-art"></div>
          <div class="banner-cloth">
            <p class="banner-event">EVENT ${ev.n}</p>
            <div class="banner-icon"><img src="assets/icon-${ev.icon}.webp" alt=""></div>
            <p class="banner-name">${ev.name}</p>
            <p class="banner-mood">${ev.mood}</p>
            ${ev.note ? `<p class="banner-note">${ev.note}</p>` : ''}
            <p class="banner-divider">— ◆ —</p>
            <p class="banner-line"><span class="li">▦</span>${ev.date}</p>
            <p class="banner-line"><span class="li">◷</span>${ev.time}</p>
            <p class="banner-line"><span class="li">◎</span>${ev.venue}</p>
          </div>
          <div class="banner-rod"></div><div class="banner-pendant"></div>
        </div>
      </div>
      <div class="date-side"><span class="event-date">${ev.date}</span></div>`;
    host.appendChild(row);
    // ambient motes drift inside every banner cloth — starlight on silk,
    // a handful of pure-CSS spans per banner (positions/timing randomised)
    const cloth = row.querySelector('.banner-cloth');
    const motes = document.createElement('span');
    motes.className = 'motes'; motes.setAttribute('aria-hidden', 'true');
    let mh = '';
    for (let k = 0; k < 11; k++) {
      const s = (1.5 + Math.random() * 2.6).toFixed(1);
      mh += `<i style="left:${(Math.random() * 96).toFixed(1)}%;top:${(Math.random() * 94).toFixed(1)}%;width:${s}px;height:${s}px;animation-duration:${(2.2 + Math.random() * 2.4).toFixed(2)}s;animation-delay:${(-Math.random() * 3).toFixed(2)}s"></i>`;
    }
    motes.innerHTML = mh;
    cloth.appendChild(motes);
    // Mehndi only: a paisley draws itself in henna-gold once the cloth has
    // unrolled — the function illustrates its own ritual (Pass 4)
    if (ev.n === 2) {
      cloth.insertAdjacentHTML('beforeend',
        `<svg class="henna" viewBox="0 0 52 72" aria-hidden="true">
           <path pathLength="100" d="M26 4 C40 20 44 34 44 46 C44 60 36 68 26 68 C16 68 8 60 8 46 C8 34 12 20 26 4 Z"/>
           <circle pathLength="100" cx="26" cy="45" r="7.5"/>
           <circle pathLength="100" cx="26" cy="25" r="3.4"/>
           <path pathLength="100" d="M18 57 C21 60 31 60 34 57"/>
         </svg>`);
    }
  });
  // banner unroll on IO 40%
  const unrollIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('unrolled'); unrollIO.unobserve(e.target); } });
  }, { threshold: 0.4 });
  $$('.banner', host).forEach((b) => unrollIO.observe(b));
  // script dates slide in from their side as each row enters (spec §S8)
  const rowIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); rowIO.unobserve(e.target); } });
  }, { threshold: 0.3 });
  $$('.event-row', host).forEach((r) => rowIO.observe(r));
  // car travel: progress × (container height − 120), lerped + sway on the
  // shared ticker. Pass 4 makes it a BARAAT: the car sheds marigold petals
  // and dust as it rides, bounces gently on its suspension, and each banner
  // it passes glows gold for a moment. Transform-only for the car itself.
  const timeline = $('#timeline'), car = $('#car');
  const trail = $('#baraat-trail'), tctx = trail ? trail.getContext('2d') : null;
  const rows = $$('.event-row', host);
  const banners = rows.map((r) => r.querySelector('.banner'));
  let targetTop = 0, curTop = 0, tlHeight = 0, tlWidth = 0, carCX = 0;
  const motes = [];
  let lastEmit = 0;
  function cacheSize() {
    tlHeight = timeline.offsetHeight; tlWidth = timeline.offsetWidth;
    carCX = car.offsetLeft + car.offsetWidth / 2; // the line sits at 54% on desktop, 28px on phones — read the car, don't assume
    if (trail) { trail.width = tlWidth; trail.height = tlHeight; }
  }
  function measure() {
    const r = timeline.getBoundingClientRect();
    const p = clamp01((innerHeight * 0.5 - r.top) / Math.max(1, r.height)); // anchor: car rides beside the row at viewport centre (f_057/f_068)
    targetTop = p * (Math.max(1, tlHeight) - 120);
  }
  addEventListener('scroll', measure, { passive: true });
  addEventListener('resize', () => { cacheSize(); measure(); });
  addEventListener('load', () => { cacheSize(); measure(); });
  cacheSize(); measure();
  onTick((now) => {
    const prev = curTop;
    curTop = lerp(curTop, targetTop, 0.08);
    const bounce = REDUCED ? 0 : Math.sin(now / 380) * 1.6; // suspension, ~2px
    car.style.transform = `translate3d(-50%, ${(curTop + bounce).toFixed(1)}px, 0) rotate(${(Math.sin(now / 900) * 2).toFixed(2)}deg)`;
    // the banner beside the car glows as the procession passes
    const carY = curTop + 34;
    rows.forEach((r, i) => {
      const mid = r.offsetTop + r.offsetHeight / 2;
      banners[i].classList.toggle('passing', Math.abs(mid - carY) < r.offsetHeight * 0.55);
    });
    // petal + dust trail on the timeline canvas (rested in eco mode)
    if (tctx && !REDUCED && !RG.eco) {
      const moving = Math.abs(curTop - prev) > 0.4;
      if (moving && now - lastEmit > 110 && motes.length < 90) {
        lastEmit = now;
        motes.push({ x: carCX + (Math.random() - 0.5) * 26, y: carY + 16 + Math.random() * 10,
          vx: (Math.random() - 0.5) * 0.5, vy: 0.5 + Math.random() * 0.7, r: 2 + Math.random() * 2.6,
          rot: Math.random() * Math.PI, life: 1, gold: Math.random() < 0.6 });
      }
      tctx.clearRect(0, 0, tlWidth, tlHeight);
      for (let i = motes.length - 1; i >= 0; i--) {
        const m = motes[i];
        m.x += m.vx + Math.sin(now / 500 + m.rot) * 0.3; m.y += m.vy; m.rot += 0.03; m.life -= 0.011;
        if (m.life <= 0) { motes.splice(i, 1); continue; }
        tctx.save(); tctx.translate(m.x, m.y); tctx.rotate(m.rot);
        tctx.fillStyle = m.gold ? `rgba(233,180,60,${(m.life * 0.75).toFixed(2)})` : `rgba(196,160,120,${(m.life * 0.4).toFixed(2)})`;
        tctx.beginPath(); tctx.ellipse(0, 0, m.r, m.r * 0.62, 0, 0, Math.PI * 2); tctx.fill();
        tctx.restore();
      }
    }
  });
})();

/* ---------------- S9 gallery carousel ---------------- */
(function gallery() {
  const host = $('#carousel'), thumbs = $('#thumbs'), ribbon = $('#caption-ribbon');
  const N = CONFIG.galleryCaptions.length;
  const slides = CONFIG.galleryCaptions.map((cap, i) => {
    const d = document.createElement('div'); d.className = 'slide';
    d.innerHTML = `<div class="slide-frame">
      <div class="slide-photo"><picture><source srcset="assets/gallery-${i + 1}.avif" type="image/avif"><img src="assets/gallery-${i + 1}.webp" alt="${cap}"></picture></div>
      <img class="slide-frame-img" src="assets/gallery-frame.webp" alt=""><div class="slide-shine"></div></div>`;
    host.appendChild(d); return d;
  });
  CONFIG.galleryCaptions.forEach((cap, i) => {
    const b = document.createElement('button');
    b.className = 'thumb'; b.type = 'button'; b.setAttribute('aria-label', cap);
    b.style.backgroundImage = `url('assets/gallery-thumb-${i + 1}.webp')`; // 96px thumbs — never the full photo
    b.addEventListener('click', () => { go(i); restart(); });
    thumbs.appendChild(b);
  });
  const thumbEls = $$('.thumb', thumbs);
  let active = 0, timer = null;
  /* Pass 4: the frames HANG. Each slide carries a pendulum state (angle +
     velocity) integrated on the shared ticker with a spring-damper; a slide
     change kicks the incoming frame, scroll velocity nudges them all, and
     they settle the way a real jharokha settles. The `rotate` property
     composes with the coverflow transform — the swing never fights it. */
  const swing = slides.map(() => ({ a: 0, v: 0 }));
  onTick((now, dt) => {
    if (REDUCED || RG.eco) return;
    const nudge = clamp01(RG.vel / 3000) * 0.35;
    slides.forEach((s, i) => {
      const st = swing[i];
      st.v += (-30 * st.a - 6 * st.v) * dt;
      st.a += st.v * dt;
      if (Math.abs(st.a) > 0.01 || Math.abs(st.v) > 0.01) s.style.rotate = st.a.toFixed(2) + 'deg';
      if (i === active) st.v += nudge * dt * 2;
    });
  });
  function layout() {
    slides.forEach((s, i) => {
      let off = i - active;
      if (off > N / 2) off -= N; if (off < -N / 2) off += N;
      const abs = Math.abs(off);
      s.style.transform = `translateX(${off * 62}%) scale(${abs === 0 ? 1 : 0.82}) rotateY(${off === 0 ? 0 : (off > 0 ? -10 : 10)}deg)`;
      // dimming is a CSS veil (.slide--side::after opacity) — no JS filter writes
      s.style.opacity = abs > 1 ? '0' : '1';
      s.style.pointerEvents = abs > 1 ? 'none' : 'auto';
      s.style.zIndex = String(10 - abs);
      s.classList.toggle('slide--side', abs !== 0);
      s.classList.toggle('is-live', abs === 0); // the centre photograph "develops" in (CSS scale)
      // A16: centre slide wears the gold frame; side slides the darker bronze frame
      const fimg = s.querySelector('.slide-frame-img');
      const want = abs === 0 ? 'assets/gallery-frame.webp' : 'assets/gallery-frame-bronze.webp';
      if (fimg && !fimg.src.endsWith(want)) fimg.src = want;
    });
    thumbEls.forEach((t, i) => t.classList.toggle('is-active', i === active));
    ribbon.textContent = CONFIG.galleryCaptions[active];
  }
  function go(i) {
    const dir = i > active ? 1 : -1;
    active = (i + N) % N; layout();
    swing[active].v += dir * 2.4; // the arriving frame swings in, then settles
  }
  function restart() { clearInterval(timer); timer = setInterval(() => go(active + 1), 3500); }
  $('#gal-prev').addEventListener('click', () => { go(active - 1); restart(); });
  $('#gal-next').addEventListener('click', () => { go(active + 1); restart(); });
  host.addEventListener('pointerenter', () => clearInterval(timer));
  host.addEventListener('pointerleave', restart);
  /* tilt-shine: the gold frame catches the light from the guest's hand —
     pointer on desktop, device tilt on mobile where the browser offers it
     without a permission prompt (silently absent otherwise) */
  host.addEventListener('pointermove', (e) => {
    const r = host.getBoundingClientRect();
    host.style.setProperty('--shine', (((e.clientX - r.left) / Math.max(1, r.width)) - 0.5).toFixed(3));
  });
  addEventListener('deviceorientation', (e) => {
    if (e.gamma == null) return;
    host.style.setProperty('--shine', Math.max(-0.5, Math.min(0.5, e.gamma / 60)).toFixed(3));
  }, { passive: true });
  layout(); restart();
})();

/* ---------------- S12 wishes wall (seeded from CONFIG) ---------------- */
function wishNote(w, fresh) {
  const d = document.createElement('div');
  d.className = 'wish-note' + (fresh ? ' fresh' : '');
  d.innerHTML = `<p class="wish-quote">“${w.quote}”</p><p class="wish-attr">— ${w.by}</p>`;
  return d;
}
const wishesGrid = $('#wishes-grid');
CONFIG.wishes.forEach((w) => wishesGrid.appendChild(wishNote(w, false)));

/* ---------------- S11 RSVP ---------------- */
(function rsvp() {
  let attend = 'accept', guests = 1;
  $$('.attend-btn').forEach((b) => b.addEventListener('click', () => {
    $$('.attend-btn').forEach((x) => x.classList.remove('is-active'));
    b.classList.add('is-active'); attend = b.dataset.attend;
  }));
  const count = $('#guest-count');
  $('#guest-minus').addEventListener('click', () => { guests = Math.max(1, guests - 1); count.textContent = guests; });
  $('#guest-plus').addEventListener('click', () => { guests = Math.min(10, guests + 1); count.textContent = guests; });
  $('#rsvp-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#f-name').value.trim();
    const err = $('#f-error');
    if (!name) { err.hidden = false; $('#f-name').focus(); return; }
    err.hidden = true;
    $('#rsvp-success').hidden = false;
    // the peacock fans its tail behind the seal — the house motif, with a job
    const fan = $('#peacock-fan');
    if (fan) fan.classList.add('open');
    makeEntryPass(name, guests, attend);
    if (window.launchWishLantern) window.launchWishLantern(name); // the guest's name rises over the desert finale
    const wish = $('#f-wish').value.trim();
    if (wish) wishesGrid.prepend(wishNote({ quote: wish, by: name }, true));
  });
  /* The royal entry pass (Pass 4): after RSVP the guest takes the evening
     home — a designed pass with their name, party size and the couple's
     monogram, drawn on a client-side canvas. No server, no tracking. */
  function makeEntryPass(name, guests, attend) {
    try {
      const cv = document.createElement('canvas'); cv.width = 1000; cv.height = 560;
      const g = cv.getContext('2d');
      g.fillStyle = '#f7f0de'; g.fillRect(0, 0, 1000, 560);
      const grad = g.createLinearGradient(0, 0, 1000, 560);
      grad.addColorStop(0, 'rgba(233,199,102,.20)'); grad.addColorStop(1, 'rgba(201,150,46,.05)');
      g.fillStyle = grad; g.fillRect(0, 0, 1000, 560);
      g.strokeStyle = '#c9962e'; g.lineWidth = 3; g.strokeRect(18, 18, 964, 524);
      g.lineWidth = 1; g.strokeRect(30, 30, 940, 500);
      g.textAlign = 'center'; g.fillStyle = '#6e1b1b';
      try { g.letterSpacing = '6px'; } catch (e) {}
      g.font = '600 25px Jost, sans-serif';
      g.fillText('ROYAL ENTRY PASS', 500, 92);
      g.font = '92px "Great Vibes", cursive'; g.fillStyle = '#8a5a13';
      g.fillText(CONFIG.monogram, 500, 205);
      g.font = '54px "Playfair Display", serif'; g.fillStyle = '#3a2a1a';
      g.fillText(name.slice(0, 34), 500, 300);
      g.font = '500 27px Jost, sans-serif'; g.fillStyle = '#6e1b1b';
      g.fillText(attend === 'accept' ? `Guests: ${guests} · Joyfully Accepting` : 'With You in Spirit', 500, 356);
      g.font = '500 24px Jost, sans-serif'; g.fillStyle = '#5a4632';
      g.fillText(`${CONFIG.dateLong} · ${CONFIG.venueTime} onwards`, 500, 414);
      g.fillText(CONFIG.venueName.charAt(0) + CONFIG.venueName.slice(1).toLowerCase() + ', ' + CONFIG.venueAddress, 500, 452);
      g.font = '600 22px Jost, sans-serif'; g.fillStyle = '#8a5a13';
      g.fillText(CONFIG.hashtag, 500, 508);
      const url = cv.toDataURL('image/png');
      $('#entry-pass-img').src = url;
      const link = $('#entry-pass-link');
      link.href = url;
      $('#entry-pass').hidden = false;
    } catch (e) { /* the pass is a keepsake, never a blocker */ }
  }
  $('#write-wish').addEventListener('click', () => {
    $('#f-wish').scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => $('#f-wish').focus({ preventScroll: true }), 600);
  });
})();

/* ---------------- wishes rise as lanterns over the desert finale ----------------
   The closing desert is dusk; lanterns drift up through the finale zone —
   a few ambient ones, plus a named lantern for every guest who RSVPs.
   Pure CSS shapes + keyframes: no images, no libraries. */
(function lanterns() {
  const layer = $('#lantern-layer');
  if (!layer) return;
  const finale = $('.finale');
  let alive = 0;
  function spawn(name) {
    if (alive >= 7) return;
    const el = document.createElement('div');
    el.className = 'lantern';
    const rise = Math.max(620, finale.offsetHeight + 140);
    el.style.left = (6 + Math.random() * 88) + '%';
    el.style.setProperty('--rise', rise + 'px');
    el.style.setProperty('--sway', (Math.random() * 56 - 28).toFixed(0) + 'px');
    el.style.setProperty('--dur', (15 + Math.random() * 9).toFixed(1) + 's');
    el.innerHTML = '<div class="lantern-body"></div>' + (name ? `<div class="lantern-name"></div>` : '');
    if (name) el.querySelector('.lantern-name').textContent = name;
    layer.appendChild(el); alive++;
    el.addEventListener('animationend', () => { el.remove(); alive--; });
  }
  window.launchWishLantern = (name) => {
    finale.scrollIntoView({ behavior: 'smooth', block: 'end' });
    setTimeout(() => spawn(name), 650);
  };
  // ambient lanterns: keep a small living population whenever the finale is
  // on screen (first one rises immediately, then the sky tops itself up)
  let finaleVisible = false;
  new IntersectionObserver((es) => {
    finaleVisible = es[0].isIntersecting;
    if (finaleVisible) spawn(null);
  }, { threshold: 0.05 }).observe(finale);
  setInterval(() => { if (finaleVisible && !document.hidden && alive < 3) spawn(null); }, 4200);
  // the three seeded wishes are already in the sky when the guest arrives
  const seedIO = new IntersectionObserver((es) => {
    if (!es[0].isIntersecting) return;
    seedIO.disconnect();
    CONFIG.wishes.forEach((w, i) => setTimeout(() => spawn(w.by.split(',')[0]), i * 1400));
  }, { threshold: 0.2 });
  seedIO.observe(finale);
  // night falls on the finale: stars come out over the desert (Pass 4)
  new IntersectionObserver((es) => {
    finale.classList.toggle('night', es[0].isIntersecting);
  }, { threshold: 0.25 }).observe(finale);
})();

/* ---------------- masked word reveals (Pass 4) ----------------
   Section headings enter word by word, each word rising from behind its
   own overflow mask on the shared expo curve — the editorial reveal, not
   a soft fade. The headings stay in the shared .rv reveal set, so they
   fire on the same fonts-gated observer as everything else. */
(function wordStagger() {
  $$('.caps-h, .script-h, .overline').forEach((h) => {
    if (h.closest('#s1, #s2')) return; // hero + sunrise titles run their own choreography
    const words = h.textContent.trim().split(/\s+/);
    if (words.length < 2) return;
    h.innerHTML = words.map((w, i) => `<span class="wmask"><span class="w" style="--wi:${i}">${w}</span></span>`).join(' ');
    h.classList.add('has-words');
  });
})();

/* ---------------- static reveals ---------------- */
watchReveals(document);

/* ---------------- Pass 4 utilities: calendar, replay, magnetic ----------------
   Add-to-Calendar is a real .ics download built from CONFIG (the wedding
   instant is already an absolute UTC time — the file is correct in every
   time zone). Replay re-runs the whole opening for the family member a
   guest wants to show it to. Magnetic hover is pointer-fine only. */
(function utilities() {
  function ics() {
    const dt = (ms) => new Date(ms).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Royal Gateway//Invite//EN', 'BEGIN:VEVENT',
      `UID:${Date.now()}@royal-gateway`, `DTSTAMP:${dt(Date.now())}`,
      `DTSTART:${dt(CONFIG.weddingInstantUTC)}`, `DTEND:${dt(CONFIG.weddingInstantUTC + 3 * 36e5)}`,
      `SUMMARY:${CONFIG.groomName} & ${CONFIG.brideName} — Wedding`,
      `LOCATION:${CONFIG.venueName}\\, ${CONFIG.venueAddress}`,
      `DESCRIPTION:${CONFIG.hashtag}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([body], { type: 'text/calendar' }));
    a.download = 'rahul-priya-wedding.ics';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }
  ['cal-btn-1', 'cal-btn-2'].forEach((id) => { const b = document.getElementById(id); if (b) b.addEventListener('click', ics); });
  const replay = $('#replay-btn');
  if (replay) replay.addEventListener('click', () => { scrollTo(0, 0); setTimeout(() => location.reload(), 60); });
  /* Map facade (Pass 6, gap-list upgrade 10): the venue map is a painted
     panel until a guest asks for the live map — no third-party iframe is
     fetched on arrival, and the fallback art is the face everyone sees. */
  const mapBox = $('#venue-map'), mapBtn = $('#map-open');
  if (mapBox && mapBtn) mapBtn.addEventListener('click', () => {
    const fr = mapBox.querySelector('iframe');
    if (fr && !fr.src) fr.src = fr.dataset.src;
    mapBox.classList.add('live');
  });
  /* Elders' call row (Pass 6): rendered ONLY when CONFIG.hosts carries real
     numbers the client supplied — with an empty list this stays hidden and
     the demo ships no contact details at all. */
  const hostRow = $('#host-row'), hostBtns = $('#host-btns');
  if (hostRow && hostBtns && Array.isArray(CONFIG.hosts) && CONFIG.hosts.length) {
    CONFIG.hosts.forEach((h) => {
      if (h.phone) {
        const a = document.createElement('a');
        a.className = 'host-btn'; a.href = 'tel:' + h.phone.replace(/[\s()-]/g, '');
        a.textContent = '☎ CALL ' + (h.name || 'THE FAMILY').toUpperCase();
        hostBtns.appendChild(a);
      }
      if (h.whatsapp) {
        const a = document.createElement('a');
        a.className = 'host-btn'; a.href = 'https://wa.me/' + String(h.whatsapp).replace(/\D/g, '');
        a.target = '_blank'; a.rel = 'noopener';
        a.textContent = '✆ WHATSAPP ' + (h.name || 'THE FAMILY').toUpperCase();
        hostBtns.appendChild(a);
      }
    });
    if (hostBtns.children.length) hostRow.hidden = false;
  }
  /* Keepsake card (Pass 6, gap-list differentiator 6): the finale is the
     screen guests screenshot — this hands them the designed version to
     take home: palace art, the couple's names, the date and the hashtag,
     drawn on a client-side canvas. No server, no tracking. */
  const keepBtn = $('#keepsake-btn');
  if (keepBtn) keepBtn.addEventListener('click', () => {
    try {
      const img = new Image();
      img.onload = () => {
        try {
          const cv = document.createElement('canvas'); cv.width = 1080; cv.height = 1350;
          const g = cv.getContext('2d');
          g.fillStyle = '#f7f0de'; g.fillRect(0, 0, 1080, 1350);
          g.drawImage(img, 0, 0, 1080, 620);
          const fade = g.createLinearGradient(0, 430, 0, 660);
          fade.addColorStop(0, 'rgba(247,240,222,0)'); fade.addColorStop(1, 'rgba(247,240,222,1)');
          g.fillStyle = fade; g.fillRect(0, 430, 1080, 230);
          g.strokeStyle = '#c9962e'; g.lineWidth = 3; g.strokeRect(26, 26, 1028, 1298);
          g.lineWidth = 1; g.strokeRect(40, 40, 1000, 1270);
          g.textAlign = 'center';
          g.font = '110px "Great Vibes", cursive'; g.fillStyle = '#8a5a13';
          g.fillText(CONFIG.monogram, 540, 760);
          g.font = '84px "Great Vibes", cursive'; g.fillStyle = '#6e1b1b';
          g.fillText(`${CONFIG.groomName} & ${CONFIG.brideName}`, 540, 880);
          try { g.letterSpacing = '5px'; } catch (e) {}
          g.font = '600 30px Jost, sans-serif'; g.fillStyle = '#3a2a1a';
          g.fillText(CONFIG.dateLong.toUpperCase(), 540, 985);
          g.font = '500 27px Jost, sans-serif'; g.fillStyle = '#5a4632';
          g.fillText(CONFIG.venueName.charAt(0) + CONFIG.venueName.slice(1).toLowerCase() + ', ' + CONFIG.venueAddress, 540, 1040);
          g.fillText(CONFIG.venueTime + ' onwards', 540, 1090);
          if (guestName) {
            g.font = 'italic 34px "Cormorant Garamond", serif'; g.fillStyle = '#8a5a13';
            g.fillText('With love, for ' + guestName, 540, 1170);
          }
          g.font = '600 26px Jost, sans-serif'; g.fillStyle = '#8a5a13';
          g.fillText(CONFIG.hashtag, 540, 1245);
          const a = document.createElement('a');
          a.href = cv.toDataURL('image/png');
          a.download = 'royal-gateway-keepsake.png';
          document.body.appendChild(a); a.click(); a.remove();
        } catch (e) { /* a keepsake must never break the farewell */ }
      };
      img.src = 'assets/palace-sunset.webp';
    } catch (e) {}
  });
  if (window.matchMedia && matchMedia('(pointer: fine)').matches && !REDUCED) {
    $$('.btn-gold, .nav-btn').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `translate(${(x * 6).toFixed(1)}px, ${(y * 4).toFixed(1)}px)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
  }
})();
