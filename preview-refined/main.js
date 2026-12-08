/* ================================================================
   THE ROYAL GATEWAY — hand-coded replica v2 (per BUILD-SPEC.md)
   ALL client-editable content lives in CONFIG below. Swap names,
   dates, venues, family, events and wishes here only.
   Stage 10: the demo couple is REPLACED by the real client —
   Manuj Arora & Angel Rajput, Lohagarh Fort Resort, Jaipur,
   24–25 January 2027 — per CLIENT-DETAILS.md (4 Dec 2026). Main text
   follows the Garv & Isha invite (garvitisha.in) per the client's
   own requirement; design/motion stays Royal Gateway + Lohagarh.
   ================================================================ */
const CONFIG = {
  /* Which family's link this is: 'groom' (default, the template as filmed) or
     'bride' — swaps name order, couple-card order and family order so ONE build
     serves both sides' personalised links (?side=bride). Demo default: groom. */
  side: 'groom',
  groomName: 'Manuj', brideName: 'Angel',
  groomFull: 'MANUJ ARORA', brideFull: 'ANGEL RAJPUT',
  groomParents: 'Son of Mrs. Hema & Mr. Ramesh Arora',
  brideParents: 'Daughter of Mrs. Kamini & Mr. Rohit Rajput',
  monogram: 'M & A',
  hashtag: '#ManujWedsAngel',
  weddingDateISO: '2027-01-25T19:00:00+05:30',
  /* the same moment pinned as an absolute UTC instant (19:00 IST = 13:30 UTC),
     so every guest worldwide counts down to the identical second */
  weddingInstantUTC: Date.UTC(2027, 0, 25, 13, 30, 0),
  dateLine1: 'MONDAY, 25', dateLine2: 'JANUARY 2027',
  dateLong: 'Monday, 25 January 2027',
  closingDate: 'MONDAY, 25 JANUARY 2027',
  venueName: 'LOHAGARH FORT RESORT',
  venueAddress: 'NH-8, Kukas, Jaipur',
  venueTime: '7:00 PM',
  mapsQuery: 'Lohagarh Fort Resort Kukas Jaipur',
  inviteBody: 'Mrs. Kamini & Mr. Rohit Rajput solicit your gracious presence & blessings on the auspicious occasion of the wedding of their daughter Angel with Manuj, son of Mrs. Hema & Mr. Ramesh Arora.',
  scratchSub: 'Scratch to unveil the dates',
  scratchReveal: ["We're Getting Married!", '24 – 25 January 2027', '7:00 PM onwards', 'Save the date and join us in celebration'],
  family: [
    { side: "The Groom's Family", members: [
      { name: 'RAMESH ARORA', role: 'FATHER OF THE GROOM', art: 'brother' },
      { name: 'HEMA ARORA', role: 'MOTHER OF THE GROOM', art: 'sister' } ] },
    { side: "The Bride's Family", members: [
      { name: 'ROHIT RAJPUT', role: 'FATHER OF THE BRIDE', art: 'brother' },
      { name: 'KAMINI RAJPUT', role: 'MOTHER OF THE BRIDE', art: 'sister' } ] }
  ],
  events: [
    { n: 1, name: 'SANGEET', icon: 'butterfly', note: null, date: '24 Jan 2027', time: '6:00 PM', venue: 'Lohagarh Fort Resort', mood: 'The Starlit Soirée', utc: Date.UTC(2027, 0, 24, 12, 30, 0) },
    { n: 2, name: 'HALDI', icon: 'lotus', note: null, date: '25 Jan 2027', time: '10:30 AM', venue: 'Lohagarh Fort Resort', mood: 'The Sun-Kissed Soirée', utc: Date.UTC(2027, 0, 25, 5, 0, 0) },
    { n: 3, name: 'WEDDING CEREMONY', icon: 'rings', note: 'Pheras at the Jal Mandap<br>on the water, beneath the sacred tree', date: '25 Jan 2027', time: '7:00 PM', venue: 'Lohagarh Fort Resort', mood: 'The Royal Pheras', utc: Date.UTC(2027, 0, 25, 13, 30, 0) }
  ],
  galleryCaptions: ['The Wedding Mandap', 'The Jharokha', 'The Lake Palace', 'The Royal Mandapam', 'The Palace Gardens', 'The Sunset Terrace', 'The Grand Durbar Hall'],
  wishes: [
    { quote: 'So happy for you both! Wishing you a lifetime of love and laughter', by: 'Parth Goyal & Family' }, /* Stage 16 · T9: named family voices, not anonymous filler */
    { quote: "Can't wait to dance at your sangeet!", by: 'Arora Family' },
    { quote: 'May your life together be as beautiful as your love story', by: 'Rajput Family' }
  ],
  /* Elders' call row (Pass 6 — Garv&Isha's one genuinely better idea):
     REAL client-supplied numbers only. Stage 10: the client's RSVP
     contact goes live — Parth Goyal (CLIENT-DETAILS.md, 4 Dec 2026).
     Placeholder or invented numbers must NEVER be shipped here. */
  hosts: [{ name: 'Parth Goyal', phone: '+91 75971 10008', whatsapp: '917597110008' }],
  /* Hindi strings (Pass 7 — bilingual EN/हिंदी toggle). The English values
     above are the template-exact default; these are used ONLY in Hindi mode,
     via T(key). Names/dates/venues are translated here so the whole page —
     including CONFIG-rendered family, events, gallery and wishes — flips. */
  i18nHi: {
    groomName: 'मनुज', brideName: 'एंजेल',
    groomFull: 'मनुज अरोड़ा', brideFull: 'एंजेल राजपूत',
    groomParents: 'श्रीमती हेमा और श्री रमेश अरोड़ा के पुत्र',
    brideParents: 'श्रीमती कामिनी और श्री रोहित राजपूत की पुत्री',
    venueName: 'लोहागढ़ फोर्ट रिसॉर्ट',
    venueAddress: 'एनएच-८, कुकास, जयपुर',
    venueTime: 'शाम ७:००',
    dateLine1: 'सोमवार, २५', dateLine2: 'जनवरी २०२७',
    dateLong: 'सोमवार, २५ जनवरी २०२७',
    closingDate: 'सोमवार, २५ जनवरी २०२७',
    inviteBody: 'श्रीमती कामिनी और श्री रोहित राजपूत अपनी पुत्री एंजेल के, श्रीमती हेमा और श्री रमेश अरोड़ा के पुत्र मनुज के साथ विवाह के पावन अवसर पर आपकी गरिमामयी उपस्थिति और आशीर्वाद की कामना करते हैं।',
    scratchSub: 'तिथियाँ जानने के लिए खुरचें',
    scratchReveal: ['हमारी शादी हो रही है!', '२४ – २५ जनवरी २०२७', 'शाम ७:०० बजे से', 'तिथि सहेजें और उत्सव में पधारें'],
    family: [
      { side: 'दूल्हे का परिवार', members: [
        { name: 'रमेश अरोड़ा', role: 'दूल्हे के पिता' },
        { name: 'हेमा अरोड़ा', role: 'दूल्हे की माता' } ] },
      { side: 'दुल्हन का परिवार', members: [
        { name: 'रोहित राजपूत', role: 'दुल्हन के पिता' },
        { name: 'कामिनी राजपूत', role: 'दुल्हन की माता' } ] }
    ],
    events: [
      { name: 'संगीत', mood: 'तारों भरी शाम', note: null, date: '२४ जनवरी २०२७', time: 'शाम ६:००', venue: 'लोहागढ़ फोर्ट रिसॉर्ट' },
      { name: 'हल्दी', mood: 'धूप भरी सुबह', note: null, date: '२५ जनवरी २०२७', time: 'सुबह १०:३०', venue: 'लोहागढ़ फोर्ट रिसॉर्ट' },
      { name: 'विवाह समारोह', mood: 'शाही फेरे', note: 'जल मंडप में फेरे — पानी पर, पवित्र वृक्ष के नीचे', date: '२५ जनवरी २०२७', time: 'शाम ७:००', venue: 'लोहागढ़ फोर्ट रिसॉर्ट' }
    ],
    galleryCaptions: ['विवाह मंडप', 'झरोखा', 'झील महल', 'शाही मंडप', 'महल के बाग़', 'सूर्यास्त छत', 'भव्य दरबार हॉल'],
    wishes: [
      { quote: 'आप दोनों के लिए बहुत खुश हूँ! जीवन भर के प्यार और हँसी की शुभकामनाएँ', by: 'एक पारिवारिक मित्र' },
      { quote: 'आपके संगीत में नाचने का बेसब्री से इंतज़ार है!', by: 'एक शुभचिंतक' },
      { quote: 'आपका साथ का जीवन आपके प्यार की कहानी जितना ही सुंदर हो', by: 'एक शुभचिंतक' }
    ]
  }
};

/* ---------------- helpers ---------------- */
const $ = (s, c) => (c || document).querySelector(s);
const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const lerp = (a, b, t) => a + (b - a) * t;
/* Stage 2 · smootherstep — slow start, fast middle, gentle settle: the
   camera-move curve. A scrubbed zoom mapped through it reads like a dolly
   instead of a linear slide. */
const smooth01 = (t) => { t = clamp01(t); return t * t * (3 - 2 * t); };
const REDUCED = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

/* ---------------- Pass 7: bilingual EN/हिंदी ----------------
   LANG is the page's language ('en' = the template-exact default, 'hi' =
   the Hindi table in CONFIG.i18nHi + STR below). T(key) reads a CONFIG
   value in the current language; S(key) reads a static UI string. The
   English default is byte-identical to the shipped template — the toggle
   only ever ADDS the Hindi rendering on top of it. */
let LANG = 'en';
function T(key) {
  return (LANG === 'hi' && CONFIG.i18nHi && CONFIG.i18nHi[key] !== undefined)
    ? CONFIG.i18nHi[key] : CONFIG[key];
}
/* canvas font stacks per language (Pass 7): the Devanagari faces join the
   stack in Hindi mode so canvas-drawn keepsakes render in the same faces
   as the page; Latin text is unaffected either way. */
function canvasFonts() {
  return LANG === 'hi'
    ? { script: '"Rozha One", "Great Vibes", cursive', serif: '"Tiro Devanagari Hindi", "Cormorant Garamond", serif', sans: '"Tiro Devanagari Hindi", "Cinzel", serif' }
    : { script: '"Great Vibes", cursive', serif: '"Cormorant Garamond", Georgia, serif', sans: '"Cinzel", serif' };
}
/* Pass 16 · fit a guest's name inside the card: a name typed in ALL CAPS
   (or a 42-char ?to= name) measures wider than the canvas — the entry
   pass drew it straight past the gold frame. Shrink the font until the
   line fits maxW, never below ~55% of the base size (below that it reads
   as a different hierarchy, not a name). No truncation — the whole name
   stays on the card. */
function fitFont(g, text, px, maxW, stack, style) {
  let s = px;
  const font = (n) => `${style ? style + ' ' : ''}${n}px ${stack}`;
  g.font = font(s);
  while (s > Math.round(px * 0.55) && g.measureText(text).width > maxW) {
    s = Math.max(Math.round(px * 0.55), Math.round(s * 0.92));
    g.font = font(s);
  }
}
/* the venue's display name: title-cased English in the demo, the Hindi
   name as-is in Hindi mode (Devanagari has no case to title). Stage 5:
   per-word title case — the old first-letter-only form painted the entry
   pass and keepsake as the venue name in sentence case. */
function venueTitleCase() {
  return LANG === 'hi' ? T('venueName')
    : CONFIG.venueName.toLowerCase().split(' ').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}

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
      let shouldEco = emaMs > 19.5;
      /* Stage 6 · probe hook (harness only): window.__rgNoEco holds eco
         off so ambient-motion proofs can run under software rendering,
         where frames are slow for reasons that don't exist on a guest's
         phone (no hardware compositing). Guests never set the flag, so
         the governor behaves exactly as before for them. */
      if (window.__rgNoEco) shouldEco = false;
      if (shouldEco !== RG.eco) { RG.eco = shouldEco; document.body.classList.toggle('eco', shouldEco); }
    }
    for (const f of TICKERS) { try { f(now, dt); } catch (e) {} }
    requestAnimationFrame(frame);
  })(performance.now());
})();

/* ---------------- Stage 2 · S1 layered pointer parallax + breathing light ----------------
   On the shared ticker, so the gate's depth and light move on the same
   clock as everything else. Pointer targets lerp toward the guest's hand
   (idle: a slow autonomous drift, so touch guests feel the depth too);
   the warm wash and the arch-mouth glow breathe on slow sines once the
   gate is alive (beat ≥ 3). Writes only on change; off entirely under
   reduced motion (lgSetBeat sets static values there). NOT frozen in eco
   mode (Round 2): these are a few change-guarded CSS-var writes, ~free
   next to the petal canvas and baraat trail that eco still sheds — and
   eco engages on any slow device, which would otherwise leave the gate
   dead and static, the exact cheap feel Stage 2 exists to remove. */
let lgBeat = 0, lgPxT = 0, lgPyT = 0, lgPx = 0, lgPy = 0, lgWarm = 0, lgFlare = 0,
  lgPxW = 0, lgPyW = 0, lgWarmW = -1, lgGlowW = -1, lgFlareW = -1, lgLastPtr = 0;
addEventListener('pointermove', (e) => {
  if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
  if (!document.querySelector('#s1') || opened) return;
  lgPxT = (e.clientX / innerWidth) * 2 - 1;
  lgPyT = (e.clientY / innerHeight) * 2 - 1;
  lgLastPtr = performance.now();
}, { passive: true });
onTick((now) => {
  const hero = document.querySelector('#s1');
  if (!hero || opened || REDUCED) return;
  if (now - lgLastPtr > 5000) { // idle: slow autonomous drift
    lgPxT = Math.sin(now / 7000) * 0.4;
    lgPyT = Math.sin(now / 9000 + 1) * 0.3;
  }
  lgPx = lerp(lgPx, lgPxT, 0.05); lgPy = lerp(lgPy, lgPyT, 0.05);
  if (Math.abs(lgPx - lgPxW) > 0.002) { hero.style.setProperty('--lg-px', lgPx.toFixed(3)); lgPxW = lgPx; }
  if (Math.abs(lgPy - lgPyW) > 0.002) { hero.style.setProperty('--lg-py', lgPy.toFixed(3)); lgPyW = lgPy; }
  lgWarm = lerp(lgWarm, lgBeat >= 3 ? 1 : 0, 0.03);
  const br = 0.5 + 0.5 * Math.sin(now / 1000 * (Math.PI * 2 / 7));
  const warmV = lgWarm * (0.88 + 0.12 * br);
  if (Math.abs(warmV - lgWarmW) > 0.003) { hero.style.setProperty('--lg-warm', warmV.toFixed(3)); lgWarmW = warmV; }
  const glowV = lgWarm * (0.5 + 0.18 * Math.sin(now / 1000 * (Math.PI * 2 / 5.3) + 1.2));
  if (Math.abs(glowV - lgGlowW) > 0.003) { hero.style.setProperty('--lg-glow', glowV.toFixed(3)); lgGlowW = glowV; }
  lgFlare = lerp(lgFlare, hero.classList.contains('ribbon-open') ? 0.8 : 0, 0.05);
  if (Math.abs(lgFlare - lgFlareW) > 0.003) { hero.style.setProperty('--lg-flare', lgFlare.toFixed(3)); lgFlareW = lgFlare; }
});
/* Stage 2 · finale parallax: the whole desert scene (plate + caravan,
   which stay registered to each other) drifts ±10 px against the static
   closing text as the guest scrolls through the finale. One
   change-guarded var write per frame — NOT eco-gated (Round 2, same
   reason as the gate parallax above: the headline motion must survive
   the performance floor on a slow device). */
const finaleEl = document.querySelector('.finale');
let finPxW = 0;
onTick(() => {
  if (!finaleEl || REDUCED || RG.progress < 0.75) return;
  const r = finaleEl.getBoundingClientRect();
  if (r.top >= innerHeight || r.bottom <= 0) return;
  const p = clamp01((innerHeight - r.top) / (innerHeight + r.height));
  const v = lerp(-1, 1, p);
  if (Math.abs(v - finPxW) > 0.01) { finaleEl.style.setProperty('--fin-px', v.toFixed(3)); finPxW = v; }
});
/* V3 RESCUE · THE DOLLY IS REMOVED (owner, 7 Dec 22:32 IST, from his own
   phone recording: "Lohagarh fort me zoom ki jagah kuch or acha kar" —
   "Bahut laggy hai"). The friction dolly scaled #hero-zoom 1→2.6 and the
   colour painting 1→1.24 for 3.6 s: a full-screen raster rescaled every
   frame — the prime tearing suspect on his phone, and the soft smear in
   his recording. It is replaced by a DISSOLVE IN PLACE: the doors swing
   open, Beat 3 raises the full-colour gate beneath the still-opaque
   pencil layer, and the pencil layer's own 2.2 s fade IS the conversion
   — the sketch gate melts into the real coloured Lohagarh gate where it
   stands, with the warm light (Beat 4) blooming as the colour arrives.
   NO scale transform is applied to any large painting layer anywhere in
   the entry; the only animated properties are opacity. The golden swell
   sounds as the colour lands; the camera-glide whoosh is retired with
   the camera. Reduced motion: the classes produce the end state, as
   before — no transform is set there either. */
function startDissolve() {
  /* Nothing to drive: the dissolve is pure CSS opacity (Beat 3 + the
     pencil layer's fade, see style.css). This hook stays so the
     ceremony's callers keep one obvious seam — and so no future edit
     reintroduces a transform here by accident. */
}

/* ---------------- preloader: EVERYTHING cached before the gateway is shown ----------------
   The hero used to paint while its art was still downloading ("the first thing
   just loads"). Now the preloader tracks every image + the webfonts + the music
   file; only when all of them have settled does it fade and reveal Tap to Open,
   so a guest never sees a pop-in anywhere on the page. A per-asset error still
   counts as settled (a broken asset must not trap the guest on the loader), and
   a failsafe guarantees the same (15 s originally; 6 s since the V3 UX pass,
   7 Dec — the gate only waits for the sketch + fonts, and a guest on a slow
   connection should meet the cover, not a loading screen). */
