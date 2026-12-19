// ── The Extreme God Suprime Gem ──────────────────────────────────────────────
// A page that isn't in the menu, for the flashiest gem in the game and the one that does nothing at all.
// To find it: #/supreme, or type "supreme" (or "omega") anywhere on the site.
// Its texture is the resource pack's own (honoredone supreme_gem.png): 32 frames of 128 px, one a tick, blended
// into each other as the game does ("interpolate": true).
import { sparks } from './fx.js?v=20261219a';

const L = (en, it, ru) => ({ en, it, ru });
export const SUPREME_PAGE = 'supreme';
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FRAMES = 32, TICK = 50, SRC = 'img/gems/supreme.png?v=1';

const TXT = {
  kicker: L('Chromatic · one of one · given only at events', 'Cromatica · una sola · data solo agli eventi', 'Хроматический · единственный · только на ивентах'),
  lead: L('The most extreme, most godly, most supreme gem ever forged. It does absolutely nothing.',
          'La gemma più estrema, più divina, più suprema mai forgiata. Non fa assolutamente niente.',
          'Самый экстремальный, самый божественный, самый верховный самоцвет из всех. Он не делает абсолютно ничего.'),
  tryIt: L('Try it', 'Provala', 'Попробуй'),
  sneak: L('Sneak + F', 'Shift + F', 'Shift + F'),
  stats: L('Stats', 'Statistiche', 'Характеристики'),
  dmg: L('Damage', 'Danni', 'Урон'), cd: L('Cooldown', 'Ricarica', 'Перезарядка'),
  abil: L('Abilities', 'Abilità', 'Способности'), flash: L('Flashiness', 'Sbrilluccichio', 'Блеск'),
  used: L('Times pressed for nothing', 'Volte premuto per niente', 'Нажато впустую'),
  back: L('put it away', 'mettila via', 'убрать'),
  replies: [
    L('nothing.', 'niente.', 'ничего.'),
    L('still nothing.', 'ancora niente.', 'всё ещё ничего.'),
    L('it looked incredible doing it, though.', 'però era bellissima mentre lo faceva.', 'зато выглядело невероятно.'),
    L('nothing, but harder.', 'niente, ma più forte.', 'ничего, но сильнее.'),
    L('you have unlocked: nothing.', 'hai sbloccato: niente.', 'разблокировано: ничего.'),
    L('the gem appreciates your enthusiasm.', 'la gemma apprezza il tuo entusiasmo.', 'самоцвет ценит твой энтузиазм.'),
  ],
  sneakReply: L('also nothing.', 'anche niente.', 'тоже ничего.'),
};

// The item as the game shows it: a rainbow name, four rainbow lines of rarity, then the grey lore.
const NAME = '✦ Extreme God Suprime Gem ✦';
const RARITY = [
  '◆ Extreme Ultra Mega Hyper Super Duper Omega Absolute Ultimate',
  '  Transcendent Celestial Divine Primordial Eternal Infinite',
  '  Omnipotent Legendary Mythic Chromatic Godly Supreme Gem',
  '  - one of one, given only at events',
];
const LORE = [
  'It drops when its bearer dies, and no chest will hold it.',
  '',
  'While it\'s your gem (in hand, or the first on your hotbar):',
  '  Absolutely no ability.',
  '',
  'F: nothing.',
  'Sneak + F: also nothing.',
  '',
  '  It just looks incredible.',
];
const ACTION_BAR = 'It has absolutely no ability. It just looks incredible.';

// Items.rainbow(): each letter its own hue, at 55% saturation, round the whole line once.
function rainbow(text, esc) {
  const n = Math.max(1, text.length);
  return [...text].map((ch, i) => ch === ' ' ? ' ' : `<span style="color:hsl(${Math.round(i / n * 360)} 100% ${78}%)">${esc(ch)}</span>`).join('');
}

