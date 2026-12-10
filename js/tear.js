// ── The tear ─────────────────────────────────────────────────────────────────
// Now and then the page rips a little. Through the rip there's a page that isn't in the menu.
// {n} in the texts is a redaction n letters long. Nothing is under it: what's cut out isn't in these files either.
import { sparks, ripSound } from './fx.js?v=20261210c';

const L = (en, it, ru) => ({ en, it, ru });
export const TEAR_PAGE = 'unlisted';
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

const TXT = {
  open:  L('A tear in the page', 'Uno strappo nella pagina', 'Разрыв в странице'),
  cut:   L('redacted', 'censurato', 'вымарано'),
  top:   L('cut page · {4} of {2} · do not put this back', 'pagina tagliata · {4} di {2} · non rimetterla a posto', 'вырезанная страница · {4} из {2} · не возвращать на место'),
  title: L('The other Forge', 'L\'altra Forgia', 'Другая Кузница'),
  code:  L('a line of unknown letters', 'una riga di lettere sconosciute', 'строка из неизвестных букв'),
  back:  L('close the tear', 'richiudi lo strappo', 'закрыть разрыв'),
};

const LINE = 'ᔑ𝙹ꖎ 𝙹⍊ᔑᔑꖎ⨅ᔑ ᒲᓭ⍊⍊|| ↸⍑⨅ ⚍ꖎᓵꖎ|| ᔑ𝙹ꖎ ᓭ⍑⨅ᔑ. ᒲ⍊ʖ|| ꖎℸ╎ꖎ||⨅ ∷⚍⍊↸ ᔑ𝙹ꖎ ↸⍑⎓.';

