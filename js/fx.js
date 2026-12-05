// ─────────────────────────────────────────────────────────────────────────────
//  FORGED SMP — effects.
//  · forge sparks where you click, a glow that follows the cursor on cards,
//    sections that rise into view as you scroll;
//  · the INTRO: "SEASON 3" slammed in, every time someone opens the site (once
//    per visit; a "click to enter" first when the browser hasn't allowed sound);
//  · the LAUNCH: three hammer strikes crack the screen open, the first time you
//    open the site after the season starts (with a 10-second countdown if you're
//    on the site at the moment) - it replaces the intro that time;
//  · the UNLOCK screen: the first time you open the site after a season step has
//    opened (or live, if you're on the site when it does).
//  All sounds are made in code (Web Audio), with a mute button on every screen.
//
//  Previews (nothing is saved): ?fx=intro  ?fx=start  ?fx=countdown  ?fx=unlock
//  ?fx=glitch    ?fx=reset forgets what this browser has already seen.
// ─────────────────────────────────────────────────────────────────────────────

const L = (en, it) => ({ en, it });
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const KEY = 'forged-fx-s3';
const MUTE_KEY = 'forged-fx-mute';
const INTRO_KEY = 'forged-intro';
const HOUR = 3600000, DAY = 86400000;
// Older than this and an unseen step is just marked seen (no pile of screens for someone back after a week).
const FRESH_UNLOCK = 3 * DAY;
const FRESH_START = 4 * DAY;

const TXT = {
  unlocked:   L('Unlocked', 'Sbloccato'),
  unlockedN:  L('{n} things opened while you were away', '{n} cose si sono aperte mentre non c\'eri'),
  day:        L('Season 3 · day {d}', 'Stagione 3 · giorno {d}'),
  seasonOnly: L('Season 3', 'Stagione 3'),
  timeline:   L('See the timeline', 'Vedi la timeline'),
  close:      L('Continue', 'Continua'),
  connecting: L('> connecting to forged smp', '> connessione a forged smp'),
  season:     L('SEASON 3', 'STAGIONE 3'),
  dayN:       L('Day {d}', 'Giorno {d}'),
  soon:       L('Coming soon', 'In arrivo'),
  startsInS:  L('Starts in {t}', 'Inizia tra {t}'),
  soonLine:   L('Something in this world is wrong. Forge anyway.', 'Qualcosa in questo mondo non va. Forgia comunque.'),
  graceLine:  L('The first hour is grace. Make your team.', 'La prima ora è tregua. Fai il tuo team.'),
  openLine:   L('The world is open. Get in.', 'Il mondo è aperto. Entra.'),
  begun:      L('has begun', 'è iniziata'),
  forged:     L('The forge is lit', 'La forgia è accesa'),
  join:       L('How to join', 'Come entrare'),
  enter:      L('Enter the site', 'Entra nel sito'),
  copy:       L('Copy', 'Copia'),
  copied:     L('Copied', 'Copiato'),
  startsIn:   L('Season 3 starts in', 'La Stagione 3 inizia tra'),
  redacted:   L('???', '???'),
  clickEnter: L('Click to enter', 'Clicca per entrare'),
  clickSeal:  L('Something opened — click to break the seal', 'Qualcosa si è aperto — clicca per rompere il sigillo'),
  clickWrong: L('Something opened. It shouldn\'t have.', 'Qualcosa si è aperto. Non doveva.'),
  soundOn:    L('sound on', 'audio attivo'),
  forClick:   L('click anywhere for sound', 'clicca ovunque per l\'audio'),
  mute:       L('Mute', 'Muto'),
};

let C; // { SEASON, SITE, t, esc, launchAt }
const tx = (k, vars = {}) => C.t(TXT[k]).replace(/\{(\w+)\}/g, (_, v) => vars[v] ?? '');

// ── storage ──────────────────────────────────────────────────────────────────
function load() {
  try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch { return null; }
}
function save(s) {
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* storage blocked: shows again next time */ }
}

