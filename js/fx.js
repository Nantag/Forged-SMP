// ─────────────────────────────────────────────────────────────────────────────
//  FORGED SMP — effects.
//  · forge sparks where you click, a glow that follows the cursor on cards,
//    sections that rise into view as you scroll;
//  · the UNLOCK screen: the first time you open the site after a season step
//    has opened (or live, if you're on the site when it does);
//  · the SEASON START screen: the first time you open it after the season has
//    started (with a 10-second countdown if you're on the site at the moment).
//
//  Previews (nothing is saved): ?fx=start  ?fx=countdown  ?fx=unlock  ?fx=glitch
//  ?fx=reset forgets what this browser has already seen.
// ─────────────────────────────────────────────────────────────────────────────

const L = (en, it) => ({ en, it });
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const KEY = 'forged-fx-s3';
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
  begun:      L('has begun', 'è iniziata'),
  begunLine:  L('Day {d} — the first hour is grace. Make your team.', 'Giorno {d} — la prima ora è tregua. Fai il tuo team.'),
  runLine:    L('Day {d} — the world is open. Get in.', 'Giorno {d} — il mondo è aperto. Entra.'),
  join:       L('How to join', 'Come entrare'),
  enter:      L('Enter the site', 'Entra nel sito'),
  copy:       L('Copy', 'Copia'),
  copied:     L('Copied', 'Copiato'),
  startsIn:   L('Season 3 starts in', 'La Stagione 3 inizia tra'),
  redacted:   L('???', '???'),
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
function overlay(cls, html) {
  const el = document.createElement('div');
  el.className = `fx-overlay ${cls}`;
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.innerHTML = html;
  document.body.appendChild(el);
  document.body.classList.add('fx-locked');
  void el.offsetWidth; // start the fade from 0 without waiting for a frame
  el.classList.add('on');
  return el;
}
function closer(el, done) {
  let closed = false;
  const close = () => {
    if (closed) return; closed = true;
    removeEventListener('keydown', key);
    el.classList.remove('on'); el.classList.add('off');
    setTimeout(() => { el.remove(); document.body.classList.remove('fx-locked'); done(); }, RM ? 0 : 420);
  };
  const key = e => { if (e.key === 'Escape' || e.key === 'Enter') close(); };
  addEventListener('keydown', key);
  el.addEventListener('click', e => { if (e.target === el || e.target.closest('[data-fx-close]')) close(); });
  el.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', close));
  return close;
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

// The UNLOCK screen: one or more season steps that just opened.
function unlockScreen(steps, preview = false) {
  enqueue(done => {
    const now = Date.now();
    const glitchy = steps.some(s => s.glitch);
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
    // sparks off each icon as it lands
    el.querySelectorAll('.fx-icon').forEach((ic, i) => setTimeout(() => {
      const r = ic.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 2, 34, { pal: glitchy && steps[i].glitch ? 'corrupt' : 'ember', speed: 5.5, lift: 1 });
    }, 700 + i * 380));
    setTimeout(() => {
      const r = el.querySelector('.fx-seal').getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 2, 60, { pal: glitchy ? 'corrupt' : 'ember', speed: 7, lift: 2 });
    }, 120);
  });
}

// The last ten seconds, when someone's on the site as it happens.
function countdownScreen(at, then) {
  enqueue(done => {
    const el = overlay('fx-count', `
      <div class="fx-count-wrap">
        <p class="fx-kicker">${C.esc(tx('startsIn'))}</p>
        <div class="fx-num" aria-live="assertive"></div>
        <div class="fx-ring" aria-hidden="true"></div>
      </div>`);
    const num = el.querySelector('.fx-num');
    let last = null;
    const tick = () => {
      const left = Math.ceil((at - Date.now()) / 1000);
      if (left <= 0) {
        el.classList.add('off');
        setTimeout(() => { el.remove(); document.body.classList.remove('fx-locked'); then(); done(); }, 200);
        return;
      }
      if (left !== last) {
        last = left;
        num.textContent = left;
        num.classList.remove('beat'); void num.offsetWidth; num.classList.add('beat');
        if (left <= 3) burst(innerWidth / 2, innerHeight / 2, 18 + (4 - left) * 14, { speed: 5, lift: 1 });
      }
      setTimeout(tick, 100);
    };
    tick();
  });
}