export function supremePage(t, esc) {
  const rb = s => rainbow(s, esc);
  const pre = s => s.replace(/^ +/, m => ' '.repeat(m.length));
  return `
  <article class="sg" translate="no">
    <div class="sg-rays" aria-hidden="true"></div>
    <p class="eyebrow sg-kicker sg-rgb" translate="yes">${esc(t(TXT.kicker))}</p>
    <div class="sg-stage">
      <div class="sg-halo" aria-hidden="true"></div>
      <button type="button" class="sg-gem" data-sg-gem aria-label="Extreme God Suprime Gem">
        <canvas width="128" height="128"></canvas>
      </button>
      <div class="sg-shadow" aria-hidden="true"></div>
    </div>
    <h1 class="sg-name">${rb(NAME)}</h1>
    <p class="lead sg-lead" translate="yes">${esc(t(TXT.lead))}</p>

    <div class="sg-tip" aria-label="${esc(NAME)}">
      <p class="sg-tip-name">${rb(NAME)}</p>
      ${RARITY.map(r => `<p>${rainbow(pre(r), esc)}</p>`).join('')}
      ${LORE.map(l => l ? `<p class="g">${esc(pre(l))}</p>` : '<p class="g">&nbsp;</p>').join('')}
    </div>

    <section class="sg-try">
      <h2 translate="yes">${esc(t(TXT.tryIt))}</h2>
      <div class="sg-keys">
        <button type="button" class="btn btn-primary sg-key" data-sg-key="f"><kbd>F</kbd></button>
        <button type="button" class="btn btn-ghost sg-key" data-sg-key="sf"><kbd>${esc(t(TXT.sneak))}</kbd></button>
      </div>
      <p class="sg-bar" data-sg-bar aria-live="polite">&nbsp;</p>
      <p class="sg-reply" data-sg-reply aria-live="polite" translate="yes">&nbsp;</p>
    </section>

    <section class="sg-stats" translate="yes">
      <h2>${esc(t(TXT.stats))}</h2>
      <dl>
        <div><dt>${esc(t(TXT.dmg))}</dt><dd>0</dd></div>
        <div><dt>${esc(t(TXT.cd))}</dt><dd>0 s</dd></div>
        <div><dt>${esc(t(TXT.abil))}</dt><dd>0</dd></div>
        <div class="inf"><dt>${esc(t(TXT.flash))}</dt><dd>∞</dd></div>
        <div><dt>${esc(t(TXT.used))}</dt><dd data-sg-n>0</dd></div>
      </dl>
    </section>

    <a class="sg-back" href="#/" translate="yes">${esc(t(TXT.back))}</a>
  </article>`;
}

const RAINBOW = ['#ff5f5f', '#ffb04a', '#fff36a', '#5fe36a', '#35f2e0', '#6aa8ff', '#b56cff', '#ff6fd0', '#ffffff'];

export function mountSupreme(root, t, esc) {
  if (!root) return () => {};
  let alive = true, raf = 0, presses = 0;
  const cv = root.querySelector('.sg-gem canvas'), cx = cv.getContext('2d');
  cx.imageSmoothingEnabled = false;
  const img = new Image();
  const draw = now => {
    if (!alive) return;
    const f = now / TICK, i = Math.floor(f) % FRAMES, k = f % 1;
    cx.clearRect(0, 0, 128, 128);
    cx.globalAlpha = 1;
    cx.drawImage(img, 0, i * 128, 128, 128, 0, 0, 128, 128);
    cx.globalAlpha = k;
    cx.drawImage(img, 0, ((i + 1) % FRAMES) * 128, 128, 128, 0, 0, 128, 128);
    raf = requestAnimationFrame(draw);
  };
  img.onload = () => {
    if (!alive) return;
    if (RM) cx.drawImage(img, 0, 0, 128, 128, 0, 0, 128, 128);
    else raf = requestAnimationFrame(draw);
  };
  img.src = SRC;

  const gem = root.querySelector('[data-sg-gem]');
  const burst = (el, n) => {
    const r = el.getBoundingClientRect();
    sparks(r.left + r.width / 2, r.top + r.height / 2, n, { colors: RAINBOW, speed: 7, lift: 1.5, size: 2 });
  };
  gem.addEventListener('click', () => {
    gem.classList.remove('punch'); void gem.offsetWidth; gem.classList.add('punch');
    burst(gem, 40);
  });
  setTimeout(() => alive && burst(gem, 60), 250);

  const bar = root.querySelector('[data-sg-bar]'), reply = root.querySelector('[data-sg-reply]'), count = root.querySelector('[data-sg-n]');
  let fade = 0;
  const press = sneak => {
    presses++;
    count.textContent = presses;
    bar.innerHTML = rainbow(ACTION_BAR, esc);
    const R = TXT.replies, i = presses <= R.length ? presses - 1 : Math.floor(Math.random() * R.length);
    reply.textContent = t(sneak ? TXT.sneakReply : R[i]);
    [bar, reply].forEach(el => { el.classList.remove('show'); void el.offsetWidth; el.classList.add('show'); });
    gem.classList.remove('punch'); void gem.offsetWidth; gem.classList.add('punch');
    burst(gem, sneak ? 70 : 34);
    clearTimeout(fade);
    fade = setTimeout(() => [bar, reply].forEach(el => el.classList.remove('show')), 3000);
  };
  root.querySelectorAll('[data-sg-key]').forEach(b => b.addEventListener('click', () => press(b.dataset.sgKey === 'sf')));
  const onKey = e => {
    if (e.key !== 'f' && e.key !== 'F') return;
    if (e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.('input, textarea, [contenteditable]')) return;
    e.preventDefault();
    press(e.shiftKey);
  };
  addEventListener('keydown', onKey);

  return () => { alive = false; cancelAnimationFrame(raf); clearTimeout(fade); removeEventListener('keydown', onKey); };
}