// ── sparks (one canvas over everything) ──────────────────────────────────────
let cv, cx, parts = [], running = false, W = 0, H = 0, DPR = 1;
function canvas() {
  if (cv) return;
  cv = document.createElement('canvas');
  cv.className = 'fx-canvas';
  cv.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cv);
  cx = cv.getContext('2d');
  const fit = () => {
    DPR = Math.min(2, devicePixelRatio || 1);
    W = innerWidth; H = innerHeight;
    cv.width = W * DPR; cv.height = H * DPR;
    cx.setTransform(DPR, 0, 0, DPR, 0, 0);
  };
  fit();
  addEventListener('resize', fit);
}
const PAL = {
  ember:   ['#fff3c4', '#ffd27a', '#ffb04a', '#ff7a1a', '#ff4d12'],
  corrupt: ['#ffffff', '#ff9cf0', '#b56cff', '#35f2e0', '#7a3cff'],
};
function burst(x, y, n, o = {}) {
  if (RM) return;
  canvas();
  const pal = PAL[o.pal || 'ember'];
  for (let i = 0; i < n; i++) {
    const a = o.up ? -Math.PI / 2 + (Math.random() - .5) * (o.spread ?? 1.6) : Math.random() * Math.PI * 2;
    const v = (o.speed ?? 5) * (.35 + Math.random() * .9);
    parts.push({
      x, y, px: x, py: y,
      vx: Math.cos(a) * v, vy: Math.sin(a) * v - (o.lift ?? 1.5),
      g: o.gravity ?? .16, life: 1, decay: .012 + Math.random() * (o.decay ?? .025),
      c: pal[Math.floor(Math.random() * pal.length)], w: .8 + Math.random() * (o.size ?? 1.8),
    });
  }
  if (!running) { running = true; requestAnimationFrame(frame); }
}
function frame() {
  cx.clearRect(0, 0, W, H);
  cx.globalCompositeOperation = 'lighter';
  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i];
    p.px = p.x; p.py = p.y;
    p.vy += p.g; p.vx *= .985; p.vy *= .985;
    p.x += p.vx; p.y += p.vy;
    p.life -= p.decay;
    if (p.life <= 0 || p.y > H + 40) { parts.splice(i, 1); continue; }
    cx.strokeStyle = p.c;
    cx.globalAlpha = Math.min(1, p.life * 1.4);
    cx.lineWidth = p.w;
    cx.beginPath(); cx.moveTo(p.px, p.py); cx.lineTo(p.x, p.y); cx.stroke();
  }
  cx.globalAlpha = 1;
  if (parts.length) requestAnimationFrame(frame);
  else { running = false; cx.clearRect(0, 0, W, H); }
}

