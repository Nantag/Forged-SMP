// The journal: a day of the season told while you scroll. Every chapter has a scene pinned behind its text, drawn in
// whole pixels on a small canvas, with the players in their own skins; the scene moves on with the text.
// Facts and chat lines come from the server's Chronicle and log. Chat stays in the language it was written in.
// The story is in the present tense on purpose: in Italian and Russian the past would need everybody's gender.
const L = (en, it, ru) => ({ en, it, ru });

const COLOR = {
  Shido93: '#ff5a52', ItsSt4rdust: '#c9a6ff', nantag: '#ff9a4a', keibongo: '#5fe08d', ukingl_isback: '#f7d04a', Aresbello10: '#7db4ff',
  TofuuqMC: '#f1e6cf', GoofyIsHere_: '#ff9ad2', Ffranci_: '#5fe0e0', DaveTheGex: '#d9a873', BatuDream: '#b7e06a', Mo0_0on: '#b9c4da',
  R3pl4yk: '#f08a63', Excavity: '#9fb2cc', LuckyFirstGold: '#ffe08a', shigan00: '#86e6c4', skubimurfi: '#e3b0f2',
};

// A beat is one stop of the text. say: chat lines; at: the mace's clock, in seconds left.
const DAY = {
  id: 1,
  title: L('Day one', 'Giorno uno', 'День первый'),
  date: L('Season 3, Saturday 12 December 2026', 'Stagione 3, sabato 12 dicembre 2026', 'Сезон 3, суббота, 12 декабря 2026'),
  lead: L('Seventeen players. Thirty-six deaths. One mace.', 'Diciassette giocatori. Trentasei morti. Una mazza.', 'Семнадцать игроков. Тридцать шесть смертей. Одна булава.'),
  chapters: [
    { id: 'grace', time: '16:30', title: L('One hour of peace', 'Un\'ora di pace', 'Час перемирия'), beats: [
      { text: L('At 16:30:24 the core above spawn ignites. For one hour, nobody can hurt anybody.',
                'Alle 16:30:24 il nucleo sopra lo spawn si accende. Per un\'ora nessuno può fare del male a nessuno.',
                'В 16:30:24 ядро над спавном загорается. Целый час никто не может ранить другого.') },
      { text: L('Four minutes and forty-seven seconds in, keibongo strikes the first diamond of the season. Less than two minutes later ItsSt4rdust falls, and the season has its first death.',
                'Dopo quattro minuti e quarantasette secondi keibongo trova il primo diamante della stagione. Meno di due minuti più tardi ItsSt4rdust cade, e la stagione ha la sua prima morte.',
                'Через четыре минуты и сорок семь секунд keibongo находит первый алмаз сезона. Не проходит и двух минут, как ItsSt4rdust падает с высоты: первая смерть сезона.') },
      { text: L('At 16:59 a creeper finds Ffranci_. This version of the world has two minutes left.',
                'Alle 16:59 un creeper trova Ffranci_. A questa versione del mondo restano due minuti.',
                'В 16:59 крипер находит Ffranci_. Этой версии мира остаётся две минуты.') },
    ] },
    { id: 'void', time: '17:01', title: L('The lost ten minutes', 'I dieci minuti perduti', 'Потерянные десять минут'), beats: [
      { text: L('17:01:06. The record stops in the middle of a second.',
                '17:01:06. La registrazione si ferma a metà di un secondo.',
                '17:01:06. Запись обрывается посреди секунды.') },
      { text: L('A minute later the server wakes up in its own past. Ten minutes are gone, and everything done in them.',
                'Un minuto dopo il server si risveglia nel proprio passato. Dieci minuti non ci sono più, e nemmeno quello che è successo.',
                'Через минуту сервер просыпается в собственном прошлом. Десяти минут больше нет, как и всего, что в них было.'),
        say: [['GoofyIsHere_', 'im like 10 min behind'], ['Ffranci_', 'but 4 diamond vanished']] },
    ] },
    { id: 'border', time: '17:30', title: L('The edge of the world', 'Il confine del mondo', 'Край мира'), beats: [
      { text: L('The peace ends. For fifty-two minutes no player kills another. The world does it for them: eleven deaths.',
                'La pace finisce. Per cinquantadue minuti nessun giocatore ne uccide un altro. Ci pensa il mondo: undici morti.',
                'Перемирие окончено. Пятьдесят две минуты никто никого не убивает. Мир справляется сам: одиннадцать смертей.') },
      { text: L('Not all of it is fair. The border is bugged, and it kills people it shouldn\'t: TofuuqMC at 17:59:48, at 18:00:14 and at 18:00:45, then GoofyIsHere_.',
                'Non tutto è giusto. Il confine è buggato e uccide chi non dovrebbe: TofuuqMC alle 17:59:48, alle 18:00:14 e alle 18:00:45, poi GoofyIsHere_.',
                'Не всё здесь честно. Граница работает с багом и убивает тех, кого не должна: TofuuqMC в 17:59:48, в 18:00:14 и в 18:00:45, потом GoofyIsHere_.'),
        say: [['TofuuqMC', 'bro my stuff'], ['GoofyIsHere_', 'vro tf r these glitches']] },
      { text: L('Someone puts a price on keibongo\'s head, and nobody admits to it. In the chat, one question gets no answer.',
                'Qualcuno mette una taglia su keibongo, e nessuno lo ammette. In chat una domanda resta senza risposta.',
                'Кто-то назначает награду за голову keibongo, и никто не признаётся. Один вопрос в чате остаётся без ответа.'),
        say: [['ItsSt4rdust', 'IS THERE GOING TO BE AN ANNOUNCEMENT FOR THE MACE?']] },
    ] },
    { id: 'mace', time: '18:17', title: L('Fifteen minutes', 'Quindici minuti', 'Пятнадцать минут'), clock: true, beats: [
      { at: 900, text: L('Shido93 and ItsSt4rdust start crafting the mace, at height 180. The whole server is told where. They have to hold the place until the clock runs out.',
                'Shido93 e ItsSt4rdust iniziano a craftare la mazza, ad altezza 180. Tutto il server sa dove. Devono tenere la posizione finché il tempo non scade.',
                'Shido93 и ItsSt4rdust начинают создавать булаву на высоте 180. Весь сервер узнаёт, где именно. Надо удержать место, пока не выйдет время.') },
      { at: 720, text: L('nantag, ukingl_isback and keibongo go to take it from them. Three against two.',
                'nantag, ukingl_isback e keibongo vanno a prendersela. Tre contro due.',
                'nantag, ukingl_isback и keibongo идут её отбирать. Трое против двоих.') },
      { at: 592, text: L('ItsSt4rdust hits ukingl_isback with an arrow from sixty blocks away. The fall does the rest.',
                'ItsSt4rdust colpisce ukingl_isback con una freccia da sessanta blocchi. Al resto pensa la caduta.',
                'ItsSt4rdust попадает в ukingl_isback стрелой с шестидесяти блоков. Остальное делает падение.') },
      { at: 453, text: L('ukingl_isback comes back. Shido93 is waiting with a diamond sword.',
                'ukingl_isback ritorna. Shido93 aspetta con una spada di diamante.',
                'ukingl_isback возвращается. Shido93 ждёт с алмазным мечом.') },
      { at: 420, text: L('nantag and ItsSt4rdust fight at the edge. More than once ItsSt4rdust is nearly dead, and every time better healing turns it around.',
                'nantag e ItsSt4rdust si battono sul bordo. Più di una volta a ItsSt4rdust manca pochissimo per morire, e ogni volta le cure migliori ribaltano lo scontro.',
                'nantag и ItsSt4rdust бьются у самого края. Не раз ItsSt4rdust на волосок от смерти, и каждый раз бой спасает лучшее лечение.') },
      { at: 389, text: L('ItsSt4rdust sends nantag over the edge.', 'ItsSt4rdust butta giù nantag.', 'ItsSt4rdust сбрасывает nantag вниз.') },
      { at: 250, text: L('All this time keibongo keeps fighting. Of the three attackers, keibongo is the one who lasts.',
                'Per tutto questo tempo keibongo continua a combattere. Dei tre che attaccano, è keibongo a resistere più di tutti.',
                'Всё это время keibongo продолжает бой. Из троих нападающих дольше всех держится именно keibongo.') },
      { at: 129, text: L('ukingl_isback goes over again. Shido93 is holding nothing but cobblestone.',
                'ukingl_isback cade di nuovo. In mano Shido93 ha solo del pietrisco.',
                'ukingl_isback снова летит вниз. В руках у Shido93 один булыжник.') },
      { at: 16, text: L('Sixteen seconds left. nantag makes the last attempt, and ItsSt4rdust ends it.',
                'Mancano sedici secondi. nantag fa l\'ultimo tentativo, e ItsSt4rdust lo ferma.',
                'Остаётся шестнадцать секунд. nantag идёт в последнюю атаку, и ItsSt4rdust её обрывает.') },
      { at: 0, text: L('The mace is finished, and neither of the two who held it has died. keibongo is still standing too. Shido93 changes that four minutes later: keibongo\'s only death of the fight.',
                'La mazza è pronta, e nessuno dei due che la difendevano è morto. Anche keibongo è ancora in piedi. Ci pensa Shido93 quattro minuti dopo: l\'unica morte di keibongo in tutto lo scontro.',
                'Булава готова, и из двоих, кто её защищал, не погиб никто. keibongo тоже ещё на ногах. Через четыре минуты Shido93 это исправляет: единственная смерть keibongo за весь бой.'),
        say: [['Shido93', 'i have the mace']] },
    ] },
    { id: 'nether', time: '18:40', title: L('Someday', 'Un giorno', 'Когда-нибудь'), beats: [
      { text: L('The Nether opened during the fight, and hardly anyone noticed. Aresbello10 is the first one through.',
                'Il Nether si è aperto durante lo scontro, e quasi nessuno ci ha fatto caso. Aresbello10 è in testa a tutti.',
                'Nether открылся прямо во время боя, и почти никто этого не заметил. Aresbello10 заходит туда раньше всех.') },
      { text: L('18:58. nantag is right behind, and the only way out is the lava.',
                '18:58. nantag è alle spalle, e l\'unica via d\'uscita è la lava.',
                '18:58. nantag уже за спиной, и единственный выход — лава.') },
      { text: L('Ten minutes later Aresbello10 comes back for nantag with an iron sword and half a suit of gold. It isn\'t enough.',
                'Dieci minuti dopo Aresbello10 torna a cercare nantag con una spada di ferro e mezza armatura d\'oro. Non basta.',
                'Через десять минут Aresbello10 возвращается за nantag с железным мечом и половиной золотой брони. Этого мало.') },
      { say: [['Aresbello10', 'but I WILL get my revenge'], ['Aresbello10', 'someday'], ['nantag', 'somehow'], ['Aresbello10', 'somewhere']] },
    ] },
  ],
  // name, hours online from 16:30 to midnight, deaths and kills of other players (minutes since 16:30)
  players: [
    ['Shido93', 6.9, [], [115.1, 120.5, 127.1, 127.2]], ['ItsSt4rdust', 7.4, [6.9, 84.5], [112.8, 116.2, 122.4]], ['nantag', 5.7, [116.2, 122.4, 122.8], [148, 158.9]],
    ['Aresbello10', 2.6, [148, 158.9], [145.1]], ['GoofyIsHere_', 5.7, [98.3, 261.8, 380.9], [259.7]], ['keibongo', 5.4, [127.1, 145.1], []],
    ['ukingl_isback', 4.4, [112.8, 115.1, 120.5, 127.2], []], ['R3pl4yk', 5.7, [64.4, 69.4, 344.8], []],
    ['TofuuqMC', 5.3, [62.2, 73.6, 89.8, 90.2, 90.8, 188.5, 195.5, 196.8, 198.2, 259.7], []], ['Excavity', 4.1, [], []], ['LuckyFirstGold', 3.3, [], []],
    ['DaveTheGex', 1.6, [], []], ['shigan00', 1.6, [], []], ['Ffranci_', 1.5, [29.1], []], ['Mo0_0on', 1.2, [], []],
    ['BatuDream', .8, [99.5, 108.6, 125.6], []], ['skubimurfi', .7, [333.3, 342.6, 344.3], []],
  ],
};
const W_ = {
  scroll: L('Scroll', 'Scorri', 'Листай'),
  count: L('The count', 'Il conto', 'Итог'),
  countLead: L('From 16:30 to midnight. Shido93 is the only fighter who never died.', 'Dalle 16:30 a mezzanotte. Tra chi ha ucciso, solo Shido93 non è mai morto.', 'С 16:30 до полуночи. Из тех, кто убивал, без единой смерти только Shido93.'),
  death: L('death', 'morte', 'смерть'), kill: L('player killed', 'giocatore ucciso', 'убийство игрока'),
  hours: L('Hours', 'Ore', 'Часы'), deaths: L('Deaths', 'Morti', 'Смерти'), kills: L('Kills', 'Uccisioni', 'Убийства'),
  end: L('Midnight. Four are still awake.', 'Mezzanotte. Quattro sono ancora svegli.', 'Полночь. Четверо ещё не спят.'),
  source: L('Taken from the server\'s own Chronicle. Chat lines are the players\' words; some lines between them are left out. Four deaths, three of TofuuqMC\'s and one of GoofyIsHere_\'s, came from the world border, most of them through a bug.', 'Tratto dal Chronicle del server. Le righe di chat sono parole dei giocatori; alcune in mezzo sono state tolte. Quattro morti, tre di TofuuqMC e una di GoofyIsHere_, sono del confine del mondo, quasi tutte per un bug.', 'По записям Chronicle самого сервера. Реплики — слова игроков, часть строк между ними опущена. Четыре смерти, три у TofuuqMC и одна у GoofyIsHere_, — от границы мира, и почти все из-за бага.'),
  ask: L('Would you like to see the journal?', 'Vuoi vedere il diario?', 'Хочешь заглянуть в хронику?'),
  askSub: L('The first day of Season 3, as it happened.', 'Il primo giorno della Stagione 3, com\'è andato davvero.', 'Первый день третьего сезона — как всё было.'),
  yes: L('Open the journal', 'Apri il diario', 'Открыть хронику'), no: L('Not now', 'Non ora', 'Не сейчас'),
  chapters: L('Chapters', 'Capitoli', 'Главы'),
};