// [heading, paragraphs]; a paragraph that is an array is a list.
const DOC = L([
  ['What it is', [
    'This is not the Forge you craft. You can\'t build this one, and you can\'t move it. There is only one, and it was here before {3} {6}.',
    'It\'s in a round room, deep {5} the {10}. {7} {3} {12} {4}. The first time we went in we thought it was dead: no light, no sound, a black lake and a bridge across it. {8} said we should {4}. We should have {8}.',
    'It wasn\'t dead. It was asleep. Now there\'s a locked door in front of it. Someone hid the key {6} the {8} {6}, on the floor, where you\'d walk past it. Turn it, the door goes up, and the bridge lights up ahead of you. Then the rings catch fire, one after the other. Then the crust on the lake melts, so don\'t be standing on it. {9} was.',
    'The last thing to wake up is the heart. {5} {2} {11}, and you feel it in your {5}. Until it beats, the altar does nothing.',
  ]],
  ['What it does', [
    '<b>It grants a wish.</b>',
    'One wish for each person, {4}. You bring it the {6} {3}. There is only one in the world, so {5} {9} {2} {7} first. You put it on the altar, and you say what you want. Nobody hears you except the Forge.',
    'It can be almost anything. {9} asked for {3} {14}. {6} asked for {7} {4} {2} {8}, and {3} {2}. We only know of two things it will never give: {8} and {2}.',
    'Think before you speak. It takes you {2} {4} {4}. {5} {3} {9} {12}, {3} {7} {4} {8} {5}.',
  ]],
  ['What it costs', [
    'What you brought has to burn for three minutes, and you have to stay with it. For those three minutes everyone down {5} knows. They see the {6} of {4}. They hear the {5}. They come for it, and {4} {3} {5} {3} {3}.',
    [
      'If someone kills you, it\'s theirs.',
      'If you die some other way, or leave the game, it stays on the altar for {7} {4} {5}.',
      'If you walk away from it, you keep it, and you get nothing. {8} did this {5} times.',
    ],
    'If you last the three minutes, the hammer comes down out of the roof. We never saw what {5} it. {4} {6} {2}. {3} {4} {2} {4} {4}.',
  ]],
  ['What else it does', [
    'Not everyone who goes there wants something. {11} came with {1} {7} {4}, put it on the altar and said its name. Then {4} paid {3} {5}, and the hammer fell once.',
    'It wasn\'t lost and it wasn\'t {6}. It was <b>unmade</b>. {5} {5} ever {2} {7} {3}. The whole server was told what was gone. Nobody was told {3}.',
    '{4} {3} {9} {2} {5} {8}, {4} {2} {3} {11}. {2} {3} {4} {6}.',
  ]],
  ['How to get there', [
    '{3} {5} {2} {3} {6} {5} {7}. {4} {3} {8}, {5} {4} {3} {10} {2} {3} {4}. {5} {6} {3} {5}, {3} {4} {3} {7} {6}. {4} {3} {5} {4} {9}.',
    'This part was burnt out of every copy we found. Only one line is left, scratched into the stone, in the letters you see around an enchanting table.',
    'Whoever wrote it was careful. The hammer fell <b>seven</b> times, and each time every letter moved one place forward.',
    'LINE',
    'If you can read it, {5} {4} {6}. If you go, {3}\'{1} {2} {5}.',
  ]],
], [
  ['Cos\'è', [
    'Questa non è la Forgia che si crafta. Non puoi costruirla e non puoi spostarla. Ce n\'è una sola, ed era qui prima {3} {6}.',
    'È in una stanza rotonda, in fondo {5} {10}. {7} {3} {12} {4}. La prima volta che siamo entrati pensavamo fosse morta: niente luce, nessun rumore, un lago nero e un ponte per attraversarlo. {8} ha detto che dovevamo {7}. Avremmo dovuto {8}.',
    'Non era morta. Dormiva. Adesso davanti c\'è una porta chiusa a chiave. Qualcuno ha nascosto la chiave {6} {8} {6}, per terra, dove ci passi accanto senza vederla. Girala, la porta si alza, e il ponte si accende davanti a te. Poi prendono fuoco gli anelli, uno dopo l\'altro. Poi si scioglie la crosta sul lago, quindi non starci sopra. {9} c\'era.',
    'L\'ultima cosa a svegliarsi è il cuore. {5} {2} {11}, e lo senti nelle {4}. Finché non batte, l\'altare non fa niente.',
  ]],
  ['Cosa fa', [
    '<b>Esaudisce un desiderio.</b>',
    'Uno a persona, {3} {6}. Le porti l\'{4} {2} {5}. Al mondo ce n\'è uno solo, quindi prima {4} {9} {2} {7}. Lo metti sull\'altare e dici cosa vuoi. Non ti sente nessuno, a parte la Forgia.',
    'Può essere quasi qualsiasi cosa. {9} ha chiesto {3} {14}. {6} ha chiesto {7} {4} {2} {8}, {1} {3} {2}. Sappiamo solo di due cose che non darà mai: {8} e {2}.',
    'Pensaci bene prima di parlare. Ti prende {2} {6}. {5} {3} {9} {12}, {3} {7} {4} {8} {5}.',
  ]],
  ['Quanto costa', [
    'Quello che hai portato deve bruciare per tre minuti, e tu devi restare lì. In quei tre minuti lo sanno tutti, {6} {5}. Vedono la {7} di {5}. Sentono i {5}. Vengono a prenderselo, e {4} {3} {5} {3} {3}.',
    [
      'Se qualcuno ti uccide, è suo.',
      'Se muori in un altro modo, o esci dal gioco, resta sull\'altare per {3} {6} {5}.',
      'Se ti allontani, te lo tieni, e non ottieni niente. {8} l\'ha fatto {6} volte.',
    ],
    'Se resisti tre minuti, il martello scende dal soffitto. Non abbiamo mai visto chi {2} {5}. {4} {6} {2}. {3} {4} {2} {4} {4}.',
  ]],
  ['Cos\'altro fa', [
    'Non tutti quelli che ci vanno vogliono qualcosa. {11} è arrivato con {2} {7} {5}, l\'ha messo sull\'altare e ha detto il suo nome. Poi ha pagato {2} {6}, e il martello è caduto una volta sola.',
    'Non è andato perso e non è stato {6}. È stato <b>disfatto</b>. {7} {3} {5} {3} {7}. A tutto il server è stato detto cosa non c\'era più. A nessuno è stato detto {3}.',
    '{4} {3} {9} {2} {5} {8}, {4} {2} {3} {11}. {2} {3} {4} {6}.',
  ]],
  ['Come arrivarci', [
    '{3} {5} {2} {3} {6} {5} {7}. {4} {3} {8}, {5} {4} {3} {10} {2} {3} {4}. {5} {6} {3} {5}, {3} {4} {3} {7} {6}. {4} {3} {5} {4} {9}.',
    'Questa parte era bruciata in tutte le copie che abbiamo trovato. È rimasta solo una riga, incisa nella pietra, con le lettere che si vedono intorno al tavolo per incantesimi. È in inglese.',
    'Chi l\'ha scritta è stato attento. Il martello è caduto <b>sette</b> volte, e ogni volta ogni lettera è andata avanti di un posto.',
    'LINE',
    'Se riesci a leggerla, {3} {5} {6}. Se ci vai, {3} {4} {2} {4}.',
  ]],
], [
  ['Что это', [
    'Это не та Кузница, которую крафтят. Её нельзя построить и нельзя перенести. Она одна, и она была здесь ещё до {3} {6}.',
    'Она в круглом зале, глубоко {3} {10}. {7} {3} {12} {4}. Когда мы вошли впервые, мы решили, что она мертва: ни света, ни звука, чёрное озеро и мост через него. {8} говорил, что надо {6}. Надо было {8}.',
    'Она не была мертва. Она спала. Теперь перед ней запертая дверь. Кто-то спрятал ключ {6} {8} {6}, на полу, там, где пройдёшь мимо и не заметишь. Поверни его, дверь поднимется, и мост загорится перед тобой. Потом вспыхнут кольца, одно за другим. Потом расплавится корка на озере, так что не стой на ней. {9} стоял.',
    'Последним просыпается сердце. {5} {2} {11}, и ты чувствуешь его в {6}. Пока оно не бьётся, алтарь ничего не делает.',
  ]],
  ['Что она делает', [
    '<b>Она исполняет желание.</b>',
    'Одно на человека, {8}. Ты приносишь ей {4} {7}. В мире оно одно, так что сначала {5} {9} {2} {7}. Кладёшь его на алтарь и говоришь, чего хочешь. Тебя не слышит никто, кроме Кузницы.',
    'Это может быть почти что угодно. {9} попросил {3} {14}. {6} попросил {7} {4} {2} {8}, {1} {3} {2}. Мы знаем только две вещи, которых она не даст никогда: {8} и {2}.',
    'Подумай, прежде чем говорить. Она понимает {2} {8}. {5} {3} {9} {12}, {3} {7} {4} {8} {5}.',
  ]],
  ['Чего это стоит', [
    'То, что ты принёс, должно гореть три минуты, и всё это время нужно быть рядом. Эти три минуты о тебе знают все, кто {5} {5}. Они видят {5} {4}. Они слышат {5}. Они идут за ним, и {4} {3} {5} {3} {3}.',
    [
      'Если тебя убьют, оно достанется убийце.',
      'Если ты умрёшь иначе или выйдешь из игры, оно останется на алтаре для {4} {3} {5}.',
      'Если уйдёшь, оно останется у тебя, но ты ничего не получишь. {8} делал так {5} раз.',
    ],
    'Если продержишься три минуты, с потолка опустится молот. Мы так и не увидели, кто {3} {6}. {4} {6} {2}. {3} {4} {2} {4} {4}.',
  ]],
  ['Что ещё она делает', [
    'Не все приходят туда за чем-то. {11} пришёл с {7} {5}, положил вещь на алтарь и назвал её имя. Потом заплатил {4} {6}, и молот упал один раз.',
    'Вещь не потерялась и не {9}. Её <b>не стало</b>. {7} {5} {2} {5} {7}. Всему серверу сказали, что исчезло. Никому не сказали, {3}.',
    '{4} {3} {9} {2} {5} {8}, {4} {2} {3} {11}. {2} {3} {4} {6}.',
  ]],
  ['Как туда попасть', [
    '{3} {5} {2} {3} {6} {5} {7}. {4} {3} {8}, {5} {4} {3} {10} {2} {3} {4}. {5} {6} {3} {5}, {3} {4} {3} {7} {6}. {4} {3} {5} {4} {9}.',
    'Эта часть выжжена во всех копиях, которые мы нашли. Осталась одна строка, выцарапанная на камне теми буквами, что летают вокруг стола зачаровывания. Она на английском.',
    'Тот, кто её писал, был осторожен. Молот упал <b>семь</b> раз, и каждый раз каждая буква сдвигалась на одно место вперёд.',
    'LINE',
    'Если сможешь прочесть, {2} {5} {6}. Если пойдёшь, {3} {4} {2} {4}.',
  ]],
]);