// ── site-wide touches ────────────────────────────────────────────────────────
function clicks() {
  addEventListener('pointerdown', e => {
    if (e.button !== 0 || e.target.closest('input, textarea, select, .fx-overlay')) return;
    burst(e.clientX, e.clientY, 14, { speed: 4.2, lift: 2.2, size: 1.4 });
  }, { passive: true });
}
function spotlight() {
  addEventListener('pointermove', e => {
    const card = e.target.closest?.('.card, .season-step');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  }, { passive: true });
}
let io;
// Called after every page render: sections and cards rise in as they scroll into view.
export function mountFx() {
  if (RM || !('IntersectionObserver' in window)) return;
  io?.disconnect();
  io = new IntersectionObserver(entries => {
    let k = 0;
    for (const en of entries) {
      if (!en.isIntersecting) continue;
      en.target.style.setProperty('--d', `${Math.min(k++, 8) * 55}ms`);
      en.target.classList.add('fx-in');
      io.unobserve(en.target);
      // once it's in, hand the element back to its own hover transitions
      const el = en.target;
      setTimeout(() => el.classList.remove('fx-rise', 'fx-in'), 700 + Math.min(k, 8) * 55);
    }
  }, { rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('.page .card, .page .season-step, .page .block > h2').forEach(el => {
    if (el.closest('.hero')) return;
    el.classList.add('fx-rise');
    io.observe(el);
  });
}


// ── sound (all made here, no files) ──────────────────────────────────────────
let AC, master, noiseBuf;
function audio() {
  if (AC) return AC;
  const A = window.AudioContext || window.webkitAudioContext;
  if (!A) return null;
  AC = new A();
  master = AC.createGain();
  master.gain.value = muted() ? 0 : .6;
  const comp = AC.createDynamicsCompressor();
  master.connect(comp); comp.connect(AC.destination);
  noiseBuf = AC.createBuffer(1, AC.sampleRate * 2, AC.sampleRate);
  const d = noiseBuf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return AC;
}
function muted() { try { return localStorage.getItem(MUTE_KEY) === '1'; } catch { return false; } }
function setMuted(m) {
  try { localStorage.setItem(MUTE_KEY, m ? '1' : '0'); } catch { /* ignore */ }
  if (master) master.gain.setTargetAtTime(m ? 0 : .6, AC.currentTime, .05);
}
const live = () => AC && AC.state === 'running' && !muted();
// The browser lets a page make sound once the visitor has clicked or pressed a key on it.
const mayPlay = () => muted() || (AC && AC.state === 'running') || navigator.userActivation?.hasBeenActive;
function wake() { const a = audio(); if (a && a.state !== 'running') a.resume().catch(() => {}); }

function tone(f, o = {}) {
  if (!live()) return;
  const t0 = AC.currentTime + (o.at || 0);
  const osc = AC.createOscillator(), g = AC.createGain();
  osc.type = o.type || 'sine';
  osc.frequency.setValueAtTime(f, t0);
  if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, t0 + (o.glide || o.decay || .5));
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(o.gain ?? .2, t0 + (o.attack ?? .004));
  g.gain.exponentialRampToValueAtTime(.0001, t0 + (o.attack ?? .004) + (o.decay ?? .5));
  osc.connect(g); g.connect(o.dest || master);
  osc.start(t0); osc.stop(t0 + (o.attack ?? .004) + (o.decay ?? .5) + .05);
}
function noise(o = {}) {
  if (!live()) return;
  const t0 = AC.currentTime + (o.at || 0);
  const src = AC.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
  const f = AC.createBiquadFilter(); f.type = o.filter || 'bandpass'; f.Q.value = o.q ?? 1;
  f.frequency.setValueAtTime(o.f || 1000, t0);
  if (o.fTo) f.frequency.exponentialRampToValueAtTime(o.fTo, t0 + (o.dur || .3));
  const g = AC.createGain();
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(o.gain ?? .2, t0 + (o.attack ?? .005));
  g.gain.exponentialRampToValueAtTime(.0001, t0 + (o.dur || .3));
  src.connect(f); f.connect(g); g.connect(master);
  src.start(t0, Math.random()); src.stop(t0 + (o.dur || .3) + .05);
}
const SFX = {
  key: () => noise({ filter: 'highpass', f: 3000 + Math.random() * 2000, dur: .025, gain: .05 }),
  tick: hi => { tone(hi ? 1320 : 880, { type: 'square', decay: .07, gain: .05 }); tone(hi ? 660 : 440, { decay: .12, gain: .08 }); },
  // an anvil: inharmonic partials ringing out, and the hit itself
  clang: (p = 1, v = 1) => {
    [[1, .32, 1.6], [2.76, .18, 1.1], [5.4, .1, .7], [8.93, .06, .45], [13.3, .035, .3]].forEach(([m, g, d]) =>
      tone(380 * p * m, { gain: g * v, decay: d * (.8 + .4 * v), type: m === 1 ? 'triangle' : 'sine' }));
    noise({ filter: 'highpass', f: 2500, dur: .06, gain: .35 * v });
  },
  boom: (v = 1) => {
    tone(95, { to: 28, glide: 1.2, gain: .9 * v, decay: 1.8, attack: .006 });
    noise({ filter: 'lowpass', f: 900, fTo: 80, dur: 1.4, gain: .55 * v, q: .5 });
  },
  riser: (dur = 1.2) => {
    noise({ filter: 'bandpass', f: 250, fTo: 5000, dur, gain: .22, attack: dur * .9, q: 2 });
    tone(110, { to: 440, glide: dur, gain: .05, attack: dur * .9, decay: dur * .15 + .05, type: 'sawtooth' });
  },
  shatter: () => {
    noise({ filter: 'highpass', f: 3000, dur: .5, gain: .3 });
    for (let i = 0; i < 7; i++) tone(2200 + Math.random() * 3500, { at: Math.random() * .25, decay: .25, gain: .035 });
  },
  chime: () => [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) =>
    tone(f, { at: i * .085, type: 'triangle', decay: 1.4, gain: .09 })),
  glitch: () => {
    for (let i = 0; i < 9; i++) {
      const at = i * .055 + Math.random() * .03;
      tone(80 + Math.random() * 1800, { at, type: 'square', decay: .045, gain: .06 });
      if (i % 2) noise({ at, filter: 'bandpass', f: 400 + Math.random() * 3000, dur: .05, gain: .12, q: 6 });
    }
    tone(55, { to: 40, gain: .25, decay: .9, type: 'sawtooth' });
  },
  roar: (dur = 2.5) => noise({ filter: 'lowpass', f: 300, fTo: 1200, dur, gain: .3, attack: .3, q: .7 }),
};
// embers crackling behind a screen, while it's up
function crackle(el, density = 1) {
  const iv = setInterval(() => {
    if (!el.isConnected) { clearInterval(iv); return; }
    if (Math.random() < .55 * density) noise({ filter: 'bandpass', f: 1200 + Math.random() * 4000, dur: .012 + Math.random() * .02, gain: .02 + Math.random() * .05, q: 3 });
  }, 45);
}