(function preloader() {
  const bar = $('#load-fill'), pct = $('#load-pct'), wrap = $('#preloader'), ring = $('#load-ring');
  if (!wrap) return;
  /* Prioritised phases — the gateway's own art loads first, then the page,
     then the music — but the gate still waits for ALL of it (the owner's
     rule: everything is in before the guest arrives). AVIF where the browser
     supports it (~45% lighter), WebP otherwise; the format is sniffed with a
     1-pixel test image so the preloader fetches exactly what the page will. */
  /* Flow integration (6 Dec): lohagarh-line / -convert / -colour left
     this list — the entry's sketch, conversion and colour layers (and
     S2's gate) now wear the generated Flow pair (flow-sketch/flow-hero),
     wired explicitly in GATE/WARM below and in style.css. */
  const AVIF_NAMES = ['palace-sunset', 'aravalli-footer', 'groom', 'bride',
    /* Stage 6 · jaali / banner-cloth / map-fallback moved here from WEBP_NAMES:
       their AVIF files exist (no alpha — verified by pix_fmt) and are
       10-37% lighter; the CSS image-set rules serve the same files. */
    'jaali', 'banner-cloth', 'map-fallback',
    /* Stage 7 · brother / sister portraits: opaque (yuv420p), SVT crf 34,
       45.6+53.7 KB WebP → 34.4+40.5 KB AVIF; served via image-set below. */
    'brother', 'sister'];
  /* Option A (applied Stage 10, owner's go-ahead 4 Dec 22:55 IST): the S9
     gallery full photos + frames are NOT in the preload gate — the thumbs
     stay gated. The gallery arms lazily ~1000 px before S9 (see gallery()
     below). Saves ~883 KB (AVIF) / ~1.24 MB (WebP-only) off the gate. */
  const WEBP_NAMES = ['mandala-side', 'mandala-teal', 'lotus', 'seal', 'car-top',
    'banner-hardware',
    'icon-lotus', 'icon-palette', 'icon-butterfly', 'icon-rings', 'icon-elephant', 'desert-caravan']; // Pass 8: WebP-only — this ffmpeg's AVIF encoder drops the alpha plane (verified: decoded AVIF alpha is 255 everywhere), so the transparent caravan layer ships as WebP, never AVIF
  const total = AVIF_NAMES.length + WEBP_NAMES.length + 2; // + fonts + music
  let done = 0, finished = false, lazyKick = () => {}, warmKick = () => {}; // both assigned once the AVIF sniff resolves (below)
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
    lazyKick(); // Stage 1: the S2 chain starts loading now — it rides in during the S1 beats, not behind the gate
    warmKick(); // Restored-build re-choreography: every non-cover asset streams in behind the sketch cover — the gate no longer waits for it
    setTimeout(() => {
      wrap.classList.add('done');
      document.body.classList.remove('is-loading');
      startLohagarhBeats(); // the entry ceremony begins as the panels part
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
  window.__rgAvifP = avifOK; // Stage 8 · the scratch canvas init runs at script
  // load, before this promise resolves — it awaits the same promise instead
  // of reading the (still unset) window.__rgAvif flag and falling back to WebP.
  avifOK.then((ok) => {
    window.__rgAvif = ok; // Stage 8 · probe hook + scratch-canvas texture choice (guests never set it)
    /* Stage 6 · the S2 chain plates are lazy (never in the gate) but their
       AVIF files exist and are ~38% lighter than the WebP the lazy loader
       used to fetch (arch 223->120KB, corridor 291->186KB, courtyard
       154->112KB, couple 209->120KB) — AVIF_LAZY routes them through AVIF
       without pulling them into the gate (AVIF_NAMES is the gate list). */
    const AVIF_LAZY = ['lohagarh-arch', 'lohagarh-corridor', 'lohagarh-courtyard', 'couple-lohagarh', 'shahi-road'];
    /* Fold-in #10 · phones (<=720px) fetch the 900px WebP variants of the
       heavy plates from assets/m/ — same art, roughly a third of the bytes. */
    const PHONE = window.matchMedia && matchMedia('(max-width: 720px)').matches;
    const M_VARIANTS = ['lohagarh-arch', 'lohagarh-corridor', 'lohagarh-courtyard', 'shahi-road', 'palace-sunset'];
    const fmt = (n) => (PHONE && M_VARIANTS.includes(n)) ? `assets/m/${n}.webp` : `assets/${n}.${ok && (AVIF_NAMES.includes(n) || AVIF_LAZY.includes(n)) ? 'avif' : 'webp'}`;
    /* Restored-build re-choreography (owner, 6 Dec): the gate waits ONLY
       for the pencil sketch itself and the fonts — the conversion +
       colour frames are warmed FIRST the moment the cover lands (the
       earliest any guest can reach the conversion is ~3 s after the tap:
       diya cascade + seal crack + the ribbon's own second), so they are
       always in hand before the sketch needs to become the fort. */
    /* Flow integration (6 Dec): the sketch + colour frames named above
       are now the generated Flow pair, wired explicitly here. */
    const GATE = [PHONE ? 'assets/m/flow-sketch.webp' : 'assets/flow-sketch.webp'];
    const WARM = [PHONE ? 'assets/m/flow-hero.webp' : 'assets/flow-hero.webp', (ok ? 'assets/photos/photo-gate.avif' : 'assets/photos/photo-gate.jpg'), ...AVIF_NAMES.map(fmt), ...WEBP_NAMES.map(fmt)].filter((s) => !GATE.includes(s));
    warmKick = () => { WARM.forEach((s) => { const i = new Image(); i.src = s; }); };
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
    const all = [...GATE.map(loadOne), fontsReady.then(bump, bump)];
    /* Stage 1 · lazy: the S2 chain (named arch, corridor, courtyard) + the
       hand-painted couple portrait load during the S1 beats, NOT behind the
       preloader gate — by the time the guest scrolls to S2 they are in
       cache, and the gate never waits for them. Each layer gets its
       background the moment its file lands (the S2 scrub reads them). */
    lazyKick = () => {
      const LAZY_LAYERS = { 'lohagarh-arch': '#s2-arch', 'lohagarh-corridor': '#s2-corridor', 'lohagarh-courtyard': '#s2-courtyard', 'couple-lohagarh': '#s2-couple', 'shahi-road': '#s2-road' };
      Object.entries(LAZY_LAYERS).forEach(([n, sel]) => {
        const im = new Image();
        im.onload = () => { const el = document.querySelector(sel); if (el) el.style.backgroundImage = `url("${fmt(n)}")`; };
        im.src = fmt(n);
      });
    };
    Promise.all(all).then(finish);
    setTimeout(finish, 6000); // V3 UX pass: failsafe cut 15 s → 6 s — a stuck asset must never trap a guest, and the gate is only the sketch + fonts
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

/* Premium finish (8 Dec): content photographs fade in over the section
   ground as they land — never a raw pop-in. The hero's own art is
   excluded (the gate runs its own staged loading); anything already
   cached paints at once. */
$$('#page img').forEach((img) => {
  if (img.complete && img.naturalWidth) return;
  img.classList.add('lz');
  img.addEventListener('load', () => img.classList.add('in'), { once: true });
  img.addEventListener('error', () => img.classList.add('in'), { once: true });
});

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
  /* Stage 10 · the petals read as sprinkles (11 small uniform dots).
     Fewer, bigger, each with its own opacity, so they read as petals. */
  for (let i = 0; i < 9; i++) dots.push({
    x: Math.random(), y: Math.random(), r: 7 + Math.random() * 6, a: .45 + Math.random() * .3,
    fall: 11 + Math.random() * 8, sway: 12 + Math.random() * 22, ph: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 1.6, flut: 2 + Math.random() * 2.5,
    hj: (Math.random() - 0.5) * 16 // Stage 39 · F3: per-petal hue jitter, so the nine petals are never one flat hue
  });
  const STOPS = [[0, [232, 121, 168]], [0.5, [237, 169, 60]], [0.8, [232, 121, 168]], [1, [217, 164, 65]]];
  function mood(p) {
    for (let i = 1; i < STOPS.length; i++) {
      if (p <= STOPS[i][0]) {
        const t = (p - STOPS[i - 1][0]) / (STOPS[i][0] - STOPS[i - 1][0]);
        const a = STOPS[i - 1][1], b = STOPS[i][1];
        return [Math.round(lerp(a[0], b[0], t)), Math.round(lerp(a[1], b[1], t)), Math.round(lerp(a[2], b[2], t))];
      }
    }
    return [217, 164, 65];
  }
  const t0 = performance.now();
  let frameNo = 0;
  (function draw(now) {
    frameNo++;
    const _h1 = document.getElementById('s1'); if (document.body.classList.contains('s2-active') || (_h1 && (_h1.classList.contains('open') || _h1.classList.contains('seal-cracked') || _h1.classList.contains('dolly-js') || _h1.classList.contains('film-on')))) { ctx.clearRect(0, 0, W, H); if (!REDUCED) requestAnimationFrame(draw); return; } /* Refinement 7 Dec: petals rest during the S2 journey — the scene's own motion is the only motion. PERF 7 Dec (evening): they also rest during the entry ceremony — the doors and dolly own that screen. */
    if (RG.eco && frameNo % 2 === 0) { requestAnimationFrame(draw); return; } // eco: petals at half rate
    const t = (now - t0) / 1000;
    ctx.clearRect(0, 0, W, H);
    const mc = mood(RG.progress);
    const gust = Math.min(46, RG.vel * 0.05);
    const list = RG.eco ? dots.slice(0, 8) : dots;
    /* Stage 9 · petals never cross the seal or the name plaque while the
       cover is sealed — they read as dirt on the doors. The rects are
       read once per frame (the canvas is viewport-fixed, so the rects
       align); once the hero is open the exclusion lifts. */
    /* PERF 7 Dec (evening): these six getBoundingClientRect reads ran EVERY
       frame, forever — a standing layout tax on every phone. Petals drift
       slowly, so the rects are now cached and refreshed at ~4 Hz, and only
       read at all when the owning section is .in-view (the animation gate's
       class) or, for the seal/plaque, while the sealed cover is up. */
    if (!petals._rc || frameNo - petals._rc.f > 15) {
      const rc = { f: frameNo };
      if (document.querySelector('#s1')) {
        const sealEl = document.querySelector('#open-btn'), plaqueEl = document.querySelector('.hero-plaque');
        if (sealEl) rc.seal = sealEl.getBoundingClientRect();
        if (plaqueEl) rc.plaque = plaqueEl.getBoundingClientRect();
      }
      const fin = document.querySelector('.finale');
      if (fin && fin.classList.contains('in-view')) {
        const closeEl = document.querySelector('.closing-script');
        if (closeEl) rc.close = closeEl.getBoundingClientRect();
        const closeNamesEl = document.querySelector('.closing-names');
        if (closeNamesEl) rc.closeNames = closeNamesEl.getBoundingClientRect();
        const closeHashEl = document.querySelector('.closing-hash');
        if (closeHashEl) rc.closeHash = closeHashEl.getBoundingClientRect();
      }
      const s4 = document.getElementById('s4');
      if (s4 && s4.classList.contains('in-view')) {
        const s4El = document.querySelector('.invite-section .script-h');
        if (s4El) rc.s4 = s4El.getBoundingClientRect();
      }
      petals._rc = rc;
    }
    const _rc = petals._rc;
    const sealR = _rc.seal || null, plaqueR = _rc.plaque || null, closeR = _rc.close || null,
      s4R = _rc.s4 || null, closeNamesR = _rc.closeNames || null, closeHashR = _rc.closeHash || null;
    list.forEach((d) => {
      const y = ((d.y + t / d.fall) % 1) * H;
      const x = d.x * W + Math.sin(t * 0.7 + d.ph) * (d.sway + gust);
      if (sealR && x > sealR.left - 14 && x < sealR.right + 14 && y > sealR.top - 14 && y < sealR.bottom + 14) return;
      if (plaqueR && x > plaqueR.left - 10 && x < plaqueR.right + 10 && y > plaqueR.top - 10 && y < plaqueR.bottom + 10) return;
      if (closeR && x > closeR.left - 10 && x < closeR.right + 10 && y > closeR.top - 10 && y < closeR.bottom + 10) return;
      if (s4R && x > s4R.left - 10 && x < s4R.right + 10 && y > s4R.top - 10 && y < s4R.bottom + 10) return;
      if (closeNamesR && x > closeNamesR.left - 10 && x < closeNamesR.right + 10 && y > closeNamesR.top - 10 && y < closeNamesR.bottom + 10) return;
      if (closeHashR && x > closeHashR.left - 10 && x < closeHashR.right + 10 && y > closeHashR.top - 10 && y < closeHashR.bottom + 10) return;
      /* Stage 39 · F3: the petals were flat single-colour ovals — one mood
         hue shared by all nine, one flat fill, no vein. Each petal now
         carries its own hue jitter and a darker centre vein, so they read
         as petals, not sprinkles. The vein is drawn inside the same
         flutter transform, so it tips with the petal. */
      const pr = Math.max(0, Math.min(255, Math.round(mc[0] + d.hj)));
      const pg = Math.max(0, Math.min(255, Math.round(mc[1] + d.hj * 0.5)));
      const pb = Math.max(0, Math.min(255, Math.round(mc[2] - d.hj)));
      ctx.fillStyle = `rgba(${pr},${pg},${pb},${d.a.toFixed(2)})`;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(d.ph + t * d.spin);
      ctx.scale(1, 0.72 + 0.28 * Math.sin(t * d.flut + d.ph)); // flutter: the petal tips toward and away
      ctx.beginPath();
      ctx.moveTo(0, -d.r);
      ctx.bezierCurveTo(d.r * 0.92, -d.r * 0.4, d.r * 0.7, d.r * 0.62, 0, d.r);
      ctx.bezierCurveTo(-d.r * 0.7, d.r * 0.62, -d.r * 0.92, -d.r * 0.4, 0, -d.r);
      ctx.fill();
      ctx.strokeStyle = `rgba(${Math.round(pr * 0.5)},${Math.round(pg * 0.45)},${Math.round(pb * 0.5)},${(d.a * 0.55).toFixed(2)})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(0, -d.r * 0.72); ctx.quadraticCurveTo(d.r * 0.08, 0, 0, d.r * 0.8); ctx.stroke();
      ctx.restore();
    });
    /* Pass 9 — reduced-motion guests get one still frame of petals, not a
       looping canvas: the art stays, the motion stops. */
    if (!REDUCED) requestAnimationFrame(draw);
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
  const warm = $('.grade-warm'), dusk = $('.grade-dusk');
  const pm = $('#progress-mandala'), pmFg = $('#pm-fg'), pmImg = $('#pm-img');
  /* Stage 12 · idea 6 Lawazma rail + idea 12 ridge parallax */
  const lawRail = $('#lawazma-rail'), lawEl = $('#lawazma-elephant'),
    ridgeFar = $('#finale-ridge-far'), ridgeMid = $('#finale-ridge-mid');
  let s4top = 0, s13top = 0, target = 0, current = -1;
  let lastWarm = -1, lastDusk = -1, lastPm = -1, pmShown = false;
  function measure() {
    /* Stage 11 · offsetTop is relative to the offsetParent, and #s13's
       offsetParent is .finale (position: relative) — s13top read as ~100
       instead of the document offset, outRamp was 0 forever, and the
       saturated mandala state NEVER engaged (the grey stain the teardown
       kept catching was the pale base alone, at 0.26 opacity). Document
       offsets via getBoundingClientRect + scrollY. */
    s4top = $('#s4').getBoundingClientRect().top + scrollY;
    s13top = $('#s13').getBoundingClientRect().top + scrollY;
    const inRamp = clamp01((scrollY + innerHeight - s4top) / innerHeight);
    const outRamp = 1 - clamp01((scrollY + innerHeight - s13top) / innerHeight);
    /* Stage 42 · F1 round 2: the 0.35 floor (~0.10 full-layer opacity) only made
       the visible bands richer — the cream rings stayed invisible against the
       cream ground and the discs still read as three horizontal slices (F1
       profile unchanged from S41). At S9 the full layer is ~0.295 and the
       rosettes read complete, so the closing needs ~0.25: floor raised to 0.85
       (0.85 × 0.30 desktop / × 0.28 mobile). The crossfade still breathes
       mid-page (0.25 at the ends vs 0.30 in the middle). */
    target = Math.max(0.85, Math.min(inRamp, outRamp));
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
      const cap = window.matchMedia('(min-width: 900px)').matches ? 0.30 : 0.28; /* Stage 23 · T2: 0.42 still read as heavy dark medallions on desktop S4/S6/S8/S11 (full layer 0.413 at S4) — the motif stays saturated through the middle, paler gold lace now */
      const o = (current * cap).toFixed(3);
      fulls.forEach((el) => { el.style.opacity = o; });
    }
    /* Stage 38 · F1/F3 — the outer discs' rotation is FROZEN (was: continuous,
       velocity-reactive, ~150 s/rev). It did not spin the discs in place:
       the JS `rotate` also rotates the `transform: translate(-46%,-50%)`
       that positions them, so each disc's centre traced a 164px circle
       (D4: at rotate 30.54° the left AABB centre is (86.5,382.5), at
       41.86° it is (118.5,378.5) — both match "element centre + the
       translate vector rotated by the angle" to <1px). On mobile the two
       discs Venned at the viewport centre every ~37 s, the overlap lens
       30% darker than either disc (D3: lum 142 vs 205); on desktop the
       outer ring drifted against the turning inner ring and read as a
       misregistered double (D2 crop). Frozen, the outer discs park at
       their designed edge positions (mobile boxes [−111,131]/[259,501],
       128px clear at every phase) and become the static halo the turning
       inner discs nest inside. The inner discs keep turning (CSS
       `spin-in`), so the ornament stays alive. To restore the outer spin
       properly, position on a wrapper and rotate an inner element — never
       rotate an element that carries a positioning translate. */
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
    /* Stage 12 · idea 6 — Shahi Lawazma: the elephant travels the rail with
       the journey and plants its flag when the guest reaches the RSVP.
       Idea 12 — the two Aravalli ridges drift at different depths. */
    if (lawRail) {
      lawRail.classList.toggle('show', p > 0.02 && p < 0.995 && !document.getElementById('s1'));
      lawRail.classList.toggle('arrived', p > 0.82);
      if (lawEl) lawEl.style.top = (4 + p * 88).toFixed(1) + '%';
    }
    if (ridgeFar) ridgeFar.style.transform = `translateY(${(p * 26).toFixed(1)}px)`;
    if (ridgeMid) ridgeMid.style.transform = `translateY(${(p * 52).toFixed(1)}px)`;
  });
})();

/* ---------------- Do Dhaage: two threads tie the knot (Pass 8) ----------------
   From the research: "Do Dhaage · Two Threads" — her red thread and his
   gold thread follow two lives and tie into a gathbandhan knot as you
   scroll. The closing section draws them: gold (his) and bridal red
   (hers), each a hand-drawn wave, converging into a knot loop at the
   right end as the guest scrolls into the closing. Gold draws first,
   red follows a beat behind, the knot ties last. Scroll-driven (no
   continuous animation), so reduced-motion guests see the knot already
   tied and eco mode leaves it alone. */
(function threads() {
  const svg = $('.gold-thread');
  if (!svg) return;
  const gold = $('.thread--gold'), red = $('.thread--red'),
    knot = $('.thread-knot'), dot = $('.thread-knot-dot');
  const lg = gold.getTotalLength(), lr = red.getTotalLength(), lk = knot.getTotalLength();
  gold.style.strokeDasharray = lg.toFixed(1);
  red.style.strokeDasharray = lr.toFixed(1);
  knot.style.strokeDasharray = lk.toFixed(1);
  if (REDUCED) { // the knot is already tied
    gold.style.strokeDashoffset = 0; red.style.strokeDashoffset = 0;
    knot.style.strokeDashoffset = 0; dot.style.opacity = 1;
    return;
  }
  let last = -1;
  function draw() {
    const s13 = $('#s13'); if (!s13) return;
    // viewport-relative: #s13 sits inside .finale (position: relative),
    // so offsetTop is relative to .finale, not the document — use the
    // bounding rect instead (0 when the section top touches the viewport
    // bottom, 1 when it is three-quarters up).
    const p = clamp01((innerHeight - s13.getBoundingClientRect().top) / (innerHeight * 0.75));
    if (last >= 0 && Math.abs(p - last) < 0.002) return; // write only on change
    last = p;
    const gp = clamp01(p / 0.7), rp = clamp01((p - 0.1) / 0.7), kp = clamp01((p - 0.8) / 0.2);
    gold.style.strokeDashoffset = (lg * (1 - gp)).toFixed(1);
    red.style.strokeDashoffset = (lr * (1 - rp)).toFixed(1);
    knot.style.strokeDashoffset = (lk * (1 - kp)).toFixed(1);
    dot.style.opacity = kp.toFixed(2);
  }
  onTick(draw);
  addEventListener('scroll', draw, { passive: true });
  draw();
})();

/* ---------------- layered music + micro sound design ----------------
   One CC0 loop, but presented in layers: the shehnai fades IN through a
   WebAudio gain stage as the gates open (never a hard start), a soft
   synthesised brass-bell chime marks each diya, and the mix swells briefly
   at the scratch reveal. If WebAudio is unavailable the element's own
   volume is ramped instead — same feel, no dependency. */
const music = $('#bg-music');
let actx = null, musicGain = null, musicLevel = 1, stemGain = null;
try { musicLevel = localStorage.getItem('rg-muted') === '1' ? 0 : 1; } catch (e) {}
function audioGraph() {
  if (actx || !music) return;
  try {
    actx = new (window.AudioContext || window.webkitAudioContext)();
    const src = actx.createMediaElementSource(music);
    musicGain = actx.createGain(); musicGain.gain.value = 0;
    src.connect(musicGain); musicGain.connect(actx.destination);
    /* Pass 15 · the mute bus: every synthesised voice routes through
       stemGain, so a guest's mute silences the whole score — before this
       the stems connected straight to the destination and a tanpura pluck
       rang up to 2.4 s after muting. */
    stemGain = actx.createGain(); stemGain.gain.value = musicLevel;
    stemGain.connect(actx.destination);
  } catch (e) { actx = null; }
}
function stemOut() { return stemGain || actx.destination; }
/* Pass 15 · probe hook for the sound layer (same pattern as
   window.__rgScratchPill): level, the mute-bus node, the section-fade
   nodes, and the interruption flag — so the mute bus and the fades are
   behaviourally verifiable headlessly. Invisible to guests. */
const RG_AUDIO = window.__rgAudio = {
  get level() { return musicLevel; },
  get stem() { return stemGain; },
  get musicGain() { return musicGain; },
  get actx() { return actx; },
  get interrupted() { return interrupted; },
};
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
    src.connect(bp); bp.connect(g); g.connect(stemOut());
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
      o.connect(g); g.connect(stemOut());
      o.start(t); o.stop(t + 1.7);
    });
  } catch (e) {}
}

/* ---------------- Stage 1 · interaction sound layer ----------------
   A sound effect for EVERY user interaction — all synthesised, all routed
   through the Pass-15 stem bus (stemOut()), so a guest's mute silences
   them instantly, in-flight voices included. Peaks stay ≤ 0.05: these
   sit UNDER the music, never over it. Nothing here needs an audio file
   or a network fetch — ₹0, zero weight. Voices are deliberately plain
   and warm (brass, silk, paper, wood) — never cheap or cartoonish.
   Probe hook window.__rgSfx logs every voice fired (name + ms), so the
   layer is behaviourally verifiable headlessly. */
const RG_SFX = window.__rgSfx = [];
function sfxLog(name) { RG_SFX.push({ name, t: Math.round(performance.now()) }); if (RG_SFX.length > 200) RG_SFX.shift(); }
/* Live only once the audio graph is running (a user gesture has woken it)
   and the guest has not muted — scheduled on a suspended context would
   play late and mistimed, so beats that fire before any gesture stay silent. */
function sfxLive() { return !!(actx && actx.state === 'running' && musicLevel > 0); }
function sfxTone(freq, peak, dur, type) {
  if (!sfxLive()) return false;
  try {
    const t = actx.currentTime;
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = type || 'sine'; o.frequency.value = freq;
    g.gain.setValueAtTime(0, t);
    /* Stage 2 · smoother shaping: the attack is 20 ms now (the 10 ms
       attack could click on phone speakers), and the tail decays
       exponentially to silence — no abrupt starts, no hard stops. */
    g.gain.linearRampToValueAtTime(peak, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(stemOut());
    o.start(t); o.stop(t + dur + 0.05);
    return true;
  } catch (e) { return false; }
}
function sfxNoise(dur, peak, fType, f0, f1) {
  if (!sfxLive()) return false;
  try {
    const t = actx.currentTime;
    const buf = actx.createBuffer(1, Math.floor(actx.sampleRate * dur), actx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const src = actx.createBufferSource(); src.buffer = buf;
    const fl = actx.createBiquadFilter(); fl.type = fType; fl.Q.value = 1;
    fl.frequency.setValueAtTime(f0, t);
    if (f1 && f1 !== f0) fl.frequency.exponentialRampToValueAtTime(f1, t + dur);
    const g = actx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(peak, t + dur * 0.25);
    g.gain.linearRampToValueAtTime(0, t + dur);
    src.connect(fl); fl.connect(g); g.connect(stemOut());
    src.start(t); src.stop(t + dur + 0.05);
    return true;
  } catch (e) { return false; }
}
/* gold tick — every button, toggle and stepper step (pitch varies by role) */
function sfxTick(freq) { if (sfxTone(freq || 880, 0.028, 0.14, 'sine')) sfxLog('tick'); }
/* Stage 4 · gentle refusal — two low soft tones for a blocked action
   (empty RSVP name): a "no" that still sounds royal, never a buzz. */
function sfxNo() { const a = sfxTone(196, 0.02, 0.22, 'sine'); setTimeout(() => { if (sfxLive()) sfxTone(164.81, 0.018, 0.3, 'sine'); }, 130); if (a) sfxLog('no'); }
/* paper swish — gallery slides changing (swipe, arrows, thumbs, keys) */
function sfxSwish() { if (sfxNoise(0.35, 0.022, 'bandpass', 900, 300)) sfxLog('swish'); }
function sfxDhol() { /* Stage 11 · the Shahi Road beat: two soft membrane hits as the baraat arrives */
  if (sfxTone(118, 0.05, 0.2, 'sine')) sfxLog('dhol');
  setTimeout(() => { if (sfxLive()) sfxTone(88, 0.04, 0.26, 'sine'); }, 220); }
/* dry rustle — scratch strokes. Stage 2: the rustle follows the hand —
   a fast drag patters louder and quicker, a slow one whispers (velocity
   0..1 from the stroke handler); the throttle adapts with it, so a fast
   drag is a soft patter, not a machine-gun. */
let lastRustle = 0;
function sfxRustle(vel) {
  const now = performance.now();
  const v = clamp01(vel || 0);
  if (now - lastRustle < lerp(120, 55, v)) return;
  lastRustle = now;
  if (sfxNoise(0.08, 0.008 + 0.02 * v, 'highpass', 1800, 1800)) sfxLog('rustle');
}
/* door slide — the jaali doors parting (S3 card, S6 windows, S7 frames),
   throttled so several doors arriving together make one soft sound */
let lastSlide = 0;
function sfxSlide() {
  const now = performance.now();
  if (now - lastSlide < 700) return;
  lastSlide = now;
  if (sfxNoise(0.5, 0.022, 'bandpass', 240, 520)) sfxLog('slide');
}
/* silk + bell — the ribbon untying on Tap to Open */
function sfxSilk() {
  const ok = sfxNoise(0.6, 0.02, 'bandpass', 1400, 500);
  bellChime(1568);
  if (ok) sfxLog('silk');
}
/* wax seal crack — a short dry snap as the seal breaks (Stage 8): a
   highpassed noise snap plus one low wooden thock underneath */
function sfxCrack() {
  const ok = sfxNoise(0.1, 0.028, 'highpass', 1400, 700);
  if (sfxTone(220, 0.02, 0.16, 'triangle')) sfxLog('crack');
  return ok;
}
/* pencil sketch — one soft graphite tick as Beat 2 begins (only audible
   if the guest has already woken the audio graph with a diya press) */
function sfxPencil() { if (sfxNoise(0.22, 0.012, 'highpass', 2600, 2600)) sfxLog('pencil'); }
/* colour bloom — a warm swell as the sketch comes alive (Beat 3). Stage 3:
   three notes now (523/659/784) — the bloom has a top voice, like a chord
   resolving, not a plain interval. */
function sfxBloom() {
  const a = sfxTone(523.25, 0.026, 0.9, 'sine');
  setTimeout(() => { if (sfxLive()) sfxTone(659.25, 0.024, 0.9, 'sine'); }, 90);
  setTimeout(() => { if (sfxLive()) sfxTone(783.99, 0.02, 0.9, 'sine'); }, 180);
  if (a) sfxLog('bloom');
}
/* low drone — the deep foundation under the entry bell chord: two low
   voices (98 + 147 Hz) swelling slowly as the gate opens. Stage 3. */
function sfxDrone() {
  const a = sfxTone(98, 0.012, 2.6, 'sine');
  setTimeout(() => { if (sfxLive()) sfxTone(147, 0.01, 2.4, 'sine'); }, 200);
  if (a) sfxLog('drone');
}
/* the dolly's air — a long soft swell as the camera glides through the
   arch (Stage 2, fired at q≈0.45 of the JS dolly); the attack is slow
   on purpose: no click, just air arriving */
function sfxGlide() {
  if (sfxNoise(2.2, 0.018, 'bandpass', 300, 1200)) sfxLog('glide');
}
/* golden swell — a low two-note bloom as the dolly settles (q≈0.85) */
function sfxSwell() {
  const a = sfxTone(392, 0.02, 1.4, 'sine');
  setTimeout(() => { if (sfxLive()) sfxTone(523.25, 0.018, 1.4, 'sine'); }, 250);
  if (a) sfxLog('swell');
}
/* two-note success chime — the RSVP landing */
function sfxChime2() {
  bellChime(1046);
  setTimeout(() => { if (sfxLive()) bellChime(1318); }, 140);
  sfxLog('chime2');
}
/* three-note keepsake chime — the guest takes the invitation home (Stage 3):
   the same royal bells, one voice higher, so the keepsake feels like the
   top of the arc rather than a repeat of the RSVP landing. */
function sfxChime3() {
  bellChime(1046);
  setTimeout(() => { if (sfxLive()) bellChime(1318); }, 140);
  setTimeout(() => { if (sfxLive()) bellChime(1568); }, 280);
  sfxLog('chime3');
}
const muteBtn = $('#mute-toggle');
function applyMuteUI() { muteBtn.classList.toggle('muted', musicLevel === 0); muteBtn.setAttribute('aria-pressed', musicLevel === 0 ? 'true' : 'false'); }
muteBtn.addEventListener('click', function () {
  musicLevel = musicLevel === 0 ? 1 : 0;
  try { localStorage.setItem('rg-muted', musicLevel === 0 ? '1' : '0'); } catch (e) {}
  applyMuteUI();
  /* Stage 1: unmuting answers with one soft tick; muting itself stays
     silent — the silence IS the feedback. */
  if (musicLevel === 1) sfxTick(660);
  /* Pass 15: the mute bus follows instantly — in-flight stem voices die
     in ~50 ms (setTargetAtTime, no click); before this the stems rang on
     after muting because they bypassed the music gain. */
  if (stemGain && actx) stemGain.gain.setTargetAtTime(musicLevel, actx.currentTime, 0.02);
  if (music && !music.paused) rampMusic(musicLevel === 0 ? 0 : 0.9, 0.4);
});
applyMuteUI();
/* music discipline: the equaliser bars dance only while the music actually
   plays; a hidden tab pauses the music, and returning resumes it ONLY if the
   tab-hide is what paused it — a guest's own mute is never overridden. */
let pausedByHide = false, interrupted = false;
/* Pass 13 · iOS/Android interruption resume: the OS can pause the element
   WITHOUT hiding the page (incoming call, Siri, another app's audio taking
   the session). Our own tab-hide pause sets pausedByHide FIRST, so a pause
   with the page visible and pausedByHide false is external — resume on the
   guest's next touch (the only gesture iOS trusts) or when the page
   becomes visible again. A guest's own mute is never overridden. */
function resumeAfterInterruption() {
  if (!interrupted || !music || musicLevel === 0) return;
  interrupted = false;
  if (actx && actx.state === 'suspended') actx.resume();
  const p = music.play();
  /* Pass 15: if the retry is refused, re-arm like startMusic does —
     reset the gain first (the ramp below would otherwise leave it at
     full volume while paused) and leave `interrupted` set so the next
     touch tries again. */
  if (p) p.catch(() => { interrupted = true; if (musicGain && actx) { musicGain.gain.cancelScheduledValues(actx.currentTime); musicGain.gain.value = 0; } });
  rampMusic(0.9, 0.8);
}
if (music) {
  music.addEventListener('play', () => document.body.classList.add('playing'));
  music.addEventListener('pause', () => {
    document.body.classList.remove('playing');
    if (!document.hidden && !pausedByHide && musicLevel > 0 && !music.ended) interrupted = true;
  });
  document.addEventListener('pointerdown', resumeAfterInterruption);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (!music.paused) { pausedByHide = true; music.pause(); }
    } else if (pausedByHide) {
      pausedByHide = false;
      /* Pass 15: a refused resume re-arms on the next touch (same pattern
         as startMusic) instead of leaving the music dead with the gain
         already ramped to full while paused. */
      if (musicLevel > 0) { const p = music.play(); if (p) p.catch(() => { interrupted = true; if (musicGain && actx) { musicGain.gain.cancelScheduledValues(actx.currentTime); musicGain.gain.value = 0; } }); rampMusic(0.9, 0.8); }
    } else if (interrupted) {
      resumeAfterInterruption();
    }
  });
}
function startMusic() {
  if (!music) return;
  audioGraph(); if (actx && actx.state === 'suspended') actx.resume();
  if (musicGain) musicGain.gain.value = 0; else music.volume = 0;
  const p = music.play();
  if (p) p.catch(() => {
    // browser refused the start: reset the gain first — the ramp scheduled
    // below would otherwise leave the music at full volume while paused,
    // so the re-armed retry would arrive with no swell at all (Pass 11)
    if (musicGain && actx) { musicGain.gain.cancelScheduledValues(actx.currentTime); musicGain.gain.value = 0; }
    else if (music) music.volume = 0;
    // re-arm silently on the guest's next touch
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
  let timer = null, step = 0, s8Visible = false, secGain = null;
  /* Pass 15 · section fade: the drum pattern used to start/stop at full
     volume the instant S8 crossed the threshold — a hard on/off. Voices
     now pass through a per-stem gain that fades in over ~1.5 s on entry
     and out over ~1 s on exit, so the baraat arrives and leaves instead
     of switching. */
  function out() {
    if (!secGain && actx) { secGain = actx.createGain(); secGain.gain.value = 0; secGain.connect(stemOut()); RG_AUDIO.nagadaGain = secGain; }
    return secGain || (actx ? actx.destination : null);
  }
  function hit(freq, peak, dur) {
    const t = actx.currentTime;
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(freq, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(40, freq * 0.5), t + dur);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(peak, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(out());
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
    if (s8Visible && !timer) { step = 0; timer = setInterval(tickStep, 326); if (actx) out().gain.setTargetAtTime(1, actx.currentTime, 0.5); }
    if (!s8Visible && timer) { clearInterval(timer); timer = null; if (actx) out().gain.setTargetAtTime(0, actx.currentTime, 0.35); }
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
  let timer = null, step = 0, finVisible = false, secGain = null;
  const CYCLE = [196.00, 261.63, 261.63, 130.81]; // Pa · Sa · Sa · Sa(low)
  /* Pass 15 · section fade, same as the nagada: the drone used to start
     at full volume on the first pluck after the finale crossed the
     threshold. Voices pass through a per-stem gain that fades in over
     ~1.5 s and out over ~1 s. */
  function out() {
    if (!secGain && actx) { secGain = actx.createGain(); secGain.gain.value = 0; secGain.connect(stemOut()); RG_AUDIO.tanpuraGain = secGain; }
    return secGain || (actx ? actx.destination : null);
  }
  function pluck(freq) {
    const t = actx.currentTime;
    const lp = actx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1100;
    const g = actx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.030, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 2.4);
    lp.connect(g); g.connect(out());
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
    if (finVisible && !timer) { step = 0; timer = setInterval(tickStep, 1150); if (actx) out().gain.setTargetAtTime(1, actx.currentTime, 0.5); }
    if (!finVisible && timer) { clearInterval(timer); timer = null; if (actx) out().gain.setTargetAtTime(0, actx.currentTime, 0.35); }
  }, { threshold: 0.12 }).observe(finale);
})();

/* ---------------- bell stem (Stage 6): the invitation chime ----------------
   The third per-section colour of the layered score: while the date card
   and the invitation are on screen, a soft temple bell sounds every few
   seconds — C5, then G5, a fifth apart, so it can never clash with the
   shehnai loop the way a melody could. Same discipline as the nagada
   and tanpura stems: it exists only while its sections are visible and
   the music is actually playing, fades in/out through its own stem gain,
   and a guest's mute silences it instantly (it routes through stemOut()).
   Probe hook window.__rgBells logs every chime (freq + ms). */
const RG_BELLS = window.__rgBells = [];
(function bells() {
  let timer = null, step = 0, visibleCount = 0, secGain = null;
  const NOTES = [523.25, 783.99]; // C5 · G5 — a temple-bell fifth
  function out() {
    if (!secGain && actx) { secGain = actx.createGain(); secGain.gain.value = 0; secGain.connect(stemOut()); RG_AUDIO.bellGain = secGain; }
    return secGain || (actx ? actx.destination : null);
  }
  function chime(freq) {
    if (!actx) return;
    try {
      const t = actx.currentTime;
      [freq, freq * 1.34, freq * 2.02].forEach((f, i) => {
        const o = actx.createOscillator(), g = actx.createGain();
        o.type = 'sine'; o.frequency.value = f;
        const peak = 0.055 / (i + 1);
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(peak, t + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 1.6 - i * 0.35);
        o.connect(g); g.connect(out());
        o.start(t); o.stop(t + 1.7);
      });
      RG_BELLS.push({ freq, t: Math.round(performance.now()) });
      if (RG_BELLS.length > 50) RG_BELLS.shift();
    } catch (e) {}
  }
  function tickStep() {
    if (!actx || !music || music.paused || musicLevel === 0 || visibleCount === 0) return;
    chime(NOTES[step % 2]); step++;
  }
  function setVisible(on) {
    const was = visibleCount > 0;
    visibleCount += on ? 1 : -1;
    if (visibleCount < 0) visibleCount = 0;
    const now = visibleCount > 0;
    if (now && !was && !timer) { step = 0; timer = setInterval(tickStep, 2900); if (actx) out().gain.setTargetAtTime(1, actx.currentTime, 0.5); }
    if (!now && was && timer) { clearInterval(timer); timer = null; if (actx) out().gain.setTargetAtTime(0, actx.currentTime, 0.35); }
  }
  const io = new IntersectionObserver((es) => es.forEach((e) => setVisible(e.isIntersecting)), { threshold: 0.12 });
  if ($('#s3')) io.observe($('#s3'));
  if ($('#s4')) io.observe($('#s4'));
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

/* ---------------- S1: diya ritual → dissolve through the gateway ----------------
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
  /* Stage 33 · F2: bellChime() never logs, so the diya ritual — the first
     interaction — was the only sound with no __rgSfx trace. Log here, not
     inside bellChime (its other call sites already log chime2/chime3/slam). */
  if (!silent) sfxLog('bell');
  // Pass 13 · the lamp's catch, felt in the hand: one soft 12 ms buzz on
  // phones (feature-detected; silent everywhere else, incl. desktop).
  if (navigator.vibrate) navigator.vibrate(12);
  if (diyasLit >= 2 && !ritualDone) {
    ritualDone = true;
    openBtn.classList.remove('is-waiting');
    /* The label names the seal (Garvitisha: "TAP THE SEAL TO OPEN") the
       moment the rite completes — the re-choreographed cover is assembled
       from first paint, so the seal is already on screen. */
    tapLabel.textContent = S('tapSeal');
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
  /* Stage 4 · the hold is HEARD as well as seen: one soft sine rises
     with the flame (523 → 784 Hz) while the finger holds, and dies the
     moment the finger leaves or the lamp catches. Very quiet (≤0.012),
     through the mute bus — a muted guest hears nothing, and a tap that
     never holds never starts it. */
  let holdOsc = null, holdGain = null;
  function holdStart() {
    if (holdOsc || !actx || musicLevel === 0) return;
    try {
      const t = actx.currentTime;
      holdOsc = actx.createOscillator(); holdGain = actx.createGain();
      holdOsc.type = 'sine'; holdOsc.frequency.value = 523.25;
      holdGain.gain.setValueAtTime(0, t);
      holdGain.gain.linearRampToValueAtTime(0.012, t + 0.15);
      holdOsc.connect(holdGain); holdGain.connect(stemOut());
      holdOsc.start(t); sfxLog('hold');
    } catch (e) { holdOsc = null; holdGain = null; }
  }
  function holdStop() {
    if (!holdOsc) return;
    try { const t = actx.currentTime; holdGain.gain.setTargetAtTime(0, t, 0.05); holdOsc.stop(t + 0.3); } catch (e) {}
    holdOsc = null; holdGain = null;
  }
  function grow(now) {
    const p = Math.min(1, (now - t0) / HOLD_MS);
    d.style.setProperty('--hold', p.toFixed(3));
    if (holdOsc) { try { holdOsc.frequency.setTargetAtTime(523.25 + p * 261.75, actx.currentTime, 0.03); } catch (e) {} }
    if (p >= 1) { held = true; d.classList.remove('holding'); holdStop(); lightDiya(d, false); return; }
    raf = requestAnimationFrame(grow);
  }
  d.addEventListener('pointerdown', (e) => {
    if (d.classList.contains('lit')) return;
    e.preventDefault();
    audioGraph(); if (actx && actx.state === 'suspended') actx.resume();
    held = false; t0 = performance.now();
    d.classList.add('holding');
    holdStart();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(grow);
  });
  const release = () => {
    if (d.classList.contains('lit') || !d.classList.contains('holding')) return;
    cancelAnimationFrame(raf);
    holdStop();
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
});/* ---------------- Stage 1 · Lohagarh entry beats (S1) ----------------
   The ceremony, timed from the moment the preloader parts: Beat 0
   aerial (2.6 s) → Beat 1 approach (1.6 s) → Beat 2 the sketch draws
   itself (1.6 s + 0.3 s hold) → Beat 3 sketch → 3D colour (2.0 s) →
   Beat 4 the alive gate, ribbon dressed, diya ritual live → Beat 5
   (Stage 8) the sealed gates: doors close in from the sides, silk bow +
   wax seal land, TAP THE SEAL TO OPEN. A guest who taps open early
   skips straight to the assembled cover (lgSkipToAlive).
   Reduced motion: no ceremony at all — the alive gate, ribbon dressed. */
const lgTimers = [];
function lgLater(fn, ms) { lgTimers.push(setTimeout(fn, ms)); }
function lgSetBeat(n) {
  const hero = $('#s1');
  if (!hero) return;
  lgBeat = n; // Stage 2: the breathing light reads the beat from here
  if (REDUCED) { // reduced motion: static warm light, no breathing, no parallax
    hero.style.setProperty('--lg-warm', '1');
    hero.style.setProperty('--lg-glow', '0.6');
    hero.style.setProperty('--lg-flare', '0.9');
  }
  for (let i = 0; i <= 5; i++) hero.classList.toggle('lg-b' + i, i <= n);
  /* Stage 8 · Beat 5 is the cover assembling (doors in from the sides,
     seal + plaque landing). If the ritual is already done, the label
     becomes TAP THE SEAL TO OPEN now that the seal is on screen. */
  if (n >= 5 && ritualDone) tapLabel.textContent = S('tapSeal');
}
/* Restored-build re-choreography (owner, 6 Dec ~12:09 IST): the cover IS
   the pencil sketch — seal, silk ribbon, names and the tap label are
   assembled on it from first paint. No auto-played film before it and no
   doors: the painted gate is the door. The ceremony happens AFTER the
   tap, inside openGateway: the seal breaks → the ribbon unties → the
   sketch converts into the living fort → the dissolve carries the guest
   through the gate into the invitation. */
function lgSetCover() {
  const hero = $('#s1');
  if (!hero) return;
  lgSetBeat(2); // the sketch, drawn — the arch line strokes itself once
  hero.classList.add('lg-cover');
  /* Entry-door pass (owner, 7 Dec): the diyas stand LIT on the cover —
     the rite is complete from first paint, so the seal's one tap starts
     the ceremony immediately (no cascade, no shake, no second step) and
     the label reads TAP TO OPEN from the start, on the seal itself. */
  if (!ritualDone) { lightDiya($('#diya-left'), true); lightDiya($('#diya-right'), true); }
  /* Item 1 · final sequence (owner, 6 Dec ~14:19 IST): the cover's
     one ribbon is the built-in hand-crafted ribbon, dressed on the
     pencil-sketch gate (whose two halves are the doors). One tap on
     the seal — which sits on the ribbon's knot — starts everything:
     see codeCeremony. No film is involved anywhere in the entry. */
  if (ritualDone) tapLabel.textContent = S('tapSeal');
}
function lgSkipToAlive() {
  lgTimers.forEach(clearTimeout); lgTimers.length = 0;
  const hero = $('#s1');
  if (!hero) return;
  hero.classList.add('lg-instant');
  lgSetCover(); // skipping lands on the assembled sketch cover — never a half-painted gate
}
function startLohagarhBeats() {
  if (!$('#s1')) return;
  lgSetCover(); // the cover is the first thing the guest sees — nothing plays before it
}
/* Item 1 · final sequence: no film is warmed or loaded for the entry
   any more — the ceremony is hand-crafted in code. The couple clip is
   NOT warmed either; it loads when its section nears
   (IntersectionObserver below). */

/* The dissolve + handoff (was beginDolly; the dolly is REMOVED — owner,
   7 Dec 22:32 IST, see startDissolve). The `dolly-js` class name is
   kept as a legacy hook: it stills the colour layer's Ken Burns drift
   and rests the petal canvas during the ceremony — but no transform is
   driven under it any more. The conversion is the pencil layer's own
   2.2 s opacity fade over the colour gate that Beat 3 raises beneath
   it. The separate cream `wipe` step is also retired: on the owner's
   recording it read as a long blank cream frame; the veil handoff
   below already covers the seam on its own. */
/* ================= ENTRY V5 (owner, 7 Dec, late) =================
   V4's shape, two owner corrections applied: (23:44) the real couple
   photographs live ONLY in S6 — the meet is the painted couple, as
   before; (23:46) "walk-in rakho, par film ki jagah kuch aur socho"
   — the walk-in stays, the pre-rendered film goes; (23:47) the
   ribbon's opening mirrors Garvitisha's choreography.
     1 · THE RIBBON, their choreography: the M&A seal breathes on
         the knot (2.6 s pulse + halo); on the tap it exits over
         3.2 s in staged keyframes rotating to 40°, and the golden
         ribbon begins its untie UNDER the departing seal at
         +1.5 s — knot loosens first, bow halves follow, bands
         glide last (done ~5.1 s). Music starts on the tap itself.
     2 · the sketch doors swing inward on their hinges as the bands
         finish; Beat 3 raises the colour gate in the doorway and
         the pencil treatment begins its fade;
     3 · THE WALK-IN: real Lohagarh photographs as depth layers
         fade in over the doorway — the gatehouse, its two stone
         bastions sweeping past the frame edges as foreground,
         then the courtyard inside. Translation + crossfades only;
         NO scale ever touches a plate (the crude scale-zoom stays
         dead). Staged loading — the layers are requested only at
         the tap, and the ribbon + doors buy their loading time,
         as Garvitisha's staged intro does;
     4 · THE MEET: the walk arrives inside; the PAINTED Manuj and
         Angel slide toward each other and meet in one glow pulse
         (the real photographs live only in S6 — 23:44 IST);
     5 · THE TITLE lands last — "THE WEDDING CELEBRATION OF /
         Manuj & Angel" written in over the couple — never before;
     6 · the veil handoff into S2 (unchanged mechanics).
   Failure design: the walk-in is timer-driven — no media event is
   ever waited on, so nothing can stall the arrival; nobody is ever
   trapped in the doorway. A second tap on the hero (after the
   first second) skips straight to the invitation.
   Reduced motion: no ceremony at all — openGateway hands off at once. */
const entryTimers = [];
let entryFinished = false;
let finishEntryFn = null;
let ceremonyStartedAt = 0;
function entryLater(fn, ms) { entryTimers.push(setTimeout(fn, ms)); }
function clearEntryTimers() { entryTimers.forEach(clearTimeout); entryTimers.length = 0; }

function finishEntry(hero, hadFocus) {
  if (entryFinished) return; entryFinished = true;
  clearEntryTimers();
  // veil-dissolve handoff: an ivory veil covers the seam, the hero is
  // removed beneath it, and the veil lifts to reveal the sunrise scene
  const veil = $('#veil');
  if (veil) { veil.style.transition = 'none'; veil.style.opacity = '1'; }
  hero.remove();
  document.body.classList.remove('locked');
  scrollTo(0, 0);
  setTimeout(() => $('#s2').classList.add('written'), 350);   // the names write themselves in
  if (hadFocus) setTimeout(() => { const tb = $('#title-block'); if (tb) tb.focus({ preventScroll: true }); }, 400);
  if (veil) requestAnimationFrame(() => requestAnimationFrame(() => {
    veil.style.transition = 'opacity 1.1s ease';
    veil.style.opacity = '0';
    setTimeout(() => veil.remove(), 1300);
  }));
}

function coupleMeet(hero, hadFocus) {
  if (entryFinished || hero.classList.contains('meet-in')) return;
  hero.classList.add('meet-in');                    // the couple come toward each other (1.7 s glide)
  /* 8 Dec fix: belt-and-braces — the meet layer's opacity is ALSO driven
     inline, so the beat can never be swallowed by a stale cached
     stylesheet or a compositor that drops a class-driven transition
     (owner's phone, 13:25 IST: classes fired, the layers never showed). */
  const meetEl = $('#entry-meet');
  if (meetEl) { meetEl.style.transition = 'opacity .9s ease'; meetEl.style.opacity = '1'; }
  entryLater(() => hero.classList.add('meet-join'), 1750);   // they meet — one glow pulse
  entryLater(() => { hero.classList.add('title-in'); sfxSwell(); }, 2650); // THEN the title lands
  entryLater(() => finishEntry(hero, hadFocus), 5800);       // the title holds, then the veil
}

function beginWalk(hero, hadFocus) {
  if (entryFinished || hero.classList.contains('walk-in')) return;
  hero.classList.add('dolly-js');   // legacy hook only: rests the petal canvas + the gate painting's own drift during the entry — no transform is driven under it
  hero.classList.add('open');
  startDissolve();
  let met = false;
  const startMeet = () => { if (!met) { met = true; coupleMeet(hero, hadFocus); } };
  /* 8 Dec · LOGIC PASS (owner, 13:53 IST — "entry thoda aur logical
     banao"): the guest has just stepped THROUGH the main gate, so no
     second gate picture may wait inside. The doorway light blooms
     (pass-through) while the colour fort stands beyond the open doors;
     then the walk layer rises and the four framed photographs of the
     walk arrive in reading order — gatehouse, tree-lined road, pool
     garden, palace — the places the guest passes, kept like postcards.
     The old gatehouse-photo beat (a fresh closed gate AFTER entering)
     is cut, and with it the walk-pass drift. */
  hero.classList.add('walk-in');
  hero.classList.add('pass-through');
  const walkEl = $('#entry-walk');
  entryLater(() => {                                        // the walk arrives inside: the framed photographs cascade in, in walking order
    hero.classList.add('walk-arrive');
    /* 8 Dec fix: inline opacity as well as the class (see coupleMeet) —
       the walk layer MUST come up even if the class rule never lands. */
    if (walkEl) { walkEl.style.transition = 'opacity 1s ease'; walkEl.style.opacity = '1'; }
    const fr = walkEl && walkEl.querySelector('.walk-frames');
    if (fr) { fr.style.transition = 'opacity 1.15s ease'; fr.style.opacity = '1'; }
  }, 2900);
  /* 8 Dec · the frames' exit (owner 13:29 IST): after the group has been
     seen, the four frames FLOAT out — each toward its own side — and
     vanish; the painted couple emerge UNDER the second half of that
     float, out of the same golden light. One continuous breath:
     frames → glow → couple. No cut, no empty frame between beats. */
  entryLater(() => hero.classList.add('frames-out'), 6900);  // the float-out begins (2.2 s, one group motion)
  entryLater(startMeet, 8000);                               // the couple emerge as the frames leave
  /* Watchdog (8 Dec): if the meet somehow has not begun by +11 s —
     a dropped timer on a struggling phone — start it now. The
     ceremony must always advance hands-free. */
  entryLater(() => { if (!met && !entryFinished) startMeet(); }, 11000);
}

function codeCeremony(hero, hadFocus) {
  hero.classList.add('ribbon-open');
  sfxSilk();
  sfxDrone(); // Stage 3: the low drone beds the entry bell chord
  startMusic(); // Garvitisha: the music starts on the tap itself, not minutes into the ceremony
  primeCoupleVideo(); // the couple clip is primed inside this tap's own gesture (see the couple block below)
  /* staged loading, Garvitisha's doctrine: the walk-in's photo
     layers are requested only now — the seal's 3.2 s exit, the
     untie and the doors buy their loading time */
  $$('#entry-walk img[data-src]').forEach((img) => { img.src = img.dataset.src; });
  entryLater(() => { hero.classList.add('gates-open'); }, 4600); // the doors begin as the bands finish gliding (the untie ends ~5.1 s; the swing overlaps its last breath, as their film starts under the departing seal)
  entryLater(() => { lgSetBeat(3); sfxBloom(); }, 5600);         // the colour gate rises in the doorway, the pencil begins to melt
  entryLater(() => { beginWalk(hero, hadFocus); }, 6400);        // the guest walks inside — real-photo layers, no film
  entryLater(() => { lgSetBeat(4); }, 7300);                     // the alive gate — warm light blooms as the colour lands
  /* Watchdog (8 Dec, owner's phone stall): if the walk has not begun
     by +9.5 s, begin it now; and whatever has happened, the guest is
     never trapped in the entry — by +26 s the veil hands off. */
  entryLater(() => { if (!entryFinished && !hero.classList.contains('walk-in')) beginWalk(hero, hadFocus); }, 9500);
  entryLater(() => { if (!entryFinished) finishEntry(hero, hadFocus); }, 26000);
}

function openGateway() {
  if (opened) return; opened = true;
  const hero = $('#s1');
  /* Entry V5 (owner, 7 Dec, late) · ONE tap on the ribbon starts
     EVERYTHING automatically — seal exits + ribbon unties
     (Garvitisha overlap) → doors open → the guest walks inside
     through real-photo layers → the painted couple meet → the
     title lands → the veil hands off. No further guest steps;
     a second tap skips ahead. */
  hero.classList.add('lg-opening'); // re-choreography: the cover UI holds through the whole ceremony
  hero.classList.remove('lg-cover');
  /* Pass 10: a keyboard guest's focus sits on the seal button or a diya —
     both die with the hero. Remember it now, land focus on the S2 names
     once the hero is gone (in finishEntry, beside the 'written' cue). */
  const hadFocus = hero.contains(document.activeElement);
  ceremonyStartedAt = performance.now();
  finishEntryFn = () => finishEntry(hero, hadFocus);
  if (REDUCED) { // reduced motion: no ceremony at all — the veil hands off at once
    entryLater(() => finishEntry(hero, hadFocus), 450);
    return;
  }
  if (filmUsable()) { filmCeremony(hero, hadFocus); return; }
  codeCeremony(hero, hadFocus);
}

/* ================= ENTRY FILM (8 Dec · smoothness rebuild) =================
   The owner's phone verdict on the layered DOM ceremony was tearing
   and flutter (13:49 IST) — stacked full-screen paintings animating
   at once is the trap, and no tuning of it held. So the ceremony now
   plays as ONE pre-rendered film (the Garvitisha doctrine: motion
   lives in film; the page stays still). The live DOM cover remains
   the poster the guest taps; the film fades in over it, plays once,
   and the veil hands off exactly as the coded ceremony ends. Any
   failure — no MP4 support, a load error, a rejected play() — falls
   back to the hand-coded ceremony, which still lives below. */
const filmEl = $('#entry-film');
let filmFailed = false;
function filmUsable() {
  return !!(filmEl && !filmFailed && filmEl.networkState !== 3 && filmEl.canPlayType && filmEl.canPlayType('video/mp4'));
}
if (filmEl) {
  filmEl.addEventListener('error', () => { filmFailed = true; }, true);
  const srcEl = filmEl.querySelector('source');
  if (srcEl) srcEl.addEventListener('error', () => { filmFailed = true; });
  /* Preload only once the gate itself is open for business (the
     preloader has lifted), then fetch on idle — the film is whole in
     memory before the tap, so the tap is never dead air, and the
     cover's own assets never compete with it. */
  const kickPreload = () => {
    const go = () => { if (!filmFailed) { filmEl.preload = 'auto'; filmEl.load(); } };
    if ('requestIdleCallback' in window) requestIdleCallback(go, { timeout: 3000 });
    else setTimeout(go, 1500);
  };
  const gateWait = setInterval(() => {
    const wrap = $('#preloader');
    if (!wrap || wrap.classList.contains('done')) { clearInterval(gateWait); kickPreload(); }
  }, 400);
  setTimeout(() => clearInterval(gateWait), 20000);
}
function filmCeremony(hero, hadFocus) {
  sfxSilk();
  sfxDrone();      // the entry's sound bed, as in the coded ceremony
  startMusic();    // the music starts on the tap itself
  primeCoupleVideo();
  hero.classList.add('film-on');
  let fellBack = false;
  const fallback = () => {
    if (fellBack || entryFinished) return;
    fellBack = true; filmFailed = true;
    hero.classList.remove('film-on');
    try { filmEl.pause(); } catch (e) {}
    codeCeremony(hero, hadFocus);
  };
  filmEl.addEventListener('ended', () => { if (!entryFinished) finishEntry(hero, hadFocus); }, { once: true });
  filmEl.addEventListener('error', fallback);
  const p = filmEl.play();
  if (p && p.catch) p.catch(fallback);
  /* Start watchdog: a play() promise can hang unsettled when the
     fetch dies mid-flight (the promise never resolves, no error
     lands) — if the film is not actually playing within 2.5 s of
     the tap, the coded ceremony takes over. Nobody waits on a
     frozen poster. */
  let filmStarted = false;
  filmEl.addEventListener('playing', () => { filmStarted = true; }, { once: true });
  entryLater(() => { if (!filmStarted && !entryFinished) fallback(); }, 2500);
  /* Watchdog (as in the coded ceremony): whatever has happened, the
     guest is never trapped in the entry — by +26 s the veil hands off. */
  entryLater(() => { if (!entryFinished) finishEntry(hero, hadFocus); }, 26000);
}
openBtn.addEventListener('click', () => {
  if (opened) return;
  sfxTick(880);
  /* Entry-door pass (owner, 7 Dec): ONE tap on the seal starts
     EVERYTHING — the diyas already stand lit on the cover, so there is
     no cascade, no shake, no second step between the tap and the
     ceremony. */
  openGateway();
});

/* Entry V4 · tap-to-skip: a guest who taps the hero again (after the
   first second, so the opening tap itself never counts) goes straight
   to the invitation. */
{ const heroEl = $('#s1');
  if (heroEl) heroEl.addEventListener('click', () => {
    if (opened && !entryFinished && finishEntryFn && performance.now() - ceremonyStartedAt > 1200) finishEntryFn();
  });
}

/* Smoothness pass (8 Dec): sections far from the viewport rest their
   decorative loops — CSS pauses animations inside .section.offscreen,
   so a long page never runs a dozen loops the guest cannot see. The
   entry hero is not a .section and is never touched by this. */
{ const secs = $$('.section');
  if (secs.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.target.classList.toggle('offscreen', !e.isIntersecting));
    }, { rootMargin: '60% 0px' });
    secs.forEach((s) => { s.classList.add('offscreen'); io.observe(s); });
  }
}

/* Pass 10 · skip link: keyboard guests jump straight into the invitation.
   Entry V4: the finish is immediate (finishEntry), not a timed guess. */
const skipLink = $('#skip-link');
if (skipLink) skipLink.addEventListener('click', (e) => {
  e.preventDefault();
  sfxTick(880);
  const tb = $('#title-block');
  if (!opened) {
    openGateway();
    if (finishEntryFn) finishEntryFn();
    setTimeout(() => { if (tb) tb.focus({ preventScroll: true }); }, 500);
  } else {
    $('#s2').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => { if (tb) tb.focus({ preventScroll: true }); }, 450);
  }
});

/* The Couple Beat clip — ROOT CAUSE of "couples ki video nahi chal
   rahi", established 7 Dec (late), in two parts:
   (1) On the LIVE build the owner was watching, BOTH the warm-up and
       the observer's play() were gated on NOT-eco — and eco engages
       automatically on exactly the slow phones that then never saw
       the clip: no warm, no play, the poster sat forever and read as
       "removed". (This build's line never eco-gates the clip.)
   (2) Every earlier "verified playing" came from harnesses launched
       with --autoplay-policy=no-user-gesture-required, a flag no real
       phone has. A play() refused by a strict browser (Data Saver,
       gesture-gated WebViews) was swallowed by an empty catch — no
       trace, no recovery.
   The fix, layered: the element is PRIMED inside the seal tap's own
   gesture (the one moment every browser grants playback) and parked
   on its first frame, fully buffered; it is never load()-restarted
   (that aborted the fetch preload="auto" had already begun); the
   observer tracks should-play state and retries on canplay; and a
   refused play() now logs its reason and re-arms on the guest's
   next touch — the guest is always touching to scroll, so the clip
   starts with their hand already on the screen. Reduced-motion
   guests keep the painted poster — the frame is never empty. */
const coupleVideo = $('.couple-beat-video');
let coupleShouldPlay = false, couplePrimed = false, coupleGestureArmed = false;
function tryCouplePlay(why) {
  if (!coupleVideo || REDUCED || !coupleShouldPlay || !coupleVideo.paused) return;
  const pv = coupleVideo.play();
  if (pv && pv.catch) pv.catch((err) => {
    console.warn('[couple-video] play() refused (' + why + '):', err && err.name);
    armCoupleGesture();
  });
}
function armCoupleGesture() {
  if (coupleGestureArmed || !coupleVideo) return;
  coupleGestureArmed = true;
  const onGesture = () => { tryCouplePlay('guest-touch'); };
  addEventListener('pointerdown', onGesture, { passive: true });
  addEventListener('touchend', onGesture, { passive: true });
}
function primeCoupleVideo() {
  if (!coupleVideo || couplePrimed || REDUCED) return;
  couplePrimed = true;
  if (!coupleVideo.getAttribute('src') && coupleVideo.dataset.src) coupleVideo.src = coupleVideo.dataset.src;
  coupleVideo.preload = 'auto';   // no load(): never abort a fetch already in flight
  const pv = coupleVideo.play();  // inside the tap's activation: unlock the element + buffer the file
  if (pv && pv.then) pv.then(() => {
    const park = () => { coupleVideo.pause(); coupleVideo.removeEventListener('timeupdate', park); };
    coupleVideo.addEventListener('timeupdate', park);
  }).catch(() => {});
}
if (coupleVideo && 'IntersectionObserver' in window) {
  coupleVideo.addEventListener('canplay', () => tryCouplePlay('canplay'));
  const coupleIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { coupleShouldPlay = true; tryCouplePlay('in-view'); }
      else { coupleShouldPlay = false; if (!coupleVideo.paused) coupleVideo.pause(); }
    });
  }, { rootMargin: '240px 0px' });
  coupleIO.observe(coupleVideo);
}

/* ---------------- S2: scroll-driven Lohagarh journey ----------------
   The 260 vh pin and the lerp are unchanged from the palace build; only
   the art chain changes — the alive gate zooms to 2.45× at the arch mouth
   (50% / 62%), the arch interior darkens as the camera passes through,
   the named arch (LOHAGARH) arrives with the caps names and the
   hand-painted couple in their gold arch frame, the corridor pans, and
   the courtyard lands with an ivory flash. The sunrise gradient stays
   underneath as the underlay (it shows through during the crossfades). */
(function sunrise() {
  const sec = $('#s2'), gate = $('#s2-gate'), vig = $('#s2-vignette'),
    arch = $('#s2-arch'), corr = $('#s2-corridor'), shaft = $('#s2-shaft'),
    court = $('#s2-courtyard'), flash = $('#s2-flash'), couple = $('#s2-couple'),
    halo = $('#s2-namehalo'), t1 = $('#title-1'), t2 = $('#title-2'), block = $('#title-block'),
    bg = document.getElementById('sunrise-bg'),
    gatewarm = $('#s2-gatewarm'),
    /* Stage 3 · courtyard/corridor craft overlays — driven on the same
       phases as the plates they dress (garland + lanterns with the
       courtyard, motes + second shaft with the corridor). */
    garland = $('#s2-garland'), lanterns = $('#s2-lanterns'),
    skydress = $('#s2-skydress'), garden = $('#s2-garden'), roadwarm = $('#s2-roadwarm'),
    motes = $('#s2-motes'), shaft2 = $('#s2-shaft2'),
    /* Stage 9 · the sign + corridor lights (see style.css) */
    archlight = $('#s2-archlight'), corrlight = $('#s2-corridorlight'),
    /* Stage 11 · the Shahi Road beat + its dressings (label, baraat,
       corridor warm wash, title scrim) */
    road = $('#s2-road'), roadlabel = $('#s2-roadlabel'), baraat = $('#s2-baraat'),
    /* Stage 12 · idea 8 flag + idea 10 checker */
    flag = $('#s2-flag'), checker = $('#s2-checker'),
    corrrwarm = $('#s2-corrwarm'), titlescrim = $('#s2-titlescrim'), corrlan = $('#s2-corrlanterns'),
    plaque = $('#s2-plaque-chip');
  /* Stage 21 · T2: the raster LOHAGARH plaque smears at 2.45x — a crisp
     vector tablet sits over it. Positioned from the cover math
     (plate 1080x726, position 50% 62%, plaque box measured from the
     plate crop: x .475–.540, y .580–.618), so it stays glued to the
     raster plaque at every viewport and zoom — it is a child of the
     transformed gate layer, so the dolly scales it for free. */
  /* Flow integration (6 Dec): the gate plate is now the generated Flow
     hero (2752x1536, position 50% 62%). Its painted sign was measured
     LIVE (6 Dec): a probe box was laid over the settled gate at p=.42
     and corrected against the painted letters in the rendered frame —
     letters x .457–.541, y .579–.603. The tablet box below pads that
     by a hair on each side. (Two earlier estimates — x .444–.529 /
     y .613–.645, then a source-crop reading of x .482–.566 / y .591–.619
     — both sat off the painted letters in the live render and left the
     two readings doubled; the live-probe numbers are the ones that
     hold.) */
  function positionPlaque() {
    if (!plaque || !gate) return;
    const vw = gate.offsetWidth, vh = gate.offsetHeight;
    const sc = Math.max(vw / 2752, vh / 1536), iw = 2752 * sc, ih = 1536 * sc;
    const ox = 0.5 * (vw - iw), oy = 0.62 * (vh - ih);
    const L = ox + 0.451 * iw, T = oy + 0.574 * ih, W = 0.096 * iw, H = 0.034 * ih;
    plaque.style.left = L.toFixed(1) + 'px'; plaque.style.top = T.toFixed(1) + 'px';
    plaque.style.width = W.toFixed(1) + 'px'; plaque.style.height = H.toFixed(1) + 'px';
    const _span = plaque.firstElementChild;
    let _fs = Math.max(9, H * 0.42);
    _span.style.fontSize = _fs.toFixed(1) + 'px';
    if (_span.scrollWidth > W - 6) { _fs = Math.max(8, _fs * (W - 6) / _span.scrollWidth); _span.style.fontSize = _fs.toFixed(1) + 'px'; } /* Stage 21 · R2: R1 sized the font from height only and LOHAGARH spilled past the tablet — shrink to fit the width */
  }
  addEventListener('resize', positionPlaque); addEventListener('load', positionPlaque);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(positionPlaque); /* Stage 21 · R2: re-measure once Cinzel loads, or the shrink-to-fit measures a fallback font */
  positionPlaque();
  let roadDhol = false;
  let target = 0, current = 0;
  function measure() {
    const r = sec.getBoundingClientRect();
    const total = sec.offsetHeight - innerHeight;
    target = clamp01(-r.top / Math.max(1, total));
  }
  addEventListener('scroll', measure, { passive: true }); measure();
  let inView = false, lastCf = -1; // the 260 vh loop only paints while its section is near the viewport
  new IntersectionObserver((es) => { inView = es[0].isIntersecting; document.body.classList.toggle('s2-active', inView); }, { rootMargin: '60% 0px' }).observe(sec); /* Refinement 7 Dec: body flag lets the petals canvas stand down while the journey scene owns the screen — one motion at a time, less main-thread contention */
  (function frame() {
    if (inView || Math.abs(target - current) > 0.0005) {
      /* Stage 9 · the follow rate 0.12 → 0.18: on a busy phone the scene
         lagged a third of a beat behind the guest's hand (the Stage 9
         regression caught the eased value ~0.3 behind the probe's jumps
         while the main thread decoded images). 0.18 still eases — the
         camera settles rather than snaps — but tracks the scroll
         ~50% faster, so the arch/corridor/courtyard arrive on time. */
      current = lerp(current, target, 0.10); /* Refinement 7 Dec: 0.18 → 0.10 — weighted friction; the camera glides and settles instead of chasing the thumb (owner: smooth friction, not laggy) */
      const p = current;
      /* 0–.2: the alive gate fades in, scale 1.15→1 (fast — the pale
         watercolour must not ghost over the sunrise gradient) */
      const phGate = clamp01(p / 0.2);
      /* .35–.75: dolly through the gate — zoom 1→2.45 at the arch mouth,
         brightness 1→1.06 in the first half (approaching the light), then
         the arch interior darkens in the last 20% (passing through).
         Stage 2: every phase is eased (smootherstep) — the camera starts
         slow, accelerates through the arch, settles; the gate sways
         ±0.8% laterally against the sunrise sky, which drifts up slowly
         behind it, so the zoom reads as travelling through depth, not
         scaling a poster. */
      const phZoom = clamp01((p - 0.30) / 0.30);
      const zScale = phZoom < 0.0005 ? lerp(1.15, 1, phGate) : lerp(1, 2.45, smooth01(phZoom)); /* Stage 20 · T1: 2.6x softened the painted LOHAGARH plaque into a grey smear */
      const bright = phZoom < 0.5 ? lerp(1, 1.06, phZoom * 2) : 1.06;
      /* Stage 11 · .58–.80: the Shahi Road beat — the camera leaves the
         gate and rides the tree-lined road from Mukhya Dwar to Kumher
         Dwar, the baraat walking its edges. The gate fades with the road's
         arrival, not with the arch, so the zoom no longer ends in a
         blank white wall (teardown E3). */
      const phRoadIn = clamp01((p - 0.58) / 0.08);
      const phRoadOut = 1 - clamp01((p - 0.72) / 0.06);
      const phRoad = phRoadIn * phRoadOut;
      const roadProg = clamp01((p - 0.58) / 0.22);
      if (road) {
        road.style.opacity = phRoad.toFixed(3);
        road.style.transform = `translateX(${lerp(-3, 3, roadProg).toFixed(2)}%) scale(${lerp(1.1, 1, phRoadIn).toFixed(4)})`;
      }
      if (roadlabel) roadlabel.style.opacity = phRoad.toFixed(3);
      if (roadwarm) roadwarm.style.opacity = phRoad.toFixed(3);
      if (baraat) {
        baraat.style.opacity = phRoad.toFixed(3);
        baraat.style.transform = `translateX(${lerp(-6, 6, roadProg).toFixed(2)}%)`;
      }
      if (phRoadIn > 0.15 && !roadDhol) { roadDhol = true; sfxDhol(); }
      if (p < 0.45) roadDhol = false;
      /* .78–.86: crossfade to the named arch at 1.12, settling to 1.0 */
      const phArch = clamp01((p - 0.78) / 0.08);
      /* Stage 22 · T3: the arch settles from 1.04, not 1.12 — at 1.12 the
         plate's top sat 61px above the viewport at the arch beat and the
         carved LOHAGARH band was sliced in half on desktop. */
      const archSettle = smooth01(clamp01((p - 0.78) / 0.15));
      gate.style.opacity = (phGate * (1 - phRoadIn)).toFixed(3);
      gate.style.transform = `translateX(${(Math.sin(p * Math.PI) * 0.8).toFixed(2)}%) scale(${zScale.toFixed(4)})`;
      gate.style.transformOrigin = '50% 62%';
      if (gatewarm) gatewarm.style.opacity = ((bright - 1) * 4).toFixed(3); /* Entry V4 perf (full-build audit): this was gate.style.filter = brightness() — a filter on the 1920px gate plate forces a full repaint of the journey's largest layer on EVERY scroll frame; on a mid-range phone GPU that is the scroll's heaviest single cost and a prime "fluctuation" suspect. The approach-light is now a warm pool whose opacity rides the same curve — composited, no repaint. */
      if (bg) bg.style.transform = `translateY(${lerp(0, -2.5, p).toFixed(2)}%)`;
      /* Round 2: the vignette used to start at phZoom 0.8, so at p=.70 it
         had only reached 0.27 — the arch mouth read flat instead of
         glowing. It now starts at 0.7 (p≈0.63) and reaches 0.53 by p=.70,
         full 0.85 by the pass-through, same eased shape. */
      if (vig) vig.style.opacity = (smooth01(clamp01((phZoom - 0.7) / 0.3)) * 0.85 * (1 - clamp01((p - 0.95) / 0.05))).toFixed(3);
      /* Stage 11 · the title scrim (E4): a soft ivory glow behind the
         names during the zoom, so the flagpole never bisects them. */
      if (titlescrim) titlescrim.style.opacity = ((1 - clamp01((p - 0.47) / 0.15)) * 0.85).toFixed(3); /* Stage 33 · F1: peak 0.55 → 0.85 — the zoom-beat script washed out over the bougainvillea (cr 1.01/1.19, probe-s33z); the scrim is the designed lever and was peaking at ~0.28 effective ivory. Fade shape unchanged (gone by p=0.62, road beat untouched). */
      /* Stage 9 · the corridor phase, computed early: the arch must fade
         OUT as the corridor arrives, or the two different "LOHAGARH"
         signs (bright watercolour over dark carved wood) overlap at
         similar opacity and read as one muddy smear — the exact flaw the
         Stage 9 teardown caught mid-crossfade. */
      const phCorr = clamp01((p - 0.88) / 0.06);
      if (arch) {
        arch.style.opacity = (phArch * (1 - phCorr)).toFixed(3);
        arch.style.transform = `translateY(${((innerWidth <= 720 ? 32 : 76) * archSettle).toFixed(1)}px) scale(${lerp(1.04, 1, archSettle).toFixed(4)})`; /* Stage 22 · T3: 1.12 → 1.04 — the carved name band clears the viewport top at the arch beat. Stage 24 · T4: it still did not — dark plaque pixels touch y=2 at the settled desktop beat (pixel-proven). R1: 14px only bought ~1px of clearance (the arch plate's top sits at y≈-39 with the plaque ~40px inside the plate, so the band just kisses the edge). 32px clears the band by ~12px at the visible beat (p 0.86–0.88, arch opacity ≈1); by full settle the arch is already fading into the corridor, so the extra travel is invisible. Stage 25 · T1: Stage 24 measured the PLATE rect (top −19) and assumed the plaque sat 40px inside — the carved capitals start ~5px below the plate top, so they were still sliced ~14px at the settled desktop beat (2× crop, pixel-proven). Desktop is bigger: 64px (shift ≈47px at the beat) clears the letters by ~10px; mobile keeps 32px (its plaque is whole with margin). Stage 26 · T1: Stage 25's claim was false too — its own midcrop shows the apices cut, and the letters are part of the plate's BACKGROUND image, cropped by cover + background-position 50% 34% (boundary image-y ≈228 vs the L's top ≈155). The plate rect was never the letters' position. Root fix: background-position 50% 25% (boundary ≈175); the shift 64 → 76 is only a ~9px safety margin at the beat. Watch: the couple window bottom (~810) and feet (~800) move down with the gain — the R1 shoot must eyeball them. */
        arch.style.transformOrigin = '50% 62%';
      }
      if (archlight) archlight.style.opacity = (phArch * (1 - phCorr) * 0.9).toFixed(3);
      /* Stage 12 · idea 8 — the flag unfurls with the names and settles
         as the corridor arrives. */
      if (flag) flag.style.opacity = (phArch * (1 - phCorr) * 0.95).toFixed(3);
      if (corrlight) corrlight.style.opacity = (phCorr * 0.8).toFixed(3);
      if (corrlan) corrlan.style.opacity = (phCorr * (1 - clamp01((p - 0.95) / 0.05))).toFixed(3); /* Stage 20 · T2: hanging lanterns dress the bare corridor, out with the courtyard */
      /* .88–.94: corridor — slow lateral pan + settle; one warm light-shaft
         sweep across the jaali shadows, peaking mid-beat */
      const corrPan = smooth01(clamp01((p - 0.88) / 0.10));
      if (corr) {
        /* Stage 11 · the corridor fades OUT as the courtyard arrives (E5):
           the pale corridor plate no longer ghosts over the courtyard as
           a muddy double exposure — same handoff as arch→corridor. */
        corr.style.opacity = (phCorr * (1 - clamp01((p - 0.95) / 0.05))).toFixed(3);
        corr.style.transform = `translateX(${lerp(-3.5, 3.5, corrPan).toFixed(2)}%) scale(${lerp(1.08, 1, corrPan).toFixed(4)})`;
      }
      if (corrrwarm) corrrwarm.style.opacity = (phCorr * 0.45 * (1 - clamp01((p - 0.95) / 0.05))).toFixed(3);
      if (shaft) shaft.style.opacity = (clamp01(1 - Math.abs(p - 0.91) / 0.03) * 0.9).toFixed(3);
      /* Stage 3 · the second shaft crosses the first at 60% strength, and
         the dust motes drift only while the corridor is the plate. */
      if (shaft2) shaft2.style.opacity = (clamp01(1 - Math.abs(p - 0.91) / 0.03) * 0.55).toFixed(3);
      if (motes) motes.style.opacity = phCorr.toFixed(3);
      /* .95–1.0: courtyard — crossfade in at 1.06→1.0, ivory flash on arrival */
      const phCourt = clamp01((p - 0.95) / 0.05);
      if (court) {
        court.style.opacity = phCourt.toFixed(3);
        const courtSettle = innerWidth <= 720 ? 1.50 : 1.36; /* Stage 23 · T3: mobile courtyard is ~51% empty sky at settle (desktop ~36–42% and balanced) — push the plate up on phones only; desktop stays 1.36 */
        const courtLift = innerWidth <= 720 ? -90 : 0; /* Stage 24 · T1: the 1.50 settle is confirmed in the live transform, but the SETTLED frame is still ~51% empty sky (pixel-proven on the 8 s-settled shot — Stage 23's ~39% was a mid-lerp frame). Scale alone does not move the tree line up, so lift the plate 90px on phones: settled sky ~40%. Plate top/bottom stay off-screen (rect -262..1105), so nothing crops. */
        court.style.transform = `translateY(${courtLift}px) scale(${lerp(courtSettle + 0.04, courtSettle, phCourt).toFixed(4)})`; /* Stage 20 · T3 R2: 1.32 still left ~40% empty sky — 1.36 pulls the courtyard further up; the fort roof is checked not to crop */
      }
      /* Stage 12 · idea 10 — checkered tile-flip: the checkerboard lays
         itself down as the courtyard arrives, flipping away tile by tile. */
      if (checker) {
        checker.style.opacity = phCourt.toFixed(3);
        if (phCourt > 0.2 && !checker.classList.contains('checker-in')) checker.classList.add('checker-in'); /* Stage 12 R3 · Idea 10: arm the flip earlier so the tiles are visibly mid-flip as the courtyard arrives */
        if (phCourt < 0.1) checker.classList.remove('checker-in');
      }
      /* Stage 3 · the garland and the lantern glows arrive with the
         courtyard — the celebration is dressed by the time the guest does. */
      if (garland) garland.style.opacity = phCourt.toFixed(3);
      if (lanterns) lanterns.style.opacity = phCourt.toFixed(3);
      if (skydress) skydress.style.opacity = phCourt.toFixed(3);
      if (garden) garden.style.opacity = phCourt.toFixed(3); /* Stage 18 · T6: garden arrives with the courtyard */
      if (flash) flash.style.opacity = (p < 0.95 ? 0 : clamp01(1 - (p - 0.95) / 0.035) * 0.85).toFixed(3);
      /* titles: script names over the gate, gone by .62 (a breath of pure
         pass-through darkness), caps names rise over the named arch
         .72–.78, hold, and leave with the courtyard.
         The block drifts down toward the glowing opening as the arch
         arrives; the halo keeps the gold foil legible on the bright arch. */
      const t1o = 1 - clamp01((p - 0.47) / 0.15); /* Stage 20 · T1 R2: the 0.40 fade ghosted the names mid-zoom (64% over the gate) — back to 0.47; the plaque softness is a 1-frame transient, crisp at the arch beat */
      /* Stage 10 · the couple, the caps names and the halo all left by
         p=.93 — while the corridor was already at 1.0 and the courtyard
         at 0.6, a triple exposure. They leave by .93 now, before the
         courtyard arrives at .95. */
      const t2o = clamp01((p - 0.80) / 0.06) * (1 - clamp01((p - 0.86) / 0.04)); /* Stage 21 · T5: the old exit (ends .95) left the caps names at ~50% over the corridor — they now leave by .90, as the corridor arrives */
      t1.style.opacity = t1o.toFixed(3);
      t2.style.opacity = t2o.toFixed(3);
      t1.style.transform = `scale(${lerp(1, 0.92, 1 - t1o).toFixed(3)})`;
      t2.style.transform = `scale(${lerp(1.06, 1, clamp01((p - 0.82) / 0.07)).toFixed(3)})`;
      block.style.opacity = Math.max(t1o, t2o).toFixed(3);
      block.style.transform = `translateY(${lerp(0, 9, clamp01((p - 0.78) / 0.15)).toFixed(1)}vh)`;
      if (halo) halo.style.opacity = (phArch * 0.85 * (1 - clamp01((p - 0.86) / 0.04))).toFixed(3); /* Stage 21 · T5: halo exits with the names */
      /* the hand-painted couple rises in their gold arch frame below the
         caps names, and leaves with them as the courtyard arrives */
      /* Stage 22 · T1: the old window (rise .84-.90, exit .90-.95) left the
         couple at 0.71 over the corridor at p=.92 — same bug class as Stage 21
         T5 (names ghost). The couple now rises with the names (.80-.85),
         peaks at the arch arrival, and is gone by .90 like the names. */
      const cpl = clamp01((p - 0.80) / 0.05) * (1 - clamp01((p - 0.86) / 0.04));
      if (couple) {
        couple.style.opacity = cpl.toFixed(3);
        couple.style.transform = `translateX(-50%) translateY(${lerp(14, 0, clamp01((p - 0.80) / 0.05)).toFixed(1)}px)`;
      }
      /* ink follows the light: deep maroon over the bright gate, crossfading
         to ivory as the named arch arrives — the title stays legible at
         every point of the journey (same brightness table as before, driven
         by the same scroll progress as everything else in this scene) */
      const cf = clamp01((p - 0.5) / 0.3);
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
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('doors-open'); sfxSlide(); } });
  }, { threshold });
}
const doorIO50 = doorObserver(0.5), doorIO35 = doorObserver(0.35);
doorIO50.observe($('#date-card'));
$$('#s6 .door-card__window').forEach((w) => {
  doorIO35.observe(w);
  w.addEventListener('click', () => { w.classList.toggle('doors-open'); sfxSlide(); }); // spec: click toggle as harmless addition
});

/* ---------------- typewriter (S4 body, S5 sub) ---------------- */
function typewriter(el, caretEl, text, cps) {
  let i = 0; const stepMs = 1000 / cps;
  /* the interval id lives on the element so a language switch mid-type can
     stop it cleanly and set the full translated line instead (Pass 7) */
  if (el._twIv) clearInterval(el._twIv);
  const iv = el._twIv = setInterval(() => {
    i++; el.textContent = text.slice(0, i);
    if (i >= text.length) { clearInterval(iv); el._twIv = null; setTimeout(() => caretEl.style.display = 'none', 2400); }
  }, stepMs);
}
const typeIO = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return; typeIO.unobserve(e.target);
    if (e.target.id === 's4') typewriter($('#typewriter'), $('#caret'), T('inviteBody'), 64); /* Stage 12 R3 · S4-1: 64cps — 48cps still left the line a third untyped 1.5s after arrival */
    if (e.target.id === 's5') typewriter($('#typewriter-2'), $('#caret-2'), T('scratchSub'), 28);
  });
}, { threshold: 0, rootMargin: '0px 0px 300px 0px' }); /* Stage 12 · S4-1: start 300px before arrival, so the line is mostly typed when the guest gets there */
typeIO.observe($('#s4')); typeIO.observe($('#s5'));

/* ---------------- S4 countdown (live, from CONFIG date) ---------------- */
(function countdown() {
  /* absolute UTC instant — identical for every guest. A date that has
     already passed rolls to its next anniversary instead of reading dead
     zeros on a review link; a real client's future date is untouched. */
  let target = CONFIG.weddingInstantUTC;
  while (target <= Date.now()) { const d = new Date(target); d.setUTCFullYear(d.getUTCFullYear() + 1); target = d.getTime(); }
  /* Fold-in #7 · ONE live countdown — the S13 finale's (the client's hard
     requirement: a live countdown at the end, Garvitisha manner). The S4
     tile set was removed from the render; every [data-unit] tile left on
     the page is the finale's, and all of them tick. */
  const els = { days: $$('[data-unit="days"]'), hours: $$('[data-unit="hours"]'), minutes: $$('[data-unit="minutes"]'), seconds: $$('[data-unit="seconds"]') };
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
  function setUnit(elsArr, v, unit) {
    elsArr.forEach((el) => {
      if (el.textContent === v) return;
      const old = el.textContent;
      el.textContent = v;
      el.classList.remove('flip', 'flip-sec'); void el.offsetWidth; el.classList.add(unit === 'seconds' ? 'flip-sec' : 'flip'); // the changed digit flips (seconds fade — Stage 12 G7, the flip read as clipped)
      if (unit === 'days' && primed && !REDUCED) tearDay(el, old);
    });
  }
  function tick() {
    let diff = Math.max(0, target - Date.now());
    const d = Math.floor(diff / 864e5); diff -= d * 864e5;
    const h = Math.floor(diff / 36e5); diff -= h * 36e5;
    const m = Math.floor(diff / 6e4); diff -= m * 6e4;
    const s = Math.floor(diff / 1e3);
    setUnit(els.days, pad(d), 'days'); setUnit(els.hours, pad(h));
    setUnit(els.minutes, pad(m)); setUnit(els.seconds, pad(s), 'seconds'); /* Stage 12 R3 · G7 root cause: the seconds call never passed the unit, so the flip-sec branch never fired */
  }
  tick(); primed = true; setInterval(tick, 1000);
})();

/* ---------------- S5 scratch card ---------------- */
(function scratch() {
  const canvas = $('#scratch-canvas'), ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const grad = ctx.createLinearGradient(0, 0, W, H);
  /* Stage 10 · the foil was one flat orange slope — a three-stop metallic
     range plus a stronger lattice, so the foil reads as foil in a still. */
  grad.addColorStop(0, '#F2600C'); grad.addColorStop(.5, '#D84A08'); grad.addColorStop(1, '#A81F0D');
  ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
  /* Stage 16 · T3: hammered gold-leaf blotches under the lattice, so the foil
     reads as leaf, not wallpaper. Deterministic LCG — the same foil every load. */
  let _seed = 20261205;
  const _rnd = () => (_seed = (_seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  const _tones = ['#e9c766', '#c9962e', '#f2d67c', '#d4a437', '#b8860b'];
  for (let i = 0; i < 64; i++) {
    const _cx = _rnd() * W, _cy = _rnd() * H, _rx = 14 + _rnd() * 46, _ry = 10 + _rnd() * 30;
    ctx.save(); ctx.translate(_cx, _cy); ctx.rotate(_rnd() * Math.PI);
    ctx.fillStyle = _tones[i % _tones.length]; ctx.globalAlpha = .12 + _rnd() * .20;
    ctx.beginPath(); ctx.ellipse(0, 0, _rx, _ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }
  /* Stage 17 · T2: a second blotch pass biased to the edges — the first pass left the corners as unbroken lattice. */
  for (let i = 0; i < 34; i++) {
    let _cx, _cy;
    if (_rnd() < .5) { _cx = _rnd() < .5 ? _rnd() * W * .16 : W - _rnd() * W * .16; _cy = _rnd() * H; }
    else { _cy = _rnd() < .5 ? _rnd() * H * .2 : H - _rnd() * H * .2; _cx = _rnd() * W; }
    const _rx = 10 + _rnd() * 30, _ry = 8 + _rnd() * 22;
    ctx.save(); ctx.translate(_cx, _cy); ctx.rotate(_rnd() * Math.PI);
    ctx.fillStyle = _tones[i % _tones.length]; ctx.globalAlpha = .12 + _rnd() * .18;
    ctx.beginPath(); ctx.ellipse(0, 0, _rx, _ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }
  ctx.globalAlpha = 1;
  ctx.strokeStyle = 'rgba(233,199,102,.26)'; ctx.lineWidth = 1.25;   // Stage 16 · T3: lattice softened — it was the wallpaper read; Stage 17 · R3: .35→.26 — the grid still dominated the leaf
  /* Stage 17 · T2: hand-laid leaf is never graph paper — jittered spacing, a few dropped lines, so the lattice reads as laid leaf, not wallpaper. */
  for (let x = -H; x < W;) { const _step = 12 + _rnd() * 14; if (_rnd() > 0.25) { const _sk = (_rnd() - .5) * 36; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + H + _sk, H); ctx.stroke(); } x += _step; }
  for (let x = 0; x < W + H;) { const _step = 12 + _rnd() * 14; if (_rnd() > 0.25) { const _sk = (_rnd() - .5) * 36; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x - H + _sk, H); ctx.stroke(); } x += _step; }
  /* Stage 11 · a metallic sheen band across the foil — the flat orange
     slope reads as foil in a still, not a solid fill. */
  ctx.save();
  ctx.translate(W / 2, H / 2); ctx.rotate(-0.5);
  const sheen = ctx.createLinearGradient(-130, 0, 130, 0);
  sheen.addColorStop(0, 'rgba(255,205,120,0)');
  sheen.addColorStop(0.5, 'rgba(255,235,180,.45)');
  sheen.addColorStop(1, 'rgba(255,205,120,0)');
  ctx.fillStyle = sheen; ctx.fillRect(-130, -H, 260, H * 2);
  /* bright core: a thin hot line down the sheen's middle, so the metal
     reads even after the jaali overlay mutes the band */
  const core = ctx.createLinearGradient(-22, 0, 22, 0);
  core.addColorStop(0, 'rgba(255,240,200,0)');
  core.addColorStop(0.5, 'rgba(255,244,210,.5)');
  core.addColorStop(1, 'rgba(255,240,200,0)');
  ctx.fillStyle = core; ctx.fillRect(-22, -H, 44, H * 2);
  ctx.restore();
  /* Stage 13 · T9: a second, cooler sheen band crossing the first, so the
     foil reads as hammered metal instead of one flat stripe. */
  ctx.save();
  ctx.translate(W / 2, H / 2); ctx.rotate(0.4);
  const sheen2 = ctx.createLinearGradient(-100, 0, 100, 0);
  sheen2.addColorStop(0, 'rgba(255,235,180,0)');
  sheen2.addColorStop(0.5, 'rgba(255,235,180,.3)');
  sheen2.addColorStop(1, 'rgba(255,235,180,0)');
  ctx.fillStyle = sheen2; ctx.fillRect(-100, -H, 200, H * 2);
  ctx.restore();
  /* Stage 14 - T12: a faint painted lotus watermark in the foil's centre, so
     the 520x240 field has a focal motif instead of empty copper. Drawn under
     the sheens, above the lattice; the pill band at the bottom stays clear. */
  ctx.save();
  ctx.translate(W / 2, H / 2 - 10);
  /* Stage 17 · T2: the lotus was a thin wireframe — a soft glow behind it plus a gold fill inside the petals, so the motif has presence, not just outline. Stage 18 · T3: the block moved AFTER the sheen passes — the sheens veiled it — and the fill went .13 -> .42. */
  const _glow = ctx.createRadialGradient(0, 0, 10, 0, 0, 130);
  _glow.addColorStop(0, 'rgba(120,70,10,.45)'); /* Stage 19 · T3 R2: the pale glow left the lotus floating on busy copper — a visible amber disc grounds the motif */ /* Stage 18 · T3: glow .16->.28 */ _glow.addColorStop(1, 'rgba(255,220,150,0)');
  ctx.fillStyle = _glow; ctx.fillRect(-140, -100, 280, 200);
  /* Stage 21 · T7: one pale fill over the copper foil still read as line-art at mobile 1x — two tones now: a pale disc under deep-gold petals, so the motif has value structure at any scale */
  ctx.fillStyle = 'rgba(242,217,138,.95)';
  ctx.beginPath(); ctx.ellipse(0, 0, 100, 80, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, 0, 78, 60, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(198,142,44,.96)';
  for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.ellipse(i * 32, 0, 20, 64, i * 0.38, 0, Math.PI * 2); ctx.fill(); } /* Stage 21 · R2 ROOT FIX: the fill call carried 8 args (an extra 0 pushed endAngle to 0, 2PI into counterclockwise) — an empty arc, so the petals NEVER painted in any stage; the rim/engraving strokes were always correct 7-arg calls, which is why only outlines ever showed */
  ctx.strokeStyle = 'rgba(180,130,30,.85)'; ctx.lineWidth = 4; /* Stage 20 · T11: the 7px rim was the wireframe read — the fill carries the motif now */ /* Stage 19 · T3 R3: the pale rim vanished against the pale fill — a mid-gold rim defines the motif against the foil */ /* Stage 19 · T3: rim 10->7 so the deeper fill, not the rim, carries the motif */ /* Stage 16 · T3: gold rim first, then the dark engraving — an embossed motif that reads at 1x; Stage 17 · T2: rim 9→10 */
  for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.ellipse(i * 32, 0, 20, 64, i * 0.38, 0, Math.PI * 2); ctx.stroke(); }
  ctx.beginPath(); ctx.ellipse(0, 0, 100, 80, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, 0, 78, 60, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(110,35,5,.3)'; ctx.lineWidth = 1.5; /* Stage 20 · T11: engraving softened so the pale-gold fill reads as a solid medallion at 1x */ /* Stage 19 · T3 R2: the 3px/.6 engraving was the wireframe — thinner + softer so the fill carries the motif */ /* Stage 18 · T3: the 5px/.85 engraving dominated the faint fill — thinner + softer so the gold shows */
  for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.ellipse(i * 32, 0, 20, 64, i * 0.38, 0, Math.PI * 2); ctx.stroke(); }
  ctx.beginPath(); ctx.ellipse(0, 0, 100, 80, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, 0, 78, 60, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
  /* Pass 7: the pill text is a variable, not a literal — the language
     toggle redraws it (wider when the Hindi line needs it). */
  let pillText = '✋ Scratch to reveal our date';
  function drawPill() {
    ctx.globalCompositeOperation = 'source-over';                   // never erase: the jaali overlay re-calls this after destination-out is armed
    ctx.fillStyle = 'rgba(94,20,16,.9)';                            // pill
    ctx.font = (LANG === 'hi' ? '11px "Tiro Devanagari Hindi", "Cinzel", serif' : '11px "Cinzel", serif');
    ctx.textAlign = 'center';
    const pw = Math.min(W - 16, Math.ceil(ctx.measureText(pillText).width) + 36), ph = 26, px = (W - pw) / 2, py = H - ph - 12;
    ctx.beginPath(); ctx.roundRect(px, py, pw, ph, 13); ctx.fill();
    ctx.fillStyle = '#F7F0DE';
    ctx.fillText(pillText, W / 2, py + 17);
  }
  drawPill();
  // A5: overlay the real jaali texture at low alpha once it loads (only before any scratching)
  let interacted = false;
  const jimg = new Image();
  jimg.onload = () => {
    if (interacted) return;
    const pc = document.createElement('canvas'); pc.width = pc.height = 90;
    pc.getContext('2d').drawImage(jimg, 0, 0, 90, 90);
    ctx.save(); ctx.globalAlpha = 0.28; ctx.globalCompositeOperation = 'source-over'; /* Stage 16 · T3: jaali overlay softened — at .45 it fed the wallpaper read */
    ctx.fillStyle = ctx.createPattern(pc, 'repeat'); ctx.fillRect(0, 0, W, H);
    ctx.restore(); drawPill();
  };
  /* Stage 8 · the scratch foil draws the jaali tile into canvas: use the AVIF
     tile (9,022 B) when the browser proved AVIF support in the preloader,
     else the WebP tile (13,916 B). Both are 200x200 opaque yuv420p, so the
     pattern is identical. This IIFE runs at script load — BEFORE the
     preloader's AVIF sniff resolves — so it awaits the shared promise
     (window.__rgAvifP) instead of reading the unset flag: the first version
     read the flag and always took WebP, fetching BOTH tiles (gate = AVIF,
     canvas = WebP). One tile now, AVIF on supporting browsers. */
  const setJimg = () => { jimg.src = window.__rgAvif === true ? 'assets/jaali.avif' : 'assets/jaali.webp'; };
  if (window.__rgAvifP) window.__rgAvifP.then(setJimg); else setJimg();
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
    const dv = last ? Math.hypot(p.x - last.x, p.y - last.y) : 0;
    sfxRustle(Math.min(1, dv / 60)); // Stage 2: the rustle follows the hand's speed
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
  /* Stage 4 · the card answers the hand: a hairline gold progress bar
     (visible after the first touch) fills as the foil comes off, so the
     guest can feel how close the reveal is instead of scratching blind.
     The fraction is also exposed for probes. */
  let scratchFrac = 0;
  window.__rgScratchFrac = () => scratchFrac;
  function check() {
    if (done || sampleBusy) return; sampleBusy = true;
    requestAnimationFrame(() => {
      sampleBusy = false; if (done) return;
      const d = ctx.getImageData(0, 0, W, H).data; let clear = 0, total = 0;
      for (let i = 3; i < d.length; i += 16) { total++; if (d[i] < 128) clear++; } // <128 ≈ visibly erased (anti-aliased stroke edges count, as in the video's ~55–70% area trigger)
      scratchFrac = total ? clear / total : 0;
      const pb = zone.querySelector('.scratch-progress i');
      if (pb) pb.style.width = (scratchFrac * 100).toFixed(1) + '%';
      if (scratchFrac >= 0.55) complete();
    });
  }
  function complete() {
    if (done) return; done = true;
    sfxBloom(); // Stage 1: a warm two-note swell under the reveal
    /* Pass 10: a keyboard guest's focus sits on the canvas (or the Reveal
       button) — both leave the DOM below. Land focus on the revealed date. */
    const f = document.activeElement;
    canvas.style.opacity = '0';
    /* Stage 9 Round 3 · the foil sheen retires with the foil */
    const sh = $('#scratch-sheen');
    if (sh) { sh.style.opacity = '0'; setTimeout(() => sh.remove(), 550); }
    const pb = zone.querySelector('.scratch-progress'); // Stage 4: the progress hairline retires with the foil
    if (pb) pb.style.opacity = '0';
    confetti($('#scratch-zone'));
    burstPetals();
    // the pandit's seal lands on the revealed date — a ceremony, not confetti alone
    const stamp = $('#muhurat-stamp');
    if (stamp) setTimeout(() => { stamp.classList.add('slam'); bellChime(147); }, 320);
    if (navigator.vibrate) navigator.vibrate(24);
    rampMusic(1, 0.5); setTimeout(() => rampMusic(0.9, 1.6), 1000); // a brief swell at the reveal
    setTimeout(() => canvas.remove(), 550);
    if (f === canvas || (f && f.id === 'reveal-tag')) setTimeout(() => { const u = $('.scratch-under'); if (u) u.focus({ preventScroll: true }); }, 600);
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
  /* Pass 7: the language toggle redraws the pill in Hindi (a no-op once
     the card is complete and the canvas is gone). */
  window.__rgScratchPill = (t) => { if (done || !canvas.isConnected) return; pillText = t; drawPill(); };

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
  groups.forEach((group, gi) => {
    const wrap = document.createElement('div'); wrap.className = 'family-group';
    const cards = group.members.map((m, j) => `
      <figure class="member-card rv ${j % 2 === 0 ? 'rv--l' : 'rv--r'}" style="--d:${340 + gi * 225 + j * 75}ms">
        <div class="member-frame">
          <div class="portrait portrait--flat" style="background-image:image-set(url('assets/${m.art}.avif') type('image/avif'), url('assets/${m.art}.webp') type('image/webp'))"></div>
          <div class="jaali-door jaali-door--left"></div>
          <div class="jaali-door jaali-door--right"></div>
        </div>
        <figcaption>
          <p class="ribbon">${m.role}</p>
          <p class="member-name">${m.name}</p>
        </figcaption>
      </figure>`).join('');
    wrap.innerHTML = `<h3 class="family-subhead rv" style="--d:${260 + gi * 225}ms"><span>${group.side}</span></h3><div class="member-grid">${cards}</div>`;
    host.appendChild(wrap);
  });
  $$('.member-frame', host).forEach((f) => doorIO35.observe(f));
  watchReveals(host);
})();

/* ---------------- S8 festivities (rendered from CONFIG) ---------------- */
(function festivities() {
  const host = $('#event-rows');
  /* Fold-in #5 · THE monogram — one mark, defined once here (and mirrored
     in the closing's inline SVG): double hairline rings, twin diamonds,
     Cinzel M&A. Re-inked per ground via currentColor, never redrawn. */
  const MA_MARK_SVG = '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="50" cy="50" r="40.5" fill="none" stroke="currentColor" stroke-width=".8"/><path d="M50 0.8 L53.2 4 L50 7.2 L46.8 4 Z" fill="currentColor"/><path d="M50 92.8 L53.2 96 L50 99.2 L46.8 96 Z" fill="currentColor"/><text x="50" y="60" text-anchor="middle" font-family="Cinzel, serif" font-weight="700" font-size="27" letter-spacing="1" fill="currentColor">M&amp;A</text></svg>';
  CONFIG.events.forEach((ev, i) => {
    const row = document.createElement('div');
    row.className = 'event-row' + (i % 2 === 1 ? ' event-row--flip' : '');
    row.innerHTML = `
      <div class="banner-wrap">
        <div class="folio folio--ev${ev.n}">
        <div class="banner banner--ev${ev.n}">
          <div class="banner-rod-art"></div>
          <div class="banner-cloth">
            <div class="folio-mark" aria-hidden="true">${MA_MARK_SVG}</div>
            <p class="banner-event">EVENT ${ev.n}</p>
            <div class="banner-icon"><img src="assets/icon-${ev.icon}.webp" alt=""></div>
            <p class="banner-mood">${ev.mood}</p>
            <p class="banner-name">${ev.name}</p>
            ${ev.note ? `<p class="banner-note">${ev.note}</p>` : ''}
            <p class="banner-divider">— ◆ —</p>
            <p class="banner-line"><span class="li">▦</span>${ev.date}</p>
            <p class="banner-line"><span class="li">◷</span>${ev.time}</p>
            <p class="banner-line"><span class="li">◎</span>${ev.venue}</p>
            <p class="ev-actions">
              <a class="ev-act ev-act--maps" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(CONFIG.mapsQuery)}" target="_blank" rel="noopener"><span class="ev-act-t">VIEW ON MAPS</span></a>
              <button type="button" class="ev-act ev-act--cal" data-ev="${i}"><span class="ev-act-t">ADD TO CALENDAR</span></button>
            </p>
          </div>
          <div class="banner-rod"></div><div class="banner-pendant"></div>
        </div>
        </div>
      </div>
      <div class="date-side rv ${i % 2 === 1 ? 'rv--l' : 'rv--r'}" style="--d:${300 + i * 105}ms"><span class="event-no">${String(ev.n).padStart(2, '0')}</span><span class="event-date">${ev.date}</span></div>`;
    host.appendChild(row);
    // ambient motes drift inside every banner cloth — starlight on silk,
    // a handful of pure-CSS spans per banner (positions/timing randomised)
    const cloth = row.querySelector('.banner-cloth');
    /* Fold-in #6 · per-event mood: the Wedding / Royal Pheras cloth is
       QUIETER — no drifting motes, no mirror burst. The sacred ceremony
       rests; Sangeet sparkles, Haldi glows, the Pheras are still. */
    if (ev.n !== 3) {
      const motes = document.createElement('span');
      motes.className = 'motes'; motes.setAttribute('aria-hidden', 'true');
      let mh = '';
      for (let k = 0; k < 11; k++) {
        const s = (1.5 + Math.random() * 2.6).toFixed(1);
        mh += `<i style="left:${(Math.random() * 96).toFixed(1)}%;top:${(Math.random() * 94).toFixed(1)}%;width:${s}px;height:${s}px;animation-duration:${(2.2 + Math.random() * 2.4).toFixed(2)}s;animation-delay:${(-Math.random() * 3).toFixed(2)}s"></i>`;
      }
      motes.innerHTML = mh;
      cloth.appendChild(motes);
    }
    // Stage 11 · Sangeet only: a Sheesh Mahal mirror burst — 18 small
    // mirror diamonds down the cloth's edges, flipping in one by one as
    // the banner unrolls, then twinkling slowly (the sangeet room is the
    // mirror hall). The tiles frame the text, never cover it.
    if (ev.n === 1) {
      let mb = '<span class="mirror-burst" aria-hidden="true">';
      for (let k = 0; k < 18; k++) {
        const left = k % 2 === 0 ? (7 + Math.random() * 5) : (87 + Math.random() * 5);
        mb += `<i style="left:${left.toFixed(1)}%;top:${(8 + Math.floor(k / 2) * 10 + Math.random() * 4).toFixed(1)}%;--d:${(0.15 + k * 0.07).toFixed(2)}s"></i>`;
      }
      cloth.insertAdjacentHTML('beforeend', mb + '</span>');
    }
    // Stage 11 · Wedding only: the Jal Mandap — a white domed pavilion on
    // the water with a wooden bridge, hanging below the cloth (the pheras
    // happen on the water, beneath the sacred tree).
    if (ev.n === 3) {
      cloth.insertAdjacentHTML('afterend',
        `<div class="jal" aria-hidden="true">
           <svg class="jal-pavilion" viewBox="0 0 120 64"><path d="M60 4 L78 22 L42 22 Z"/><path d="M40 22 C40 12 48 8 60 8 C72 8 80 12 80 22 L76 22 C76 15 69 12 60 12 C51 12 44 15 44 22 Z"/><rect x="46" y="22" width="28" height="26"/><rect x="52" y="30" width="16" height="18" rx="8"/><path d="M38 48 L82 48 L86 54 L34 54 Z"/></svg>
           <div class="jal-water"><i></i><i></i><i></i></div>
           <div class="jal-bridge"><i></i><i></i><i></i><i></i><i></i></div>
         </div>`);
    }
    // Stage 15 · T5: the paisley motif is REMOVED, not moved. The ev.n === 2
    // condition meant the fourth event in the 5-event template; in the real
    // 3-event programme n=2 is Haldi, so the stroke-only paisley drew itself
    // on the Haldi cloth and read as a white lightbulb outline. The motif
    // belongs to an event this invitation does not have, so it has no cloth
    // to live on.
  });
  /* Fold-in #6 · per-event Add to Calendar: a real .ics per function, the
     same convention as the wedding file (absolute UTC instant from CONFIG
     + 3h), so every event folio carries complete utility — Maps + Calendar
     inside each event, verified data only. */
  function eventICS(ev, idx) {
    const dt = (ms) => new Date(ms).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const hi = T('events')[idx];
    const label = (LANG === 'hi' && hi && hi.name) ? hi.name : ev.name.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
    const body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Royal Gateway//Invite//EN', 'BEGIN:VEVENT',
      `UID:${Date.now()}-${ev.n}@royal-gateway`, `DTSTAMP:${dt(Date.now())}`,
      `DTSTART:${dt(ev.utc)}`, `DTEND:${dt(ev.utc + 3 * 36e5)}`,
      `SUMMARY:${label} — ${CONFIG.groomName} & ${CONFIG.brideName}`,
      `LOCATION:${CONFIG.venueName}\\, ${CONFIG.venueAddress}`,
      `DESCRIPTION:${CONFIG.hashtag}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([body], { type: 'text/calendar' }));
    a.download = `manuj-angel-${ev.name.toLowerCase().replace(/\s+/g, '-')}.ics`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }
  $$('.ev-act--cal', host).forEach((b) => b.addEventListener('click', () => { sfxTick(740); eventICS(CONFIG.events[+b.dataset.ev], +b.dataset.ev); }));
  $$('.ev-act--maps', host).forEach((b) => b.addEventListener('click', () => sfxTick(740)));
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

/* ---------------- Stage 11 · sacred-tree leaf-fall ----------------
   Peepal leaves drift over the family blessings (S7) and the closing
   (S13) — the 300-year-old sacred tree shedding over the ceremony.
   IO-gated (only while the section is near), eco-aware, reduced-motion
   off. A canopy moment: when the closing first enters, ten leaves fall
   together over the names. */
(function leaffall() {
  if (REDUCED) return;
  const LEAF = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 30"><path d="M12 1 C19 7 22 14 21 20 C20 25 16 28 12 29 C8 28 4 25 3 20 C2 14 5 7 12 1 Z" fill="%234a7c2e"/><path d="M12 2 L12 28" stroke="%236ba344" stroke-width="1"/></svg>';
  const secs = [document.querySelector('#s7'), document.querySelector('.finale')].filter(Boolean);
  if (!secs.length) return;
  const states = secs.map((sec, i) => {
    const host = document.createElement('div');
    host.className = 'leaf-fall'; host.setAttribute('aria-hidden', 'true');
    sec.appendChild(host);
    return { sec, host, timer: null, canopyDone: false, closing: i === secs.length - 1 && sec.classList.contains('finale') };
  });
  function spawn(st, burst) {
    if (RG.eco) return;
    if (st.host.childElementCount > 12) return;
    const el = document.createElement('i');
    el.className = 'leaf';
    const size = 12 + Math.random() * 10;
    el.style.width = size + 'px'; el.style.height = (size * 1.25) + 'px';
    el.style.backgroundImage = `url("${LEAF}")`;
    el.style.left = burst ? (30 + Math.random() * 40).toFixed(1) + '%' : (Math.random() * 96).toFixed(1) + '%';
    el.style.animationDuration = (burst ? 6 + Math.random() * 3 : 8 + Math.random() * 5) + 's';
    el.style.animationDelay = (-Math.random() * 6).toFixed(2) + 's';
    st.host.appendChild(el);
    setTimeout(() => el.remove(), 16000);
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const st = states.find((x) => x.sec === e.target);
      if (!st) return;
      if (e.isIntersecting) {
        if (st.closing && !st.canopyDone) {
          st.canopyDone = true;
          for (let k = 0; k < 10; k++) spawn(st, true);
        }
        if (!st.timer) st.timer = setInterval(() => spawn(st, false), 1100);
      } else if (st.timer) { clearInterval(st.timer); st.timer = null; }
    });
  }, { rootMargin: '20% 0px' });
  states.forEach((st) => io.observe(st.sec));
})();

/* ---------------- S9 gallery carousel ---------------- */
(function gallery() {
  const host = $('#carousel'), thumbs = $('#thumbs'), ribbon = $('#caption-ribbon');
  if (!host) return; // the invented-scenery gallery was cut from the page (owner: no imaginary imagery, wedding-first) — nothing to build
  const N = CONFIG.galleryCaptions.length;
  const slides = CONFIG.galleryCaptions.map((cap, i) => {
    const d = document.createElement('div'); d.className = 'slide';
    /* Pass 14 — desktop-first: the carousel is a keyboard surface now.
       Slides carry APG carousel semantics (role group + "n of 7: caption");
       the label is refreshed from the active language in layout() and in
       applyLang, the same way img alt + thumb labels already were. */
    d.setAttribute('role', 'group');
    d.setAttribute('aria-roledescription', 'slide');
    /* Stage 4: draggable="false" on both images — without it, a mouse
       drag on the photo starts the browser's native image drag, which
       fires pointercancel on the pointer stream and kills the swipe
       before the threshold (caught by probe-s4-swipe: one pointermove,
       then pointercancel; touch drags were unaffected). */
    d.innerHTML = `<div class="slide-frame">
      <div class="slide-photo"><picture><source data-srcset="assets/gallery-${i + 1}.avif" type="image/avif"><img data-src="assets/gallery-${i + 1}.webp" alt="${cap}" draggable="false"></picture></div>
      <img class="slide-frame-img" data-frame-gold="assets/gallery-frame.webp" data-frame-bronze="assets/gallery-frame-bronze.webp" alt="" draggable="false"><div class="slide-shine"></div></div>`;
    /* Pass 14 — click-to-focus: on desktop a guest clicking a side photo
       expects it to come forward; before this the side slides had
       pointer-events auto but no handler at all. */
    d.addEventListener('click', () => { go(i, true); restart(); });
    host.appendChild(d); return d;
  });
  CONFIG.galleryCaptions.forEach((cap, i) => {
    const b = document.createElement('button');
    b.className = 'thumb'; b.type = 'button'; b.setAttribute('aria-label', cap);
    b.style.backgroundImage = `url('assets/gallery-thumb-${i + 1}.webp')`; // 96px thumbs — never the full photo
    b.addEventListener('click', () => { go(i, true); restart(); });
    thumbs.appendChild(b);
  });
  const thumbEls = $$('.thumb', thumbs);
  let active = 0, timer = null, galleryArmed = false;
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
      const mob = innerWidth <= 720; /* Stage 15 · T6: on a phone the 62%/0.82 side slides are mostly off-screen — cropped slivers. Pull them in (56%) and shrink (.72) so the peek reads as a preview, not a broken crop. */
      s.style.transform = `translateX(${off * (mob ? 56 : 62)}%) scale(${abs === 0 ? 1 : (mob ? 0.72 : 0.82)}) rotateY(${off === 0 ? 0 : (off > 0 ? -10 : 10)}deg)`;
      // dimming is a CSS veil (.slide--side::after opacity) — no JS filter writes
      s.style.opacity = abs > 1 ? '0' : '1';
      s.style.pointerEvents = abs > 1 ? 'none' : 'auto';
      s.style.zIndex = String(10 - abs);
      s.classList.toggle('slide--side', abs !== 0);
      s.classList.toggle('is-live', abs === 0); // the centre photograph "develops" in (CSS scale)
      /* Pass 14 — APG carousel label, in the guest's language (T() reads
         the active language's captions; applyLang refreshes it too). */
      const capNow = T('galleryCaptions')[i];
      if (capNow !== undefined) s.setAttribute('aria-label', (i + 1) + ' of ' + N + ': ' + capNow);
      // A16: centre slide wears the gold frame; side slides the darker bronze frame
      const fimg = s.querySelector('.slide-frame-img');
      if (fimg && galleryArmed) {
        const want = abs === 0 ? fimg.dataset.frameGold : fimg.dataset.frameBronze;
        if (!fimg.src.endsWith(want)) fimg.src = want;
      }
    });
    thumbEls.forEach((t, i) => t.classList.toggle('is-active', i === active));
    ribbon.textContent = CONFIG.galleryCaptions[active];
  }
  function go(i, byUser) {
    const dir = i > active ? 1 : -1;
    active = (i + N) % N; layout();
    swing[active].v += dir * 2.4; // the arriving frame swings in, then settles
    /* Stage 1: a guest-driven slide change gets a paper swish; the 3.5 s
       autoplay advance stays silent (it is not a user interaction). */
    if (byUser) sfxSwish();
  }
  /* Pass 14 — restart() is a no-op while keyboard focus sits inside the
     carousel: the keydown handler calls restart() after every arrow step,
     and without this guard it would re-arm autoplay under a keyboard
     guest mid-browse (caught by verify-p14: the slide advanced 4.2 s
     after focus). focusout re-arms it via the handler below. */
  function restart(force) { if (!force && host.contains(document.activeElement)) return; clearInterval(timer); timer = setInterval(() => go(active + 1), 3500); }
  /* Option A lazy-load: arm the gallery when it comes within ~1000 px of
     the viewport (long before a scrolling guest reaches S9), then swap
     data-src into real src/srcset. Until then the slides stay empty; the
     thumb row is preloaded and always visible. */
  function armGallery() {
    if (galleryArmed) return; galleryArmed = true;
    slides.forEach((s) => {
      s.querySelectorAll('source[data-srcset]').forEach((el) => { el.srcset = el.dataset.srcset; });
      s.querySelectorAll('img[data-src]').forEach((el) => { el.src = el.dataset.src; });
    });
    layout();
  }
  if ('IntersectionObserver' in window) {
    const galIO = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { armGallery(); galIO.disconnect(); } }, { rootMargin: '1000px' });
    galIO.observe(host);
  } else { armGallery(); }
  $('#gal-prev').addEventListener('click', () => { go(active - 1, true); restart(); });
  $('#gal-next').addEventListener('click', () => { go(active + 1, true); restart(); });
  /* Pass 14 — keyboard gallery: arrows step, Home/End jump. The carousel
     host is tabindex 0 (index.html) so this is the keyboard path the
     Pass-10 audit left open — thumbs were buttons, the carousel itself was
     click-only. preventDefault on the arrows so the page does not scroll
     under the guest while they browse. */
  host.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(active - 1, true); restart(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); go(active + 1, true); restart(); }
    else if (e.key === 'Home') { e.preventDefault(); go(0, true); restart(); }
    else if (e.key === 'End') { e.preventDefault(); go(N - 1, true); restart(); }
  });
  /* Stage 4 · touch swipe — the gallery is the phone-first section and
     it was tap/keyboard-only. A horizontal drag steps the carousel (the
     live drag follows the finger at 25% so the frame feels held, not
     teleported); a tap still clicks through. Vertical drags belong to
     the page (CSS touch-action: pan-y). A swipe's trailing click is
     swallowed in capture phase so the slide under the finger doesn't
     double-step. */
  let dragX0 = null, dragY0 = null, dragDX = 0, dragLive = false, dragSwiped = false;
  host.addEventListener('pointerdown', (e) => { dragX0 = e.clientX; dragY0 = e.clientY; dragDX = 0; dragLive = false; dragSwiped = false; });
  host.addEventListener('pointermove', (e) => {
    if (dragX0 === null) return;
    const dx = e.clientX - dragX0, dy = e.clientY - dragY0;
    if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy)) { dragLive = true; dragDX = dx; host.style.translate = (dx * 0.25).toFixed(1) + 'px 0'; }
  });
  function dragEnd() {
    if (dragX0 === null) return;
    dragX0 = dragY0 = null; host.style.translate = '';
    if (dragLive && Math.abs(dragDX) > 48) { dragSwiped = true; go(active + (dragDX < 0 ? 1 : -1), true); restart(); }
    dragDX = 0; dragLive = false;
  }
  host.addEventListener('pointerup', dragEnd);
  host.addEventListener('pointercancel', dragEnd);
  host.addEventListener('click', (e) => { if (dragSwiped) { e.stopPropagation(); e.preventDefault(); dragSwiped = false; } }, true);
  /* Pass 14 — autoplay pauses while the carousel holds keyboard focus
     (same courtesy as the pointer hover-pause above): a slide must not
     change under a keyboard guest mid-browse. */
  host.addEventListener('focusin', () => clearInterval(timer));
  /* focusout re-arms with force: during focusout activeElement may still
     read as the carousel, so the plain restart() guard would block it. */
  host.addEventListener('focusout', (e) => { if (e.relatedTarget && host.contains(e.relatedTarget)) return; restart(true); });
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

