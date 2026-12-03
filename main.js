/* ================================================================
   THE ROYAL GATEWAY — hand-coded replica v2 (per BUILD-SPEC.md)
   ALL client-editable content lives in CONFIG below. Swap names,
   dates, venues, family, events and wishes here only — the later
   client phase depends on this. Demo content = template content,
   reproduced exactly for the ditto check.
   ================================================================ */
const CONFIG = {
  groomName: 'Rahul', brideName: 'Priya',
  groomFull: 'RAHUL VERMA', brideFull: 'PRIYA SHARMA',
  groomParents: 'Son of Suresh Verma & Anita Verma',
  brideParents: 'Daughter of Rakesh Sharma & Sunita Sharma',
  monogram: 'R & P',
  hashtag: '#RahulWedsPriya',
  weddingDateISO: '2026-12-02T19:00:00+05:30',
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
    { n: 1, name: 'HALDI', icon: 'lotus', note: 'Family only', date: '29 Nov 2026', time: '10:00 AM', venue: 'Sharma Residence' },
    { n: 2, name: 'MEHNDI', icon: 'palette', note: null, date: '30 Nov 2026', time: '4:00 PM', venue: 'The Grand Lawns' },
    { n: 3, name: 'SANGEET', icon: 'butterfly', note: null, date: '1 Dec 2026', time: '7:00 PM', venue: 'The Grand Lawns' },
    { n: 4, name: 'WEDDING', icon: 'rings', note: null, date: '2 Dec 2026', time: '7:00 PM', venue: 'Shubh Vivah Banquet Hall' },
    { n: 5, name: 'RECEPTION', icon: 'elephant', note: null, date: '3 Dec 2026', time: '8:00 PM', venue: 'Shubh Vivah Banquet Hall' }
  ],
  galleryCaptions: ['The Wedding Mandap', 'The Jharokha', 'The Lake Palace', 'The Royal Mandapam', 'The Palace Gardens', 'The Sunset Terrace', 'The Grand Durbar Hall'],
  wishes: [
    { quote: 'So happy for you both! Wishing you a lifetime of love and laughter', by: "Anjali Mehta, Priya's college friend" },
    { quote: "Finally! Can't wait to dance at your sangeet bhai!", by: "Rohan Verma, Rahul's brother" },
    { quote: 'May your life together be as beautiful as your love story', by: 'A well-wisher' }
  ]
};

/* ---------------- helpers ---------------- */
const $ = (s, c) => (c || document).querySelector(s);
const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const lerp = (a, b, t) => a + (b - a) * t;

/* ---------------- preloader: EVERYTHING cached before the gateway is shown ----------------
   The hero used to paint while its art was still downloading ("the first thing
   just loads"). Now the preloader tracks every image + the webfonts + the music
   file; only when all of them have settled does it fade and reveal Tap to Open,
   so a guest never sees a pop-in anywhere on the page. A per-asset error still
   counts as settled (a broken asset must not trap the guest on the loader), and
   a 15 s failsafe guarantees the same. */
