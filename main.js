'use strict';
const $ = (s, c) => (c || document).querySelector(s);
const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ================= SOUND ================= */
const SFX = (() => {
  let ac = null, master = null, noiseBuf = null, muted = false;
  function ctx() {
    if (!ac) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ac = new AC(); master = ac.createGain(); master.gain.value = muted ? 0 : 0.9;
      master.connect(ac.destination);
    }
    if (ac.state === 'suspended') ac.resume();
    return ac;
  }
  function tone(o) {
    const c = ctx(); if (!c) return;
    const t0 = c.currentTime + (o.when || 0);
    const osc = c.createOscillator(), g = c.createGain();
    osc.type = o.type || 'sine';
    osc.frequency.setValueAtTime(o.f, t0);
    if (o.f2) osc.frequency.exponentialRampToValueAtTime(o.f2, t0 + o.t);
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(o.g, t0 + (o.a || 0.012));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + o.t);
    osc.connect(g); g.connect(master); osc.start(t0); osc.stop(t0 + o.t + 0.05);
  }
  function noise(o) {
    const c = ctx(); if (!c) return;
    if (!noiseBuf) {
      noiseBuf = c.createBuffer(1, c.sampleRate, c.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    const t0 = c.currentTime + (o.when || 0);
    const src = c.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
    const f = c.createBiquadFilter(); f.type = o.ft || 'bandpass'; f.Q.value = o.q || 1;
    f.frequency.setValueAtTime(o.fFrom, t0);
    if (o.fTo) f.frequency.exponentialRampToValueAtTime(o.fTo, t0 + o.t);
    const g = c.createGain();
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(o.g, t0 + (o.a || 0.02));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + o.t);
    src.connect(f); f.connect(g); g.connect(master); src.start(t0); src.stop(t0 + o.t + 0.05);
  }
  return {
    setMuted(m) { muted = m; if (master && ac) master.gain.setTargetAtTime(m ? 0 : 0.9, ac.currentTime, 0.01); },
    press() { try { tone({ f: 170, type: 'triangle', t: 0.12, g: 0.22 }); noise({ t: 0.06, g: 0.1, fFrom: 900, ft: 'highpass' }); } catch (e) {} },
    crack() { try { noise({ t: 0.1, g: 0.4, fFrom: 1500, q: 0.8 }); tone({ f: 92, t: 0.09, g: 0.18 }); } catch (e) {} },
    silk() { try { noise({ t: 1.5, g: 0.1, fFrom: 1050, fTo: 260, q: 1.4, a: 0.25 }); } catch (e) {} },
    swell() { try { [164.8, 246.9, 329.6].forEach(f => tone({ f, type: 'triangle', t: 2.6, g: 0.055, a: 0.6 })); } catch (e) {} },
    turhi() { try { [220, 277.2, 329.6].forEach((f, i) => { tone({ f, type: 'sawtooth', t: 0.5, g: 0.028, a: 0.09, when: i * 0.26 }); tone({ f: f * 1.003, type: 'sawtooth', t: 0.5, g: 0.02, a: 0.09, when: i * 0.26 }); }); } catch (e) {} },
    chime() { try { tone({ f: 1318, t: 0.55, g: 0.1 }); tone({ f: 1975, t: 0.4, g: 0.05, when: 0.03 }); } catch (e) {} },
    bell() { try { tone({ f: 880, t: 0.7, g: 0.13 }); tone({ f: 1318, t: 0.45, g: 0.045, when: 0.02 }); } catch (e) {} },
    tap() { try { tone({ f: 620, t: 0.05, g: 0.05 }); } catch (e) {} },
    success() { try { tone({ f: 784, t: 0.2, g: 0.1 }); tone({ f: 1046, t: 0.34, g: 0.1, when: 0.1 }); } catch (e) {} },
    scratchTick() { try { noise({ t: 0.07, g: 0.045, fFrom: 2800, q: 0.7 }); } catch (e) {} }
  };
})();