// ── overlays (one at a time, queued) ─────────────────────────────────────────
const queue = [];
let showing = false;
function enqueue(fn) { queue.push(fn); if (!showing) next(); }
function next() {
  const fn = queue.shift();
  if (!fn) { showing = false; return; }
  showing = true;
  fn(() => setTimeout(next, 250));
}
const muteBtn = () => `<button class="fx-mute" type="button" data-fx-mute aria-label="${C.esc(tx('mute'))}">${muted() ? '🔇' : '🔊'}</button>`;
function overlay(cls, html) {
  const el = document.createElement('div');
  el.className = `fx-overlay ${cls}`;
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.innerHTML = html + muteBtn();
  document.body.appendChild(el);
  document.body.classList.add('fx-locked');
  el.querySelector('[data-fx-mute]').addEventListener('click', e => {
    e.stopPropagation();
    setMuted(!muted()); wake();
    e.currentTarget.textContent = muted() ? '🔇' : '🔊';
  });
  void el.offsetWidth; // start the fade from 0 without waiting for a frame
  el.classList.add('on');
  return el;
}
function closer(el, done, onClose) {
  let closed = false;
  const close = () => {
    if (closed) return; closed = true;
    removeEventListener('keydown', key);
    onClose?.();
    el.classList.remove('on'); el.classList.add('off');
    setTimeout(() => { el.remove(); document.body.classList.remove('fx-locked'); done(); }, RM ? 0 : 420);
  };
  const key = e => { if (e.key === 'Escape' || e.key === 'Enter') close(); };
  addEventListener('keydown', key);
  el.addEventListener('click', e => { if (e.target === el || e.target.closest('[data-fx-close]')) close(); });
  el.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', close));
  return close;
}
// When the browser won't let the page make sound yet: a "click to enter" first (the click allows it).
function gate(kind, go, skip) {
  if (mayPlay()) { wake(); go(); return; }
  const cls = kind === 'wrong' ? 'fx-gate is-corrupt' : kind === 'seal' ? 'fx-gate is-seal' : 'fx-gate';
  const label = kind === 'wrong' ? tx('clickWrong') : kind === 'seal' ? tx('clickSeal') : tx('clickEnter');
  const el = overlay(cls, `
    <button class="fx-gate-btn" type="button">
      <span class="fx-gate-mark" aria-hidden="true">${kind === 'enter' ? '▶' : kind === 'wrong' ? '▓' : '🔒'}</span>
      <span class="fx-gate-label">${C.esc(label)}</span>
      <span class="fx-gate-sub">🔊 ${C.esc(tx('soundOn'))}</span>
    </button>`);
  let went = false;
  const enter = () => {
    if (went) return; went = true;
    removeEventListener('keydown', key);
    wake();
    el.remove();
    go();
  };
  const key = e => {
    if (e.key === 'Escape') { went = true; removeEventListener('keydown', key); el.remove(); document.body.classList.remove('fx-locked'); skip(); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); enter(); }
  };
  addEventListener('keydown', key);
  el.addEventListener('click', e => { if (!e.target.closest('[data-fx-mute]')) enter(); });
  el.querySelector('.fx-gate-btn').focus({ preventScroll: true });
}
const glitchSpan = text => `<span class="glitch-text" data-text="${C.esc(text)}"><span>${C.esc(text)}</span></span>`;
const dayOf = now => Math.max(1, Math.floor((now - C.launchAt()) / DAY) + 1);
const GLYPHS = '▓▒░█▚▞#%&@$<>/\\';
function scramble(el, delay = 0) {
  const text = el.dataset.text || el.textContent;
  if (RM) { el.textContent = text; return; }
  let f = 0; const frames = 16;
  setTimeout(function tick() {
    f++;
    const shown = Math.floor(f / frames * text.length);
    el.textContent = text.split('').map((c, i) => i < shown || c === ' ' ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]).join('');
    if (f < frames) setTimeout(tick, 35);
  }, delay);
}
function shake(ms = 450) {
  document.body.classList.remove('fx-shake'); void document.body.offsetWidth;
  document.body.classList.add('fx-shake');
  setTimeout(() => document.body.classList.remove('fx-shake'), ms);
}
function ipButton(el) {
  const b = el.querySelector('.fx-ip');
  b?.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.ip); } catch { /* shown anyway */ }
    b.querySelector('span').textContent = tx('copied');
    SFX.tick(true);
  });
}
const ipHtml = () => C.SITE.ip ? `<button class="fx-ip" type="button" data-ip="${C.esc(C.SITE.ip)}"><code>${C.esc(C.SITE.ip)}</code><span>${C.esc(tx('copy'))}</span></button>` : '';
function embers(el, every = 120, n = 2) {
  const iv = setInterval(() => {
    if (!el.isConnected) { clearInterval(iv); return; }
    burst(Math.random() * innerWidth, innerHeight + 10, n, { up: true, spread: .5, speed: 6, gravity: .02, decay: .006, size: 1.2, lift: 0 });
  }, every);
}