// ── The page ─────────────────────────────────────────────────────────────────
const who = n => `<b translate="no" style="color:${COLOR[n]}">${n}</b>`;
export function journalPage(t, esc, lang) {
  const names = new RegExp(`(?<![\\w])(${Object.keys(COLOR).join('|')})(?!\\w)`, 'g');
  const rich = o => esc(t(o)).replace(names, (_, n) => who(n));
  const num = x => lang === 'en' ? String(x) : String(x).replace('.', ',');
  const beat = b => `<div class="jr-beat"${b.at != null ? ` data-at="${b.at}"` : ''}><div class="jr-txt">
      ${b.head || ''}${b.text ? `<p>${rich(b.text)}</p>` : ''}
      ${b.say ? `<ul class="jr-say" translate="no">${b.say.map(([n, s]) => `<li>${who(n)} ${esc(s)}</li>`).join('')}</ul>` : ''}</div></div>`;
  const chapter = c => `
    <section class="jr-ch" id="${c.id}" data-scene="${c.id}" aria-labelledby="jr-${c.id}">
      <div class="jr-bg" aria-hidden="true"><canvas></canvas>${c.clock ? '<div class="jr-clock"><span>15:00</span><i></i></div>' : ''}</div>
      <div class="jr-in">${c.beats.map((b, i) => beat(i ? b : { ...b, head: `<p class="jr-time">${c.time}</p><h2 id="jr-${c.id}">${esc(t(c.title))}</h2>` })).join('')}</div>
    </section>`;
  const pos = m => (m / 4.5).toFixed(2) + '%';
  return `<div class="jr">
    <section class="jr-ch jr-cover" data-scene="cover">
      <div class="jr-bg" aria-hidden="true"><canvas></canvas></div>
      <div class="jr-in"><div class="jr-title">
        <h1>${esc(t(DAY.title))}</h1>
        <p class="jr-date">${esc(t(DAY.date))}</p>
        <p class="jr-lead">${esc(t(DAY.lead))}</p>
        <button type="button" class="btn btn-ghost jr-down" data-go="${DAY.chapters[0].id}">${esc(t(W_.scroll))} ↓</button>
      </div></div>
    </section>
    ${DAY.chapters.map(chapter).join('')}
    <section class="jr-count" id="count">
      <h2>${esc(t(W_.count))}</h2>
      <p>${rich(W_.countLead)}</p>
      <p class="jr-key"><i class="d"></i>${esc(t(W_.death))} <i class="k"></i>${esc(t(W_.kill))}</p>
      <div class="jr-rows" role="table">
        <div class="jr-row jr-hrow" role="row"><span role="columnheader"></span><span class="jr-line" role="presentation"><em style="left:0">16:30</em><em style="left:33.33%">19:00</em><em style="left:66.67%">21:30</em><em style="left:100%">24:00</em></span>
          <span role="columnheader">${esc(t(W_.hours))}</span><span role="columnheader">${esc(t(W_.deaths))}</span><span role="columnheader">${esc(t(W_.kills))}</span></div>
        ${DAY.players.map(([n, h, d, k]) => `<div class="jr-row" role="row"><span class="jr-who" role="rowheader"><i class="jr-head" data-head="${n}"></i>${who(n)}</span>
          <span class="jr-line" role="presentation">${d.map(m => `<i class="d" style="left:${pos(m)}"></i>`).join('')}${k.map(m => `<i class="k" style="left:${pos(m)}"></i>`).join('')}</span>
          <span role="cell">${num(h)}</span><span role="cell">${d.length}</span><span role="cell">${k.length}</span></div>`).join('')}
      </div>
      <p class="jr-end">${esc(t(W_.end))}</p>
      <p class="muted small">${esc(t(W_.source))}</p>
    </section>
    <nav class="jr-rail" aria-label="${esc(t(W_.chapters))}">${DAY.chapters.map(c => `<button type="button" data-go="${c.id}"><span>${c.time}</span></button>`).join('')}</nav>
  </div>`;
}