const music = $('#music');
let muted = false, opened = false;
function startMusic() {
  if (muted) return;
  music.volume = 0.5;
  const p = music.play();
  if (p) p.catch(() => {});
}
music.addEventListener('playing', () => document.body.classList.add('playing'));
music.addEventListener('pause', () => document.body.classList.remove('playing'));
$('#soundBtn').addEventListener('click', () => {
  muted = !muted;
  document.body.classList.toggle('muted', muted);
  SFX.setMuted(muted);
  $('#soundBtn').setAttribute('aria-label', muted ? 'Unmute sound' : 'Mute sound');
  if (muted) music.pause(); else if (opened) startMusic();
});

/* ================= FAIRY LIGHTS ================= */
const DOT_POS = [[18,36.7],[21,36],[24,36.4],[27,37.2],[30,39],[33,39.4],[36,39.6],[39,39.7],[42,39.7],[45,39.8],[48,39.8],[51,39.8],[54,39.7],[57,39.7],[60,39.6],[63,39.4],[66,38.8],[69,37.6],[72,36.8],[75,36.2],[78,36],[81,36.4]];
const lightsEl = $('#lights');
DOT_POS.forEach((p, i) => {
  const d = document.createElement('span');
  d.className = 'dot';
  d.style.left = p[0] + '%'; d.style.top = p[1] + '%';
  d.style.transitionDelay = (i * 30) + 'ms';
  d.style.animationDelay = (0.7 + (i % 7) * 0.37) + 's';
  lightsEl.appendChild(d);
});

/* ================= CEREMONY ================= */
const stage = $('#stage'), ribbon = $('#ribbon'), seal = $('#seal');
let ceremony = 'idle', timers = [];
function later(ms, fn) { timers.push(setTimeout(fn, ms)); }
function settle() {
  timers.forEach(clearTimeout); timers = [];
  stage.classList.add('morphing', 'show-convert', 'show-colour', 'lit', 'show-court');
  lightsEl.classList.add('on', 'twinkle');
  ribbon.classList.add('gone'); seal.classList.add('gone');
  if (!opened) {
    opened = true;
    document.body.classList.remove('locked');
    document.body.classList.add('opened');
    setTimeout(() => $('#scrollCue').classList.add('show'), 500);
  }
  ceremony = 'done';
  refreshPetals();
}
function runCeremony() {
  ceremony = 'running';
  document.body.classList.add('opening');
  seal.classList.add('pressing');
  SFX.press(); startMusic();
  later(120, () => { seal.classList.add('broken'); SFX.crack(); });
  later(500, () => { ribbon.classList.add('untie'); SFX.silk(); });
  later(850, () => seal.classList.add('gone'));
  later(1100, () => ribbon.classList.add('away'));
  later(2150, () => ribbon.classList.add('gone'));
  later(2400, () => { stage.classList.add('morphing', 'show-convert'); SFX.swell(); });
  later(3400, () => stage.classList.add('show-colour'));
  later(3900, () => { stage.classList.add('lit'); lightsEl.classList.add('on'); });
  later(4700, () => lightsEl.classList.add('twinkle'));
  later(4900, () => { stage.classList.add('show-court'); SFX.turhi(); });
  later(5600, settle);
}
seal.addEventListener('click', () => {
  if (ceremony === 'idle') { if (RM) { SFX.press(); startMusic(); settle(); } else runCeremony(); }
  else if (ceremony === 'running') settle();
});
$('.hero-card').addEventListener('pointerdown', () => { if (ceremony === 'running') settle(); });

/* preload the morph frames behind the cover */
window.addEventListener('load', () => {
  ['lohagarh-convert', 'lohagarh-colour', 'lohagarh-court'].forEach(n => {
    const a = new Image(); a.src = 'assets/' + n + '.avif';
    const w = new Image(); w.src = 'assets/' + n + '.webp';
  });
});

/* ================= REVEALS ================= */
const rvIO = new IntersectionObserver(es => {
  es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, sibs = $$('.rv', el.parentElement);
    el.style.transitionDelay = Math.min(sibs.indexOf(el), 4) * 80 + 'ms';
    el.classList.add('in');
    rvIO.unobserve(el);
  });
}, { threshold: 0.18 });
$$('.rv').forEach(el => rvIO.observe(el));