// The SEASON START screen.
function startScreen(preview = false) {
  enqueue(done => {
    const now = Date.now();
    const d = C.launchAt() && !preview ? dayOf(now) : 1;
    const graceLeft = C.launchAt() && !preview ? now - C.launchAt() < HOUR : true;
    const ip = C.SITE.ip;
    const el = overlay('fx-start', `
      <div class="fx-crack" aria-hidden="true"></div>
      <div class="fx-flash" aria-hidden="true"></div>
      <div class="fx-start-inner">
        <p class="fx-type" data-text="${C.esc(tx('connecting'))}"></p>
        <h1 class="fx-big" data-text="${C.esc(tx('season'))}">${C.esc(tx('season'))}</h1>
        <p class="fx-begun">${C.esc(tx('begun'))}</p>
        <p class="fx-line">${C.esc(tx(graceLeft ? 'begunLine' : 'runLine', { d }))}</p>
        ${ip ? `<button class="fx-ip" type="button" data-ip="${C.esc(ip)}"><code>${C.esc(ip)}</code><span>${C.esc(tx('copy'))}</span></button>` : ''}
        <div class="fx-actions">
          <a class="btn btn-primary" href="#/join">${C.esc(tx('join'))}</a>
          <button class="btn btn-ghost" type="button" data-fx-close>${C.esc(tx('enter'))}</button>
        </div>
      </div>`);
    closer(el, done);
    const ipBtn = el.querySelector('.fx-ip');
    ipBtn?.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(ipBtn.dataset.ip); } catch { /* shown anyway */ }
      ipBtn.querySelector('span').textContent = tx('copied');
    });
    // typing line, then the crack, the flash and the slam
    const type = el.querySelector('.fx-type');
    const line = type.dataset.text;
    if (RM) { type.textContent = line; el.classList.add('slam'); return; }
    let i = 0;
    (function t() { type.textContent = line.slice(0, ++i) + (i < line.length ? '▌' : '…'); if (i < line.length) setTimeout(t, 28); })();
    setTimeout(() => el.classList.add('crack'), 900);
    setTimeout(() => {
      el.classList.add('slam');
      const cxm = innerWidth / 2, cym = innerHeight / 2;
      burst(cxm, cym, 140, { speed: 11, lift: 2, decay: .015, size: 2.4 });
      setTimeout(() => burst(cxm, cym, 70, { speed: 7, lift: 4, up: true, spread: 2.4 }), 180);
      document.body.classList.add('fx-shake');
      setTimeout(() => document.body.classList.remove('fx-shake'), 500);
    }, 1550);
    // embers keep rising behind it
    const iv = setInterval(() => {
      if (!el.isConnected) { clearInterval(iv); return; }
      burst(Math.random() * innerWidth, innerHeight + 10, 2, { up: true, spread: .5, speed: 6, gravity: .02, decay: .006, size: 1.2, lift: 0 });
    }, 120);
  });
}

// ── what's new for this browser ──────────────────────────────────────────────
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
      countdownScreen(at, () => startScreen());
    }
    return;
  }
  let st = load();
  const first = !st;
  st = st || { launch: false, steps: [] };
  let changed = first;
  if (!st.launch) {
    st.launch = true; changed = true;
    if (now - at < FRESH_START) startScreen();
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
let countingDown = false;

function preview(kind) {
  const steps = C.SEASON.filter(s => s.at);
  if (kind === 'start') startScreen(true);
  else if (kind === 'countdown') countdownScreen(Date.now() + 10500, () => startScreen(true));
  else if (kind === 'unlock') unlockScreen(steps.filter(s => !s.glitch).slice(2, 4), true);
  else if (kind === 'glitch') unlockScreen(steps.filter(s => s.glitch), true);
  else if (kind === 'reset') { try { localStorage.removeItem(KEY); } catch { /* ignore */ } }
}

export function initFx(ctx) {
  C = ctx;
  clicks();
  spotlight();
  const p = new URLSearchParams(location.search).get('fx');
  if (p) { preview(p); if (p !== 'reset') return; }
  check();
  setInterval(check, 1000);
  document.addEventListener('visibilitychange', check);
}