// ── Drawing ──────────────────────────────────────────────────────────────────
const TAU = Math.PI * 2;
const rnd = (i, k = 1) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const mkCanvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.imageSmoothingEnabled = false; return [c, g]; };
const rgba = (hex, a) => `rgba(${[1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)).join(',')},${a})`;

const skinImg = {}, icons = {};
let sprites = new Map();
const icon = n => {
  if (!icons[n]) { icons[n] = new Image(); icons[n].onload = () => { sprites = new Map(); }; icons[n].src = `img/mc/${n}.png`; }
  return icons[n].complete && icons[n].naturalWidth ? icons[n] : null;
};
// A player in their own skin, darkened to fit the scene, with light along the edges that face it. Feet at (36, 60).
// pose: view side|front|back, a1/a2 arms, l1/l2 legs, lean (degrees), item, ia its angle; dark 0..1, rim colour, lx the light's side
function sprite(name, o) {
  const key = name + JSON.stringify(o) + (skinImg[name] ? 1 : 0);
  let s = sprites.get(key);
  if (s) return s;
  const [c, g] = mkCanvas(72, 72), img = skinImg[name], old = img && img.naturalHeight === 32;
  const view = o.view || 'side', deg = Math.PI / 180;
  const part = (u, v, w, h, x, y, ou, ov) => {
    if (!img) { g.fillStyle = v < 16 ? '#b98a6a' : COLOR[name] || '#667'; g.fillRect(x, y, w, h); return; }
    g.drawImage(img, u, v, w, h, x, y, w, h);
    if (ou != null && (v < 16 || !old)) g.drawImage(img, ou, ov, w, h, x, y, w, h);
  };
  const limb = (px, py, ang, fn) => { g.save(); g.translate(px, py); g.rotate(ang * deg); fn(); g.restore(); };
  g.translate(36, 60); g.rotate((o.lean || 0) * deg);
  if (view === 'side') {
    const arm = () => part(40, 20, 4, 12, -2, -2, 40, 36), leg = () => part(0, 20, 4, 12, -2, 0, 0, 36);
    limb(0, -22, o.a2 || 0, arm); limb(0, -12, o.l2 || 0, leg);
    part(16, 20, 4, 12, -2, -24, 16, 36);
    limb(0, -12, o.l1 || 0, leg); part(0, 8, 8, 8, -4, -32, 32, 8); limb(0, -22, o.a1 || 0, arm);
  } else {
    const f = view === 'front';
    const arm = x => part(f ? 44 : 52, 20, 4, 12, x, -2, f ? 44 : 52, 36), leg = x => part(f ? 4 : 12, 20, 4, 12, x, -12, f ? 4 : 12, 36);
    leg(-4); leg(0); part(f ? 20 : 32, 20, 8, 12, -4, -24, f ? 20 : 32, 36);
    limb(-6, -22, o.a1 || 0, () => arm(-2)); limb(6, -22, o.a2 || 0, () => arm(-2));
    part(f ? 8 : 24, 8, 8, 8, -4, -32, f ? 40 : 56, 8);
  }
  // shade, then the lit edge
  const [sh, sg] = mkCanvas(72, 72); sg.drawImage(c, 0, 0);
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.globalCompositeOperation = 'source-atop'; g.fillStyle = `rgba(6,5,10,${(o.dark ?? .62) * .72})`; g.fillRect(0, 0, 72, 72);
  if (o.rim) for (const [dx, dy, a] of [[-(o.lx ?? 1), 0, .85], [0, 1, .6]]) {
    const [r, rg] = mkCanvas(72, 72);
    rg.drawImage(sh, 0, 0); rg.globalCompositeOperation = 'source-in'; rg.fillStyle = rgba(o.rim, a); rg.fillRect(0, 0, 72, 72);
    rg.globalCompositeOperation = 'destination-out'; rg.drawImage(sh, dx, dy);
    g.drawImage(r, 0, 0);
  }
  g.globalCompositeOperation = 'source-over';
  if (o.item) {
    const a = ((o.a1 || 0) + (o.lean || 0)) * deg, l = (o.lean || 0) * deg;
    g.translate(36 + 22 * Math.sin(l) - 10 * Math.sin(a), 60 - 22 * Math.cos(l) + 10 * Math.cos(a)); g.rotate((o.ia || 0) * deg);
    if (o.item === 'bow') { g.strokeStyle = '#a8763e'; g.lineWidth = 2; g.beginPath(); g.arc(-3, 0, 9, -1.1, 1.1); g.stroke(); g.fillStyle = '#ddd'; g.fillRect(1, -8, 1, 16); }
    else { const im = icon(o.item); if (im) g.drawImage(im, -3, -13, 16, 16); }
  }
  sprites.set(key, c);
  if (sprites.size > 260) sprites = new Map([[key, c]]);
  return c;
}
function put(g, name, x, y, o = {}) {
  const { flip, rot, alpha, ...pose } = o;
  if (flip) pose.lx = -(pose.lx ?? 1); // the light stays where it is when the body turns round
  const c = sprite(name, pose);
  g.save(); g.translate(Math.round(x), Math.round(y)); if (alpha != null) g.globalAlpha = alpha;
  if (rot) { g.translate(0, -16); g.rotate(rot); g.translate(0, 16); }
  if (flip) g.scale(-1, 1);
  g.drawImage(c, -36, -60); g.restore();
}
const grad = (g, W, H, stops) => { const f = g.createLinearGradient(0, 0, 0, H); stops.forEach(([a, c]) => f.addColorStop(a, c)); g.fillStyle = f; g.fillRect(0, 0, W, H); };
const glow = (g, x, y, r, c, a = 1, sx = 1) => {
  g.save(); g.globalCompositeOperation = 'lighter'; g.translate(x, y); g.scale(sx, 1);
  const f = g.createRadialGradient(0, 0, 0, 0, 0, r); f.addColorStop(0, rgba(c, a)); f.addColorStop(.4, rgba(c, a * .35)); f.addColorStop(1, rgba(c, 0));
  g.fillStyle = f; g.fillRect(-r, -r, r * 2, r * 2); g.restore();
};
const box = (g, x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
const stars = (g, W, H, t, n = 110) => { for (let i = 0; i < n; i++) { const a = .25 + .6 * rnd(i, 3) * (.6 + .4 * Math.sin(t * (1 + rnd(i, 4)) + i)); box(g, rnd(i) * W, rnd(i, 2) * H, 1, 1, `rgba(220,225,255,${a.toFixed(2)})`); } };
// blocky hills; kept once drawn
const ridge = (S, id, o) => S.keep(id, (g, W, H) => {
  const b = o.b || 8;
  for (let x = -b; x < W + b; x += b) {
    const u = x / W * 6 + (o.seed || 0), n = Math.sin(u) * .5 + Math.sin(u * 2.3 + 1.7) * .3 + Math.sin(u * 5.1 + 4) * .2;
    const y = Math.round((o.y - n * o.amp) / (b / 2)) * (b / 2);
    box(g, x, y, b, H, o.c); if (o.top) box(g, x, y, b, 1, o.top);
  }
});
const sparksUp = (g, W, H, t, n, c, o = {}) => { for (let i = 0; i < n; i++) {
  const life = ((t * (.05 + .07 * rnd(i)) * (o.v || 1) + rnd(i, 2)) % 1), x = (rnd(i, 3) * W + Math.sin(t * .8 + i * 2) * 8 + (o.wind || 0) * life * 60 + W) % W;
  box(g, x, H * (1.02 - life * 1.05), rnd(i, 5) > .75 ? 2 : 1, rnd(i, 5) > .75 ? 2 : 1, rgba(c[i % c.length], ((1 - life) * .9).toFixed(2)));
} };
const clouds = (S, id, o) => S.keep(id, (g, W, H) => { for (let i = 0; i < o.n; i++) {
  const x = rnd(i, o.seed) * W, y = o.y + rnd(i, o.seed + 1) * o.h, w = 30 + rnd(i, o.seed + 2) * 60;
  for (const dx of [-W, 0, W]) { box(g, x + dx, y, w, 6, o.c); box(g, x + dx + 8, y - 5, w * .55, 5, o.c); box(g, x + dx, y, w, 1, o.top); box(g, x + dx + 8, y - 5, w * .55, 1, o.top); }
} });
const drift = (g, c, W, x) => { const o = Math.round(((x % W) + W) % W); g.drawImage(c, o, 0); g.drawImage(c, o - W, 0); };

// S: W, H the canvas; wide: text beside the scene, not over it; fx, gy: where the scene's middle and ground are; b: which beat, with fractions
const SCENES = {
  cover(g, S, t) {
    const { W, H, wide } = S, fx = S.fx, top = H * (wide ? .1 : .07), mh = H * (wide ? .5 : .36), mw = wide ? 34 : 28, base = H * .94, pulse = .75 + .25 * Math.sin(t * 1.6);
    grad(g, W, H, [[0, '#05050b'], [.45, '#120b18'], [.78, '#3a1718'], [1, '#6b2a14']]);
    stars(g, W, H * .6, t);
    glow(g, fx, H * .82, W * .6, '#ff7a1a', .3, 1.4);
    g.drawImage(ridge(S, 'far', { y: H * .74, amp: 26, c: '#1b1018', top: '#3a1c20', seed: 1 }), 0, 0);
    glow(g, fx, top + mh * .6, 130, '#ff6a13', .55 * pulse);
    const f = g.createLinearGradient(0, top + mh, 0, H); f.addColorStop(0, 'rgba(255,190,90,.95)'); f.addColorStop(1, 'rgba(255,120,30,.25)'); g.fillStyle = f; g.fillRect(fx - 1, top + mh, 3, H);
    glow(g, fx, top + mh + 10, 46, '#ffb04a', .6 * pulse);
    g.drawImage(S.keep('mono', k => {
      box(k, fx - mw / 2, top, mw, mh, '#0b0910'); box(k, fx - mw / 2 + 4, top - 6, mw - 8, 6, '#0b0910'); box(k, fx - mw / 2 + 4, top + mh, mw - 8, 8, '#0b0910');
      for (let i = 0; i < 70; i++) box(k, fx - mw / 2 + Math.floor(rnd(i) * mw / 4) * 4, top + Math.floor(rnd(i, 2) * mh / 4) * 4, Math.min(4, mw - Math.floor(rnd(i) * mw / 4) * 4), 4, rnd(i, 3) > .5 ? '#15111c' : '#100d16');
      box(k, fx - mw / 2, top, 1, mh, '#4a2a2a'); box(k, fx + mw / 2 - 1, top, 1, mh, '#4a2a2a'); box(k, fx - mw / 2 + 4, top + mh + 7, mw - 8, 1, '#ffb04a');
    }), 0, 0);
    let x = fx - 2; for (let i = 0; i < 16; i++) { const y = top + mh * (.1 + i * .055), nx = fx - 2 + Math.round((rnd(i, 9) - .5) * mw * .5), hot = .45 + .55 * Math.sin(t * 2.2 - i * .5) ** 2;
      box(g, Math.min(x, nx), y, Math.abs(nx - x) + 2, 2, `rgba(255,${110 + i * 5},30,${hot})`); box(g, nx, y, 2, mh * .055 + 1, `rgba(255,${130 + i * 5},50,${hot})`); x = nx; }
    g.drawImage(ridge(S, 'near', { y: H * .87, amp: 12, c: '#0d080c', top: '#5a2a1a', seed: 4 }), 0, 0);
    box(g, 0, base - 1, W, H, '#070508');
    const all = DAY.players.map(p => p[0]), step = wide ? 23 : 22, n = all.length;
    for (let i = 0; i < n; i++) { const px = fx + (i - (n - 1) / 2) * step, k = px < fx ? 1 : -1; if (px > -10 && px < W + 10) put(g, all[i], px, base + (i % 3) * 3 - 2, { view: 'back', dark: .7, rim: '#ff9a3a', lx: k }); }
    sparksUp(g, W, H, t, 60, ['#ff7a1a', '#ffb04a', '#ffd9a0']);
  },
  grace(g, S, t) {
    const { W, H, fx, gy } = S, cw = Math.min(150, W * .92), x0 = fx - cw / 2, ore = [[46, -20], [58, -36], [62, -8], [50, -50], [72, -24]];
    g.drawImage(S.keep('rock', (k, w, h) => {
      for (let y = 0; y < h; y += 8) for (let x = 0; x < w; x += 8) { const v = 46 + rnd(x + y * 7.3) * 22; box(k, x, y, 8, 8, `rgb(${v},${v + 2},${v + 9})`); if (rnd(x, y) > .6) box(k, x + 2, y + 3, 4, 2, 'rgba(0,0,0,.22)'); }
      for (let i = 0; i < 12; i++) { const a = i / 11, hh = 66 + Math.sin(a * Math.PI) * 26 + (i % 3) * 4; box(k, x0 + a * (cw - 14), gy - hh, 15, hh, '#1b1d26'); }
      ore.forEach(([x, y]) => { box(k, fx + x, gy + y, 14, 14, '#50535e'); [[2, 3], [8, 2], [5, 8], [10, 9]].forEach(([a, b]) => box(k, fx + x + a, gy + y + b, 3, 2, '#69f0e6')); });
    }), 0, 0);
    const r = 150 + Math.sin(t * 9) * 3 + Math.sin(t * 5.3) * 4, tx = fx - 44, ty = gy - 34;
    const f = g.createRadialGradient(tx + 20, ty, 8, tx + 20, ty, r); f.addColorStop(0, 'rgba(5,6,11,.1)'); f.addColorStop(.5, 'rgba(5,6,11,.62)'); f.addColorStop(1, 'rgba(5,6,11,.97)'); g.fillStyle = f; g.fillRect(0, 0, W, H);
    box(g, tx, ty, 2, 9, '#8a5a2b'); box(g, tx, ty - 3, 2, 3, '#ffe9a8'); glow(g, tx + 1, ty, 84, '#ff9a3a', .62);
    ore.forEach(([x, y], i) => glow(g, fx + x + 7, gy + y + 7, 24, '#35f2e0', .3 + .22 * Math.sin(t * 2 + i * 1.3)));
    const sw = (t * 1.5) % 1, a = sw < .6 ? -125 + sw * 30 : -107 + (sw - .6) * 170; // up slowly, down fast
    put(g, 'keibongo', fx + 24, gy, { a1: Math.round(a / 6) * 6, a2: 14, l1: -16, l2: 14, lean: 4, item: 'diamond_pickaxe', ia: Math.round(a / 6) * 6 + 100, dark: .4, rim: '#ffb35a', lx: -1 });
    if (sw > .9 || sw < .1) for (let i = 0; i < 8; i++) box(g, fx + 46 + rnd(i, Math.floor(t * 1.5)) * 14, gy - 34 + rnd(i, 5) * 20, 1, 1, '#baffff');
    for (let i = 0; i < 26; i++) box(g, (rnd(i) * W + t * 3 * rnd(i, 4)) % W, (rnd(i, 2) * H + Math.sin(t * .4 + i) * 6), 1, 1, 'rgba(255,200,140,.22)');
  },
  void(g, S, t) {
    const { W, H, fx, gy, b } = S, hz = gy - 26;
    grad(g, W, H, [[0, '#030304'], [hz / H - .12, '#0d0e11'], [hz / H, '#3a3d42'], [hz / H + .003, '#17181b'], [1, '#050506']]);
    g.strokeStyle = 'rgba(200,206,216,.22)'; g.lineWidth = 1;
    for (let i = -24; i <= 24; i++) { g.beginPath(); g.moveTo(fx + i * 9, hz); g.lineTo(fx + i * 120, H + 20); g.stroke(); }
    for (let i = 0; i < 16; i++) { const z = (i + (t * .12) % 1) / 16; box(g, 0, hz + (H - hz) * z ** 2.4, W, 1, `rgba(200,206,216,${(.05 + z * .22).toFixed(2)})`); }
    glow(g, fx, hz, W * .45, '#aab4c8', .3, 1.7);
    g.save(); g.globalAlpha = .4; g.translate(0, gy * 2); g.scale(1, -.6); g.translate(0, -gy - gy * .667); put(g, 'GoofyIsHere_', fx, gy, { view: 'back', dark: .95 }); g.restore();
    put(g, 'GoofyIsHere_', fx, gy, { view: 'back', dark: .55, rim: '#e6ecff', lx: Math.sin(t * .3) > 0 ? 1 : -1 });
    // the record breaking: at the start all the time, then now and then
    const bad = b < .5 ? .9 : (t % 5) < .35 ? .7 : 0;
    if (bad) { const q = Math.floor(t * 14); for (let i = 0; i < 9 * bad; i++) { const y = Math.floor(rnd(i, q) * H), h = 2 + Math.floor(rnd(i, q + 1) * 16), dx = Math.round((rnd(i, q + 2) - .5) * 46); g.drawImage(g.canvas, 0, y, W, h, dx, y, W, h);
      if (rnd(i, q + 3) > .6) { g.globalCompositeOperation = 'lighter'; box(g, 0, y, W, Math.min(h, 3), rnd(i, q + 4) > .5 ? 'rgba(53,242,224,.28)' : 'rgba(255,60,120,.28)'); g.globalCompositeOperation = 'source-over'; } } }
  },
  border(g, S, t) {
    const { W, H, fx, gy, b } = S, wx = fx + 22, hit = b > .5 && b < 1.7 ? Math.max(0, 1 - (t % 1.6) * 3) : 0;
    grad(g, W, H, [[0, '#03060d'], [.5, '#071522'], [gy / H, '#0d2b3a'], [1, '#04090f']]);
    stars(g, W, gy * .8, t, 90);
    box(g, 0, gy - 8, W, H, '#061722');
    for (let i = 0; i < 70; i++) box(g, (rnd(i) * W + Math.sin(t * .5 + i) * 6), gy - 6 + rnd(i, 2) ** 1.5 * (H - gy), 5 + rnd(i, 3) * 9, 1, `rgba(90,220,235,${(.1 + .22 * Math.sin(t * 1.5 + i) ** 2).toFixed(2)})`);
    const f = g.createLinearGradient(wx, 0, W + 40, 0); f.addColorStop(0, 'rgba(53,224,255,.5)'); f.addColorStop(.35, 'rgba(30,140,190,.28)'); f.addColorStop(1, 'rgba(10,60,100,.2)'); g.fillStyle = f; g.fillRect(wx, 0, W, H);
    g.save(); g.beginPath(); g.rect(wx, 0, W, H); g.clip(); g.strokeStyle = 'rgba(150,245,255,.34)'; g.lineWidth = 5;
    for (let d = -H - 30 + (t * 14) % 26; d < W - wx + 30; d += 26) { g.beginPath(); g.moveTo(wx + d, H); g.lineTo(wx + d + H, 0); g.stroke(); }
    g.restore();
    glow(g, wx, gy * .6, 120, '#35d8ff', .55); box(g, wx, 0, 2, H, '#d8fbff');
    g.drawImage(S.keep('beach', (k, w, h) => { for (let x = -8; x < wx + 12; x += 8) { const y = gy + Math.round(Math.sin(x * .05) * 1.5) * 2 + (x > wx - 12 ? 4 : 0); box(k, x, y, 8, h, '#0b1216'); box(k, x, y, 8, 1, '#2c7f8e'); } }), 0, 0);
    put(g, 'DaveTheGex', fx - 66, gy + 2, { a1: -4, dark: .72, rim: '#35d8ff' });
    put(g, 'TofuuqMC', fx - 4 - hit * 5, gy + 2, { a1: -70, a2: -50, l1: -14, l2: 12, lean: hit ? -8 : 3, dark: .5, rim: hit ? '#ff4a4a' : '#8df3ff' });
    if (hit) glow(g, fx - 4, gy - 16, 46, '#ff2a3a', hit * .7);
  },
  mace(g, S, t) {
    const { W, H, fx, b, wide } = S, y0 = Math.round(H * (wide ? .6 : .46)), done = clamp((b - 8.6) * 3), power = clamp(b / 9);
    grad(g, W, H, [[0, '#0b0714'], [.35, '#2b1030'], [.62, '#7a2430'], [.8, '#d2572c'], [1, '#ff9a4a']]);
    stars(g, W, H * .35, t, 70);
    glow(g, fx, H * .95, W * .7, '#ff8a3a', .5, 1.3);
    drift(g, clouds(S, 'c1', { n: 12, seed: 3, y: H * .74, h: 14, c: '#7c2c33', top: '#c9563a' }), W, t * 2);
    drift(g, clouds(S, 'c2', { n: 16, seed: 8, y: H * .84, h: 18, c: '#b4482f', top: '#ffb06a' }), W, t * 4);
    // the beam
    const bw = 5 + power * 9 + Math.sin(t * 6) + done * 12; g.save(); g.globalCompositeOperation = 'lighter';
    const f = g.createLinearGradient(fx - bw * 2, 0, fx + bw * 2, 0); f.addColorStop(0, 'rgba(255,180,90,0)'); f.addColorStop(.5, `rgba(255,232,180,${.5 + power * .4})`); f.addColorStop(1, 'rgba(255,180,90,0)'); g.fillStyle = f; g.fillRect(fx - bw * 2, 0, bw * 4, y0); g.restore();
    glow(g, fx, y0 - 40, 60 + power * 50 + done * 60, '#ffc266', .5 + power * .3);
    // the platform
    g.drawImage(S.keep('plat', k => { const w = 132; [[w, 0, 10], [w - 22, 10, 8], [w - 56, 18, 8], [w - 94, 26, 12]].forEach(([pw, y, h], r) => { box(k, fx - pw / 2, y0 + y, pw, h, ['#3b3540', '#2c2731', '#211d26', '#18151c'][r]); for (let x = 0; x < pw; x += 11) box(k, fx - pw / 2 + x, y0 + y, 1, h, 'rgba(0,0,0,.35)'); });
      box(k, fx - w / 2, y0, w, 1, '#ffb06a'); box(k, fx - 9, y0 - 12, 18, 12, '#241f2a'); box(k, fx - 11, y0 - 14, 22, 3, '#3b3540'); box(k, fx - 11, y0 - 14, 22, 1, '#ffd9a0'); }), 0, 0);
    const m = icon('mace'); if (m) { const k = Math.cos(t * 2), s = 26 + done * 10; g.save(); g.translate(fx, y0 - 36 + Math.sin(t * 1.8) * 2); g.scale(Math.abs(k) < .12 ? .12 : k, 1); g.rotate(-Math.PI / 4); g.globalAlpha = .35 + power * .65; g.drawImage(m, -s / 2, -s / 2, s, s); g.restore(); }
    for (let i = 0; i < 26; i++) { const a = t * 1.6 + i / 26 * TAU * 3, r = (1 - (t * .25 + i / 26) % 1) * 54; box(g, fx + Math.cos(a) * r, y0 - 36 + Math.sin(a) * r * .5, 1, 1, i % 2 ? '#ffe9b0' : '#ffa64a'); }
    // the two who hold it
    const cut = i => clamp(1 - Math.abs(b - i) * 3), swing = Math.max(cut(3), cut(7)), kick = Math.max(cut(5), cut(8));
    const duel = b > 3.75 && b < 4.75, duel2 = b > 5.6 && b < 6.5, beat = (t * 1.7) % 1, hurt = duel && beat < .3;
    put(g, 'Shido93', fx + 34, y0, { a1: duel2 ? (beat > .5 && beat < .75 ? -100 : -40) : -30 - Math.round(swing * 8) * 8, a2: 20, l1: -14, l2: 16, item: b > 6.5 && b < 7.6 ? null : 'diamond_sword', ia: Math.round(swing * 6) * 8, dark: .45, rim: '#ffcf8a', lx: -1 });
    put(g, 'ItsSt4rdust', fx - 34 + (hurt ? 3 : 0), y0, { flip: 1, a1: duel && beat > .5 && beat < .75 ? -120 : -88, a2: -70 + Math.round(kick * 4) * 5, l1: -12, l2: 14, item: b < 3.5 ? 'bow' : 'diamond_sword', dark: .45, rim: hurt ? '#ff3a3a' : '#ffcf8a', lx: 1 });
    if (hurt) glow(g, fx - 34, y0 - 18, 34, '#ff2a2a', .7 * (1 - beat / .3));
    if (duel && beat > .45) { const ap = icon('golden_apple'); if (ap) { g.globalAlpha = 1 - (beat - .45) / .55; g.drawImage(ap, fx - 41, y0 - 50 - (beat - .45) * 14, 13, 13); g.globalAlpha = 1; } }
    if (b > 1.6 && b < 2.1) { const q = (b - 1.6) / .5; box(g, fx - 48 - q * 34, y0 - 24 + q * 4, 9, 1, '#fff'); }
    // the three who try: each steps up, then goes over
    const edge = W < 260 ? 50 : 60;
    for (const [n, i, side] of [['ukingl_isback', 2, -1], ['ukingl_isback', 3, 1], ['nantag', 5, -1], ['ukingl_isback', 7, 1], ['nantag', 8, -1]]) {
      const q = (b - i + .12) / .62, early = i === 5 ? 1.35 : 0, up = clamp((q + .75 + early) * 3); // nantag is up there a while before the fall
      if (q > -.75 - early && q <= 0) put(g, n, fx + side * (edge - 2 + (1 - up) * 26), y0 - Math.sin(up * Math.PI) * 16, { flip: side > 0, a1: i === 5 && duel ? (beat < .3 ? -110 : -45) : -60, a2: 10, l1: -20, l2: 18, item: n === 'nantag' ? 'diamond_sword' : 'iron_sword', dark: .55, rim: '#ff9a5a', lx: -side });
      else if (q > 0 && q < 1.1) put(g, n, fx + side * (edge + 6 + q * 34), y0 + q * q * (H - y0 + 50), { view: 'front', a1: 130, a2: -140, rot: side * q * 3.2, dark: .5, rim: '#ffb06a', lx: -side });
    }
    if (b > .6) { const q = clamp((b - .6) * 2), ox = W < 260 ? 34 : 92, ky = H - (H - y0 - 52) * q;
      box(g, fx + ox - 10, ky, 20, 8, '#241a20'); box(g, fx + ox - 10, ky, 20, 1, '#ffb06a');
      // keibongo goes up to fight and comes back down alive
      const j = clamp((b - 5.35) * 4) * (1 - clamp((b - 6.5) * 4)), hop = Math.sin(j * Math.PI) * 22;
      put(g, 'keibongo', fx + ox + (edge - 2 - ox) * j, ky + (y0 - ky) * j - hop, { flip: 1, a1: j === 1 ? (beat < .3 ? -110 : -50) : -60, a2: -10, l1: -14, l2: 14, item: 'diamond_sword', dark: .5, rim: '#ffb06a', lx: -1 });
      if (duel2 && beat < .2) for (let k = 0; k < 7; k++) box(g, fx + 47 + rnd(k, 3) * 10 - 5, y0 - 26 + rnd(k, 4) * 12, 1, 1, '#fff3c0'); }
    drift(g, clouds(S, 'c3', { n: 12, seed: 15, y: H * .95, h: 16, c: '#3a1620', top: '#8a3030' }), W, t * 8);
    sparksUp(g, W, H, t, 30, ['#ffb04a', '#ffe0b0'], { v: 1.4 });
    if (done) { const fl = clamp(1 - (b - 8.75) * 5) * clamp((b - 8.6) * 8); if (fl > 0) box(g, 0, 0, W, H, `rgba(255,236,200,${(fl * .7).toFixed(2)})`); }
  },
  nether(g, S, t) {
    const { W, H, fx, gy, b } = S, ly = gy + 18;
    grad(g, W, H, [[0, '#0c0204'], [.5, '#2c060a'], [.85, '#6a1408'], [1, '#8a2208']]);
    glow(g, fx, ly, W * .7, '#ff4a10', .5, 1.4);
    g.drawImage(ridge(S, 'back', { y: H * .46, amp: 30, c: '#1d0508', top: '#4a1210', seed: 7 }), 0, 0);
    for (const [x, w] of [[fx - 120, 12], [fx + 78, 16], [fx + 150, 8]]) { const f = g.createLinearGradient(x, 0, x + w, 0); f.addColorStop(0, '#b8300a'); f.addColorStop(.5, '#ffb03a'); f.addColorStop(1, '#b8300a'); g.fillStyle = f; g.fillRect(x, 0, w, ly + 6); for (let i = 0; i < 12; i++) box(g, x + rnd(i) * (w - 3), (rnd(i, 2) * H + t * 40) % ly, 3, 10, 'rgba(255,236,160,.55)'); glow(g, x + w / 2, ly, 60, '#ff7a1a', .5); }
    g.drawImage(S.keep('roof', (k, w) => { for (let x = 0; x < w; x += 8) { const h = 14 + Math.abs(Math.sin(x * .035)) * 22 + rnd(x) * 18; box(k, x, 0, 8, h, '#120305'); box(k, x, h - 1, 8, 1, '#5a1810'); } }), 0, 0);
    box(g, 0, ly, W, H, '#c23a08'); for (let i = 0; i < 90; i++) { const d = rnd(i, 2); box(g, (rnd(i) * W * 1.2 + t * (4 + d * 10)) % (W * 1.2) - 20, ly + 1 + d * d * (H - ly), 6 + d * 18, 1 + d * 2, ['rgba(255,180,60,.8)', 'rgba(255,120,30,.8)', 'rgba(110,20,6,.7)'][i % 3]); }
    const drown = clamp((b - .7) * 1.2), back = clamp((b - 1.7) * 3), ax = fx + 46;
    if (back < 1) { g.save(); g.beginPath(); g.rect(0, 0, W, b < .6 ? H : ly + 3); g.clip(); put(g, 'Aresbello10', b < .6 ? fx - 16 + b * 50 : ax, (b < .6 ? gy : ly + 4) + drown * 22, { a1: b < .6 ? -10 : -150, a2: b < .6 ? 20 : -130, l1: -20, l2: 20, dark: .5, rim: '#ff9a3a', alpha: 1 - back }); g.restore(); if (b > .6) glow(g, ax, ly, 40, '#ffb03a', .6); }
    g.drawImage(S.keep('cliff', k => { for (let x = -140; x < 20; x += 8) { const y = gy + (x > 4 ? 6 : 0) + Math.round(rnd(x) * 1) * 2; box(k, fx + x, y, 8, 200, '#1c0608'); box(k, fx + x, y, 8, 1, '#ff7a2a'); for (let j = 0; j < 5; j++) box(k, fx + x + 2, y + 8 + j * 12 + rnd(x, j) * 6, 4, 3, '#2c0a0c'); } }), 0, 0);
    if (b > .35) put(g, 'nantag', fx - 34 - (1 - clamp((b - .35) * 4)) * 60, gy + 1, { a1: -50, a2: 16, l1: -12, l2: 14, item: 'starsteel_sword', ia: -10, dark: .5, rim: '#ff8a3a', flip: back > 0 });
    if (back > 0) put(g, 'Aresbello10', fx - 92, gy + 1, { a1: -70, a2: 10, l1: -18, l2: 16, item: 'iron_sword', ia: 10, dark: .55, rim: '#ff8a3a', alpha: back });
    sparksUp(g, W, H, t, 80, ['#ff7a1a', '#ffb04a', '#ff4a1a'], { v: 1.2, wind: 1 });
  },
};

// ── Running it ───────────────────────────────────────────────────────────────
export function mountJournal(root, { loadSkin, reduceMotion }) {
  seen();
  const chs = [...root.querySelectorAll('.jr-ch')].map(el => ({ el, cv: el.querySelector('canvas'), draw: SCENES[el.dataset.scene], beats: [...el.querySelectorAll('.jr-beat')], clock: el.querySelector('.jr-clock') }));
  const rail = root.querySelector('.jr-rail'), dots = [...rail.children];
  let live = true, last = 0, dirty = true;
  const size = ch => {
    const bg = ch.cv.parentNode, w = bg.clientWidth, h = bg.clientHeight, px = w >= 1800 ? 5 : w >= 1200 ? 4 : w < 700 ? 2.6 : 3, W = Math.ceil(w / px), H = Math.ceil(h / px);
    if (ch.S && ch.S.W === W && ch.S.H === H) return;
    ch.cv.width = W; ch.cv.height = H;
    const wide = w >= 900, kept = {};
    ch.S = { W, H, wide, fx: Math.round(W * (wide ? .69 : .5)), gy: Math.round(H * (wide ? .74 : .56)), b: 0,
      keep: (id, fn) => kept[id] ??= (() => { const [c, g] = mkCanvas(W, H); fn(g, W, H); return c; })() };
    ch.g = ch.cv.getContext('2d'); ch.g.imageSmoothingEnabled = false;
  };
  const frame = now => {
    if (!live) return;
    requestAnimationFrame(frame);
    if (document.hidden || now - last < 32 || (reduceMotion && !dirty)) return;
    last = now; dirty = false;
    const t = reduceMotion ? 7.3 : now / 1000, vh = innerHeight;
    let on = -1;
    chs.forEach((ch, i) => {
      const r = ch.el.getBoundingClientRect();
      if (r.top < vh * .5 && r.bottom > vh * .5) on = i - 1;
      if (r.bottom < 0 || r.top > vh) return;
      size(ch);
      if (ch.beats.length) { // which beat is in the middle, with fractions
        const mid = ch.beats.map(x => { const q = x.getBoundingClientRect(); return q.top + q.height / 2; }), y = vh * .56;
        let k = 0; while (k < mid.length - 1 && mid[k + 1] < y) k++;
        ch.S.b = y <= mid[0] ? Math.max(0, 0) : k === mid.length - 1 ? k : k + (y - mid[k]) / (mid[k + 1] - mid[k]);
        if (ch.clock) {
          const at = ch.beats.map(x => +x.dataset.at), f = ch.S.b % 1, s = Math.round(at[k] + (f ? (at[k + 1] - at[k]) * f : 0));
          ch.clock.firstChild.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
          ch.clock.style.setProperty('--left', s / 900); ch.clock.classList.toggle('low', s <= 60);
        }
      }
      ch.draw(ch.g, ch.S, t);
    });
    rail.classList.toggle('on', on >= 0);
    dots.forEach((d, i) => d.classList.toggle('on', i === on));
  };
  const mark = () => { dirty = true; };
  addEventListener('scroll', mark, { passive: true }); addEventListener('resize', mark);
  root.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) document.getElementById(b.dataset.go)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' }); });
  const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('in', e.isIntersecting)), { rootMargin: innerWidth < 900 ? '-48% 0px -5% 0px' : '-22% 0px -22% 0px' });
  root.querySelectorAll('.jr-txt').forEach(x => io.observe(x));
  ['mace', 'golden_apple', 'diamond_sword', 'iron_sword', 'starsteel_sword', 'diamond_pickaxe'].forEach(icon);
  DAY.players.forEach(async ([n]) => {
    const skin = await loadSkin(n);
    if (!skin || !live) return;
    const head = root.querySelector(`[data-head="${n}"]`), h = skin.legacy ? 24 : 56;
    head.style.cssText = `background-image:url("${skin.url}"),url("${skin.url}");background-size:800% ${skin.legacy ? 400 : 800}%;background-position:${4000 / 56}% ${800 / h}%,${800 / 56}% ${800 / h}%`;
    if (skinImg[n]) return;
    const img = new Image(); img.crossOrigin = 'anonymous'; img.src = skin.url;
    try { await img.decode(); skinImg[n] = img; sprites = new Map(); dirty = true; } catch { /* stays a plain figure */ }
  });
  requestAnimationFrame(frame);
  return () => { live = false; io.disconnect(); removeEventListener('scroll', mark); removeEventListener('resize', mark); };
}