/* ================= PETALS ================= */
const cv = $('#petals'), cx = cv.getContext('2d');
let petals = [], petalsOn = false, heroVis = false, closingVis = false, rafId = null, lastT = 0;
function sizeCanvas() { cv.width = innerWidth; cv.height = innerHeight; }
sizeCanvas(); addEventListener('resize', sizeCanvas);
function makePetals() {
  petals = [];
  for (let i = 0; i < 13; i++) petals.push({
    x: Math.random() * cv.width, y: Math.random() * cv.height,
    s: 3.5 + Math.random() * 3.5, v: 0.22 + Math.random() * 0.3,
    ph: Math.random() * Math.PI * 2, sw: 0.4 + Math.random() * 0.7, r: Math.random() * Math.PI
  });
}
makePetals();
function petalLoop(t) {
  if (!petalsOn) { rafId = null; return; }
  const dt = Math.min((t - lastT) / 16.7, 3); lastT = t;
  cx.clearRect(0, 0, cv.width, cv.height);
  petals.forEach(p => {
    p.y += p.v * dt; p.ph += 0.008 * dt; p.x += Math.sin(p.ph) * p.sw * 0.4 * dt; p.r += 0.003 * dt;
    if (p.y > cv.height + 12) { p.y = -12; p.x = Math.random() * cv.width; }
    cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r + Math.sin(p.ph) * 0.5);
    cx.fillStyle = 'rgba(238,168,176,0.5)';
    cx.beginPath(); cx.ellipse(0, 0, p.s, p.s * 0.62, 0, 0, Math.PI * 2); cx.fill();
    cx.restore();
  });
  rafId = requestAnimationFrame(petalLoop);
}
function refreshPetals() {
  const want = opened && (heroVis || closingVis) && !document.hidden && !RM;
  if (want && !petalsOn) { petalsOn = true; lastT = performance.now(); rafId = requestAnimationFrame(petalLoop); cv.classList.add('on'); }
  else if (!want && petalsOn) { petalsOn = false; cv.classList.remove('on'); }
}
document.addEventListener('visibilitychange', refreshPetals);
function watch(el, fn) { new IntersectionObserver(es => es.forEach(e => fn(e.isIntersecting)), { threshold: 0.22 }).observe(el); }
watch($('#hero'), v => { heroVis = v; refreshPetals(); });
watch($('#closing'), v => { closingVis = v; refreshPetals(); });
watch($('#couple'), v => $('#coupleZoom').classList.toggle('kb', v && !RM));
watch($('#venue'), v => $('#venue').classList.toggle('inview', v));

/* ================= COUNTDOWN ================= */
const TARGET = new Date('2027-01-25T19:00:00+05:30').getTime();
const tiles = { d: $('#cdD'), h: $('#cdH'), m: $('#cdM'), s: $('#cdS') };
function setTile(el, v) {
  if (el.textContent === v || el._p) return;
  el._p = true; el.classList.add('fade');
  setTimeout(() => { el.textContent = v; el.classList.remove('fade'); el._p = false; }, 125);
}
function tick() {
  let diff = Math.max(0, TARGET - Date.now());
  const d = Math.floor(diff / 864e5), h = Math.floor(diff / 36e5) % 24, m = Math.floor(diff / 6e4) % 60, s = Math.floor(diff / 1e3) % 60;
  const pad = n => String(n).padStart(2, '0');
  setTile(tiles.d, pad(d)); setTile(tiles.h, pad(h)); setTile(tiles.m, pad(m)); setTile(tiles.s, pad(s));
}
tick(); setInterval(tick, 1000);