// The UNLOCK screen: one or more season steps that just opened.
function unlockScreen(steps, preview = false) {
  enqueue(done => {
    const glitchy = steps.some(s => s.glitch);
    gate(glitchy ? 'wrong' : 'seal', () => {
      const now = Date.now();
      const head = steps.length > 3 ? tx('unlockedN', { n: steps.length }) : tx('unlocked');
      const el = overlay(`fx-unlock ${glitchy ? 'is-corrupt' : ''}`, `
        <div class="fx-panel">
          <div class="fx-seal" aria-hidden="true"><i></i><i></i></div>
          <p class="fx-kicker">${C.esc(C.launchAt() && !preview ? tx('day', { d: dayOf(now) }) : tx('seasonOnly'))}</p>
          <h2 class="fx-title" data-text="${C.esc(head.toUpperCase())}">${C.esc(head.toUpperCase())}</h2>
          <ul class="fx-list">
            ${steps.map((s, i) => `
              <li style="--i:${i}" class="${s.glitch ? 'is-glitch' : ''}">
                <span class="fx-icon" aria-hidden="true">${s.icon}</span>
                <div><h3>${s.glitch ? glitchSpan(C.t(TXT.redacted)) : `<span class="fx-name" data-text="${C.esc(C.t(s.name))}">${C.esc(C.t(s.name))}</span>`}</h3>
                <p>${C.esc(C.t(s.text))}</p></div>
              </li>`).join('')}
          </ul>
          <div class="fx-actions">
            <a class="btn btn-ghost btn-sm" href="#/rules/season">${C.esc(tx('timeline'))}</a>
            <button class="btn btn-primary btn-sm" type="button" data-fx-close>${C.esc(tx('close'))}</button>
          </div>
        </div>`);
      closer(el, done);
      el.querySelector('[data-fx-close]').focus({ preventScroll: true });
      scramble(el.querySelector('.fx-title'), 150);
      el.querySelectorAll('.fx-name').forEach((n, i) => scramble(n, 650 + i * 380));
      setTimeout(() => {
        const r = el.querySelector('.fx-seal').getBoundingClientRect();
        burst(r.left + r.width / 2, r.top + r.height / 2, 60, { pal: glitchy ? 'corrupt' : 'ember', speed: 7, lift: 2 });
        if (glitchy) SFX.glitch(); else { SFX.shatter(); SFX.chime(); }
      }, 120);
      // each item lands with a hammer note, a little higher each time
      el.querySelectorAll('.fx-icon').forEach((ic, i) => setTimeout(() => {
        const r = ic.getBoundingClientRect();
        const bad = steps[i].glitch;
        burst(r.left + r.width / 2, r.top + r.height / 2, 34, { pal: bad ? 'corrupt' : 'ember', speed: 5.5, lift: 1 });
        if (bad) SFX.glitch(); else SFX.clang(1.2 + i * .15, .55);
      }, 700 + i * 380));
    }, done);
  });
}