/* ---------------- tilt-reactive gold foil (Pass 11, handmade-craft #9) -----
   The last open checklist item: foil is light, not colour — the specular
   band on the gold lettering should follow the guest, the way Dil Se's
   Velvet Box foil shines as the phone tilts. The slow time shimmer stays
   (it is also the no-JS fallback); the guest's hand/tilt adds up to ±45%
   of travel on top of it, lerped on the shared ticker so the light glides
   instead of jumping. Reduced-motion guests never get the class (their foil
   stays static, per the kill rules); in eco mode the ambient drift freezes
   at mid-shine and only the guest-caused light moves. */
(function foil() {
  if (REDUCED) return; // static foil under reduced motion — no driver, no class
  const root = document.documentElement;
  /* the vars live ON the foil elements, not on :root — a custom property
     set on :root invalidates the whole document's style every frame and
     doubled the scroll p95 (16.8 → 33.3 ms in the A/B); scoped writes on
     the leaf headings cost nothing measurable. */
  /* Stage 3: the extended foil family (caps headings, programme numerals,
     person/member names, scratch + wishes headings, date line) joins the
     tilt-reactive light — same leaf-element vars, same cheap ticker. */
  const family = $$('.venue-name, .banner-name, .rsvp-script, .closing-hash, .closing-names, .event-no, .person-name, .member-name, .scratch-title, .wishes-h, .date-line');
  const hero = $$('#title-2 .name-caps');
  let target = 0, cur = 0, lastX = null, lastX2 = null;
  addEventListener('pointermove', (e) => {
    target = Math.max(-0.5, Math.min(0.5, e.clientX / Math.max(1, innerWidth) - 0.5));
  }, { passive: true });
  addEventListener('deviceorientation', (e) => {
    if (e.gamma == null) return;
    target = Math.max(-0.5, Math.min(0.5, e.gamma / 60));
  }, { passive: true });
  onTick((now) => {
    cur = lerp(cur, target, 0.07);
    // the ambient drift mirrors the CSS keyframes it replaces: foil is
    // 5.5 s ease-in-out (110 → −10 → 110, cosine ≈ ease-in-out); the S2
    // hero names drift on the 7 s alternate (0 → 100 → 0)
    const drift = RG.eco ? 50 : 50 + 60 * Math.cos(2 * Math.PI * now / 5500);
    const drift2 = RG.eco ? 50 : 50 - 50 * Math.cos(2 * Math.PI * now / 7000);
    const x = Math.max(-10, Math.min(110, drift + cur * 90));
    const x2 = Math.max(0, Math.min(100, drift2 + cur * 70));
    if (lastX === null || Math.abs(x - lastX) > 0.25) {
      family.forEach((el) => el.style.setProperty('--foil-x', x.toFixed(1) + '%')); lastX = x;
    }
    if (lastX2 === null || Math.abs(x2 - lastX2) > 0.25) {
      hero.forEach((el) => el.style.setProperty('--foil-x2', x2.toFixed(1) + '%')); lastX2 = x2;
    }
    if (!root.classList.contains('foil-live')) root.classList.add('foil-live');
  });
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
  /* Stage 4 · the choice answers back: pressed state for screen readers,
     and a distinct voice per choice — accept rings warm, decline answers
     a touch lower and softer (the same bells, a different mood). */
  $$('.attend-btn').forEach((b) => {
    b.setAttribute('aria-pressed', b.classList.contains('is-active') ? 'true' : 'false');
    b.addEventListener('click', () => {
      $$('.attend-btn').forEach((x) => { x.classList.remove('is-active'); x.setAttribute('aria-pressed', 'false'); });
      b.classList.add('is-active'); b.setAttribute('aria-pressed', 'true'); attend = b.dataset.attend;
      if (attend === 'accept') sfxTick(660); else sfxTick(494);
    });
  });
  const count = $('#guest-count');
  count.setAttribute('aria-live', 'polite');
  /* Stage 4 · the stepper answers in the hand and the ear: the count
     pulses, the phone taps once, and the pitch differs per direction —
     down is lower, up is higher, so the number is heard as well as seen.
     At the bound (1 or 10) there is only the pulse + a soft buzz — the
     number doesn't move, and the guest is told so without a sound. */
  function step(dir) {
    const before = guests;
    guests = Math.max(1, Math.min(10, guests + dir));
    count.textContent = guests;
    count.classList.remove('bump'); void count.offsetWidth; count.classList.add('bump');
    if (guests === before) { if (navigator.vibrate) navigator.vibrate(6); return; }
    sfxTick(dir > 0 ? 587 : 440);
    if (navigator.vibrate) navigator.vibrate(8);
  }
  $('#guest-minus').addEventListener('click', () => step(-1));
  $('#guest-plus').addEventListener('click', () => step(1));
  $('#rsvp-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#f-name').value.trim();
    const err = $('#f-error');
    if (!name) {
      /* Stage 4 · a blocked submit answers, it doesn't just sit there:
         the field shakes once, the error is announced (role=alert in the
         markup), the refusal is two low soft tones, and the phone buzzes
         twice — the guest knows exactly what is missing. */
      err.hidden = false;
      const field = $('#f-name').closest('.f-field');
      if (field) { field.classList.remove('shake'); void field.offsetWidth; field.classList.add('shake'); }
      $('#f-name').focus(); sfxNo();
      if (navigator.vibrate) navigator.vibrate([20, 40, 20]);
      return;
    }
    err.hidden = true;
    sfxChime2(); // Stage 1: the two-note royal chime marks the RSVP landing
    /* Stage 11 · the cannon petal salute: on a Joyfully Accept RSVP the
       gate cannons answer — a marigold-and-rose petal burst over the card
       plus one soft boom (≤0.08 gain) through the mute bus. */
    if (attend === 'accept') cannonSalute();
    $('#rsvp-success').hidden = false;
    /* Pass 10: move focus to the success line so the confirmation is
       announced (keyboard + screen-reader guests), not just shown. */
    $('#rsvp-success').focus({ preventScroll: true });
    // the peacock fans its tail behind the seal — the house motif, with a job
    const fan = $('#peacock-fan');
    if (fan) fan.classList.add('open');
    makeEntryPass(name, guests, attend);
    if (window.launchWishLantern) window.launchWishLantern(name); // the guest's name rises over the desert finale
    const wish = $('#f-wish').value.trim();
    if (wish) {
      /* Stage 7 · the wish LANDS: the fresh note is not just prepended —
         it is welcomed. A gold halo pulses once around it, petals burst
         over the wall, the three-note bloom answers 400ms after the RSVP
         chime (a second beat, not a pile-up), and the success line says
         plainly that the wish is on the wall. */
      const note = wishNote({ quote: wish, by: name }, true);
      wishesGrid.prepend(note);
      note.classList.add('wish-landed');
      setTimeout(() => note.classList.remove('wish-landed'), 2600);
      burstWishPetals();
      setTimeout(() => sfxChime3(), 400);
      const wn = $('#rsvp-wish-note');
      if (wn) { setText('#rsvp-wish-note', S('wishPosted')); wn.hidden = false; }
    }
  });
  /* Stage 11 · cannon salute: 24 petals pre-spawned over the RSVP card
     (same WAAPI pattern as the scratch/wish bursts), fired on accept. */
  const saluteHost = $('#salute-burst');
  const salutePetals = [];
  if (saluteHost) for (let i = 0; i < 24; i++) {
    const el = document.createElement('i');
    if (i % 3 === 0) el.className = 'sal-rose';
    saluteHost.appendChild(el); salutePetals.push(el);
  }
  function sfxBoom() {
    if (sfxTone(72, 0.07, 0.45, 'sine')) sfxLog('boom');
    sfxNoise(0.3, 0.02, 'lowpass', 500, 120);
  }
  function cannonSalute() {
    if (!saluteHost) return;
    salutePetals.forEach((el, i) => {
      const ang = (Math.PI * 2 * i) / salutePetals.length + Math.random() * 0.4;
      const dist = 90 + Math.random() * 150;
      const dx = Math.cos(ang) * dist, dy = Math.sin(ang) * dist - 60;
      el.animate([
        { transform: 'translate(-50%,0) rotate(0deg) scale(.6)', opacity: 1 },
        { transform: `translate(calc(-50% + ${dx.toFixed(0)}px), ${(dy * 0.6).toFixed(0)}px) rotate(${(Math.random() * 200 - 100).toFixed(0)}deg) scale(1)`, opacity: 1, offset: 0.4 },
        { transform: `translate(calc(-50% + ${dx.toFixed(0)}px), ${(dy + 120).toFixed(0)}px) rotate(${(Math.random() * 360 - 180).toFixed(0)}deg) scale(.9)`, opacity: 0 }
      ], { duration: 1100 + Math.random() * 500, delay: i * 12, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'forwards' });
    });
    sfxBoom();
    if (navigator.vibrate) navigator.vibrate(12);
  }
  /* Stage 7 · petals pre-spawned over the wishes wall (same WAAPI pattern
     as the scratch burst), so the landing burst is visible the same frame
     the note appears — no spawn lag. */
  const wishBurstHost = $('#wish-burst');
  const wishPetalsPre = [];
  if (wishBurstHost) for (let i = 0; i < 9; i++) {
    const el = document.createElement('i');
    el.style.left = (38 + Math.random() * 24) + '%';
    wishBurstHost.appendChild(el); wishPetalsPre.push(el);
  }
  function burstWishPetals() {
    wishPetalsPre.forEach((el, i) => {
      const dx = (Math.random() - 0.5) * 300, up = 46 + Math.random() * 52, drop = 110 + Math.random() * 70;
      el.animate([
        { transform: 'translate(0,0) rotate(0deg)', opacity: 1 },
        { transform: `translate(${(dx * 0.7).toFixed(0)}px,${(-up).toFixed(0)}px) rotate(${(Math.random() * 160 - 80).toFixed(0)}deg)`, opacity: 1, offset: 0.45 },
        { transform: `translate(${dx.toFixed(0)}px,${drop.toFixed(0)}px) rotate(${(Math.random() * 320 - 160).toFixed(0)}deg)`, opacity: 0 }
      ], { duration: 950 + i * 70, delay: i * 35, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'forwards' });
    });
  }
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
      const F = canvasFonts();
      g.textAlign = 'center'; g.fillStyle = '#6e1b1b';
      try { g.letterSpacing = '6px'; } catch (e) {}
      g.font = `600 25px ${F.sans}`;
      g.fillText(LANG === 'hi' ? 'शाही प्रवेश-पत्र' : 'ROYAL ENTRY PASS', 500, 92);
      /* Fold-in #5 · the pass carries the SAME mark as the seal, the date
         card, every event folio and the closing — two hairline rings and
         Cinzel M&A, re-inked in the pass's own gold-brown. */
      g.strokeStyle = '#c9962e'; g.fillStyle = '#8a5a13';
      g.lineWidth = 2.5; g.beginPath(); g.arc(500, 168, 62, 0, Math.PI * 2); g.stroke();
      g.lineWidth = 1; g.beginPath(); g.arc(500, 168, 53, 0, Math.PI * 2); g.stroke();
      g.font = '700 40px "Cinzel", serif';
      try { g.letterSpacing = '2px'; } catch (e) {}
      g.fillText(CONFIG.monogram, 500, 183);
      try { g.letterSpacing = '6px'; } catch (e) {}
      fitFont(g, name.slice(0, 34), 54, 900, F.serif); g.fillStyle = '#3a2a1a';
      g.fillText(name.slice(0, 34), 500, 300);
      g.font = `500 27px ${F.sans}`; g.fillStyle = '#6e1b1b';
      g.fillText(attend === 'accept'
        ? (LANG === 'hi' ? `मेहमान: ${guests} · सहर्ष स्वीकार` : `Guests: ${guests} · Joyfully Accepting`)
        : (LANG === 'hi' ? 'भावना से आपके साथ' : 'With You in Spirit'), 500, 356);
      g.font = `500 24px ${F.sans}`; g.fillStyle = '#5a4632';
      g.fillText(LANG === 'hi' ? `${T('dateLong')} · ${T('venueTime')} से` : `${CONFIG.dateLong} · ${CONFIG.venueTime} onwards`, 500, 414);
      g.fillText(`${venueTitleCase()}, ${T('venueAddress')}`, 500, 452);
      g.font = `600 22px ${F.sans}`; g.fillStyle = '#8a5a13';
      g.fillText(CONFIG.hashtag, 500, 508);
      const url = cv.toDataURL('image/png');
      $('#entry-pass-img').src = url;
      const link = $('#entry-pass-link');
      link.href = url;
      $('#entry-pass').hidden = false;
    } catch (e) { /* the pass is a keepsake, never a blocker */ }
  }
  $('#write-wish').addEventListener('click', () => {
    sfxTick(740);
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
    sfxTick(740);
    const dt = (ms) => new Date(ms).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Royal Gateway//Invite//EN', 'BEGIN:VEVENT',
      `UID:${Date.now()}@royal-gateway`, `DTSTAMP:${dt(Date.now())}`,
      `DTSTART:${dt(CONFIG.weddingInstantUTC)}`, `DTEND:${dt(CONFIG.weddingInstantUTC + 3 * 36e5)}`,
      `SUMMARY:${CONFIG.groomName} & ${CONFIG.brideName} — Wedding`,
      `LOCATION:${CONFIG.venueName}\\, ${CONFIG.venueAddress}`,
      `DESCRIPTION:${CONFIG.hashtag}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([body], { type: 'text/calendar' }));
    a.download = 'manuj-angel-wedding.ics';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }
  ['cal-btn-1', 'cal-btn-2'].forEach((id) => { const b = document.getElementById(id); if (b) b.addEventListener('click', () => { sfxTick(740); ics(); }); });
  const replay = $('#replay-btn');
  if (replay) replay.addEventListener('click', () => { sfxTick(880); scrollTo(0, 0); setTimeout(() => location.reload(), 60); });
  /* Map facade (Pass 6, gap-list upgrade 10): the venue map is a painted
     panel until a guest asks for the live map — no third-party iframe is
     fetched on arrival, and the fallback art is the face everyone sees. */
  const mapBox = $('#venue-map'), mapBtn = $('#map-open');
  if (mapBox && mapBtn) mapBtn.addEventListener('click', () => {
    sfxTick(740);
    const fr = mapBox.querySelector('iframe');
    if (fr && !fr.src) fr.src = fr.dataset.src;
    mapBox.classList.add('live');
    /* Stage 5: if the live map never loads (offline / maps blocked), the
       iframe paints a broken-image grey box over the painted panel.
       After 8s, check resource timing — a live map transfers bytes for
       its document; a failed one transfers none — and fall back to the
       painted facade (the guest can tap again; Get Directions still
       works). Re-checks per tap: a later success adds a fresh entry. */
    if (fr) {
      const attempt = fr.dataset.src;
      setTimeout(() => {
        if (!mapBox.classList.contains('live')) return;
        const ok = performance.getEntriesByName(attempt).some((e) => (e.transferSize || 0) > 0);
        if (!ok) { fr.removeAttribute('src'); mapBox.classList.remove('live'); }
      }, 8000);
    }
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
  /* Stage 13 · T13: the external links were silent — Get Directions, the
     closing RSVP links and the family host buttons get a tick too. */
  const db = document.getElementById('directions-btn');
  if (db) db.addEventListener('click', () => sfxTick(740));
  $$('.closing-rsvp a').forEach((a) => a.addEventListener('click', () => sfxTick(740)));
  $$('.host-btn').forEach((a) => a.addEventListener('click', () => sfxTick(740)));
  /* Keepsake card (Pass 6, gap-list differentiator 6): the finale is the
     screen guests screenshot — this hands them the designed version to
     take home: palace art, the couple's names, the date and the hashtag,
     drawn on a client-side canvas. No server, no tracking. */
  const keepBtn = $('#keepsake-btn');
  if (keepBtn) keepBtn.addEventListener('click', () => {
    sfxChime3(); // Stage 3: the keepsake gets the three-note arc, not a tick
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
          const F = canvasFonts();
          g.textAlign = 'center';
          g.font = `110px ${F.script}`; g.fillStyle = '#8a5a13';
          g.fillText(CONFIG.monogram, 540, 760);
          g.font = `84px ${F.script}`; g.fillStyle = '#6e1b1b';
          const pair = LANG === 'hi'
            ? `${T('groomName')} और ${T('brideName')}`
            : `${CONFIG.groomName} & ${CONFIG.brideName}`;
          g.fillText(pair, 540, 880);
          try { g.letterSpacing = '5px'; } catch (e) {}
          g.font = `600 30px ${F.sans}`; g.fillStyle = '#3a2a1a';
          g.fillText(LANG === 'hi' ? T('dateLong') : CONFIG.dateLong.toUpperCase(), 540, 985);
          g.font = `500 27px ${F.sans}`; g.fillStyle = '#5a4632';
          g.fillText(`${venueTitleCase()}, ${T('venueAddress')}`, 540, 1040);
          g.fillText(LANG === 'hi' ? T('venueTime') + ' से' : CONFIG.venueTime + ' onwards', 540, 1090);
          if (guestName) {
            const line = LANG === 'hi' ? 'सप्रेम, ' + guestName + ' के लिए' : 'With love, for ' + guestName;
            fitFont(g, line, 34, 960, F.serif, 'italic'); g.fillStyle = '#8a5a13';
            g.fillText(line, 540, 1170);
          }
          g.font = `600 26px ${F.sans}`; g.fillStyle = '#8a5a13';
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

/* ================================================================
   PASS 7 — bilingual EN/हिंदी (differentiator 3: elders-first design)
   The toggle lives on the gate (fixed top-right pill) so the grandparents
   can read the whole invitation in Hindi. English is the template-exact
   default — every English value below is byte-identical to the shipped
   strings, so applyLang('en') is a strict no-op and the 20-point ditto
   checklist is unaffected. Hindi strings live in STR (static UI) and
   CONFIG.i18nHi (CONFIG-rendered content). The Hindi faces (Rozha One /
   Tiro Devanagari Hindi) are fetched lazily on the first switch only —
   the preload gate never waits for them.
   ================================================================ */
const STR = {
  preNote: ['PREPARING YOUR INVITATION', 'आपका निमंत्रण तैयार हो रहा है'],
  plateLabel: ['AN INVITATION FOR', 'निमंत्रण'],
  tapDiyas: ['LIGHT THE DIYAS', 'दीये जलाइए'],
  tapSeal: ['TAP TO OPEN', 'खोलने के लिए टैप करें'],
  weddingOf: ['THE WEDDING CELEBRATION OF', 'शुभ विवाह'],
  shubh: ['The Wedding Celebration of', 'शुभ विवाह'],
  calAdd: ['＋ ADD TO CALENDAR', '＋ कैलेंडर में जोड़ें'],
  calAdd2: ['＋ Add to Calendar', '＋ कैलेंडर में जोड़ें'],
  together: ['With the blessings of', 'आशीर्वाद सहित'],
  forever: ['Counting down to Forever', 'अनंत की ओर उलटी गिनती'],
  cdLabel: ['Counting down to the wedding on 25 January 2027', '२५ जनवरी २०२७ की शादी की उलटी गिनती'],
  muhurat: ['MUHURAT · 7:00 PM · LOHAGARH FORT RESORT', 'मुहूर्त · शाम ७:०० · लोहागढ़ फोर्ट रिसॉर्ट'],
  scratchTitle: ['SAVE THE DATE', 'तिथि सहेजें'],
  scratchPill: ['✋ Scratch to reveal our date', '✋ हमारी तिथि जानने के लिए खुरचें'],
  revealTag: ['Reveal', 'देखें'],
  elders: ['With the blessings of our elders', 'बुज़ुर्गों के आशीर्वाद सहित'],
  royalCouple: ['THE ROYAL COUPLE', 'शाही जोड़ा'],
  groom: ['The Groom', 'दूल्हा'],
  bride: ['The Bride', 'दुल्हन'],
  loveBless: ['With love and blessings', 'प्यार और आशीर्वाद सहित'],
  ourFamily: ['OUR FAMILY', 'हमारा परिवार'],
  fiveDays: ['2 days of celebration', 'उत्सव के २ दिन'],
  festivities: ['THE ROYAL FESTIVITIES', 'शाही उत्सव'],
  moments: ['Moments to treasure', 'अनमोल पल'],
  gallery: ['ROYAL GALLERY', 'शाही गैलरी'],
  galHint: ['Use ← → keys to browse', 'ब्राउज़ करने के लिए ← → कुंजियाँ दबाएँ'],
  hearts: ['Where hearts unite', 'जहाँ दिल मिलते हैं'],
  venue: ['THE VENUE', 'स्थल'],
  joinUs: ['Join us at', 'हमसे मिलिए'],
  addr: ['ADDRESS', 'पता'],
  dateL: ['DATE', 'तिथि'],
  timeL: ['TIME', 'समय'],
  directions: ['➤ GET DIRECTIONS', '➤ रास्ता देखें'],
  mapOpen: ['◎ VIEW LIVE MAP', '◎ लाइव नक्शा देखें'],
  willJoin: ['Will you join us?', 'क्या आप पधारेंगे?'],
  yourName: ['YOUR NAME', 'आपका नाम'],
  willAttend: ['WILL YOU ATTEND?', 'क्या आप आएँगे?'],
  numGuests: ['NUMBER OF GUESTS', 'मेहमानों की संख्या'],
  blessings: ['BLESSINGS FOR THE COUPLE', 'जोड़े के लिए आशीर्वाद'],
  phName: ['Full name', 'पूरा नाम'],
  phWish: ['Write your wishes…', 'अपनी शुभकामनाएँ लिखें…'],
  nameErr: ['Please tell us your name.', 'कृपया अपना नाम बताएँ।'],
  accept: ['♥ JOYFULLY ACCEPT', '♥ सहर्ष स्वीकार'],
  decline: ['♡ REGRETFULLY DECLINE', '♡ खेद सहित अस्वीकार'],
  willBeThere: ['We will be there', 'हम वहाँ होंगे'],
  inSpirit: ['With you in spirit', 'भावना से आपके साथ'],
  inclYou: ['Including you', 'आप सहित'],
  sendRsvp: ['➤ SEND RSVP', '➤ आरएसवीपी भेजें'],
  rsvpOk: ['Thank you! Your RSVP has been received.', 'धन्यवाद! आपका आरएसवीपी मिल गया है।'],
  /* Stage 7 · the wish-landing line: shown only when the guest actually
     wrote a wish, so the success always tells the truth about the wall. */
  wishPosted: ['Your wish is now on the Wishes Wall.', 'आपकी शुभकामना अब शुभकामना दीवार पर है।'],
  savePass: ['↓ SAVE YOUR ENTRY PASS', '↓ अपना प्रवेश-पत्र सहेजें'],
  callAway: ['We are only a call away — for timings, travel, or anything at all.', 'हम बस एक कॉल दूर हैं — समय, यात्रा या किसी भी बात के लिए'],
  wishesWall: ['WISHES WALL', 'शुभकामना दीवार'],
  writeWish: ['WRITE A WISH', 'शुभकामना लिखें'],
  awaitPresence: ['With love, awaiting your gracious presence', 'प्रेम सहित, आपकी सादर उपस्थिति की प्रतीक्षा है'],
  relive: ['↺ RELIVE THE OPENING', '↺ शुरुआत फिर देखें'],
  keepsake: ['↓ SAVE THIS INVITATION', '↓ यह निमंत्रण सहेजें'],
  days: ['DAYS', 'दिन'],
  hours: ['HOURS', 'घंटे'],
  minutes: ['MINUTES', 'मिनट'],
  seconds: ['SECONDS', 'सेकंड'],
  eventWord: ['EVENT', 'समारोह'],
  evMaps: ['VIEW ON MAPS', 'मानचित्र पर देखें'],
  evCal: ['ADD TO CALENDAR', 'कैलेंडर में जोड़ें']
};
function S(key) { const p = STR[key]; return p ? p[LANG === 'hi' ? 1 : 0] : key; }
const HI_DIGITS = ['१', '२', '३', '४', '५'];

/* names in presentation order (bride-side links lead with her name) */
function orderedNames(caps) {
  const G = LANG === 'hi' ? T('groomName') : CONFIG.groomName;
  const B = LANG === 'hi' ? T('brideName') : CONFIG.brideName;
  const pair = CONFIG.side === 'bride' ? [B, G] : [G, B];
  return caps && LANG === 'en' ? pair.map((n) => n.toUpperCase()) : pair;
}
/* headings that wordStagger split into .wmask spans: re-split them with the
   translated words (built with DOM APIs so '&' never parses as HTML) */
function setWords(el, text) {
  if (!el) return;
  if (!el.classList.contains('has-words')) { el.textContent = text; return; }
  el.textContent = '';
  text.trim().split(/\s+/).forEach((w, i) => {
    const mask = document.createElement('span'); mask.className = 'wmask';
    const inner = document.createElement('span'); inner.className = 'w';
    inner.style.setProperty('--wi', String(i)); inner.textContent = w;
    mask.appendChild(inner); el.appendChild(mask);
    if (i > 0) el.insertBefore(document.createTextNode(' '), mask);
  });
}
/* banner lines are "<span class=li>icon</span>value" — replace only the value
   text node so the icon survives the switch */
function setLineText(p, txt) {
  if (!p) return;
  const tn = Array.from(p.childNodes).find((n) => n.nodeType === 3 && n.nodeValue.trim());
  if (tn) tn.nodeValue = txt; else p.appendChild(document.createTextNode(txt));
}
function setText(sel, txt) { const el = $(sel); if (el) el.textContent = txt; }
function setAllText(sel, txts) { $$(sel).forEach((el, i) => { if (txts[i] !== undefined) el.textContent = txts[i]; }); }

function applyLangStrings() {
  /* preloader + hero */
  setText('.pre-note', S('preNote'));
  setText('.plate-label', S('plateLabel'));
  setText('#tap-label', ritualDone ? S('tapSeal') : S('tapDiyas'));
  setText('.wedding-of', S('weddingOf'));
  const names = orderedNames(false), namesCaps = orderedNames(true);
  const joiner = LANG === 'hi' ? ' और ' : ' & ';
  setText('.hero-names', names.join(joiner));
  setText('.pre-names', namesCaps.join(joiner));
  setText('.rsvp-names', namesCaps.join(joiner));
  setText('.closing-names', namesCaps.join(joiner));
  /* S2 sunrise titles (DOM order is always groom, bride) */
  setAllText('#title-1 .name-tc', names);
  setAllText('#title-2 .name-caps', namesCaps);
  setText('#title-1 .name-amp', LANG === 'hi' ? 'और' : '&');
  setText('#title-2 .name-amp--caps', LANG === 'hi' ? 'और' : '&');
  $$('.shubh').forEach((el) => { el.textContent = S('shubh'); });
  /* S3 date card */
  setAllText('.date-line', [T('dateLine1'), T('dateLine2')]);
  setText('.date-venue', T('venueName'));
  setText('#cal-btn-1', S('calAdd'));
  /* S4 invitation + countdown */
  setWords($('#s4 .script-h:not(.script-h--small)'), S('together'));
  $$('.script-h--small').forEach((el) => setWords(el, S('forever'))); // Stage 10: S4 + the S13 finale both carry the line
  setAllText('.tile-label', [S('days'), S('hours'), S('minutes'), S('seconds')]);
  const cdf = $('#countdown-finale'); if (cdf) cdf.setAttribute('aria-label', S('cdLabel')); // Fold-in #7: the finale timer is the ONLY countdown now
  setText('.muhurat-line', S('muhurat'));
  /* typewriter lines: if already typed, swap the full line; if not started,
     the observer will type the translated text when the section arrives */
  [['#typewriter', '#caret', 'inviteBody'], ['#typewriter-2', '#caret-2', 'scratchSub']].forEach(([sel, caretSel, key]) => {
    const el = $(sel);
    if (!el) return;
    if (el._twIv) { clearInterval(el._twIv); el._twIv = null; }
    if (el.textContent.length) { el.textContent = T(key); const c = $(caretSel); if (c) c.style.display = 'none'; }
  });
  /* S5 scratch */
  setWords($('.scratch-title'), S('scratchTitle'));
  $$('.su-1, .su-2, .su-3, .su-4').forEach((el, i) => { const lines = T('scratchReveal'); if (lines[i] !== undefined) el.textContent = lines[i]; });
  setText('#cal-btn-2', S('calAdd2'));
  setText('#reveal-tag', S('revealTag'));
  if (window.__rgScratchPill) window.__rgScratchPill(S('scratchPill'));
  /* S6 couple */
  setWords($('#s6 .overline'), S('elders'));
  setWords($('#s6 .caps-h'), S('royalCouple'));
  setAllText('.person-script', [S('groom'), S('bride')]);
  setAllText('.person-name', [T('groomFull'), T('brideFull')]);
  setAllText('.person-parents', [T('groomParents'), T('brideParents')]);
  /* S7 family (rendered order already respects ?side= — mirror it for hi) */
  const groups = CONFIG.side === 'bride' ? [...CONFIG.family].reverse() : CONFIG.family;
  const groupsHi = CONFIG.side === 'bride' ? [...CONFIG.i18nHi.family].reverse() : CONFIG.i18nHi.family;
  $$('.family-group').forEach((g, gi) => {
    const sub = g.querySelector('.family-subhead span');
    if (sub) sub.textContent = LANG === 'hi' ? groupsHi[gi].side : groups[gi].side;
    $$('.member-card', g).forEach((card, mi) => {
      const m = groups[gi].members[mi], mh = groupsHi[gi].members[mi];
      const rib = card.querySelector('.ribbon'), nm = card.querySelector('.member-name');
      if (rib) rib.textContent = LANG === 'hi' ? mh.role : m.role;
      if (nm) nm.textContent = LANG === 'hi' ? mh.name : m.name;
    });
  });
  /* S8 festivities */
  setWords($('#s8 .overline'), S('fiveDays'));
  setWords($('#s8 .caps-h'), S('festivities'));
  const evs = T('events');
  $$('.event-row').forEach((row, i) => {
    const ev = CONFIG.events[i], eh = evs[i];
    if (!ev || !eh) return;
    const bn = row.querySelector('.banner-name');
    if (bn) bn.textContent = LANG === 'hi' ? eh.name : ev.name;
    const bm = row.querySelector('.banner-mood');
    if (bm) bm.textContent = LANG === 'hi' ? eh.mood : ev.mood;
    const bnote = row.querySelector('.banner-note');
    if (bnote) bnote.innerHTML = LANG === 'hi' ? (eh.note || '') : (ev.note || ''); /* Stage 16 · T5: textContent escaped the <br> in CONFIG — the note rendered literally as "Mandap<br>on the" (read as "by" in script). CONFIG strings are ours; innerHTML is safe here. */
    const bev = row.querySelector('.banner-event');
    if (bev) bev.textContent = LANG === 'hi' ? `${S('eventWord')} ${HI_DIGITS[i]}` : `${S('eventWord')} ${ev.n}`;
    const am = row.querySelector('.ev-act--maps .ev-act-t');
    if (am) am.textContent = S('evMaps');
    const ac = row.querySelector('.ev-act--cal .ev-act-t');
    if (ac) ac.textContent = S('evCal');
    const lines = row.querySelectorAll('.banner-line');
    if (lines[0]) setLineText(lines[0], LANG === 'hi' ? eh.date : ev.date);
    if (lines[1]) setLineText(lines[1], LANG === 'hi' ? eh.time : ev.time);
    if (lines[2]) setLineText(lines[2], LANG === 'hi' ? eh.venue : ev.venue);
    const ed = row.querySelector('.event-date');
    if (ed) ed.textContent = LANG === 'hi' ? eh.date : ev.date;
    const eno = row.querySelector('.event-no');
    if (eno) eno.textContent = LANG === 'hi' ? HI_DIGITS[i] : String(ev.n).padStart(2, '0');
  });
  /* S9 gallery */
  setWords($('#s9 .overline'), S('moments'));
  setWords($('#s9 .caps-h'), S('gallery'));
  const caps = T('galleryCaptions');
  const slides = $$('.slide');
  const activeIdx = Math.max(0, slides.findIndex((s) => s.classList.contains('is-live')));
  const ribbon = $('#caption-ribbon');
  if (ribbon && caps[activeIdx] !== undefined) ribbon.textContent = caps[activeIdx];
  $$('.slide-photo img').forEach((img, i) => { if (caps[i] !== undefined) img.alt = caps[i]; });
  $$('.thumb').forEach((t, i) => { if (caps[i] !== undefined) t.setAttribute('aria-label', caps[i]); });
  /* Pass 14 — the carousel's own labels follow the language too (the
     layout() driver covers the next slide change; this covers the switch). */
  const carousel = $('#carousel');
  if (carousel) carousel.setAttribute('aria-label', S('gallery'));
  slides.forEach((s, i) => { if (caps[i] !== undefined) s.setAttribute('aria-label', (i + 1) + ' of ' + caps.length + ': ' + caps[i]); });
  const gh = $('#gal-hint'); if (gh) gh.textContent = S('galHint');
  /* S10 venue */
  setWords($('#s10 .overline'), S('hearts'));
  setWords($('#s10 .caps-h'), S('venue'));
  setText('.venue-script', S('joinUs'));
  setText('.venue-name', T('venueName'));
  setAllText('.venue-label', [S('addr'), S('dateL'), S('timeL')]);
  setAllText('.venue-value', [T('venueAddress'), T('dateLong'), T('venueTime')]);
  setText('#directions-btn', S('directions'));
  setText('#map-open', S('mapOpen'));
  /* S11 RSVP */
  setText('.rsvp-script', S('willJoin'));
  setAllText('#rsvp-form .f-label', [S('yourName'), S('willAttend'), S('numGuests'), S('blessings')]);
  const fName = $('#f-name'); if (fName) fName.placeholder = S('phName');
  const fWish = $('#f-wish'); if (fWish) fWish.placeholder = S('phWish');
  setText('#f-error', S('nameErr'));
  setAllText('.attend-title', [S('accept'), S('decline')]);
  setAllText('.attend-sub', [S('willBeThere'), S('inSpirit')]);
  setText('.stepper-text', S('inclYou'));
  setText('.btn-submit', S('sendRsvp'));
  setText('#rsvp-success', S('rsvpOk'));
  const wn = $('#rsvp-wish-note'); if (wn && !wn.hidden) setText('#rsvp-wish-note', S('wishPosted'));
  setText('#entry-pass-link', S('savePass'));
  setText('.host-note', S('callAway'));
  /* S12 wishes wall — seeded notes only; a guest's own fresh note stays
     exactly as they typed it */
  setText('.wishes-h', S('wishesWall'));
  setText('#write-wish', S('writeWish'));
  const wishes = T('wishes');
  $$('.wish-note:not(.fresh)').forEach((note, i) => {
    const w = wishes[i];
    if (!w) return;
    const q = note.querySelector('.wish-quote'), a = note.querySelector('.wish-attr');
    if (q) q.textContent = `“${w.quote}”`;
    if (a) a.textContent = `— ${w.by}`;
  });
  /* S13 closing */
  setText('.closing-script', S('awaitPresence'));
  setText('.closing-date', T('closingDate'));
  setText('#replay-btn', S('relive'));
  setText('#keepsake-btn', S('keepsake'));
}

function applyLang(lang) {
  LANG = (lang === 'hi') ? 'hi' : 'en';
  document.documentElement.lang = LANG;
  try { localStorage.setItem('rg-lang', LANG); } catch (e) {}
  /* kick the Hindi faces off in the background — they swap in via
     font-display: swap the moment they arrive */
  if (LANG === 'hi' && document.fonts && document.fonts.load) {
    document.fonts.load('16px "Rozha One"').catch(() => {});
    document.fonts.load('16px "Tiro Devanagari Hindi"').catch(() => {});
  }
  const btn = $('#lang-toggle');
  if (btn) {
    btn.textContent = LANG === 'en' ? 'हिंदी' : 'EN';
    btn.setAttribute('aria-label', LANG === 'en' ? 'Switch to Hindi' : 'Switch to English');
  }
  applyLangStrings();
}

(function langInit() {
  let stored = 'en';
  try { stored = localStorage.getItem('rg-lang') || 'en'; } catch (e) {}
  try {
    const q = new URLSearchParams(location.search);
    if (q.get('lang') === 'hi' || q.get('lang') === 'en') stored = q.get('lang');
  } catch (e) {}
  const btn = $('#lang-toggle');
  if (btn) btn.addEventListener('click', () => { sfxTick(740); applyLang(LANG === 'en' ? 'hi' : 'en'); });
  applyLang(stored);
})();

/* ---------------- gold-dust motes canvas — RETIRED (V3 rescue, 7 Dec 22:14) ----------------
   The page-wide fixed canvas repainted every frame on every section —
   part of the cost that tore on the owner's phone ("photo tut rhi
   hai"). The canvas stays in the DOM (display:none in style.css) but
   never starts; the V3 prototype's only particles are four CSS flecks
   in the opening. Kept as a stub so the element lookup elsewhere can
   never throw. */
(function motes() {
  const cv = document.getElementById('motes');
  if (cv) cv.style.display = 'none';
})();

/* ---------------- animation gate (kept) + living painting v3 — REMOVED ----------------
   PERF GATE (kept, from the v2 perf pass): an IntersectionObserver
   keeps .in-view on every .section, the .finale, the closing section
   and the hero only while near the viewport; the stylesheet pauses
   ALL CSS animation inside hosts that lack it. Before this gate the
   cover alone carried 83 running animations.
   LIVING PAINTING v3 (REMOVED by the V3 rescue): the per-section
   112vh travelling plates, Ken Burns plate drift, in-scene petals /
   twinkles / shimmer / glow and the per-frame scene-travel ticker
   are gone — the owner's phone verdict (22:14 IST: "Too much lag
   and photo tut rhi hai") killed the approach; his phone is the
   gate, not the rig. Sections stand on their static .painted
   washes again. In their place, the V3 PROTOTYPE layered background
   (style.css, end of file) runs on exactly two hosts — the opening
   (#s1: one light drift + four flecks) and Family (#s7: static
   contour + one light drift) — pure CSS, no JS, no ticker, nothing
   repainting a large image on scroll. Rollout waits for his
   verdict. */
(function animationGate() {
  const sections = document.querySelectorAll('.section, .finale, .closing-section, .hero');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => {
      for (const e of es) e.target.classList.toggle('in-view', e.isIntersecting);
    }, { rootMargin: '55% 0px 55% 0px' });
    sections.forEach((el) => io.observe(el));
  } else {
    sections.forEach((el) => el.classList.add('in-view'));
  }
})();