// ── "Would you like to see the journal?" ─────────────────────────────────────
// Once per day of the journal: whoever answered, or has already opened it, isn't asked again.
const KEY = 'forged-journal';
const seen = () => { try { localStorage.setItem(KEY, DAY.id); } catch { /* storage blocked */ } };
let askEl = null;
export function closeAsk() { if (askEl) { const el = askEl; askEl = null; el.classList.remove('in'); setTimeout(() => el.remove(), 350); } }
export function askJournal(t, esc) {
  let had = 0; try { had = +localStorage.getItem(KEY) || 0; } catch { return; /* it would ask on every visit */ }
  if (had >= DAY.id || askEl) return;
  // after the welcome, and not over the phone's menu
  if (document.querySelector('.fx-overlay') || document.body.classList.contains('menu-open')) { setTimeout(() => { if (!/^#\/journal/.test(location.hash)) askJournal(t, esc); }, 1500); return; }
  const el = askEl = document.createElement('aside');
  el.className = 'jr-ask'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-labelledby', 'jr-ask-t');
  el.innerHTML = `<canvas width="140" height="62" aria-hidden="true"></canvas><div>
    <h2 id="jr-ask-t">${esc(t(W_.ask))}</h2><p>${esc(t(W_.askSub))}</p>
    <div class="jr-ask-b"><a class="btn btn-primary btn-sm" href="#/journal">${esc(t(W_.yes))}</a><button type="button" class="btn btn-ghost btn-sm">${esc(t(W_.no))}</button></div></div>`;
  document.body.appendChild(el);
  // its picture: the core over spawn
  const kept = {}, g = el.querySelector('canvas').getContext('2d'); g.imageSmoothingEnabled = false;
  const S = { W: 140, H: 62, wide: true, fx: 70, gy: 46, b: 0, keep: (id, fn) => kept[id] ??= (() => { const [c, k] = mkCanvas(140, 62); fn(k, 140, 62); return c; })() };
  let last = 0; const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tick = now => { if (!el.isConnected) return; if (now - last > 60) { last = now; askScene(g, S, now / 1000); } if (!still) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
  el.querySelector('button').addEventListener('click', () => { seen(); closeAsk(); });
  el.addEventListener('keydown', e => { if (e.key === 'Escape') { seen(); closeAsk(); } });
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('in')));
}
function askScene(g, S, t) {
  const { W, H, fx } = S, p = .75 + .25 * Math.sin(t * 1.6);
  grad(g, W, H, [[0, '#07060d'], [.6, '#2a1218'], [1, '#7a3014']]); stars(g, W, 34, t, 30);
  glow(g, fx, 30, 60, '#ff6a13', .6 * p);
  box(g, fx - 6, 5, 12, 33, '#0b0910'); box(g, fx - 4, 3, 8, 37, '#0b0910'); box(g, fx - 1, 40, 2, 22, '#ffc266');
  [[0, 9], [1, 13], [-1, 17], [-2, 21], [0, 25], [1, 29]].forEach(([x, y], i) => box(g, fx + x, y, 1, 4, `rgba(255,${130 + i * 12},50,${(.5 + .5 * Math.sin(t * 2 - i * .6) ** 2).toFixed(2)})`));
  g.drawImage(ridge(S, 'r', { y: 51, amp: 5, b: 4, c: '#0a070a', top: '#6a3018', seed: 3 }), 0, 0);
  for (let i = 0; i < 9; i++) { const x = 16 + i * 13.5; box(g, x, 47 + i % 2, 3, 3, '#050407'); box(g, x - 1, 50 + i % 2, 5, 6, '#050407'); box(g, x - 1, 50 + i % 2, 5, 1, '#8a4420'); }
  sparksUp(g, W, H, t, 14, ['#ff7a1a', '#ffb04a']);
}