/* ================= SCRATCH ================= */
(() => {
  const c = $('#scratchCanvas'), card = c.parentElement, pill = $('#scratchPill');
  const g = c.getContext('2d', { willReadFrequently: true });
  let drawing = false, last = null, cleared = false, lastTick = 0;
  function paint() {
    const r = card.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
    c.width = r.width * dpr; c.height = r.height * dpr;
    const grad = g.createLinearGradient(0, 0, c.width, c.height);
    grad.addColorStop(0, '#A8401B'); grad.addColorStop(0.55, '#7E2121'); grad.addColorStop(1, '#5E1717');
    g.fillStyle = grad; g.fillRect(0, 0, c.width, c.height);
    g.fillStyle = 'rgba(233,199,102,0.20)';
    const step = 26 * dpr;
    for (let x = step / 2; x < c.width; x += step) for (let y = step / 2; y < c.height; y += step) {
      g.save(); g.translate(x, y); g.rotate(Math.PI / 4); g.fillRect(-2.4 * dpr, -2.4 * dpr, 4.8 * dpr, 4.8 * dpr); g.restore();
    }
    const hl = g.createRadialGradient(c.width * 0.3, c.height * 0.2, 10, c.width * 0.3, c.height * 0.2, c.width * 0.7);
    hl.addColorStop(0, 'rgba(255,220,150,0.20)'); hl.addColorStop(1, 'rgba(255,220,150,0)');
    g.fillStyle = hl; g.fillRect(0, 0, c.width, c.height);
  }
  function pos(e) { const r = c.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2); return { x: (e.clientX - r.left) * dpr, y: (e.clientY - r.top) * dpr, dpr }; }
  function scratch(e) {
    const p = pos(e);
    g.globalCompositeOperation = 'destination-out';
    g.lineWidth = 30 * p.dpr; g.lineCap = 'round'; g.lineJoin = 'round';
    g.beginPath();
    if (last) { g.moveTo(last.x, last.y); g.lineTo(p.x, p.y); } else { g.moveTo(p.x, p.y); g.lineTo(p.x + 0.1, p.y + 0.1); }
    g.stroke(); last = p;
    const now = performance.now();
    if (now - lastTick > 130) { lastTick = now; SFX.scratchTick(); check(); }
  }
  function check() {
    if (cleared) return;
    const w = 48, h = 36, tmp = document.createElement('canvas');
    tmp.width = w; tmp.height = h;
    tmp.getContext('2d').drawImage(c, 0, 0, w, h);
    const d = tmp.getContext('2d').getImageData(0, 0, w, h).data;
    let clear = 0;
    for (let i = 3; i < d.length; i += 4) if (d[i] < 128) clear++;
    if (clear / (w * h) > 0.55) {
      cleared = true; c.classList.add('done'); pill.classList.add('hide'); SFX.chime();
    }
  }
  c.addEventListener('pointerdown', e => { drawing = true; last = null; c.setPointerCapture(e.pointerId); pill.classList.add('hide'); scratch(e); });
  c.addEventListener('pointermove', e => { if (drawing) scratch(e); });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => c.addEventListener(ev, () => { drawing = false; last = null; }));
  new IntersectionObserver((es, io) => { if (es[0].isIntersecting) { paint(); io.disconnect(); } }, { threshold: 0.05 }).observe(card);
  addEventListener('resize', () => { if (!cleared && c.width) paint(); });
})();

/* ================= LIGHTBOX ================= */
const PHOTOS = $$('.photo-open').map(b => {
  const img = $('img', b);
  return { src: img.currentSrc || img.src, alt: img.alt, cap: b.closest('.photo-frame').querySelector('figcaption').textContent };
});
const lb = $('#lightbox'), lbImg = $('#lbImg'), lbCap = $('#lbCap');
let lbIdx = 0;
function showLb(i) {
  lbIdx = (i + PHOTOS.length) % PHOTOS.length;
  lbImg.src = PHOTOS[lbIdx].src; lbImg.alt = PHOTOS[lbIdx].alt; lbCap.textContent = PHOTOS[lbIdx].cap;
}
function openLb(i) { showLb(i); lb.hidden = false; document.body.style.overflow = 'hidden'; SFX.tap(); }
function closeLb() { lb.hidden = true; document.body.style.overflow = opened ? '' : 'hidden'; if (!opened) document.body.style.overflow = 'hidden'; SFX.tap(); }
$$('.photo-open').forEach(b => b.addEventListener('click', () => openLb(+b.dataset.photo)));
$('#lbClose').addEventListener('click', closeLb);
$('#lbPrev').addEventListener('click', () => { showLb(lbIdx - 1); SFX.tap(); });
$('#lbNext').addEventListener('click', () => { showLb(lbIdx + 1); SFX.tap(); });
lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
document.addEventListener('keydown', e => {
  if (lb.hidden) return;
  if (e.key === 'Escape') closeLb();
  if (e.key === 'ArrowLeft') showLb(lbIdx - 1);
  if (e.key === 'ArrowRight') showLb(lbIdx + 1);
});