(function preloader() {
  const bar = $('#load-fill'), pct = $('#load-pct'), wrap = $('#preloader');
  if (!wrap) return;
  const IMAGES = [
    'gateway-wall-nodoor', 'door-left', 'door-right', 'palace-sunset',
    'mandala-side', 'mandala-teal', 'jaali', 'lotus', 'seal', 'car-top',
    'groom', 'bride', 'brother', 'sister', 'banner-cloth', 'banner-hardware',
    'gallery-frame', 'gallery-frame-bronze', 'desert-footer', 'map-fallback',
    'icon-lotus', 'icon-palette', 'icon-butterfly', 'icon-rings', 'icon-elephant',
    ...CONFIG.galleryCaptions.map((_, i) => `gallery-${i + 1}`)
  ].map((n) => `assets/${n}.webp`);
  const total = IMAGES.length + 2; // + fonts + music
  let done = 0, finished = false;
  const bump = () => {
    done++;
    const p = Math.min(1, done / total);
    if (bar) bar.style.transform = `scaleX(${p})`;
    if (pct) pct.textContent = Math.round(p * 100) + '%';
  };
  const finish = () => {
    if (finished) return; finished = true;
    if (bar) bar.style.transform = 'scaleX(1)';
    if (pct) pct.textContent = '100%';
    setTimeout(() => {
      wrap.classList.add('done');
      document.body.classList.remove('is-loading');
      setTimeout(() => wrap.remove(), 800);
    }, 250);
  };
  IMAGES.forEach((src) => {
    const i = new Image();
    i.onload = i.onerror = bump;
    i.src = src;
  });
  // webfonts: no invisible/swapped text once the gate opens
  const fontsReady = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
  fontsReady.then(bump, bump);
  // music: buffered enough that the door click starts it instantly
  const m = $('#bg-music');
  if (m) {
    let mDone = false;
    const mBump = () => { if (!mDone) { mDone = true; bump(); } };
    m.addEventListener('canplaythrough', mBump, { once: true });
    setTimeout(mBump, 5000); // slow networks: don't hold the gate for audio
    if (m.readyState >= 3) mBump();
  } else bump();
  const iv = setInterval(() => { if (done >= total) { clearInterval(iv); finish(); } }, 120);
  setTimeout(() => { clearInterval(iv); finish(); }, 15000); // failsafe
})();

/* ---------------- reveal system (IO, .rv → .in) ---------------- */
const revealIO = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target); } });
}, { threshold: 0.15 });
function watchReveals(root) { $$('.rv', root || document).forEach((el) => revealIO.observe(el)); }