// The last ten seconds, when someone's on the site as it happens.
function countdownScreen(at, then) {
  enqueue(done => {
    wake();
    const el = overlay('fx-count', `
      <div class="fx-count-wrap">
        <p class="fx-kicker">${C.esc(tx('startsIn'))}</p>
        <div class="fx-num" aria-live="assertive"></div>
        <div class="fx-ring" aria-hidden="true"></div>
        ${mayPlay() ? '' : `<p class="fx-hint">🔊 ${C.esc(tx('forClick'))}</p>`}
      </div>`);
    el.addEventListener('click', () => { wake(); el.querySelector('.fx-hint')?.remove(); });
    const num = el.querySelector('.fx-num');
    let last = null;
    const tick = () => {
      const left = Math.ceil((at - Date.now()) / 1000);
      if (left <= 0) {
        el.remove(); document.body.classList.remove('fx-locked');
        then(); done();
        return;
      }
      if (left !== last) {
        last = left;
        num.textContent = left;
        num.classList.remove('beat'); void num.offsetWidth; num.classList.add('beat');
        SFX.tick(left <= 3);
        if (left <= 3) { burst(innerWidth / 2, innerHeight / 2, 18 + (4 - left) * 14, { speed: 5, lift: 1 }); SFX.clang(.6 + (3 - left) * .1, .35); }
      }
      setTimeout(tick, 100);
    };
    tick();
  });
}