// ── the page ─────────────────────────────────────────────────────────────────
export function tearPage(t) {
  const cut = t(TXT.cut);
  // a run of cuts is read out once, not bar by bar
  const bars = s => s.replace(/\{\d+\}(?:[ ,.']*\{\d+\})*/g, run =>
    `<span class="tr-sr">[${cut}]</span><span aria-hidden="true">${run.replace(/\{(\d+)\}/g, (_, n) => `<i class="tr-bar">${'█'.repeat(+n)}</i>`)}</span>`);
  const part = p => p === 'LINE' ? `<p class="tr-code" translate="no" lang="en" aria-label="${t(TXT.code)}">${LINE}</p>`
    : Array.isArray(p) ? `<ul>${p.map(x => `<li>${bars(x)}</li>`).join('')}</ul>` : `<p>${bars(p)}</p>`;
  return `
  <article class="tr-doc">
    <p class="tr-top">${bars(t(TXT.top))}</p>
    <h1>${t(TXT.title)}</h1>
    ${t(DOC).map(([h, ps], i) => `<section><h2><span>${i + 1}.</span> ${h}</h2>${ps.map(part).join('')}</section>`).join('')}
    <a class="tr-back" href="#/">${t(TXT.back)}</a>
  </article>`;
}

// ── the rip ──────────────────────────────────────────────────────────────────
// Two jagged edges around x (all in %), w wide in the middle and closed at both ends; always the same number of points,
// so one rip can be animated into another.
const N = 11;
const jag = () => Array.from({ length: N + 1 }, () => [Math.random() - .5, Math.random()]);
function rip(j, x, w, jitter, y0 = 0, y1 = 100) {
  const y = i => y0 + (y1 - y0) * i / N;
  const half = i => w * Math.sin(Math.PI * i / N) * (.55 + .45 * j[i][1]);
  const mid = i => x + j[i][0] * jitter;
  const pt = (px, py) => `${px.toFixed(2)}% ${py.toFixed(2)}%`;
  const left = j.map((_, i) => pt(mid(i) - half(i), y(i))), right = j.map((_, i) => pt(mid(i) + half(i), y(i))).reverse();
  return `polygon(${[...left, ...right].join(',')})`;
}

const BUSY = 'a, button, input, select, summary, [data-inspect], [data-copy], [tabindex="0"]';
const WORDS = 'p, li, h1, h2, h3, td, th, code, img, .topbar';
function spot(w, h) {
  const maxX = document.documentElement.clientWidth - w - 8, maxY = innerHeight - h - 16;
  for (let k = 0; k < 40; k++) {
    const x = 8 + Math.random() * (maxX - 8), y = 80 + Math.random() * Math.max(1, maxY - 80);
    const under = [[.5, .5], [.5, .05], [.5, .95], [0, .5], [1, .5], [.5, .27], [.5, .73]]
      .map(([a, b]) => document.elementFromPoint(x + a * w, y + b * h)).filter(Boolean);
    if (under.some(e => e.closest(BUSY))) continue;             // never over something to click
    if (k < 28 && under.some(e => e.closest(WORDS))) continue;  // over words only if there's nowhere else
    return [x, y];
  }
  return null;
}

let tear = null;
export function closeTear() { tear?.remove(); tear = null; }

function openTear(t) {
  const w = 46, h = 150, at = spot(w, h);
  if (!at) return false;
  closeTear();
  const el = tear = document.createElement('a');
  el.className = 'tr-tear';
  el.href = `#/${TEAR_PAGE}`;
  el.setAttribute('aria-label', t(TXT.open));
  el.style.cssText = `left:${at[0] + scrollX}px;top:${at[1] + scrollY}px;width:${w}px;height:${h}px;rotate:${(Math.random() * 36 - 18).toFixed(1)}deg`;
  el.innerHTML = '<span class="tr-in"></span>';
  document.body.appendChild(el);
  const inner = el.firstChild, j = jag();
  const shut = rip(j, 50, 1, 34), wide = rip(j, 50, 26, 34), wider = rip(j, 50, 34, 30);
  inner.style.clipPath = wide;
  if (!RM) {
    inner.animate([{ clipPath: rip(j, 50, 0, 34, 48, 52) }, { clipPath: shut, offset: .45 }, { clipPath: wide }], { duration: 1100, easing: 'cubic-bezier(.3,.9,.3,1)' });
    inner.animate([{ clipPath: wide }, { clipPath: wider }, { clipPath: wide }], { duration: 2600, delay: 1100, iterations: Infinity, easing: 'ease-in-out' });
  }
  const mid = () => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  const ember = setInterval(() => {
    if (!el.isConnected) { clearInterval(ember); return; }
    const [x, y] = mid();
    if (y > 0 && y < innerHeight) sparks(x, y + (Math.random() - .5) * 70, 1, { up: true, speed: 1.6, lift: .6, gravity: -.02, size: 1 });
  }, 420);
  // it heals after a while, but not under the pointer
  const heal = () => {
    if (!el.isConnected || el.dataset.going) return;
    if (el.matches(':hover, :focus-visible')) { setTimeout(heal, 1500); return; }
    if (RM) { el.remove(); return; }
    inner.getAnimations().forEach(a => a.cancel());
    inner.animate([{ clipPath: wide }, { clipPath: shut, offset: .6 }, { clipPath: rip(j, 50, 0, 34, 48, 52) }], { duration: 800, easing: 'ease-in', fill: 'forwards' })
      .onfinish = () => { if (!el.dataset.going) el.remove(); };
  };
  setTimeout(heal, 18000);
  el.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return; // a new tab: just the link
    e.preventDefault();
    if (el.dataset.going) return;
    el.dataset.going = '1';
    const [x, y] = mid();
    ripSound();
    if (RM) { location.hash = el.hash; return; }
    sparks(x, y, 50, { speed: 8 });
    const all = document.createElement('div');
    all.className = 'tr-all';
    document.body.appendChild(all);
    const px = x / innerWidth * 100, py = y / innerHeight * 100, k = jag(), end = rip(k, px, 260, 14, -90, 190);
    all.style.clipPath = end;
    all.animate([{ clipPath: rip(k, px, 1.2, 5, py - 12, py + 12) }, { clipPath: rip(k, px, 2.5, 8, -4, 104), offset: .4 }, { clipPath: end }],
      { duration: 950, easing: 'cubic-bezier(.6,0,.3,1)' });
    setTimeout(() => { location.hash = el.hash; all.classList.add('out'); }, 960);
    setTimeout(() => all.remove(), 2100);
  });
  return true;
}

// About one page in 17 has one. It opens 15 to 45 seconds after that page did, on whatever page is showing by then.
// Never over a screen, a menu or a hidden tab: then it waits.
const ODDS = 1 / 17;
export function initTears(t) {
  const now = new URLSearchParams(location.search).has('tear'); // ?tear: straight away, to look at it
  const blocked = () => document.hidden || document.querySelector('.fx-overlay, .inspect, .uw-void, .null-dark, .page-notfound, .tr-doc, .tr-tear')
    || document.body.classList.contains('menu-open');
  let coming = false;
  const open = () => { if (!blocked() && openTear(t)) coming = false; else setTimeout(open, now ? 1000 : 4000); };
  const page = () => {
    if (coming || location.hash === `#/${TEAR_PAGE}` || !(now || Math.random() < ODDS)) return;
    coming = true;
    setTimeout(open, now ? 1200 : 15000 + Math.random() * 30000);
  };
  addEventListener('hashchange', page);
  page();
}