/* ---------------- petals (fixed canvas, ~12 pink dots) ---------------- */
(function petals() {
  const cv = $('#petals'), ctx = cv.getContext('2d');
  let W, H; const dots = [];
  function size() { W = cv.width = innerWidth; H = cv.height = innerHeight; }
  size(); addEventListener('resize', size);
  for (let i = 0; i < 12; i++) dots.push({
    x: Math.random(), y: Math.random(), r: 3 + Math.random() * 4,
    fall: 9 + Math.random() * 7, sway: 12 + Math.random() * 22, ph: Math.random() * Math.PI * 2
  });
  const t0 = performance.now();
  (function draw(now) {
    const t = (now - t0) / 1000;
    ctx.clearRect(0, 0, W, H);
    dots.forEach((d) => {
      const y = ((d.y + t / d.fall) % 1) * H;
      const x = d.x * W + Math.sin(t * 0.7 + d.ph) * d.sway;
      ctx.beginPath(); ctx.ellipse(x, y, d.r, d.r * 0.62, d.ph, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(232,121,168,.55)'; ctx.fill();
    });
    requestAnimationFrame(draw);
  })(t0);
})();

/* ---------------- side mandalas: pale ↔ full, lerped between section waypoints ----------------
   Spec §0: opacity/saturation driven by scroll progress — pale (≈.35 / saturate .4)
   in the palace/date zone and again at the closing; full strength (.95 / 1) from the
   Invitation section to the Wishes Wall. Ramps run over one viewport height as the
   S4 / S13 section tops travel from viewport bottom to viewport top. */
(function mandalas() {
  const els = $$('.side-mandala-full'); // full-colour overlays; pale base stays static beneath
  let s4top = 0, s13top = 0, target = 0, current = -1;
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
  (function frame() {
    // rAF + lerp, opacity only: no per-scroll style writes, no animated filter
    const next = current < 0 ? target : lerp(current, target, 0.09);
    if (Math.abs(next - current) > 0.0015 || current < 0) {
      current = next;
      const o = (current * 0.95).toFixed(3);
      els.forEach((el) => { el.style.opacity = o; });
    }
    requestAnimationFrame(frame);
  })();
})();

/* ---------------- music (starts only from the door click) ---------------- */
const music = $('#bg-music');
$('#mute-toggle').addEventListener('click', function () {
  music.muted = !music.muted; this.classList.toggle('muted', music.muted);
});

/* ---------------- S1: doors + dolly zoom + cream wipe ---------------- */
let opened = false;
$('#open-btn').addEventListener('click', () => {
  if (opened) return; opened = true;
  const hero = $('#s1');
  hero.classList.add('open');
  $('#hero-zoom').classList.add('zooming');
  if (music) { const p = music.play(); if (p) p.catch(() => {}); }
  setTimeout(() => hero.classList.add('wipe'), 1500);           // cream wipe, last 0.5s
  setTimeout(() => {                                            // ≈2s total: remove hero, unlock
    hero.remove();
    document.body.classList.remove('locked');
    scrollTo(0, 0);
  }, 2050);
});

/* ---------------- S2: scroll-driven sunrise → palace → zoom ---------------- */
(function sunrise() {
  const sec = $('#s2'), palace = $('#palace-bg'), t1 = $('#title-1'), t2 = $('#title-2'), block = $('#title-block');
  let target = 0, current = 0;
  function measure() {
    const r = sec.getBoundingClientRect();
    const total = sec.offsetHeight - innerHeight;
    target = clamp01(-r.top / Math.max(1, total));
  }
  addEventListener('scroll', measure, { passive: true }); measure();
  let inView = false; // the 260 vh loop only paints while its section is near the viewport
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
    // 40–70%: title State1 → State2; title gone by 80%
    const cross = clamp01((p - 0.4) / 0.3);
    const gone = 1 - clamp01((p - 0.7) / 0.1);
    t1.style.opacity = (1 - cross).toFixed(3);
    t2.style.opacity = (cross * gone).toFixed(3);
    t1.style.transform = `scale(${lerp(1, 0.92, cross)})`;
    t2.style.transform = `scale(${lerp(1.06, 1, cross)})`;
      block.style.opacity = gone.toFixed(3);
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
  const target = new Date(CONFIG.weddingDateISO).getTime();
  const els = { days: $('[data-unit="days"]'), hours: $('[data-unit="hours"]'), minutes: $('[data-unit="minutes"]'), seconds: $('[data-unit="seconds"]') };
  const pad = (n) => String(n).padStart(2, '0');
  function tick() {
    let diff = Math.max(0, target - Date.now());
    const d = Math.floor(diff / 864e5); diff -= d * 864e5;
    const h = Math.floor(diff / 36e5); diff -= h * 36e5;
    const m = Math.floor(diff / 6e4); diff -= m * 6e4;
    const s = Math.floor(diff / 1e3);
    els.days.textContent = pad(d); els.hours.textContent = pad(h);
    els.minutes.textContent = pad(m); els.seconds.textContent = pad(s);
  }
  tick(); setInterval(tick, 1000);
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
  function pos(e) { const r = canvas.getBoundingClientRect(); return { x: (e.clientX - r.left) * (W / r.width), y: (e.clientY - r.top) * (H / r.height) }; }
  function stroke(e) {
    const p = pos(e);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineWidth = 46; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath();
    if (last) { ctx.moveTo(last.x, last.y); ctx.lineTo(p.x, p.y); } else { ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + 0.1, p.y + 0.1); }
    ctx.stroke(); last = p; check();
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
    setTimeout(() => canvas.remove(), 550);
    $('#reveal-tag').remove();
  }
  canvas.addEventListener('pointerdown', (e) => { interacted = true; drawing = true; last = null; stroke(e); });
  canvas.addEventListener('pointermove', (e) => { if (drawing) stroke(e); });
  addEventListener('pointerup', () => { drawing = false; last = null; });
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
  CONFIG.family.forEach((group) => {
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
        <div class="banner">
          <div class="banner-rod-art"></div>
          <div class="banner-cloth">
            <p class="banner-event">EVENT ${ev.n}</p>
            <div class="banner-icon"><img src="assets/icon-${ev.icon}.webp" alt=""></div>
            <p class="banner-name">${ev.name}</p>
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
  // car travel: progress × (container height − 120), rAF-lerped + sway.
  // Transform-only (the old code animated `top`, forcing layout every frame).
  const timeline = $('#timeline'), car = $('#car');
  let targetTop = 0, curTop = 0, tlHeight = 0;
  function cacheSize() { tlHeight = timeline.offsetHeight; }
  function measure() {
    const r = timeline.getBoundingClientRect();
    const p = clamp01((innerHeight * 0.5 - r.top) / Math.max(1, r.height)); // anchor: car rides beside the row at viewport centre (f_057/f_068)
    targetTop = p * (Math.max(1, tlHeight) - 120);
  }
  addEventListener('scroll', measure, { passive: true });
  addEventListener('resize', () => { cacheSize(); measure(); });
  addEventListener('load', () => { cacheSize(); measure(); });
  cacheSize(); measure();
  (function frame(now) {
    curTop = lerp(curTop, targetTop, 0.08);
    car.style.transform = `translate3d(-50%, ${curTop.toFixed(1)}px, 0) rotate(${Math.sin(now / 900) * 2}deg)`;
    requestAnimationFrame(frame);
  })(performance.now());
})();

/* ---------------- S9 gallery carousel ---------------- */
(function gallery() {
  const host = $('#carousel'), thumbs = $('#thumbs'), ribbon = $('#caption-ribbon');
  const N = CONFIG.galleryCaptions.length;
  const slides = CONFIG.galleryCaptions.map((cap, i) => {
    const d = document.createElement('div'); d.className = 'slide';
    d.innerHTML = `<div class="slide-frame">
      <div class="slide-photo"><img src="assets/gallery-${i + 1}.webp" alt="${cap}"></div>
      <img class="slide-frame-img" src="assets/gallery-frame.webp" alt=""></div>`;
    host.appendChild(d); return d;
  });
  CONFIG.galleryCaptions.forEach((cap, i) => {
    const b = document.createElement('button');
    b.className = 'thumb'; b.type = 'button'; b.setAttribute('aria-label', cap);
    b.style.backgroundImage = `url('assets/gallery-${i + 1}.webp')`;
    b.addEventListener('click', () => { go(i); restart(); });
    thumbs.appendChild(b);
  });
  const thumbEls = $$('.thumb', thumbs);
  let active = 0, timer = null;
  function layout() {
    slides.forEach((s, i) => {
      let off = i - active;
      if (off > N / 2) off -= N; if (off < -N / 2) off += N;
      const abs = Math.abs(off);
      s.style.transform = `translateX(${off * 62}%) scale(${abs === 0 ? 1 : 0.82})`;
      // dimming is a CSS veil (.slide--side::after opacity) — no JS filter writes
      s.style.opacity = abs > 1 ? '0' : '1';
      s.style.pointerEvents = abs > 1 ? 'none' : 'auto';
      s.style.zIndex = String(10 - abs);
      s.classList.toggle('slide--side', abs !== 0);
      // A16: centre slide wears the gold frame; side slides the darker bronze frame
      const fimg = s.querySelector('.slide-frame-img');
      const want = abs === 0 ? 'assets/gallery-frame.webp' : 'assets/gallery-frame-bronze.webp';
      if (fimg && !fimg.src.endsWith(want)) fimg.src = want;
    });
    thumbEls.forEach((t, i) => t.classList.toggle('is-active', i === active));
    ribbon.textContent = CONFIG.galleryCaptions[active];
  }
  function go(i) { active = (i + N) % N; layout(); }
  function restart() { clearInterval(timer); timer = setInterval(() => go(active + 1), 3500); }
  $('#gal-prev').addEventListener('click', () => { go(active - 1); restart(); });
  $('#gal-next').addEventListener('click', () => { go(active + 1); restart(); });
  host.addEventListener('pointerenter', () => clearInterval(timer));
  host.addEventListener('pointerleave', restart);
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
    const wish = $('#f-wish').value.trim();
    if (wish) wishesGrid.prepend(wishNote({ quote: wish, by: name }, true));
  });
  $('#write-wish').addEventListener('click', () => {
    $('#f-wish').scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => $('#f-wish').focus({ preventScroll: true }), 600);
  });
})();

/* ---------------- static reveals ---------------- */
watchReveals(document);