// The INTRO: every time someone opens the site.
function introScreen() {
  enqueue(done => gate('enter', () => {
    const now = Date.now(), at = C.launchAt();
    const started = at != null && at <= now;
    const sub = at == null ? tx('soon') : started ? tx('dayN', { d: dayOf(now) }) : tx('startsInS', { t: shortLeft(at - now) });
    const line = !started ? tx('soonLine') : now - at < HOUR ? tx('graceLine') : tx('openLine');
    const el = overlay('fx-start', `
      <div class="fx-crack" aria-hidden="true"></div>
      <div class="fx-flash" aria-hidden="true"></div>
      <div class="fx-start-inner">
        <p class="fx-type" data-text="${C.esc(tx('connecting'))}"></p>
        <h1 class="fx-big" data-text="${C.esc(tx('season'))}">${C.esc(tx('season'))}</h1>
        <p class="fx-begun">${C.esc(sub)}</p>
        <p class="fx-line">${C.esc(line)}</p>
        ${ipHtml()}
        <div class="fx-actions">
          <a class="btn btn-primary" href="#/join">${C.esc(tx('join'))}</a>
          <button class="btn btn-ghost" type="button" data-fx-close>${C.esc(tx('enter'))}</button>
        </div>
      </div>`);
    closer(el, done);
    ipButton(el);
    const type = el.querySelector('.fx-type');
    const text = type.dataset.text;
    if (RM) { type.textContent = text; el.classList.add('slam'); SFX.clang(); return; }
    let i = 0;
    (function t() { type.textContent = text.slice(0, ++i) + (i < text.length ? '▌' : '…'); if (i % 2) SFX.key(); if (i < text.length) setTimeout(t, 28); })();
    setTimeout(() => SFX.riser(1.2), 350);
    setTimeout(() => el.classList.add('crack'), 900);
    setTimeout(() => {
      el.classList.add('slam');
      const cxm = innerWidth / 2, cym = innerHeight / 2;
      burst(cxm, cym, 140, { speed: 11, lift: 2, decay: .015, size: 2.4 });
      setTimeout(() => burst(cxm, cym, 70, { speed: 7, lift: 4, up: true, spread: 2.4 }), 180);
      SFX.boom(.8); SFX.clang(.9, 1); SFX.shatter();
      shake();
    }, 1550);
    embers(el);
    setTimeout(() => crackle(el, .6), 1600);
  }, done));
}
function shortLeft(ms) {
  const m = Math.max(0, Math.floor(ms / 60000)), d = Math.floor(m / 1440), h = Math.floor(m % 1440 / 60);
  return d ? `${d}d ${h}h` : h ? `${h}h ${m % 60}m` : `${m % 60}m`;
}

// The LAUNCH: the first time the site is opened after the season has started.
// Three hammer strikes crack the screen; the third breaks it, molten light floods
// up and the title is forged in white-hot and cools to orange.
function launchScreen(preview = false) {
  enqueue(done => gate('enter', () => {
    const now = Date.now();
    const at = C.launchAt();
    const d = at && !preview ? dayOf(now) : 1;
    const grace = at && !preview ? now - at < HOUR : true;
    const word = tx('season');
    const el = overlay('fx-launch', `
      <div class="fx-molten" aria-hidden="true"></div>
      <div class="fx-cracks" aria-hidden="true"><i class="c1"></i><i class="c2"></i><i class="c3"></i><i class="c4"></i><i class="c5"></i></div>
      <div class="fx-wave" aria-hidden="true"></div>
      <div class="fx-flash" aria-hidden="true"></div>
      <div class="fx-start-inner">
        <p class="fx-kicker fx-lit">${C.esc(tx('forged'))}</p>
        <h1 class="fx-forge" aria-label="${C.esc(word)}">${[...word].map((ch, i) => `<span style="--i:${i}">${ch === ' ' ? '&nbsp;' : C.esc(ch)}</span>`).join('')}</h1>
        <p class="fx-begun">${C.esc(tx('begun'))}</p>
        <p class="fx-line">${C.esc(tx('dayN', { d }))} — ${C.esc(grace ? tx('graceLine') : tx('openLine'))}</p>
        ${ipHtml()}
        <div class="fx-actions">
          <a class="btn btn-primary" href="#/join">${C.esc(tx('join'))}</a>
          <button class="btn btn-ghost" type="button" data-fx-close>${C.esc(tx('enter'))}</button>
        </div>
      </div>`);
    closer(el, done);
    ipButton(el);
    if (RM) { el.classList.add('s1', 's2', 's3', 'forge'); SFX.clang(); return; }
    const cxm = () => innerWidth / 2, cym = () => innerHeight / 2;
    const strike = (n, ms) => setTimeout(() => {
      el.classList.add(`s${n}`);
      el.classList.remove('hit'); void el.offsetWidth; el.classList.add('hit');
      burst(cxm(), cym(), 30 + n * 35, { speed: 5 + n * 2.5, lift: 1.5, size: 1.6 + n * .3 });
      SFX.clang(.7 + n * .12, .6 + n * .2);
      if (n === 3) SFX.boom(1);
      shake(250 + n * 120);
    }, ms);
    strike(1, 450);
    strike(2, 1250);
    strike(3, 2050);
    setTimeout(() => SFX.riser(1.1), 2150);
    setTimeout(() => {
      el.classList.add('forge');
      burst(cxm(), cym(), 180, { speed: 13, lift: 2, decay: .013, size: 2.6 });
      setTimeout(() => burst(cxm(), innerHeight + 10, 120, { up: true, spread: 1.4, speed: 14, gravity: .08, decay: .01, size: 2 }), 120);
      SFX.boom(.9); SFX.shatter(); SFX.roar(2.8);
      setTimeout(() => SFX.chime(), 500);
      shake(600);
    }, 3200);
    embers(el, 90, 2);
    setTimeout(() => crackle(el, 1), 3200);
  }, done));
}