// Typing "supreme" or "omega" anywhere (not in a text box) opens it.
export function initSupreme() {
  let typed = '';
  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1 || e.target.closest?.('input, textarea, [contenteditable]')) return;
    typed = (typed + e.key.toLowerCase()).slice(-7);
    if (/(supreme|omega)$/.test(typed) && location.hash !== `#/${SUPREME_PAGE}`) { typed = ''; location.hash = `#/${SUPREME_PAGE}`; }
  });
}

// ── The meme on the Gems page ────────────────────────────────────────────────
// One visit to the Gems page in 20 (or always with ?supreme in the address) it's on the shelf and in the list like
// any other gem: its whole rarity spelled out on one badge, everything in rainbow, and it does nothing.
export const supremeRoll = () => new URLSearchParams(location.search).has('supreme') || Math.random() < 1 / 20;

const FULL_RARITY = 'Extreme Ultra Mega Hyper Super Duper Omega Absolute Ultimate Transcendent Celestial Divine Primordial '
  + 'Eternal Infinite Omnipotent Legendary Mythic Chromatic Godly Supreme Hyper-Mega-Deluxe Gold-Plated Limited-Edition '
  + 'Collector\'s Ultra-Rare Exotic Cosmic Galactic Interdimensional Quantum Prismatic Holographic Radiant Sacred '
  + 'Unobtainable One-of-One Event-Exclusive Admin-Only Certified Overpowered (Not Really) Gem';
const CARD = {
  theme: L('looking incredible', 'essere bellissima', 'выглядеть невероятно'),
  vault: L('Vault: none. Given only at events, one of one.', 'Caveau: nessuno. Data solo agli eventi, una sola.', 'Хранилище: нет. Выдаётся только на ивентах, единственный.'),
  gifts: L(['Absolutely no ability.', 'It just looks incredible.'], ['Assolutamente nessuna abilità.', 'È solo bellissima.'], ['Абсолютно никаких способностей.', 'Просто выглядит невероятно.']),
  f: L('nothing.', 'niente.', 'ничего.'),
  sf: L('also nothing.', 'anche niente.', 'тоже ничего.'),
  dmg: L('0 — not even when you throw it', '0 — nemmeno se la lanci', '0 — даже если им кинуть'),
  more: L('Look at it properly →', 'Guardala bene →', 'Рассмотреть как следует →'),
};

const sprite = size => `<span class="sg-sprite" role="img" aria-label="Extreme God Suprime Gem" style="--s:${size}px"></span>`;

export function supremeShelf(esc) {
  return `
      <div class="shelf-tier sg-rgb-box" style="--c:#ff6fd0;--n:2">
        <div class="shelf-row">
          <a class="shelf-gem" href="#/gems/gem-supreme" style="--d:0s">${sprite(64)}<span class="shelf-name sg-rgb">Extreme God Suprime</span></a>
        </div>
        <div class="shelf-label"><b class="sg-rgb">${esc(FULL_RARITY)}</b></div>
      </div>`;
}

// labels: { gifts, power1, power2, dmg } from the page, so it reads like the cards around it
export function supremeCard(t, esc, labels) {
  return `
        <article class="card weapon gem gem-card sg-card" id="gem-supreme" style="--c:#ff6fd0" translate="no">
          <div class="gem-hero">
            <a class="gem-stage" href="#/${SUPREME_PAGE}" aria-label="Extreme God Suprime Gem">${sprite(96)}</a>
            <div class="gem-id">
              <h3 class="sg-rgb">✦ Extreme God Suprime Gem ✦</h3>
              <span class="small"><span class="rarity sg-rarity"><span class="sg-rgb">${esc(FULL_RARITY)}</span></span> <span class="sg-rgb" translate="yes">· ${esc(t(CARD.theme))}</span></span>
              <p class="gem-vault sg-rgb" translate="yes">${esc(t(CARD.vault))}</p>
            </div>
          </div>
          <dl class="abilities sg-rgb-all" translate="yes">
            <div><dt>${labels.gifts}</dt><dd><ul class="ticks">${t(CARD.gifts).map(x => `<li>${esc(x)}</li>`).join('')}</ul></dd></div>
            <div><dt>${labels.power1} <kbd>F</kbd></dt><dd>${esc(t(CARD.f))}</dd></div>
            <div class="own"><dt>${labels.power2} <kbd>⇧ + F</kbd></dt><dd>${esc(t(CARD.sf))}</dd></div>
            <div class="dmg"><dt>${labels.dmg}</dt><dd>${esc(t(CARD.dmg))}</dd></div>
          </dl>
          <a class="sg-more sg-rgb" href="#/${SUPREME_PAGE}" translate="yes">${esc(t(CARD.more))}</a>
        </article>`;
}