/* ================= CALENDAR ================= */
const EVENTS = {
  sangeet: { title: 'Sangeet — Manuj & Angel', start: '20270124T123000Z', end: '20270124T153000Z' },
  haldi: { title: 'Haldi — Manuj & Angel', start: '20270125T050000Z', end: '20270125T080000Z' },
  wedding: { title: 'Wedding Ceremony — Manuj & Angel', start: '20270125T133000Z', end: '20270125T163000Z' }
};
$$('.cal-btn').forEach(b => b.addEventListener('click', () => {
  const ev = EVENTS[b.dataset.event]; if (!ev) return;
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//ManujAngel//Wedding//EN', 'BEGIN:VEVENT',
    'UID:' + b.dataset.event + '-manuj-angel-2027@lohagarh', 'DTSTAMP:20261206T000000Z',
    'DTSTART:' + ev.start, 'DTEND:' + ev.end, 'SUMMARY:' + ev.title,
    'LOCATION:Lohagarh Fort Resort\\, Kukas\\, Jaipur', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
  a.download = 'manuj-angel-' + b.dataset.event + '.ics';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  SFX.success();
  const old = b.textContent;
  b.textContent = I18N[lang].added; b.classList.add('added');
  setTimeout(() => { b.textContent = old; b.classList.remove('added'); }, 2400);
}));

/* ================= RSVP + WISHES ================= */
let guests = 1, attending = 'yes';
$$('.attend-btn').forEach(b => b.addEventListener('click', () => {
  $$('.attend-btn').forEach(x => x.classList.remove('is-on'));
  b.classList.add('is-on'); attending = b.dataset.attend; SFX.tap();
}));
$('#gMinus').addEventListener('click', () => { guests = Math.max(1, guests - 1); $('#gCount').textContent = guests; SFX.tap(); });
$('#gPlus').addEventListener('click', () => { guests = Math.min(10, guests + 1); $('#gCount').textContent = guests; SFX.tap(); });
$('#rsvpForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = $('#fName').value.trim(), wish = $('#fWish').value.trim(), note = $('#formNote');
  if (!name) { note.textContent = I18N[lang].noteName; SFX.tap(); return; }
  if (wish) {
    const li = document.createElement('li');
    const p = document.createElement('p'); p.className = 'wish-text'; p.textContent = '“' + wish + '”';
    const f = document.createElement('p'); f.className = 'wish-from'; f.textContent = '— ' + name;
    li.appendChild(p); li.appendChild(f);
    $('#wishList').appendChild(li);
    $('#wishEmpty').style.display = 'none';
    $('#fWish').value = '';
  }
  note.textContent = attending === 'yes' ? I18N[lang].noteThanks(name) : I18N[lang].noteMiss(name);
  SFX.success();
});

/* ================= DIYAS ================= */
$$('.diya').forEach(d => {
  const light = () => {
    if (d.dataset.lit === 'true') return;
    d.dataset.lit = 'true'; SFX.bell();
    if ($$('.diya').every(x => x.dataset.lit === 'true')) $('.diya-caption').textContent = I18N[lang].diyaLit;
  };
  d.addEventListener('click', light);
  d.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); light(); } });
});