// ── what's new for this browser ──────────────────────────────────────────────
let countingDown = false;

function check() {
  const at = C.launchAt();
  if (at == null || document.hidden) return;
  const now = Date.now();
  if (at > now) {
    // on the site in the last ten seconds: count it down
    const st = load();
    if (at - now <= 10000 && !(st && st.launch) && !countingDown) {
      countingDown = true;
      save({ ...(st || {}), launch: true, steps: (st && st.steps) || [] });
      countdownScreen(at, () => launchScreen());
    }
    return;
  }
  let st = load();
  const first = !st;
  st = st || { launch: false, steps: [] };
  let changed = first;
  if (!st.launch) {
    st.launch = true; changed = true;
    if (now - at < FRESH_START) { launchScreen(); }
  }
  const fresh = [];
  C.SEASON.forEach((s, i) => {
    if (!s.at || st.steps.includes(i)) return;
    const when = at + s.at * HOUR;
    if (when > now) return;
    st.steps.push(i); changed = true;
    if (now - when < FRESH_UNLOCK) fresh.push(s);
  });
  if (changed) save(st);
  if (fresh.length) unlockScreen(fresh);
}

// The intro, once per visit (a new tab or window is a new visit) - not when the launch plays instead.
function intro() {
  let seen = false;
  try { seen = sessionStorage.getItem(INTRO_KEY) === '1'; sessionStorage.setItem(INTRO_KEY, '1'); } catch { /* ignore */ }
  if (seen) return;
  const at = C.launchAt(), st = load();
  const launchDue = at != null && at <= Date.now() && !(st && st.launch) && Date.now() - at < FRESH_START;
  if (!launchDue) introScreen();
}

function preview(kind) {
  const steps = C.SEASON.filter(s => s.at);
  if (kind === 'intro') introScreen();
  else if (kind === 'start' || kind === 'launch') launchScreen(true);
  else if (kind === 'countdown') countdownScreen(Date.now() + 10500, () => launchScreen(true));
  else if (kind === 'unlock') unlockScreen(steps.filter(s => !s.glitch).slice(2, 4), true);
  else if (kind === 'glitch') unlockScreen(steps.filter(s => s.glitch), true);
  else if (kind === 'reset') {
    try { localStorage.removeItem(KEY); sessionStorage.removeItem(INTRO_KEY); } catch { /* ignore */ }
  }
}

export function initFx(ctx) {
  C = ctx;
  clicks();
  spotlight();
  addEventListener('pointerdown', wake, { once: true });
  addEventListener('keydown', wake, { once: true });
  const p = new URLSearchParams(location.search).get('fx');
  if (p) { preview(p); if (p !== 'reset') return; }
  intro();
  check();
  setInterval(check, 1000);
  document.addEventListener('visibilitychange', check);
}