/* ================= I18N ================= */
const I18N = {
  en: {
    added: 'Added ✓',
    noteName: 'Please tell us your name.',
    noteThanks: n => 'Thank you, ' + n + '! Please also call Parth Goyal, so the family can note your name personally.',
    noteMiss: n => 'Thank you, ' + n + ' — you will be missed.',
    diyaLit: 'May their life together shine just as bright',
    forLine: n => 'For ' + n
  },
  hi: {
    tap: 'खोलने के लिए स्पर्श करें', scroll: 'नीचे देखें',
    celebrationOf: 'विवाह समारोह', story: 'एक कहानी, जो मनाने योग्य है',
    saveTheDate: 'तिथि याद रखें', theDate: 'तिथि', gettingMarried: 'हम विवाह बंधन में बंध रहे हैं!',
    scratchPill: 'तिथियाँ देखने के लिए खुरचें', threeDays: 'दो दिन का उत्सव', celebrations: 'हमारे उत्सव',
    addCal: 'कैलेंडर में जोड़ें', blessingsElders: 'बड़ों के आशीर्वाद के साथ', royalCouple: 'शाही जोड़ी',
    loveBlessings: 'प्रेम और आशीर्वाद सहित', ourFamily: 'हमारा परिवार', bridesFamily: 'दुल्हन का परिवार',
    groomsFamily: 'दूल्हे का परिवार', sister: 'बहन',
    awaiting: 'प्रेम सहित, आपकी गरिमामयी उपस्थिति की प्रतीक्षा में',
    moments: 'संजोने योग्य पल', resortAsItIs: 'रिसॉर्ट, जैसा वह है',
    galleryNote: 'असली लोहागढ़ फोर्ट रिसॉर्ट, बिल्कुल वैसा जैसा आप उसे पाएंगे।',
    capGate: 'मुख्य द्वार', capCourtyard: 'चौकोर आँगन', capPool: 'ताल के किनारे', capAerial: 'अरावली की गोद में',
    heartsUnite: 'जहाँ दिल मिलते हैं', theVenue: 'स्थल',
    venuePaint1: 'अरावली पहाड़ियों की गोद में स्थित रिसॉर्ट', venuePaint2: 'चौकोर आँगन, जहाँ उत्सव खिलेगा',
    diya: 'जोड़ी के लिए एक दीया जलाएँ', joinUs: 'हमारे साथ जुड़ें', viewMap: 'स्थल और मानचित्र देखें',
    willYouJoin: 'क्या आप शामिल होंगे?', rsvpHead: 'उपस्थिति और शुभकामनाएँ', call: 'कॉल करें',
    yourName: 'आपका नाम', attendQ: 'क्या आप आएंगे?', accept: 'सहर्ष स्वीकार', decline: 'खेद सहित अस्वीकार',
    guests: 'अतिथियों की संख्या', blessField: 'जोड़ी के लिए आशीर्वाद', sendRsvp: 'उपस्थिति भेजें',
    wishesWall: 'शुभकामना दीवार', wishEmpty: 'जोड़ी को आशीर्वाद देने वाले पहले व्यक्ति बनें — आपके शब्द यहाँ दिखेंगे।',
    countingDown: 'उलटी गिनती', days: 'दिन', hours: 'घंटे', minutes: 'मिनट', seconds: 'सेकंड',
    added: 'जोड़ा गया ✓', noteName: 'कृपया अपना नाम बताएँ।',
    noteThanks: n => 'धन्यवाद, ' + n + ' जी! कृपया पार्थ गोयल को कॉल करके भी बता दें, ताकि परिवार आपका नाम दर्ज कर सके।',
    noteMiss: n => 'धन्यवाद, ' + n + ' जी — आपकी कमी खलेगी।',
    diyaLit: 'उनका साथ ऐसे ही जगमगाता रहे',
    forLine: n => n + ' के लिए'
  }
};
const EN_STORE = {};
$$('[data-i18n]').forEach(el => { EN_STORE[el.dataset.i18n] = el.textContent; });
I18N.en = Object.assign(I18N.en, EN_STORE);
let lang = 'en';
const guestName = new URLSearchParams(location.search).get('to');
function renderFor() {
  const fl = $('#forLine');
  if (!guestName) return;
  fl.textContent = I18N[lang].forLine(guestName.slice(0, 60));
  fl.hidden = false;
}
renderFor();
$('#langBtn').addEventListener('click', () => {
  lang = lang === 'en' ? 'hi' : 'en';
  document.documentElement.lang = lang === 'hi' ? 'hi' : 'en';
  $('#langBtn').textContent = lang === 'hi' ? 'EN' : 'हिन्दी';
  $$('[data-i18n]').forEach(el => {
    const k = el.dataset.i18n;
    if (lang === 'hi' && I18N.hi[k]) el.textContent = I18N.hi[k];
    else if (EN_STORE[k]) el.textContent = EN_STORE[k];
  });
  $('#fName').placeholder = lang === 'hi' ? 'पूरा नाम' : 'Full name';
  $('#fWish').placeholder = lang === 'hi' ? 'अपनी शुभकामनाएँ लिखें…' : 'Write your wishes…';
  renderFor();
  SFX.tap();
});

/* soft tap on plain links */
$$('a.btn-gold, a.btn-outline').forEach(a => a.addEventListener('click', () => SFX.tap()));
