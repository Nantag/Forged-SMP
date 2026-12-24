// ─────────────────────────────────────────────────────────────────────────────
//  FORGED SMP — every game fact on the site lives in this file.
//  Numbers come from the server config / the Discord #server-guide.
//  Tunable values can change: update them here and bump SITE.updated.
//  Every text is { en, it }.
// ─────────────────────────────────────────────────────────────────────────────

const L = (en, it, ru) => ({ en, it, ru });

export const SITE = {
  name:     'Forged SMP',
  discord:  'https://discord.gg/TE95wjjEhD',
  ip:       '212.100.172.180:19016',   // server address (empty = "ask on Discord")
  // Who has each gem and the other one-of-a-kind items: a file the server's WeaponTracker plugin keeps up to date
  // (empty = hide it). Never where they are.
  itemStatus: 'https://raw.githubusercontent.com/Nantag/forged-smp-data/main/items.json',
  version:  'Java Edition 26.2',
  season:   3,
  // When Season 3 starts (empty = not announced yet: the site says "starting soon").
  launch:   '2026-12-12T16:30:00+01:00',
  // Hours every step still to come was put back with /season shift (12 Dec: about +6, the first gem vaults at 10:30 on
  // Sunday; 16 Dec: -4.5, so all the rest land at 18:00 Italian time - delay 1.5). Only used while the server doesn't publish its
  // own clock (items.json), which already has it.
  delay:    1.5,
  updated:  '2026-12-19',
};

// ── News (newest first) ─────────────────────────────────────────────────────
export const NEWS = [
  {
    date: '2026-12-17',
    title: L('The final battle: Saturday 2 January', 'La battaglia finale: sabato 2 gennaio', 'Финальная битва: суббота, 2 января'),
    body: L(
      'Season 3 goes on through Christmas. It ends on <b>Saturday 2 January at 18:00</b> (Italian time, CET) with one last battle, everyone on the server together. Set aside the evening. It\'s on the <a href="#/rules/events">rules page</a>.',
      'La Stagione 3 continua per tutte le feste di Natale. Finisce <b>sabato 2 gennaio alle 18:00</b> (ora italiana) con un\'ultima battaglia, tutto il server insieme. Tenetevi libera la serata. La trovate nel <a href="#/rules">calendario</a>.',
      'Сезон 3 продолжится и на Рождество. Он закончится <b>в субботу, 2 января, в 18:00</b> по итальянскому времени (CET, 20:00 по Москве) последней битвой — весь сервер вместе. Освободите вечер. Дата есть в <a href="#/rules">графике сезона</a>.'),
  },
  {
    date: '2026-12-11',
    title: L('Season 3 starts Saturday at 16:30', 'La Stagione 3 parte sabato alle 16:30', 'Сезон 3 стартует в субботу в 16:30'),
    body: L(
      'Season 3 starts on <b>Saturday 12 December at 16:30</b> (Italian time, CET). Join a little early: everyone waits together at spawn, and it begins for all of us at once. Then the <a href="#/rules">timeline</a> starts with one hour of grace.',
      'La Stagione 3 parte <b>sabato 12 dicembre alle 16:30</b> (ora italiana). Entrate un po\' prima: si aspetta tutti insieme allo spawn, e si parte tutti nello stesso momento. Poi parte il <a href="#/rules">calendario</a>, con un\'ora di grazia.',
      'Сезон 3 стартует <b>в субботу, 12 декабря, в 16:30</b> по итальянскому времени (CET, 18:30 по Москве). Заходите чуть заранее: все ждут вместе на спавне, и сезон начнётся для всех одновременно. Затем начнётся <a href="#/rules">график сезона</a> — с часа перемирия.'),
  },
  {
    date: '2026-12-07',
    title: L('Season 3 opens up sooner', 'La Stagione 3 si sblocca prima', 'Сезон 3 раскроется раньше'),
    body: L(
      'The <a href="#/rules">timeline</a> is shorter, so there\'s time to use everything: the first gem vaults open after <b>12 hours</b>, the Forge after <b>3 days</b>, red rifts and the Legendary vaults after <b>4</b>, the Cold Forge after <b>6</b>, the Mythic vaults after <b>7</b>. And the <a href="#/gems">Anchor Gem</a> has a new Shift+F: <b>Drop Anchor</b>. A huge ghost anchor falls where you look and chains down everyone it hits; press again and it drags them to you.',
      'Il <a href="#/rules">calendario</a> è più corto, così c\'è il tempo di usare tutto: i primi caveau delle gemme si aprono dopo <b>12 ore</b>, la Forgia dopo <b>3 giorni</b>, le rift rosse e i caveau Leggendari dopo <b>4</b>, la Forgia Fredda dopo <b>6</b>, i caveau Mitici dopo <b>7</b>. E l\'<a href="#/gems">Anchor Gem</a> ha un nuovo Shift+F: <b>Drop Anchor</b>. Un\'enorme àncora fantasma cade dove guardi e incatena chiunque colpisca; premi di nuovo e li trascina da te.',
      '<a href="#/rules">График сезона</a> стал короче, чтобы хватило времени воспользоваться всем: первые хранилища самоцветов открываются через <b>12 часов</b>, Кузница — через <b>3 дня</b>, красные рифты и легендарные хранилища — через <b>4</b>, Холодная кузница — через <b>6</b>, мифические хранилища — через <b>7</b>. А у <a href="#/gems">Anchor Gem</a> новый приём на Shift+F: <b>Drop Anchor</b>. Огромный призрачный якорь падает туда, куда ты смотришь, и приковывает всех, кого заденет; нажми ещё раз — и он притащит их к тебе.'),
  },
  {
    date: '2026-12-05',
    title: L('Smarter bosses', 'Boss più furbi', 'Боссы стали умнее'),
    body: L(
      'The combat AI behind the <a href="#/bosses">rift bosses and the gem guardians</a> has been rebuilt from the ground up. They read your combos and break out of them, throw their pearls exactly where they want to land, lead their shots, get the shield up faster and see a mace dive coming. Same rules as you — they just play better.',
      'L\'IA di combattimento dietro i <a href="#/bosses">boss della Rift e i guardiani delle gemme</a> è stata rifatta da zero. Leggono le tue combo e ne escono, lanciano perle che arrivano esattamente dove vogliono, anticipano i tiri, alzano lo scudo più in fretta e vedono arrivare un colpo di mazza dall\'alto. Le regole sono le stesse che valgono per te — solo che giocano meglio.',
      'Боевой ИИ <a href="#/bosses">боссов рифтов и стражей самоцветов</a> переписан с нуля. Они читают твои комбо и выходят из них, бросают эндер-жемчуг точно туда, куда нужно, стреляют на упреждение, быстрее поднимают щит и замечают, когда на них пикируют с булавой. Правила у них те же, что и у тебя, — просто играют они лучше.'),
  },
  {
    date: '2026-11-11',
    title: L('Season 3, slimmed down', 'Stagione 3, alleggerita', 'Сезон 3: ничего лишнего'),
    body: L(
      'Fewer systems, done better. No calamity nights this season, and the Stone and Verdant gems are gone. The world is <b>2,500 blocks</b> from the centre in every direction, and the season opens up over two weeks instead of one: something new every few days.',
      'Meno sistemi, fatti meglio. Niente notti di calamità in questa stagione, e le gemme Stone e Verdant non ci sono più. Il mondo arriva a <b>2.500 blocchi</b> dal centro in ogni direzione, e la stagione si sblocca nell\'arco di due settimane invece di una: qualcosa di nuovo ogni qualche giorno.',
      'Меньше систем, но сделанных лучше. В этом сезоне нет ночей бедствий, а самоцветы Stone и Verdant убраны. Мир простирается на <b>2500 блоков</b> от центра в каждую сторону, а сезон раскрывается не за одну неделю, а за две: что-то новое каждые несколько дней.'),
  },
  {
    date: '2026-10-24',
    title: L('Season 3', 'Stagione 3', 'Сезон 3'),
    body: L(
      'A new world, and it opens up a piece at a time: one hour of grace, then PvP and the Rift, then the Nether and the border out to its full size. Races and race weapons are gone — <a href="#/gems">twelve gems</a> took their place, one of each, won in the Rift\'s gem vaults. The <a href="#/forge">Forge</a> is a block you craft now, with a Cold Forge and runes later on. New <a href="#/items">Starsteel and Riftborn gear, reworked relics and new potions</a>, and rule 8 for everything one of a kind.',
      'Un mondo nuovo, che si apre un pezzo alla volta: un\'ora di tregua, poi PvP e Rift, poi il Nether e il confine che si allarga del tutto. Le razze e le armi di razza non ci sono più — al loro posto <a href="#/gems">dodici gemme</a>, una per tipo, da conquistare nei caveau delle gemme della Rift. La <a href="#/forge">Forgia</a> ora è un blocco che si crafta, con la Forgia Fredda e le rune più avanti. Nuovo <a href="#/items">equipaggiamento Starsteel e Riftborn, reliquie riviste e nuove pozioni</a>, e la regola 8 per tutto ciò che è unico.',
      'Новый мир, который открывается по частям: час перемирия, затем PvP и Rift, затем Незер и граница на полную ширину. Расы и расовое оружие убраны — их место заняли <a href="#/gems">двенадцать самоцветов</a>, каждый в единственном экземпляре; их добывают в хранилищах самоцветов в Rift. <a href="#/forge">Кузница</a> теперь — блок, который нужно скрафтить, а позже появятся Холодная кузница и руны. Новое <a href="#/items">снаряжение Starsteel и Riftborn, переработанные реликвии и новые зелья</a>, а также правило 8 для всего уникального.'),
  },
];

// ── Pillars (home / about) ──────────────────────────────────────────────────
export const PILLARS = [
  { icon: '🗓️', page: 'rules', title: L('Something new every few days', 'Sempre qualcosa di nuovo', 'Сезон, который раскрывается постепенно'),
    text: L('One hour of grace, then something new every few days: PvP and the Rift, the Nether, the Forge and Starsteel, red rifts, the gem vaults tier by tier.',
            'Un\'ora di tregua, poi qualcosa di nuovo ogni qualche giorno: PvP e Rift, il Nether, la Forgia e lo Starsteel, le rift rosse, i caveau delle gemme, una rarità alla volta.',
            'Час перемирия, а потом что-то новое каждые несколько дней: PvP и Rift, Незер, Кузница и Starsteel, красные рифты, хранилища самоцветов — уровень за уровнем.') },
  { icon: '💎', page: 'gems', title: L('Gems', 'Gemme', 'Самоцветы'),
    text: L('Twelve gems, and only one of each exists. Win them in the Rift\'s gem vaults — and keep them.',
            'Dodici gemme, e ne esiste una sola per tipo. Conquistale nei caveau delle gemme della Rift, e tienitele strette.',
            'Двенадцать самоцветов, и каждый существует в единственном экземпляре. Добудь их в хранилищах самоцветов в Rift — и удержи.') },
  { icon: '🕳️', page: 'rift', title: L('The Rift', 'La Rift', 'Rift'),
    text: L('Rare portals to dungeons for up to 4 players, different every time. Red rifts drag you in.',
            'Portali rari verso dungeon per gruppi fino a 4 giocatori, diversi ogni volta. Le rift rosse ti trascinano dentro.',
            'Редкие порталы в отдельные данжи для групп до 4 игроков; каждый данж генерируется заново. Красные рифты затягивают тебя сами.') },
  { icon: '🔨', page: 'forge', title: L('The Forge', 'La Forgia', 'Кузница'),
    text: L('Craft a Forge, place it, and hammer your gear on it in a timing minigame. Do well for a permanent buff; do badly and the piece is ruined.',
            'Crafta una Forgia, piazzala e martellaci sopra il tuo equipaggiamento in un minigioco di tempismo: se va bene ottieni un potenziamento permanente, se va male il pezzo si rovina.',
            'Скрафти Кузницу, поставь её и куй на ней своё снаряжение в мини-игре на тайминг — ради постоянного усиления. Или испорти его.') },
  { icon: '⛓️', page: 'items', title: L('Netherite is rare', 'La netherite è rara', 'Незерита мало'),
    text: L('There\'s very little netherite, on purpose. To get stronger, go for Starsteel and the one-of-a-kind Riftborn gear.',
            'Ce n\'è pochissima, apposta. Per diventare più forti ci sono lo Starsteel e i pezzi unici Riftborn.',
            'Незерита очень мало, и это намеренно: путь наверх — это Starsteel и уникальное снаряжение Riftborn.') },
  { icon: '⚔️', page: 'pvp', title: L('PvP with rules', 'PvP, ma con regole', 'PvP по правилам'),
    text: L('Teams, bounties paid in real items and a daily Tracking Hour when nobody can hide.',
            'Team, taglie pagate in oggetti veri e una Tracking Hour giornaliera in cui nessuno può nascondersi.',
            'Команды, награды за голову из настоящих предметов и ежедневный Tracking Hour, когда никому не спрятаться.') },
  { icon: '🤖', page: 'bosses', title: L('Bosses with real AI', 'Boss con una vera IA', 'Боссы с настоящим ИИ'),
    text: L('The rift bosses and the gem guardians fight like real players, and each guardian uses the gem it guards.',
            'I boss delle rift e i guardiani delle gemme combattono come veri giocatori, e ogni guardiano usa la gemma che custodisce.',
            'Боссы рифтов и стражи самоцветов сражаются как настоящие игроки, и каждый страж использует самоцвет, который охраняет.') },
];

// ── The season, step by step (Season plugin) ─────────────────────────────────
// ids: the Season plugin's unlocks behind the step (its config.yml), matched against the live clock the server
// publishes (items.json's `season`); the ??? one goes out as '???'.
// at: hours after the start. Each step arrives with a title and a toast, and the in-game Guide fills in.
export const SEASON = [
  { at: 0, ids: [], tex: 'feather', icon: '🕊️', name: L('Grace', 'Tregua', 'Перемирие'),
    text: L('The first hour: nobody can hurt anybody and nobody gets hungry. The world is 2,000 blocks across. Make your team.',
            'La prima ora: nessuno può ferire nessuno e non viene fame. Il mondo è largo 2.000 blocchi. Crea il tuo team.',
            'Первый час: никто не может никого ранить и никто не голодает. Мир — 2000 блоков в поперечнике. Собери команду.') },
  { at: 1, ids: ['grace-end'], tex: 'diamond_sword', icon: '⚔️', name: L('PvP & the Rift', 'PvP e Rift', 'PvP и Rift'),
    text: L('Grace ends: PvP is on, bounties open, and now and then a rift portal tears open.',
            'Finisce la tregua: PvP attivo, si possono mettere le taglie, e ogni tanto si apre un portale della Rift.',
            'Перемирие заканчивается: PvP включено, открываются награды за голову, и время от времени разверзается портал рифта.') },
  { at: 2, ids: ['nether', 'relics', 'starsteel'], tex: 'netherrack', icon: '🔥', name: L('The Nether · the full world · Relics · Starsteel', 'Il Nether · il mondo intero · Reliquie · Starsteel', 'Незер · весь мир · Реликвии · Starsteel'),
    text: L('Nether portals work, and the border moves out to 2,500 blocks each way (5,000 across) for the rest of the season. Traps and wifi tools can be crafted, and Starsteel ingots made from Starsteel Ore.',
            'I portali del Nether funzionano, e il confine si allarga a 2.500 blocchi in ogni direzione (5.000 da un capo all\'altro) per il resto della stagione. Trappole e strumenti wifi si possono craftare, e i lingotti di Starsteel si fanno dal minerale di Starsteel.',
            'Порталы в Незер работают, а граница до конца сезона расходится до 2500 блоков в каждую сторону (5000 в поперечнике). Можно крафтить ловушки и wifi-инструменты, а из руды Starsteel — слитки Starsteel.') },
  // due a day in; switched on by hand on the first evening
  { at: 3, ids: ['tracking', 'alchemy'], tex: 'brewing_stand', icon: '⚗️', name: L('Tracking Hour · Alchemy', 'Tracking Hour · Alchimia', 'Tracking Hour · Алхимия'),
    text: L('The daily Tracking Hour is on, and the new potions can be brewed.',
            'La Tracking Hour giornaliera è attiva, e si possono distillare le nuove pozioni.',
            'Ежедневный Tracking Hour включён, и можно варить новые зелья.') },
  { at: 12, ids: ['gem-vaults-rare'], tex: 'trial_key', icon: '🔷', name: L('The first gem vaults', 'I primi caveau', 'Первые хранилища'),
    text: L('The Epic gem vaults open: Magma, Echo, Fortune.', 'Si aprono i caveau Epici: Magma, Echo, Fortune.', 'Открываются эпические хранилища: Magma, Echo, Fortune.') },
  { at: 18, ids: ['rift-gear'], tex: 'chest', icon: '🗡️', name: L('Rift gear', 'Equipaggiamento della Rift', 'Снаряжение рифта'),
    text: L('Rift bosses can drop rare gear of their own — the harder the rift, the better the odds.',
            'I boss della Rift possono lasciare equipaggiamento raro tutto loro — più la rift è difficile, più è probabile.',
            'Боссы рифтов могут выронить собственное редкое снаряжение — чем сложнее рифт, тем выше шанс.') },
  { at: 36, ids: ['rift-surge'], tex: 'ender_eye', icon: '🌀', name: L('The rifts stir', 'Le rift si agitano', 'Рифты пробуждаются'),
    text: L('Random rifts try to open every 2 hours instead of 3, and two can be open at once.',
            'Le rift casuali provano ad aprirsi ogni 2 ore invece di 3, e possono essercene due aperte insieme.',
            'Случайные рифты пытаются открыться каждые 2 часа вместо 3, и открытыми могут быть сразу два.') },
  { at: 72, ids: ['forge'], tex: 'smithing_table', icon: '🔨', name: L('The Forge', 'La Forgia', 'Кузница'),
    text: L('The Forge can be crafted: hammer your gear for a permanent buff.', 'La Forgia si può craftare: martella il tuo equipaggiamento per un potenziamento permanente.', 'Кузницу можно скрафтить: куй своё снаряжение ради постоянного усиления.') },
  { at: 96, ids: ['red-rifts', 'gem-vaults-legendary'], tex: 'rift_core', icon: '🩸', name: L('Red rifts · Legendary gem vaults', 'Rift rosse · Caveau Leggendari', 'Красные рифты · Легендарные хранилища'),
    text: L('Red rifts start tearing open — and they drag you in. The Legendary gem vaults open too: Rime, Tempest, Umbral, Lumen, Venom.',
            'Iniziano ad aprirsi le rift rosse — e ti trascinano dentro. Si aprono anche i caveau Leggendari: Rime, Tempest, Umbral, Lumen, Venom.',
            'Начинают открываться красные рифты — и они затягивают тебя внутрь. Открываются и легендарные хранилища: Rime, Tempest, Umbral, Lumen, Venom.') },
  { at: 144, ids: ['cold-forge'], tex: 'blue_ice', icon: '❄️', name: L('The Cold Forge', 'La Forgia Fredda', 'Холодная кузница'),
    text: L('The Cold Forge can be crafted: frost techniques and rune slots for Flawless pieces.',
            'Si può craftare la Forgia Fredda: tecniche del gelo e slot per rune per i pezzi Flawless.',
            'Можно скрафтить Холодную кузницу: морозные техники и слоты для рун для вещей Flawless.') },
  { at: 168, ids: ['gem-vaults-mythic'], tex: 'nether_star', icon: '🌟', name: L('Mythic gem vaults', 'Caveau Mitici', 'Мифические хранилища'),
    text: L('Briar, Anchor, Chrono, Gambit — the keys must be attuned, and everyone can see you do it.',
            'Briar, Anchor, Chrono, Gambit — le chiavi vanno attivate, e tutti ti vedono mentre lo fai.',
            'Briar, Anchor, Chrono, Gambit — ключи нужно активировать, и все видят, как ты это делаешь.') },
  { at: 216, ids: ['???'], icon: '▓', name: L('???', '???', '???'), glitch: true,
    text: L('Not every portal is what it looks like.', 'Non tutti i portali sono quello che sembrano.', 'Не каждый портал — то, чем кажется.') },
  // Saturday 2 January 2027, 18:00 Italian time (504 h + the 1.5 h delay after the 16:30 start).
  { at: 504, ids: ['finale'], tex: 'end_crystal', icon: '⚔️', name: L('The End · The final battle', 'L\'End · La battaglia finale', 'Энд · Финальная битва'),
    text: L('Saturday 2 January, 18:00 Italian time: the End opens, and the season ends in one last fight, everyone on the server together. Be there.',
            'Sabato 2 gennaio, alle 18:00 ora italiana: si apre l\'End, e la stagione finisce con un\'ultima battaglia, tutto il server insieme. Non mancate.',
            'Суббота, 2 января, 18:00 по итальянскому времени (20:00 по Москве): открывается Энд, и сезон заканчивается последней битвой — весь сервер вместе. Будьте там.') },
];

// ── Events (#/rules/events): dated server events, with a live countdown on the rules page ──────────────────────
export const EVENTS = [
  { at: '2027-01-02T18:00:00+01:00', hours: 3, tex: 'end_crystal',
    name: L('The final battle', 'La battaglia finale', 'Финальная битва'),
    when: L('Saturday 2 January, 18:00 Italian time (CET)', 'Sabato 2 gennaio, ore 18:00 (ora italiana)', 'Суббота, 2 января, 18:00 по итальянскому времени (20:00 по Москве)'),
    text: L('Season 3 ends with one last fight, everyone on the server together. Nobody signs up and nobody sits it out. The End opens the same moment.',
            'La Stagione 3 finisce con un\'ultima battaglia, tutto il server insieme. Non ci si iscrive e nessuno resta fuori. Nello stesso momento si apre l\'End.',
            'Сезон 3 закончится последней битвой — весь сервер вместе. Записываться не нужно, и в стороне не останется никто. В тот же момент откроется Энд.'),
    tips: L([
      'Be online a few minutes before 18:00: it starts for everyone at once.',
      'Bring your best gear, potions and food. Stock up in the days before.',
      'Join the Discord voice channel if you can: you\'ll want to hear what\'s going on.',
      'The usual rules still apply during the battle.',
    ], [
      'Entrate qualche minuto prima delle 18:00: parte per tutti nello stesso momento.',
      'Portate il vostro equipaggiamento migliore, pozioni e cibo. Preparatevi nei giorni prima.',
      'Se potete, entrate nel canale vocale del Discord: vorrete sentire cosa succede.',
      'Durante la battaglia valgono le solite regole.',
    ], [
      'Будьте онлайн за несколько минут до 18:00 (20:00 по Москве): начнётся для всех одновременно.',
      'Возьмите лучшее снаряжение, зелья и еду. Запаситесь заранее.',
      'По возможности зайдите в голосовой канал Discord — вам захочется слышать, что происходит.',
      'Во время битвы действуют обычные правила.',
    ]) },
];

// ── Gems (Season 3) ─────────────────────────────────────────────────────────
// id: the gem's id on the server, used to match the live status (SITE.itemStatus).
// opensDay: the season day its tier's vaults open (null: no vault).
export const GEM_TIERS = [
  { key: 'epic',      name: L('Epic', 'Epica', 'Эпический'),            color: '#50a0ff', opensDay: 0.5 },
  { key: 'legendary', name: L('Legendary', 'Leggendaria', 'Легендарный'), color: '#be5aff', opensDay: 5 },
  { key: 'mythic',    name: L('Mythic', 'Mitica', 'Мифический'),         color: '#ffa028', opensDay: 7 },
];

export const GEMS = [
  { id: 'gem:magma', key: 'magma', tier: 'epic', icon: '🔥', name: 'Magma Gem', theme: L('fire', 'fuoco', 'огонь'),
    gifts: L(['Searing: your hits set them alight, and a burning foe takes more from you.', 'Molten Core: burning never hurts you; fire and lava burn you for half.'],
             ['Searing: i tuoi colpi danno fuoco, e un nemico in fiamme subisce più danni da te.', 'Molten Core: essere in fiamme non ti fa mai danno; fuoco e lava ti fanno metà danno.'],
             ['Searing: твои удары поджигают, а горящий враг получает от тебя больше урона.', 'Molten Core: горение никогда тебе не вредит; огонь и лава обжигают вдвое слабее.']),
    f: L('Magma Bolt (2 charges): a molten shot that sets its target alight and crusts the ground where it lands.',
         'Magma Bolt (2 cariche): un proiettile di magma che incendia il bersaglio e lascia una crosta rovente sul terreno dove atterra.',
         'Magma Bolt (2 заряда): сгусток магмы, который поджигает цель и покрывает землю раскалённой коркой там, куда падает.'),
    sf: L('Eruption: the ground bursts around you, throwing everyone up in flames — anyone already burning is Melted first, their armour counting for half.',
          'Eruption: il terreno esplode intorno a te e scaglia tutti in aria tra le fiamme — chi sta già bruciando subisce prima Melted, e la sua armatura conta per metà.',
          'Eruption: земля вокруг тебя взрывается и подбрасывает всех в воздух в языках пламени — на тех, кто уже горит, сначала действует Melted, и их броня считается лишь наполовину.') },
  { id: 'gem:echo', key: 'echo', tier: 'epic', icon: '🔊', name: 'Echo Gem', theme: L('sculk — the tracker', 'sculk — il segugio', 'скалк — следопыт'),
    gifts: L(['Resonance: three hits set them ringing, and your next blow is a Shatterwave.', 'Vibrations: anyone moving near you is marked for you alone, through walls.', 'Heard: a player you strike is tracked for 45 seconds, unless they get 80 blocks away.', 'Gem Sense: you feel the nearest other gem carrier — and they feel you.'],
             ['Resonance: tre colpi fanno risuonare il bersaglio, e il colpo successivo è uno Shatterwave.', 'Vibrations: chi si muove vicino a te viene segnato, solo per te, attraverso i muri.', 'Heard: un giocatore che colpisci viene tracciato per 45 secondi, a meno che non si allontani di 80 blocchi.', 'Gem Sense: senti il portatore di gemma più vicino — e lui sente te.'],
             ['Resonance: после трёх ударов цель начинает резонировать, и следующий удар — Shatterwave.', 'Vibrations: любой, кто движется рядом, подсвечивается — только для тебя и сквозь стены.', 'Heard: игрок, которого ты ударишь, отслеживается 45 секунд, если не уйдёт дальше чем на 80 блоков.', 'Gem Sense: ты чувствуешь ближайшего носителя другого самоцвета — а он чувствует тебя.']),
    f: L('Sonic Lunge (2 charges): dash ahead leaving an Echo of yourself; press again to snap back through everyone.',
         'Sonic Lunge (2 cariche): scatta in avanti lasciando un Echo di te; premi di nuovo per tornare indietro attraverso tutti.',
         'Sonic Lunge (2 заряда): рывок вперёд, после которого остаётся твоё Echo; нажми ещё раз, чтобы метнуться обратно сквозь всех.'),
    sf: L('Warden\'s Call: a sonic boom where you look — and Darkness and a glow for everyone around.',
          'Warden\'s Call: un boato sonico dove guardi — e Oscurità e Luminescenza per chiunque sia intorno.',
          'Warden\'s Call: звуковой удар туда, куда ты смотришь, — и Тьма со Свечением для всех вокруг.') },
  { id: 'gem:fortune', key: 'fortune', tier: 'epic', icon: '💰', name: 'Fortune Gem', theme: L('gold — for grinders', 'oro — per chi grinda', 'золото — для гриндеров'),
    gifts: L(['Bounty: mobs you kill often drop double, and give more XP.', 'Prospector: ores sometimes give one more, and rare shards (Starsteel, gem) turn up twice as often.'],
             ['Bounty: i mob che uccidi spesso lasciano il doppio del bottino e danno più XP.', 'Prospector: i minerali a volte ne danno uno in più, e i frammenti rari (Starsteel, gemme) escono il doppio delle volte.'],
             ['Bounty: убитые тобой мобы часто дают двойной дроп и больше опыта.', 'Prospector: руда иногда даёт на один предмет больше, а редкие осколки (Starsteel и самоцветов) выпадают вдвое чаще.']),
    f: L('Harvest Arc (2 charges): a sweep in front of you — heavy against mobs, light against players. The second goes all the way round.',
         'Harvest Arc (2 cariche): un fendente ad arco davanti a te — forte contro i mob, leggero contro i giocatori. Il secondo fa il giro completo.',
         'Harvest Arc (2 заряда): размашистый удар перед тобой — мощный против мобов, слабый против игроков. Второй бьёт по кругу.'),
    sf: L('Prospect: every ore around you glows through the rock for you alone, and you mine faster.',
          'Prospect: ogni minerale intorno a te brilla attraverso la roccia, visibile solo a te, e scavi più in fretta.',
          'Prospect: вся руда вокруг светится сквозь камень — это видишь только ты, — и ты копаешь быстрее.') },
  { id: 'gem:rime', key: 'rime', tier: 'legendary', icon: '❄️', name: 'Rime Gem', theme: L('frost', 'gelo', 'мороз'),
    gifts: L(['Chill: your hits slow, and the third freezes them solid — your next blow Shatters the ice.', 'Frostbite: whoever hits you is chilled.', 'Water freezes under you; the cold can\'t hurt you; fire burns you for half.'],
             ['Chill: i tuoi colpi rallentano il bersaglio, e il terzo lo congela del tutto — il tuo colpo successivo frantuma il ghiaccio (Shatter).', 'Frostbite: chi ti colpisce subisce Chill.', 'L\'acqua gela sotto di te; il freddo non ti ferisce; il fuoco ti fa metà danno.'],
             ['Chill: твои удары замедляют, а третий замораживает намертво — следующий удар раскалывает лёд (Shatter).', 'Frostbite: на того, кто тебя бьёт, накладывается Chill.', 'Вода замерзает под тобой; холод тебе не вредит; огонь обжигает вдвое слабее.']),
    f: L('Ice Lance (2 charges): through everyone in a line; two quickly make a Glacial Spear that bursts. Aimed at your feet, it freezes a lane to skate on.',
         'Ice Lance (2 cariche): trapassa chiunque sia in linea; due di fila diventano una Glacial Spear che esplode. Puntata ai tuoi piedi, congela una pista su cui pattinare.',
         'Ice Lance (2 заряда): пробивает всех на одной линии; два быстрых выстрела подряд дают взрывающееся Glacial Spear. Если целиться себе под ноги, замораживает дорожку, по которой можно скользить.'),
    sf: L('Glacier Wall: a wall of real ice rises before you. Press again and it bursts outward, freezing everyone in front of it.',
          'Glacier Wall: un muro di vero ghiaccio si alza davanti a te. Premi di nuovo ed esplode in avanti, congelando chiunque abbia davanti.',
          'Glacier Wall: перед тобой вырастает стена настоящего льда. Нажми ещё раз — и она разлетается вперёд, замораживая всех перед собой.') },
  { id: 'gem:tempest', key: 'tempest', tier: 'legendary', icon: '🌪️', name: 'Tempest Gem', theme: L('storm', 'tempesta', 'буря'),
    gifts: L(['Updraft: a second jump in mid-air.', 'Skyfighter: hits from the air land harder, pop them up and give your jump back.', 'Static: airborne hits charge you — full, your next blow is a Thunderclap.', 'Faster (more under a storm); lightning can\'t touch you.'],
             ['Updraft: un secondo salto a mezz\'aria.', 'Skyfighter: i colpi dall\'aria fanno più male, sbalzano in alto il bersaglio e ti ridanno il salto.', 'Static: i colpi in aria ti caricano — a carica piena, il colpo successivo è un Thunderclap.', 'Più veloce (ancora di più durante i temporali); i fulmini non ti toccano.'],
             ['Updraft: второй прыжок прямо в воздухе.', 'Skyfighter: удары в прыжке бьют сильнее, подбрасывают цель и возвращают тебе прыжок.', 'Static: удары в воздухе заряжают тебя — при полном заряде следующий удар становится Thunderclap.', 'Ты быстрее (в грозу — ещё быстрее); молнии тебя не трогают.']),
    f: L('Gale Dash (2 charges): a burst of wind that throws aside whoever you pass; dash again quickly for a Thunder Dash.',
         'Gale Dash (2 cariche): una raffica che scaraventa via chi attraversi; scatta di nuovo subito per un Thunder Dash.',
         'Gale Dash (2 заряда): порыв ветра, который отбрасывает в стороны всех, мимо кого ты проносишься; сразу сделай рывок ещё раз — получится Thunder Dash.'),
    sf: L('Eye of the Storm: shots at you are caught and thrown back at the shooter — and it ends in lightning, harder for each one it turned.',
          'Eye of the Storm: i proiettili diretti a te vengono afferrati e rispediti a chi li ha tirati — e alla fine cade un fulmine, più forte per ogni proiettile respinto.',
          'Eye of the Storm: снаряды, летящие в тебя, перехватываются и летят обратно в стрелка, — а в конце бьёт молния, тем сильнее, чем больше снарядов отражено.') },
  { id: 'gem:umbral', key: 'umbral', tier: 'legendary', icon: '🌑', name: 'Umbral Gem', theme: L('shadow', 'ombra', 'тень'),
    gifts: L(['Ambush: your first blow after a quiet moment hits much harder and silences them: for a moment they can\'t use their gem.', 'Backstab: blows to the back land harder.', 'Night vision; you\'re immune to blindness and darkness; faster in the dark.'],
             ['Ambush: il primo colpo dopo un momento di quiete fa molto più male e silenzia il bersaglio: per un attimo non può usare la sua gemma.', 'Backstab: i colpi alla schiena fanno più male.', 'Visione notturna; cecità e oscurità non hanno effetto su di te; più veloce al buio.'],
             ['Ambush: первый удар после затишья бьёт гораздо сильнее и заглушает цель — на мгновение ни одна сила самоцвета ей не отвечает.', 'Backstab: удары в спину бьют сильнее.', 'Ночное зрение; слепота и тьма на тебя не действуют; в темноте ты быстрее.']),
    f: L('Shade Step (2 charges): step out of the shadow behind whoever you look at — kill them soon after and the step comes back. Twice onto the same one: Umbral Cut, straight through them.',
         'Shade Step (2 cariche): esci dall\'ombra alle spalle di chi guardi — uccidilo poco dopo e la carica torna. Due volte sullo stesso bersaglio: Umbral Cut, dritto attraverso di lui.',
         'Shade Step (2 заряда): выходишь из тени за спиной того, на кого смотришь, — убей его вскоре после этого, и заряд вернётся. Дважды на одну и ту же цель — Umbral Cut, прямо сквозь неё.'),
    sf: L('Veil: you and your gear vanish, leaving a Shadow Double that blinds whoever strikes it.',
          'Veil: tu e il tuo equipaggiamento sparite, lasciando uno Shadow Double che acceca chi lo colpisce.',
          'Veil: ты и твоё снаряжение исчезаете, а на месте остаётся Shadow Double, который ослепляет того, кто по нему ударит.') },
  { id: 'gem:lumen', key: 'lumen', tier: 'legendary', icon: '✨', name: 'Lumen Gem', theme: L('light — the healer', 'luce — per chi cura', 'свет — целитель'),
    gifts: L(['Kindred Light: your hits heal your most hurt teammate nearby, and you a little.', 'Warm Glow: you and teammates near you regenerate, and you heal more from everything.'],
             ['Kindred Light: i tuoi colpi curano il compagno più ferito nei dintorni, e un po\' anche te.', 'Warm Glow: tu e i compagni vicini vi rigenerate, e ogni cura ha più effetto su di te.'],
             ['Kindred Light: твои удары лечат самого раненого союзника поблизости и немного тебя.', 'Warm Glow: ты и союзники рядом регенерируете, а любое лечение действует на тебя сильнее.']),
    f: L('Mending Ray (2 charges): a beam that heals a teammate or hurts a foe — and at a distant teammate it carries you to them.',
         'Mending Ray (2 cariche): un raggio che cura un compagno o ferisce un nemico — e se il compagno è lontano ti porta da lui.',
         'Mending Ray (2 заряда): луч, который лечит союзника или ранит врага, — а если союзник далеко, переносит тебя к нему.'),
    sf: L('Sanctuary: a dome of light where your team regenerates, and each of them is spared one killing blow.',
          'Sanctuary: una cupola di luce dove la tua squadra si rigenera, e ognuno viene salvato una volta da un colpo mortale.',
          'Sanctuary: купол света, в котором твоя команда регенерирует, и каждого из вас он один раз спасает от смертельного удара.') },
  { id: 'gem:venom', key: 'venom', tier: 'legendary', icon: '🧪', name: 'Venom Gem', theme: L('poison', 'veleno', 'яд'),
    gifts: L(['Toxic Edge: your hits stack Venom, which eats through armour every second.', 'Antivenom: you\'re immune to poison.'],
             ['Toxic Edge: i tuoi colpi accumulano cariche di Venom, che ogni secondo fanno danno passando attraverso l\'armatura.', 'Antivenom: sei immune al veleno.'],
             ['Toxic Edge: твои удары накладывают стаки Venom, которые каждую секунду наносят урон сквозь броню.', 'Antivenom: яд на тебя не действует.']),
    f: L('Spit (2 charges): a glob of venom; two in quick succession leave a puddle that keeps stacking it.',
         'Spit (2 cariche): uno sputo di veleno; due di fila lasciano una pozza che continua ad accumulare cariche.',
         'Spit (2 заряда): плевок ядом; два подряд оставляют лужу, которая продолжает накладывать стаки.'),
    sf: L('Rupture: every foe near you carrying Venom has it burst at once — the more stacks, the harder.',
          'Rupture: il Venom di ogni nemico vicino a te esplode tutto insieme — più cariche, più danno.',
          'Rupture: стаки Venom на всех врагах рядом с тобой разом взрываются — чем больше стаков, тем сильнее.') },
  { id: 'gem:sanguine', key: 'briar', tier: 'mythic', icon: '🌹', name: 'Briar Gem', theme: L('thorns', 'spine', 'шипы'),
    gifts: L(['Barbed: your hits always land as critical hits.', 'Thorned: your hits on a Thorned foe deal more.', 'Deep Roots: Strength from potions and beacons lasts four times as long.', 'Barkskin: no single blow takes more than 8 hearts from you.'],
             ['Barbed: i tuoi colpi sono sempre critici.', 'Thorned: i tuoi colpi su un nemico con Thorned fanno più danno.', 'Deep Roots: la Forza da pozioni e fari dura quattro volte tanto.', 'Barkskin: nessun colpo singolo ti toglie più di 8 cuori.'],
             ['Barbed: твои удары всегда критические.', 'Thorned: твои удары по врагу с Thorned наносят больше урона.', 'Deep Roots: Сила от зелий и маяков длится в четыре раза дольше.', 'Barkskin: ни один удар не снимет с тебя больше 8 сердец.']),
    f: L('Thornwheel (2 charges): a wheel of thorns that bounces off walls and Thorns whoever it cuts.',
         'Thornwheel (2 cariche): una ruota di spine che rimbalza sui muri e dà Thorned a chi taglia.',
         'Thornwheel (2 заряда): колесо из шипов, которое отскакивает от стен и накладывает Thorned на всех, кого заденет.'),
    sf: L('Bindweed: leap and crash down, up to three times — everyone you crash into shares the damage the others take. Crash into them all three times, then press again: they Bloom.',
          'Bindweed: balza e schiantati, fino a tre volte — chi colpisci condivide il danno che subiscono gli altri. Colpiscili tutte e tre le volte, poi premi di nuovo: sbocciano (Bloom).',
          'Bindweed: прыгни и обрушься вниз, до трёх раз, — все, в кого ты врежешься, делят урон, который получают остальные. Попади по ним все три раза, затем нажми ещё раз — и они расцветут (Bloom).') },
  { id: 'gem:aureate', key: 'anchor', tier: 'mythic', icon: '⚓', name: 'Anchor Gem', theme: L('sea', 'mare', 'море'),
    gifts: L(['Marked: a full hit marks whoever it lands on — your guns hit them harder, and the Kraken grabs them first and lifts them higher.', 'Much less fall damage; you breathe and swim freely in water.'],
             ['Marked: un colpo pieno marchia chi lo riceve — i tuoi cannoni lo colpiscono più forte e il Kraken lo afferra per primo e lo solleva più in alto.', 'Molto meno danno da caduta; in acqua respiri e nuoti liberamente.'],
             ['Marked: полноценный удар помечает цель — твои пушки бьют по ней сильнее, а Кракен хватает её первой и поднимает выше.', 'Урон от падения намного меньше; в воде ты свободно дышишь и плаваешь.']),
    f: L('Fire! (2 charges): a ghost cannon at your shoulder shoots where you look. Both at once: a Double Shot that slows them and puts their shield down. Point-blank it hits for half. Fire it down at your feet for a Rocket Jump: it throws you up and away, and the landing doesn\'t hurt.',
         'Fire! (2 cariche): un cannone fantasma sulla tua spalla spara dove guardi. Entrambe le cariche insieme: un Double Shot che rallenta e abbassa lo scudo. A bruciapelo fa metà danno. Sparalo ai tuoi piedi per un Rocket Jump: ti lancia in alto e lontano, e l\'atterraggio non fa danni.',
         'Fire! (2 заряда): призрачная пушка у тебя на плече стреляет туда, куда ты смотришь. Оба заряда сразу — Double Shot, который замедляет цель и опускает её щит. В упор урон вдвое меньше. Выстрели себе под ноги — Rocket Jump: тебя подбросит вверх и вперёд, а приземление не нанесёт урона.'),
    sf: L('Kraken\'s Grasp: the ground where you look goes dark, then ghost tentacles burst out of it. They grab up to 3 enemies, lift them high and smash them down; anyone else there is thrown into the air.',
          'Kraken\'s Grasp: il terreno dove guardi si oscura, poi ne escono tentacoli fantasma. Afferrano fino a 3 nemici, li sollevano in alto e li schiantano a terra; chiunque altro sia lì viene scagliato in aria.',
          'Kraken\'s Grasp: земля там, куда ты смотришь, темнеет, и из неё вырываются призрачные щупальца. Они хватают до 3 врагов, поднимают их высоко и обрушивают на землю; всех остальных рядом подбрасывает в воздух.') },
  { id: 'gem:chrono', key: 'chrono', tier: 'mythic', icon: '⏳', name: 'Chrono Gem', theme: L('time', 'tempo', 'время'),
    gifts: L(['Afterimage: every fourth blow in a row lands again a moment later, weaker.', 'Borrowed Time: a killing blow rewinds you instead, once every 15 minutes.'],
             ['Afterimage: ogni quarto colpo di fila arriva di nuovo un attimo dopo, più debole.', 'Borrowed Time: un colpo mortale, invece di ucciderti, ti riporta indietro nel tempo, una volta ogni 15 minuti.'],
             ['Afterimage: каждый четвёртый удар подряд через мгновение повторяется, но слабее.', 'Borrowed Time: смертельный удар вместо смерти отматывает тебя назад — раз в 15 минут.']),
    f: L('Rewind: snap back to where you stood 3 seconds ago, with the health you had then. Press again quickly for a Haste Burst.',
         'Rewind: torni dov\'eri 3 secondi fa, con la vita che avevi allora. Premi di nuovo subito per un Haste Burst.',
         'Rewind: мгновенно возвращает тебя на то место и к тому здоровью, что были 3 секунды назад. Быстро нажми ещё раз — Haste Burst.'),
    sf: L('Stasis: a short field where foes slow down and shots hang in the air — and when it ends, half of what you dealt inside lands again.',
          'Stasis: un breve campo dove i nemici rallentano e i proiettili restano sospesi in aria — e alla fine, metà del danno che hai fatto dentro arriva di nuovo.',
          'Stasis: ненадолго создаёт поле, в котором враги замедляются, а снаряды зависают в воздухе, — а когда оно исчезает, половина урона, нанесённого внутри, наносится снова.') },
  { id: 'gem:gambit', key: 'gambit', tier: 'mythic', icon: '🃏', name: 'Gambit Gem', theme: L('cards — blackjack', 'carte — blackjack', 'карты — блэкджек'),
    gifts: L(['Your own deck: 52 real cards, shuffled, and no card comes twice until it runs out.', 'Card Sense: your bar shows the real chance the next card busts you.'],
             ['Il tuo mazzo: 52 carte vere, mescolate, e nessuna carta esce due volte finché non finisce.', 'Card Sense: la barra ti mostra la vera probabilità che la prossima carta ti faccia sballare.'],
             ['Твоя колода: 52 настоящие карты, перетасованные, и ни одна не выпадет дважды, пока колода не кончится.', 'Card Sense: на панели видна настоящая вероятность того, что следующая карта даст перебор.']),
    f: L('Hit: deal yourself a card (two to start). Get close to 21 without going over — over 21 is a bust, and it backfires on you.',
         'Hit: ti dai una carta (due all\'inizio). Avvicinati a 21 senza superarlo — oltre 21 sballi, e ti si ritorce contro.',
         'Hit: сдай себе карту (для начала две). Подберись к 21, не перебрав, — больше 21 это перебор, и он бьёт по тебе.'),
    sf: L('Stand: the closer to 21, the stronger, and the suit you hold most of decides what — ♥ heals, ♦ shields, ♣ slams everyone near you, ♠ drops a giant card on whoever you look at. Stand while looking at someone and the house deals them a hand: beat it and it hits half again as hard. A Blackjack — 21 in your first two cards — is the ultimate: the ace of spades falls out of the sky.',
          'Stand: più sei vicino a 21, più è forte, e il seme che hai di più decide cosa fa — ♥ cura, ♦ fa da scudo, ♣ schianta chi ti sta vicino, ♠ fa cadere una carta gigante su chi guardi. Se stai guardando qualcuno, il banco dà una mano anche a lui: battila e il colpo è forte una volta e mezza. Un Blackjack — 21 con le prime due carte — è l\'ultimate: l\'asso di picche cade dal cielo.',
          'Stand: чем ближе к 21, тем сильнее, а масть, которой у тебя больше всего, решает, что будет: ♥ лечит, ♦ даёт щит, ♣ бьёт всех рядом, ♠ обрушивает гигантскую карту на того, на кого ты смотришь. Если в этот момент смотришь на кого-то, дилер сдаёт руку и ему: побей её — и удар в полтора раза сильнее. Блэкджек — 21 с первых двух карт — это ультимейт: с неба падает туз пик.') },
];

// The other things that exist only once (their live status comes from the same file).
// What each gem's powers hit for (HonoredOne's config, jar defaults). Hearts, before armour; `p` is the share that
// goes straight through armour and Protection. [name, value, p, note]
export const GEM_DAMAGE = {
  magma: [
    ['Searing', '+15%', 0, L('your hits on a burning foe', 'i tuoi colpi su un nemico in fiamme', 'твои удары по горящему врагу')],
    ['Magma Bolt', '2.25❤', 50, L('+0.9❤ splash; the crust burns 0.7❤ a second', '+0,9❤ ad area; la crosta brucia 0,7❤ al secondo', '+0,9❤ по области; корка жжёт на 0,7❤ в секунду')],
    ['Eruption', '4❤', 60, L('each geyser; +1.8❤ on the Melted', 'ogni geyser; +1,8❤ su chi ha Melted', 'каждый гейзер; +1,8❤ по целям с Melted')],
  ],
  venom: [
    ['Toxic Edge', '0.23❤/s', 100, L('per Venom stack, up to 4 (0.9❤ a second)', 'per carica di Venom, fino a 4 (0,9❤ al secondo)', 'за стак Venom, до 4 (0,9❤ в секунду)')],
    ['Spit', '2.5❤', 50, L('and 2 Venom stacks', 'e 2 cariche di Venom', 'и 2 стака Venom')],
    ['Rupture', '1.6❤', 70, L('per Venom stack — 6.5❤ on a full 4', 'per carica di Venom — 6,5❤ con tutte e 4', 'за стак Venom — 6,5❤ при всех 4')],
  ],
  fortune: [
    ['Harvest Arc', '5.4❤', 40, L('to mobs — only 1.35❤ to players', 'ai mob — solo 1,35❤ ai giocatori', 'мобам — игрокам только 1,35❤')],
  ],
  rime: [
    ['Shatter', '1.4❤', 60, L('breaking a frozen foe; the shards chill everyone near', 'rompendo un nemico congelato; le schegge danno Chill a chi è vicino', 'когда разбиваешь замороженного врага; осколки накладывают Chill на всех рядом')],
    ['Ice Lance', '2❤', 50, L('each; the Glacial Spear bursts for 1.5❤', 'ognuna; la Glacial Spear esplode per 1,5❤', 'каждый выстрел; Glacial Spear взрывается на 1,5❤')],
    ['Frostdive', '3❤', 50, L('leaping off the skating lane', 'saltando giù dalla pista di ghiaccio', 'при прыжке с ледяной дорожки')],
    ['Glacier Wall', '7❤', 60, L('when it bursts — and freezes them', 'quando esplode — e li congela', 'при взрыве — и замораживает')],
  ],
  tempest: [
    ['Skyfighter', '+30%', 0, L('your hits from the air', 'i tuoi colpi dall\'aria', 'твои удары из воздуха')],
    ['Thunderclap', '3.5❤', 60, L('half of it chains to 2 more', 'metà rimbalza su altri 2', 'половина перескакивает ещё на 2 цели')],
    ['Gale Dash', '3❤', 50, L('+1❤ as a Thunder Dash', '+1❤ come Thunder Dash', '+1❤ в виде Thunder Dash')],
    ['Thunderfall', '4❤', 60, L('+1❤ per Static charge spent', '+1❤ per carica di Static spesa', '+1❤ за каждый потраченный заряд Static')],
    ['Eye of the Storm', '7❤', 60, L('+1❤ per shot it turned (up to +2❤)', '+1❤ per proiettile respinto (fino a +2❤)', '+1❤ за каждый отражённый снаряд (до +2❤)')],
  ],
  umbral: [
    ['Ambush', '+40%', 0, L('and 2.25❤ more on top (70% through armour)', 'e altri 2,25❤ in più (70% attraverso l\'armatura)', 'и ещё 2,25❤ сверху (70% проходит сквозь броню)')],
    ['Backstab', '+20%', 0, L('blows to the back, on top', 'colpi alle spalle, in aggiunta', 'удары в спину, дополнительно')],
    ['Umbral Cut', '3.5❤', 60, L('and blinded for a moment', 'e accecato per un attimo', 'и кратковременная слепота')],
  ],
  lumen: [
    ['Mending Ray', '2.5❤', 50, L('to a foe — or heals a teammate 2.5❤', 'a un nemico — o cura un compagno di 2,5❤', 'врагу — или лечит союзника на 2,5❤')],
    ['Guardian Light', '2❤', 0, L('the second ray at a foe: a blinding flash', 'il secondo raggio su un nemico: un lampo accecante', 'второй луч во врага: ослепляющая вспышка')],
    ['Sanctuary Slam', '3❤', 50, L('landing a Lightstep; heals 3❤ round you', 'all\'arrivo di un Lightstep; cura 3❤ attorno a te', 'при приземлении после Lightstep; лечит 3❤ вокруг тебя')],
    ['Sanctuary', '6❤', 60, L('to foes inside when it collapses; teammates healed 3❤', 'ai nemici dentro quando crolla; i compagni vengono curati di 3❤', 'врагам внутри, когда купол рушится; союзники лечатся на 3❤')],
  ],
  echo: [
    ['Shatterwave', '1.5❤', 70, L('half of it ripples onto those near', 'metà si propaga su chi è vicino', 'половина расходится на тех, кто рядом')],
    ['Sonic Lunge', '1.9❤', 50, L('and again on the way back', 'e di nuovo al ritorno', 'и ещё раз на обратном пути')],
    ['Warden\'s Call', '5.25❤', 75, L('a sonic boom down a line', 'un boato sonico in linea', 'звуковой удар по линии')],
  ],
  briar: [
    ['Barbed', '×1.15', 0, L('every full swing lands as a crit', 'ogni colpo pieno è un critico', 'каждый полный замах — крит')],
    ['Thorned', '+20%', 0, L('a Thorned foe takes more from everything', 'un nemico con Thorned subisce più danni da tutto', 'враг с Thorned получает больше урона от всего')],
    ['Thornwheel', '3❤', 50, L('bounces up to 4 times', 'rimbalza fino a 4 volte', 'отскакивает до 4 раз')],
    ['Bindweed', '2.75❤', 50, L('per crash, up to 3 — and the linked share half of what each takes', 'per schianto, fino a 3 — e i bersagli legati condividono metà dei danni subiti da ciascuno', 'за каждое приземление, до 3 — и связанные делят половину урона, который получает каждый из них')],
    ['Bloom', '4❤', 70, L('paralysed 2 s, then +30% from every blow for 4 s', 'paralizzati per 2 s, poi +30% da ogni colpo per 4 s', 'паралич на 2 с, затем +30% урона от каждого удара на 4 с')],
  ],
  anchor: [
    ['Fire!', '4❤', 50, L('a direct hit; 2.25❤ to those near it, half of that point-blank', 'un colpo diretto; 2❤ a chi è vicino, la metà a bruciapelo', 'при прямом попадании; 2❤ тем, кто рядом, вдвое меньше в упор')],
    ['Double Shot', '4❤', 50, L('slowed 2 s, and a shield it hits is down for 3 s', 'rallentati per 2 s, e uno scudo colpito resta abbassato per 3 s', 'замедление на 2 с, а задетый щит опущен 3 с')],
    ['Kraken\'s Grasp', '4❤', 60, L('the smash; 1❤ when it grabs, 2❤ to anyone beside where they land, 2❤ to anyone else in the burst; the Marked one is taken first and lifted higher', 'lo schianto; 1❤ quando afferra, 2❤ a chi è accanto a dove atterrano, 2❤ a chiunque altro nell\'esplosione; chi è Marked viene preso per primo e sollevato più in alto', 'удар о землю; 1❤ при захвате, 2❤ тем, кто рядом с местом падения, 2❤ остальным во взрыве; цель с Marked хватают первой и поднимают выше')],
  ],
  chrono: [
    ['Afterimage', '50%', 50, L('every 4th blow in a row lands again (at most 3❤)', 'ogni 4° colpo di fila arriva di nuovo (al massimo 3❤)', 'каждый 4-й удар подряд повторяется (максимум 3❤)')],
    ['Rewind', '30%', 50, L('of what you dealt in those 3 s lands again (at most 4❤ a foe)', 'di ciò che hai inflitto in quei 3 s arriva di nuovo (al massimo 4❤ per nemico)', 'урона, нанесённого за эти 3 с, наносится снова (максимум 4❤ на врага)')],
    ['Stasis', '50%', 50, L('of what you dealt inside lands again when it ends (at most 4❤)', 'di ciò che hai inflitto dentro arriva di nuovo alla fine (al massimo 4❤)', 'урона, нанесённого внутри, наносится снова, когда поле исчезает (максимум 4❤)')],
  ],
  gambit: [
    ['♠ Spades', '4–11❤', 70, L('by your total: 11 or less, 12–16, 17–20, 21', 'secondo il totale: 11 o meno, 12–16, 17–20, 21', 'по сумме: 11 и меньше, 12–16, 17–20, 21')],
    ['♣ Clubs', '2.75–7.75❤', 60, L('everyone near you, thrown up', 'chiunque ti sia vicino, scagliato in aria', 'всем рядом с тобой, и подбрасывает')],
    ['Showdown', '×1.5', 0, L('beat the house\'s hand — ×0.6 if it beats yours', 'batti la mano del banco — ×0,6 se lui batte la tua', 'побей руку дилера — ×0,6, если он побьёт твою')],
    ['Blackjack', '13❤', 70, L('everyone in the gold, silenced 3 s; you heal 3❤', 'chiunque sia nell\'oro, zittito per 3 s; tu ti curi di 3❤', 'всем в золотом круге, немота на 3 с; ты лечишься на 3❤')],
    ['Bust', '3❤', 100, L('to yourself, over 21', 'a te stesso, oltre 21', 'тебе самому, при переборе')],
  ],
};

// Starsteel and Riftborn tools (Armory's config): damage and attack speed as the tooltip shows them.
export const WEAPON_STATS = [
  // [name, damage (HP), speed, passive]
  ['Diamond Sword', 7, 1.6, null],
  ['Starsteel Sword', 8, 1.6, L('Starfall: every 3rd hit in a row on one foe +1❤', 'Starfall: ogni 3° colpo di fila sullo stesso nemico +1❤', 'Starfall: каждый 3-й удар подряд по одному врагу +1❤')],
  ['Riftborn Sword', 9, 1.6, L('Rift Hunger: 10% of each hit comes back as health', 'Rift Hunger: il 10% di ogni colpo torna come salute', 'Rift Hunger: 10% урона от каждого удара возвращается здоровьем')],
  ['Diamond Axe', 9, 1.0, null],
  ['Starsteel Axe', 10, 1.0, L('Meteor Cleave: a full hit slows them 1.5 s', 'Meteor Cleave: un colpo pieno rallenta il bersaglio per 1,5 s', 'Meteor Cleave: полный удар замедляет цель на 1,5 с')],
  ['Riftborn Axe', 11, 1.1, L('Rift Rend: a full hit withers them 3 s', 'Rift Rend: un colpo pieno dà Avvizzimento per 3 s', 'Rift Rend: полный удар накладывает Иссушение на 3 с')],
  ['Diamond Pickaxe', 5, 1.2, null],
  ['Starsteel Pickaxe', 5.5, 1.2, L('mines faster; Starsteel Shards 1.5× as often', 'scava più veloce; Starsteel Shard 1,5× più spesso', 'копает быстрее; Starsteel Shard выпадают в 1,5 раза чаще')],
  ['Riftborn Pickaxe', 6, 1.2, L('Veinbreak: takes up to 8 more blocks of the vein; Starsteel Shards 2× as often', 'Veinbreak: prende fino a 8 blocchi in più della vena; Starsteel Shard 2× più spesso', 'Veinbreak: добывает до 8 дополнительных блоков жилы; Starsteel Shard выпадают в 2 раза чаще')],
];

export const OTHER_UNIQUES = [
  { id: 'relic:dragon_egg',   icon: '🥚', name: 'Dragon Egg', note: L('[ENTRY REDACTED]', '[VOCE OSCURATA]', '[ДАННЫЕ ЗАСЕКРЕЧЕНЫ]'), redacted: true },
  { id: 'riftborn:helmet',     icon: '🪖', name: 'Riftborn Helmet',     note: L('Riftborn · forged', 'Riftborn · dalla Forgia', 'Riftborn · из кузницы') },
  { id: 'riftborn:chestplate', icon: '🛡️', name: 'Riftborn Chestplate', note: L('Riftborn · forged', 'Riftborn · dalla Forgia', 'Riftborn · из кузницы') },
  { id: 'riftborn:leggings',   icon: '👖', name: 'Riftborn Leggings',   note: L('Riftborn · forged', 'Riftborn · dalla Forgia', 'Riftborn · из кузницы') },
  { id: 'riftborn:boots',      icon: '🥾', name: 'Riftborn Boots',      note: L('Riftborn · forged', 'Riftborn · dalla Forgia', 'Riftborn · из кузницы') },
  { id: 'riftborn:sword',      icon: '🗡️', name: 'Riftborn Sword',      note: L('Riftborn · forged', 'Riftborn · dalla Forgia', 'Riftborn · из кузницы') },
  { id: 'riftborn:axe',        icon: '🪓', name: 'Riftborn Axe',        note: L('Riftborn · forged', 'Riftborn · dalla Forgia', 'Riftborn · из кузницы') },
  { id: 'riftborn:pickaxe',    icon: '⛏️', name: 'Riftborn Pickaxe',    note: L('Riftborn · forged', 'Riftborn · dalla Forgia', 'Riftborn · из кузницы') },
];

// ── Bosses ──────────────────────────────────────────────────────────────────
// The gem vaults' guardians: each fights with the gem it guards.
export const GUARDIANS = [
  { gem: 'magma',   name: 'Pyrrhos',   title: L('the Living Forge', 'la Forgia Vivente', 'Живая Кузница'),          style: L('Molten bolts and burning ground; slag from above, the forge\'s own breath.', 'Dardi di magma e terreno in fiamme; scorie dall\'alto, il respiro della forgia.', 'Огненные сгустки и горящая земля; шлак сверху — дыхание самой кузницы.') },
  { gem: 'venom',   name: 'Vesska',    title: L('the Blight Mother', 'la Madre della Peste', 'Мать Порчи'),      style: L('Everything she touches carries her venom; her brood comes, and the air goes bad.', 'Tutto ciò che tocca porta il suo veleno; arriva la sua covata, e l\'aria diventa velenosa.', 'Всё, к чему она прикасается, несёт её яд; приходит её выводок, и воздух становится ядовитым.') },
  { gem: 'fortune', name: 'Aurum',     title: L('the Gilded Hoarder', 'l\'Avaro Dorato', 'Золочёный Скряга'),   style: L('It sweeps through anything near it, flings its gold, and calls its keepers.', 'Spazza tutto ciò che ha vicino, scaglia il suo oro e chiama i suoi custodi.', 'Сметает всё рядом с собой, швыряется золотом и зовёт своих хранителей.') },
  { gem: 'rime',    name: 'Isolde',    title: L('the White Silence', 'il Silenzio Bianco', 'Белое Безмолвие'),        style: L('Lances of ice, walls of it, and a whiteout nobody sees through.', 'Lance di ghiaccio, muri di ghiaccio, e una tormenta bianca in cui nessuno vede nulla.', 'Ледяные копья, ледяные стены и белая мгла, сквозь которую никто не видит.') },
  { gem: 'tempest', name: 'Kaelos',    title: L('the Unbroken Storm', 'la Tempesta Indomita', 'Несломленная Буря'),     style: L('Always in the air, always somewhere else; the sky answers it.', 'Sempre in aria, sempre altrove; il cielo gli risponde.', 'Всегда в воздухе, всегда где-то ещё; ему отвечает небо.') },
  { gem: 'umbral',  name: 'Sable',     title: L('the Quiet Knife', 'la Lama Silenziosa', 'Тихий Клинок'),          style: L('Behind you, then gone; the lights go out and she is faster in the dark.', 'Alle tue spalle, poi sparita; le luci si spengono e al buio è più veloce.', 'За твоей спиной — и вот её уже нет; гаснет свет, а в темноте она быстрее.') },
  { gem: 'lumen',   name: 'Auriel',    title: L('the Last Light', 'l\'Ultima Luce', 'Последний Свет'),               style: L('She heals herself with her own light — break her channel, or the fight goes on forever.', 'Si cura con la sua luce — interrompi la sua canalizzazione, o lo scontro non finisce mai.', 'Она лечит себя собственным светом — прерви её поток, иначе бой не кончится никогда.') },
  { gem: 'echo',    name: 'Hollowmaw', title: L('the Listener', 'l\'Ascoltatore', 'Слушатель'),                 style: L('It hears everything that moves. When it shrieks, sneak — or be heard.', 'Sente tutto ciò che si muove. Quando urla, accovacciati — o verrai sentito.', 'Он слышит всё, что движется. Когда он кричит, крадись — или тебя услышат.') },
  { gem: 'briar',   name: 'Morwen',    title: L('the Thorn Queen', 'la Regina delle Spine', 'Королева Шипов'),       style: L('Thornwheels and binding vines; she roots you, then the ground itself grows teeth.', 'Ruote di spine e liane che legano; ti blocca, e poi è il terreno stesso a mordere.', 'Шипастые колёса и опутывающие лозы; она сковывает тебя, а потом у самой земли вырастают зубы.') },
  { gem: 'anchor',  name: 'Thalassar', title: L('the Drowned Admiral', 'l\'Ammiraglio Annegato', 'Утонувший Адмирал'),  style: L('Ghost cannons, and an anchor that chains you down and hauls you to him; his guns walk across the room, and the sea comes in.', 'Cannoni fantasma, e un\'àncora che ti incatena e ti trascina da lui; i suoi cannoni spazzano la sala, e poi arriva il mare.', 'Призрачные пушки и якорь, который приковывает тебя и тащит к нему; его пушки прочёсывают зал, и внутрь приходит море.') },
  { gem: 'gambit',  name: 'The Dealer', title: L('the House', 'il Banco', 'Дом'),                          style: L('It plays by the house\'s rule — draws to 17, then stands looking at you. When the cards turn on it, it flips the table.', 'Gioca con le regole del banco — pesca fino a 17, poi si ferma guardandoti. Quando le carte gli girano contro, ribalta il tavolo.', 'Играет по правилам казино — берёт до 17, потом останавливается, глядя на тебя. Когда карты идут против него, он переворачивает стол.') },
  { gem: 'chrono',  name: 'Aeon',      title: L('the Hour Thief', 'il Ladro di Ore', 'Вор Времени'),              style: L('It is where it was, then where it will be; what you lose, you lose twice.', 'È dov\'era, poi dove sarà; ciò che perdi, lo perdi due volte.', 'Он там, где был, а потом там, где будет; что теряешь, теряешь дважды.') },
];

export const RIFT_BOSSES = [
  { name: 'The Rift Sovereign', where: L('Ordinary rifts', 'Rift ordinarie', 'Обычные рифты'),
    moves: L(['A giant that slams the ground. A ring shows where, just before.', 'Calls its court at 66% and 33% health — it takes less damage while they live.', 'Calls down meteors (the ground shows where), teleports to a player and slams.', 'At the end it marks every player, and each mark explodes.'],
             ['Un gigante che colpisce il terreno. Un cerchio ti mostra dove, un attimo prima.', 'Chiama la sua corte al 66% e al 33% di vita — subisce meno danni finché sono vivi.', 'Fa piovere meteore (a terra vedi dove cadranno), si teletrasporta addosso a un giocatore e colpisce.', 'Alla fine marchia tutti i giocatori, e ogni marchio esplode.'],
             ['Великан, который бьёт по земле, заранее показывая кольцо удара.', 'Призывает свою свиту при 66% и 33% здоровья — пока они живы, он получает меньше урона.', 'Обрушивает помеченные метеориты, телепортируется к игроку и бьёт.', 'В конце помечает каждого игрока — и на каждом происходит взрыв.']) },
  { name: 'The Crimson Sovereign', where: L('Red rifts', 'Rift rosse', 'Красные рифты'),
    moves: L(['Meteor showers and teleport attacks.', 'Pulls you in like a black hole, then slams.', 'Hexes.', 'Enrages at 20% health.'],
             ['Piogge di meteore e attacchi col teletrasporto.', 'Ti risucchia come un buco nero, poi colpisce.', 'Maledizioni.', 'Si infuria al 20% di vita.'],
             ['Метеоритные дожди и удары с телепортацией.', 'Притяжение, как у чёрной дыры, а затем удар.', 'Проклятия.', 'Впадает в ярость при 20% здоровья.']) },
];

// ── The Rift ────────────────────────────────────────────────────────────────
export const RIFT_KINDS = [
  { key: 'ordinary', color: '#b56cff', name: L('Ordinary', 'Ordinaria', 'Обычный'), rooms: '7', time: '25 min', lives: '3',
    notes: L('The normal kind. You can leave through the lodestone and keep everything.', 'Quella normale. Puoi uscire dalla magnetite e tenerti tutto.', 'Базовый вариант. Можно выйти через магнетит и сохранить всё.') },
  { key: 'red', color: '#ff3b3b', name: L('Red Rift', 'Rift Rossa', 'Красный рифт'), rooms: '9', time: '55 min', lives: '2',
    notes: L('After 4 days, red rifts start: about 1 in 5 portals. A red portal doesn\'t wait to be clicked: it drags in anyone within 14 blocks, and there\'s no way back until it\'s cleared or you\'re out of lives. Boss: the Crimson Sovereign. Harder, but with far better loot: extra Rift Cores, epic runes, netherite, totems and books.',
             'Dopo 4 giorni arrivano le rift rosse: circa 1 portale su 5. Un portale rosso non aspetta il clic: trascina dentro chiunque sia entro 14 blocchi, e non si torna indietro finché non viene completata o non finiscono le vite. Boss: il Crimson Sovereign. Più difficile, ma con un bottino molto migliore: in più ci sono Rift Core, rune epiche, netherite, totem e libri.',
             'Через 4 дня появляются красные рифты: примерно 1 портал из 5. Красный портал не ждёт клика: он затягивает всех в радиусе 14 блоков, и пути назад нет, пока рифт не пройден или пока не кончатся жизни. Босс: Crimson Sovereign. Сложнее, но и добыча куда лучше: дополнительно Rift Core, эпические руны, незерит, тотемы и книги.') },
  { key: 'anomaly', color: '#35f2e0', name: L('▓▓▓▓▓▓▓', '▓▓▓▓▓▓▓', '▓▓▓▓▓▓▓'), rooms: '▓', time: '▓▓', lives: '▓', glitch: true,
    notes: L('[ENTRY REDACTED] — some portals look ordinary. Some aren\'t.', '[VOCE OSCURATA] — alcuni portali sembrano ordinari. Alcuni no.', '[ДАННЫЕ ЗАСЕКРЕЧЕНЫ] — некоторые порталы выглядят обычными. Некоторые — нет.') },
  { key: 'weapon', color: '#ffd84a', name: L('Gem Vaults', 'Caveau delle gemme', 'Хранилища самоцветов'), rooms: L('themed', 'a tema', 'тематические'), time: '45 min', lives: '3',
    notes: L('12 sealed dungeons, one per gem, opened with that gem\'s key, up to 4 players. Fail and you lose what you carried in. See below.', '12 dungeon sigillati, uno per gemma, aperti con la chiave di quella gemma, fino a 4 giocatori. Se fallisci perdi ciò che avevi con te. Vedi sotto.', '12 запечатанных данжей, по одному на каждый самоцвет; открываются ключом этого самоцвета, до 4 игроков. Провал — и ты теряешь всё, что было при тебе. Подробнее ниже.') },
];

export const RIFT_TIERS = [
  { tier: 1, score: '0+',  mobs: L('Zombies and skeletons', 'Zombi e scheletri', 'Зомби и скелеты') },
  { tier: 2, score: '12+', mobs: L('Tougher mixes', 'Mix di mob più tosti', 'Мобы посложнее') },
  { tier: 3, score: '24+', mobs: L('Middle tier — full diamond, Protection IV, no supplies', 'Livello medio — diamante completo, Protezione IV, niente scorte', 'Средний уровень — полный алмазный комплект, Защита IV, без расходников') },
  { tier: 4, score: '36+', mobs: L('A properly stocked player', 'Un giocatore ben rifornito', 'Хорошо экипированный игрок') },
  { tier: 5, score: '44+', mobs: L('Full diamond and a full inventory: vindicators, wither skeletons, evokers', 'Diamante completo e inventario pieno: vendicatori, scheletri di Wither, evocatori', 'Полный алмазный комплект и полный инвентарь: поборники, визер-скелеты, заклинатели') },
];

export const RIFT_ROOMS = [
  { tex: 'rotten_flesh', icon: '🧟', name: L('Hollows', 'Hollows', 'Hollows'), text: L('Waves of mobs; the last wave brings an elite.', 'Ondate di mob; l\'ultima porta un mob élite.', 'Волны мобов; в последней — элитный моб.') },
  { tex: 'amethyst_shard', icon: '🔷', name: L('Sigil Chamber', 'Sigil Chamber', 'Sigil Chamber'), text: L('Four coloured pillars flash a sequence — strike them in the same order. Each round adds a step; a wrong one calls mobs.', 'Quattro pilastri colorati si illuminano in sequenza: colpiscili nello stesso ordine. Ogni round aggiunge un passo; un errore evoca dei mob.', 'Четыре цветных столба мигают в определённой последовательности — ударь по ним в том же порядке. Каждый раунд добавляет шаг; ошибка призывает мобов.') },
  { tex: 'chest', icon: '📦', name: L('Vault', 'Caveau', 'Сокровищница'), text: L('Chests to loot.', 'Bauli da saccheggiare.', 'Сундуки с добычей.') },
  { tex: 'golden_apple', icon: '✨', name: L('Shrine', 'Santuario', 'Святилище'), text: L('Touch the enchanting table for a full heal and a returned life (once each).', 'Tocca il tavolo per incantesimi per una cura completa e una vita restituita (una volta a testa).', 'Коснись чародейского стола, чтобы полностью вылечиться и вернуть одну жизнь (один раз на каждого).') },
  { tex: 'nether_star', icon: '👑', name: L('The boss', 'Il boss', 'Босс'), text: L('The Rift Sovereign waits at the end.', 'Il Rift Sovereign aspetta alla fine.', 'В конце ждёт Rift Sovereign.') },
];

export const RIFT_CHALLENGES = [
  { level: 'easy',   bonus: '+0.10×', name: L('Easy', 'Facile', 'Лёгкий'),
    list: L(['Solve every sigil first time', 'No ender pearls', 'Clear in under half the time limit'], ['Risolvi ogni sigillo al primo tentativo', 'Niente perle di ender', 'Completa in meno di metà del tempo'], ['Реши каждый сигил с первой попытки', 'Без эндер-жемчуга', 'Пройди быстрее чем за половину лимита времени']) },
  { level: 'medium', bonus: '+0.25×', name: L('Medium', 'Media', 'Средний'),
    list: L(['Nobody dies', 'No enchanted golden apples', 'No totems used'], ['Nessuno muore', 'Niente mele d\'oro incantate', 'Nessun totem usato'], ['Никто не умирает', 'Без зачарованных золотых яблок', 'Без тотемов']) },
  { level: 'hard',   bonus: '+1.0×',  name: L('Hard', 'Difficile', 'Сложный'),
    list: L(['Take no damage at all', 'Wear no armor', 'Clear in under 15% of the time limit'], ['Non subire alcun danno', 'Senza armatura', 'Completa in meno del 15% del tempo'], ['Не получи ни капли урона', 'Без брони', 'Пройди быстрее чем за 15% лимита времени']) },
];

export const GEM_KEY_FRAMES = {
  epic:      { corner: { icon: '🔷', name: L('Gem Cluster', 'Gem Cluster', 'Gem Cluster') }, vert: { icon: '👁️', name: L('Eye of Ender', 'Occhio di ender', 'Око Эндера') }, side: { icon: '💎', name: L('Diamond Block', 'Blocco di diamante', 'Алмазный блок') } },
  legendary: { corner: { icon: '🔷', name: L('Gem Cluster', 'Gem Cluster', 'Gem Cluster') }, vert: { icon: '🔮', name: L('Rift Core', 'Rift Core', 'Rift Core') }, side: { icon: '💎', name: L('Diamond Block', 'Blocco di diamante', 'Алмазный блок') } },
  mythic:    { corner: { icon: '🔷', name: L('Gem Cluster', 'Gem Cluster', 'Gem Cluster') }, vert: { icon: '🔮', name: L('Rift Core', 'Rift Core', 'Rift Core') }, side: { icon: '⭐', name: L('Nether Star', 'Stella del Nether', 'Звезда Незера') } },
};

export const GEM_VAULTS = [
  { gem: 'magma',    dungeon: 'The Ember Forge',      centre: ['🔥', L('Blaze Rod', 'Verga di blaze', 'Огненный стержень')],          guardian: 'Pyrrhos, the Living Forge' },
  { gem: 'venom',    dungeon: 'The Blight Hollow',    centre: ['🐡', L('Pufferfish', 'Pesce palla', 'Иглобрюх')],            guardian: 'Vesska, the Blight Mother' },
  { gem: 'fortune',  dungeon: 'The Gilded Hoard',     centre: ['🟩', L('Emerald Block', 'Blocco di smeraldo', 'Изумрудный блок')],  guardian: 'Aurum, the Gilded Hoarder' },
  { gem: 'rime',     dungeon: 'The Frozen Cathedral', centre: ['🧊', L('Blue Ice', 'Ghiaccio azzurro', 'Синий лёд')],             guardian: 'Isolde, the White Silence' },
  { gem: 'tempest',  dungeon: 'The Tempest Spire',    centre: ['🌬️', L('Breeze Rod', 'Verga di brezza', 'Вихревой стержень')],        guardian: 'Kaelos, the Unbroken Storm',
    note: L('The parkour can only be crossed with wind charges.', 'Il parkour si attraversa solo con le cariche di vento.', 'Паркур можно пройти только с зарядами ветра.') },
  { gem: 'umbral',   dungeon: 'The Hollow Between',   centre: ['💀', L('Wither Skeleton Skull', 'Teschio di scheletro di Wither', 'Череп визер-скелета')], guardian: 'Sable, the Quiet Knife' },
  { gem: 'lumen',    dungeon: 'The Sky Sanctum',      centre: ['🗿', L('Totem of Undying', 'Totem dell\'immortalità', 'Тотем бессмертия')], guardian: 'Auriel, the Last Light',
    note: L('The parkour can only be crossed with wind charges.', 'Il parkour si attraversa solo con le cariche di vento.', 'Паркур можно пройти только с зарядами ветра.') },
  { gem: 'echo',     dungeon: 'The Listening Deep',   centre: ['🌀', L('Echo Shard', 'Scheggia di risonanza', 'Осколок эха')],       guardian: 'Hollowmaw, the Listener',
    note: L('The pit is crossed in the dark.', 'Il baratro si attraversa al buio.', 'Пропасть преодолевают в темноте.') },
  { gem: 'briar',    dungeon: 'The Overgrowth',       centre: ['🥚', L('Sniffer Egg', 'Uovo di fiutatore', 'Яйцо нюхача')],       guardian: 'Morwen, the Thorn Queen' },
  { gem: 'anchor',   dungeon: 'The Drowned Citadel',  centre: ['🌊', L('Heart of the Sea', 'Cuore del mare', 'Сердце моря')],    guardian: 'Thalassar, the Drowned Admiral' },
  { gem: 'chrono',   dungeon: 'The Hour Vault',       centre: ['🧭', L('Recovery Compass', 'Bussola del recupero', 'Возвратный компас')], guardian: 'Aeon, the Hour Thief' },
  { gem: 'gambit',   dungeon: 'The Back Room',        centre: ['🗝️', L('Ominous Trial Key', 'Chiave della prova minacciosa', 'Зловещий ключ испытаний')], guardian: 'The Dealer, the House' },
];

// ── The Forge ───────────────────────────────────────────────────────────────
export const FORGE = {
  // The Forge block's recipe, row by row (Forge plugin). Opens 3 days in.
  recipe: [['🟫', '⚒️', '🟫'], ['⬛', '🛠️', '⬛'], ['💎', '🔥', '💎']],
  recipeKey: [['🟫', L('Netherite Scrap', 'Frammento di netherite', 'Незеритовый лом')], ['⚒️', L('Anvil', 'Incudine', 'Наковальня')], ['⬛', L('Obsidian', 'Ossidiana', 'Обсидиан')],
              ['🛠️', L('Smithing Table', 'Banco da forgiatura', 'Стол кузнеца')], ['💎', L('Diamond Block', 'Blocco di diamante', 'Алмазный блок')], ['🔥', L('Blast Furnace', 'Forno fusorio', 'Плавильная печь')]],
  // The Cold Forge: a Forge in the middle. Opens 6 days in.
  coldRecipe: [['🧊', '🟪', '🧊'], ['🟪', '🔨', '🟪'], ['🧊', '⭐', '🧊']],
  coldKey: [['🧊', L('Blue Ice', 'Ghiaccio azzurro', 'Синий лёд')], ['🟪', L('Netherite Ingot', 'Lingotto di netherite', 'Незеритовый слиток')], ['🔨', L('Forge', 'Forgia', 'Кузница')], ['⭐', L('Nether Star', 'Stella del Nether', 'Звезда Незера')]],
  cost:     L('2 Netherite Scrap a try', '2 Frammenti di netherite per tentativo', '2 незеритовых лома за попытку'),
  coldCost: L('2 Netherite Ingots a try', '2 Lingotti di netherite per tentativo', '2 незеритовых слитка за попытку'),
  strikes:  5,
  timeout:  6,      // seconds before a strike counts as a miss
  grades: [
    { key: 'flawless', min: '85%', max: '100%', color: '#c07bff', name: L('Flawless', 'Flawless', 'Flawless'),
      text: L('Two buffs: you pick the first from the piece\'s list, at top strength; the second is random, at middle strength. Announced to the whole server.', 'Due potenziamenti: il primo lo scegli dalla lista del pezzo, alla forza massima; il secondo è casuale, di forza media. Viene annunciato a tutto il server.', 'Два усиления: первое ты выбираешь из списка для этой вещи, на максимальной силе; второе — случайное, средней силы. Об этом узнаёт весь сервер.') },
    { key: 'good', min: '60%', max: '84%', color: '#5fe36a', name: L('Good', 'Good', 'Good'),
      text: L('One buff at middle strength.', 'Un potenziamento di forza media.', 'Одно усиление средней силы.') },
    { key: 'okay', min: '35%', max: '59%', color: '#ffd84a', name: L('Okay', 'Okay', 'Okay'),
      text: L('One buff at the weakest strength.', 'Un potenziamento alla forza minima.', 'Одно усиление минимальной силы.') },
    { key: 'botched', min: '0%', max: '34%', color: '#ff4a4a', name: L('Botched', 'Botched', 'Botched'),
      text: L('No buff, and the piece is left nearly broken — and can never be forged again.', 'Nessun potenziamento, e il pezzo resta quasi rotto — e non si potrà mai più forgiare.', 'Никакого усиления, а вещь остаётся почти сломанной — и её больше никогда нельзя будет ковать.') },
  ],
  // [name, okay, good, flawless, stat]
  buffs: [
    { slot: L('Helmet', 'Elmo', 'Шлем'), icon: '🪖', rows: [
      ['Vitality', '+1', '+2', '+5', L('Max Health', 'Max Health', 'Max Health')],
      ['Resolve', '+0.5', '+1', '+2.5', L('Armor Toughness', 'Armor Toughness', 'Armor Toughness')],
      ['Deep Breath', '+1', '+2', '+5', L('Breath', 'Breath', 'Breath')],
      ['Steadfast', '+5%', '+10%', '+25%', L('Knockback Resistance', 'Knockback Resistance', 'Knockback Resistance')] ] },
    { slot: L('Chestplate', 'Corazza', 'Нагрудник'), icon: '🛡️', rows: [
      ['Bulwark', '+1', '+2', '+4', L('Armor', 'Armor', 'Armor')],
      ['Resolve', '+1', '+2', '+4', L('Armor Toughness', 'Armor Toughness', 'Armor Toughness')],
      ['Vitality', '+2', '+4', '+8', L('Max Health', 'Max Health', 'Max Health')],
      ['Ironhide', '+10%', '+20%', '+40%', L('Knockback Resistance', 'Knockback Resistance', 'Knockback Resistance')],
      ['Blast Ward', '+20%', '+40%', '+80%', L('Explosion Knockback Res.', 'Explosion Knockback Res.', 'Explosion Knockback Res.')] ] },
    { slot: L('Leggings', 'Gambali', 'Поножи'), icon: '👖', rows: [
      ['Swiftstep', '+3%', '+5%', '+12%', L('Move Speed', 'Move Speed', 'Move Speed')],
      ['Bulwark', '+0.5', '+1', '+2.5', L('Armor', 'Armor', 'Armor')],
      ['Ironhide', '+5%', '+10%', '+25%', L('Knockback Resistance', 'Knockback Resistance', 'Knockback Resistance')],
      ['Resolve', '+0.5', '+1', '+2.5', L('Armor Toughness', 'Armor Toughness', 'Armor Toughness')] ] },
    { slot: L('Boots', 'Stivali', 'Ботинки'), icon: '🥾', rows: [
      ['Featherfall', '−10%', '−20%', '−50%', L('Fall Damage', 'Fall Damage', 'Fall Damage')],
      ['Sure-Footed', '+0.2', '+0.3', '+0.6', L('Step Height', 'Step Height', 'Step Height')],
      ['Swiftstep', '+3%', '+5%', '+12%', L('Move Speed', 'Move Speed', 'Move Speed')],
      ['Ironhide', '+5%', '+10%', '+25%', L('Knockback Resistance', 'Knockback Resistance', 'Knockback Resistance')] ] },
    { slot: L('Sword', 'Spada', 'Меч'), icon: '🗡️', rows: [
      ['Keen', '+0.25', '+0.5', '+1', L('Attack Damage', 'Attack Damage', 'Attack Damage')],
      ['Swift Blade', '+0.05', '+0.1', '+0.2', L('Attack Speed', 'Attack Speed', 'Attack Speed')],
      ['Sweeping Edge', '+10%', '+20%', '+40%', L('Sweep Damage', 'Sweep Damage', 'Sweep Damage')],
      ['Long Reach', '+0.05', '+0.1', '+0.25', L('Attack Reach', 'Attack Reach', 'Attack Reach')] ] },
    { slot: L('Axe', 'Ascia', 'Топор'), icon: '🪓', rows: [
      ['Keen', '+0.25', '+0.5', '+1', L('Attack Damage', 'Attack Damage', 'Attack Damage')],
      ['Swift Blade', '+0.05', '+0.1', '+0.2', L('Attack Speed', 'Attack Speed', 'Attack Speed')],
      ['Lumberjack', '+3', '+7', '+20', L('Chopping Speed', 'Chopping Speed', 'Chopping Speed')],
      ['Long Reach', '+0.05', '+0.1', '+0.25', L('Attack Reach', 'Attack Reach', 'Attack Reach')] ] },
    { slot: L('Pickaxe', 'Piccone', 'Кирка'), icon: '⛏️', rows: [
      ['Excavator', '+6', '+14', '+40', L('Mining Speed', 'Mining Speed', 'Mining Speed')],
      ['Quickbreak', '+50%', '+100%', '+300%', L('Break Speed', 'Break Speed', 'Break Speed')],
      ['Far Reach', '+1', '+2', '+4', L('Block Reach', 'Block Reach', 'Block Reach')],
      ['Deep Diver', '+20%', '+40%', '+80%', L('Underwater Mining', 'Underwater Mining', 'Underwater Mining')] ] },
  ],
  // The Cold Forge's frost techniques: [name, okay, good, flawless, what it does]
  cold: [
    { slot: L('Sword', 'Spada', 'Меч'), icon: '🗡️', rows: [
      ['Grievous Edge', '30%', '40%', '50%', L('hits cut the target\'s healing for 3 s', 'i colpi riducono le cure del bersaglio per 3 s', 'удары ослабляют лечение цели на 3 с')],
      ['Rime', '1 s', '1.5 s', '2 s', L('every 3rd hit in a row freezes the target', 'ogni 3° colpo di fila congela il bersaglio', 'каждый 3-й удар подряд замораживает цель')],
      ['Shatter', '+10%', '+15%', '+25%', L('damage to slowed or frozen targets', 'danno a bersagli rallentati o congelati', 'урон по замедленным или замороженным целям')],
      ['Executioner', '+8%', '+12%', '+20%', L('damage to targets under 30% health', 'danno a bersagli sotto il 30% di vita', 'урон по целям, у которых меньше 30% здоровья')] ] },
    { slot: L('Chestplate', 'Corazza', 'Нагрудник'), icon: '🛡️', rows: [
      ['Frost Shell', '2', '4', '6', L('hearts of ice when brought under 30% health (90 s cooldown)', 'cuori di ghiaccio quando scendi sotto il 30% di vita (cooldown 90 s)', 'ледяные сердца, когда здоровье падает ниже 30% (перезарядка 90 с)')],
      ['Chilling Retort', '1 s', '1.5 s', '2 s', L('whoever hits you in melee is slowed', 'chi ti colpisce in mischia viene rallentato', 'кто бьёт тебя в ближнем бою, тот замедляется')],
      ['Thaw', '30%', '50%', '75%', L('weaker Grievous Wounds, Poison and Wither on you', 'Grievous Wounds, Avvelenamento e Avvizzimento più deboli su di te', 'Grievous Wounds, Отравление и Иссушение действуют на тебя слабее')],
      ['Cold Snap', '20%', '30%', '50%', L('less from the first hit after 10 s untouched', 'meno danno dal primo colpo dopo 10 s senza essere colpito', 'меньше урона от первого удара после 10 с без попаданий по тебе')] ] },
    { slot: L('Pickaxe', 'Piccone', 'Кирка'), icon: '⛏️', rows: [
      ['Cold Fortune', '5%', '10%', '20%', L('chance of one more drop from an ore', 'probabilità di un drop in più da un minerale', 'шанс получить с руды на один предмет больше')],
      ['Lava Seal', '33%', '66%', '100%', L('chance lava you uncover freezes over', 'probabilità che la lava che scopri si solidifichi', 'шанс, что открытая тобой лава застынет')],
      ['Deep Cold', '30%', '50%', '80%', L('weaker Mining Fatigue on you', 'Affaticamento più debole su di te', 'Утомление действует на тебя слабее')],
      ['Hardened Haft', '25%', '40%', '50%', L('slower wear (after Unbreaking)', 'si consuma più piano (oltre a Indistruttibilità)', 'изнашивается медленнее (поверх Прочности)')] ] },
  ],
  // Runes: [name, common, rare, epic, stat]
  runes: [
    { slot: L('Weapon', 'Arma', 'Оружие'), icon: '⚔️', rows: [
      ['Brutal Edge', '+1.5', '+3', '+6', L('Attack Damage', 'Attack Damage', 'Attack Damage')],
      ['Frenzy', '+0.15', '+0.3', '+0.6', L('Attack Speed', 'Attack Speed', 'Attack Speed')],
      ['Reach', '+0.1', '+0.2', '+0.4', L('Attack Reach', 'Attack Reach', 'Attack Reach')],
      ['Sweeper', '+30%', '+60%', '+120%', L('Sweep Damage', 'Sweep Damage', 'Sweep Damage')] ] },
    { slot: L('Chestplate', 'Corazza', 'Нагрудник'), icon: '🛡️', rows: [
      ['Titan\'s Heart', '+2', '+3', '+6', L('Max Health', 'Max Health', 'Max Health')],
      ['Aegis', '+2', '+4', '+8', L('Armor', 'Armor', 'Armor')],
      ['Unshakable', '+5%', '+10%', '+20%', L('Knockback Resistance', 'Knockback Resistance', 'Knockback Resistance')],
      ['Juggernaut', '+2', '+4', '+8', L('Armor Toughness', 'Armor Toughness', 'Armor Toughness')],
      ['Featherweight', '+5%', '+10%', '+20%', L('Move Speed', 'Move Speed', 'Move Speed')] ] },
    { slot: L('Pickaxe', 'Piccone', 'Кирка'), icon: '⛏️', rows: [
      ['Deep Vein', '+10', '+25', '+60', L('Mining Speed', 'Mining Speed', 'Mining Speed')],
      ['Overclock', '+100%', '+200%', '+500%', L('Break Speed', 'Break Speed', 'Break Speed')],
      ['Long Arm', '+0.5', '+1', '+2', L('Block Reach', 'Block Reach', 'Block Reach')],
      ['Prospector', '+1', '+2', '+4', L('Luck', 'Luck', 'Luck')] ] },
  ],
};

// ── PvP ─────────────────────────────────────────────────────────────────────
export const TEAM_COMMANDS = [
  ['/team create <name>', L('Start a team — you\'re the leader.', 'Crea un team — sei il leader.', 'Создай команду — ты её лидер.')],
  ['/team invite <player>', L('Leader only. Invite expires after 5 minutes.', 'Solo per il leader. L\'invito scade dopo 5 minuti.', 'Только для лидера. Приглашение действует 5 минут.')],
  ['/team accept · /team deny', L('Answer an invite.', 'Rispondi a un invito.', 'Ответь на приглашение.')],
  ['/team leave', L('Leave (leadership passes to the longest-serving member).', 'Esci (il ruolo di leader passa a chi è nel team da più tempo).', 'Выйди из команды (лидерство переходит к участнику с самым большим стажем).')],
  ['/team kick <player> · /team disband', L('Leader only.', 'Solo per il leader.', 'Только для лидера.')],
  ['/team list · /team info [player]', L('See a roster.', 'Vedi i membri.', 'Посмотри состав команды.')],
  ['/tc <message>', L('Private team chat, wherever they are.', 'Chat privata del team, ovunque siano.', 'Закрытый чат команды — где бы ни находились её участники.')],
];

export const TEAM_PERKS = [
  ['iron_sword', '🚫', L('No friendly fire from abilities', 'Niente fuoco amico dalle abilità', 'Способности не бьют по своим'), L('Gem and item abilities can\'t hurt teammates. Normal sword hits still do, so watch your swing.', 'Le abilità di gemme e oggetti non feriscono i compagni. I normali colpi di spada invece sì, quindi occhio a dove colpisci.', 'Способности самоцветов и предметов не ранят союзников. Обычные удары мечом ранят, так что бей аккуратно.')],
  ['chest', '📦', L('Shared Team Chest', 'Team Chest condivisa', 'Общий Team Chest'), L('A live, always-in-sync inventory only your team can open. Needs 2+ members.', 'Un inventario sempre sincronizzato che solo il tuo team può aprire. Servono 2+ membri.', 'Всегда синхронизированный инвентарь, который может открыть только твоя команда. Нужно от 2 участников.')],
  ['glow_ink_sac', '👁️', L('Teammate glow', 'Bagliore dei compagni', 'Подсветка союзников'), L('Craft a Sight Vial, sneak + right-click to toggle: your team glows through walls, even invisible. Only your team sees it.', 'Crafta una Sight Vial, shift + tasto destro per attivarla: il tuo team brilla attraverso i muri, anche se invisibile. Lo vede solo il tuo team.', 'Скрафти Sight Vial и переключай эффект через Shift + ПКМ: твоя команда светится сквозь стены, даже под невидимостью. Это видит только твоя команда.')],
  ['heart', '❤️', L('Low-health alerts', 'Avvisi di vita bassa', 'Оповещения о низком здоровье'), L('Everyone is pinged when a teammate drops below 30% health.', 'Tutti ricevono un avviso quando un compagno scende sotto il 30% di vita.', 'Все получают сигнал, когда у союзника остаётся меньше 30% здоровья.')],
];

export const BOUNTY_RULES = L([
  '/bounty put <player> opens a chest screen: drop in up to 45 stacks and click Confirm. The target is warned.',
  'Only a player kill claims it — mobs, falls, lava and the void don\'t count; the bounty stays up.',
  'Bounties stack: the killer gets every item from every bounty at once, straight into their inventory (overflow drops at their feet).',
  'You can\'t bounty yourself. The target just has to have played before — they can be offline.',
  'Teammates can\'t kill each other to claim a bounty.',
  '/bounty list opens a menu of everyone with a price on their head (look-only preview). /bounty list <player> gives a quick summary. /bounty cancel <player> takes yours back.',
], [
  '/bounty put <giocatore> apre la schermata di un baule: metti fino a 45 stack e clicca Conferma. Il bersaglio viene avvisato.',
  'La taglia si riscuote solo con un\'uccisione da parte di un giocatore — mob, cadute, lava e vuoto non contano; la taglia resta.',
  'Le taglie si sommano: il killer riceve tutti gli oggetti di tutte le taglie in una volta, direttamente nell\'inventario (l\'eccesso cade ai suoi piedi).',
  'Non puoi mettere una taglia su te stesso. Il bersaglio deve solo aver già giocato — può essere offline.',
  'I compagni di team non possono uccidersi a vicenda per riscuotere una taglia.',
  '/bounty list apre un menu con tutti quelli che hanno una taglia (anteprima in sola lettura). /bounty list <giocatore> dà un riepilogo. /bounty cancel <giocatore> ritira la tua.',
], [
  '/bounty put <игрок> открывает окно сундука: положи до 45 стаков и подтверди. Цель получает предупреждение.',
  'Засчитывается только убийство игроком — мобы, падения, лава и пустота не считаются; награда остаётся.',
  'Награды суммируются: убийца сразу получает все предметы из всех наград прямо в инвентарь (что не влезло, падает к его ногам).',
  'Нельзя назначить награду за собственную голову. Цель просто должна хотя бы раз заходить на сервер — она может быть офлайн.',
  'Союзники по команде не могут убивать друг друга ради награды.',
  '/bounty list открывает меню со всеми, за чью голову назначена награда (только просмотр). /bounty list <игрок> показывает краткую сводку. /bounty cancel <игрок> забирает твою награду обратно.',
]);

// ── Items ───────────────────────────────────────────────────────────────────
export const ITEM_GROUPS = [
  { name: L('Starsteel & Riftborn', 'Starsteel e Riftborn', 'Starsteel и Riftborn'), items: [
    ['🔹', 'Starsteel', L('Starsteel Ore — deepslate flecked with blue and gold, deep down — gives Shards; shards and gold make Ingots. A diamond piece plus ingots in a crafting table makes Starsteel armour or a sword, axe or pickaxe: tougher than diamond, each with a small passive, enchantments kept. Full set — Starguard: when a hit leaves you low, starlight shields you.', 'Il minerale di Starsteel — ardesia profonda screziata di blu e oro, molto in basso — dà Frammenti; frammenti e oro fanno Lingotti. Un pezzo di diamante più lingotti nel banco da lavoro fa un\'armatura Starsteel o una spada, un\'ascia o un piccone: più resistenti del diamante, ognuno con una piccola passiva, incantesimi conservati. Set completo — Starguard: quando un colpo ti lascia con poca vita, la luce delle stelle ti protegge.', 'Руда Starsteel — глубинный сланец с синими и золотыми вкраплениями, глубоко под землёй — даёт осколки; из осколков и золота делают слитки. Алмазная вещь плюс слитки на верстаке дают броню Starsteel или меч, топор или кирку: прочнее алмаза, у каждой вещи небольшой пассивный эффект, зачарования сохраняются. Полный комплект — Starguard: когда удар оставляет тебя почти без здоровья, тебя защищает звёздный свет.')],
    ['🟣', 'Riftborn', L('Only one of each piece and tool exists. A Starsteel piece plus Rift Cores (from red rifts and bosses): far stronger, fireproof, better passives. If one is destroyed, or nobody sees it for 14 days, it can be forged again. Full set — Riftstep: when a hit leaves you low, the rift pulls you out of the fight.', 'Esiste un solo esemplare di ogni pezzo e strumento. Un pezzo Starsteel più dei Rift Core (dalle rift rosse e dai boss): molto più forti, ignifughi, passive migliori. Se uno viene distrutto, o nessuno lo vede per 14 giorni, si può forgiare di nuovo. Set completo — Riftstep: quando un colpo ti lascia con poca vita, la rift ti tira fuori dallo scontro.', 'Каждая вещь и каждый инструмент существуют в единственном экземпляре. Вещь Starsteel плюс Rift Core (из красных рифтов и с боссов): гораздо сильнее, не горит, пассивные эффекты лучше. Если такую вещь уничтожат или её никто не увидит 14 дней, её можно выковать заново. Полный комплект — Riftstep: когда удар оставляет тебя почти без здоровья, рифт выдёргивает тебя из боя.')],
    ['💗', 'Gem Shard & Gem Cluster', L('Gem Ore — deepslate with pink crystals, very deep — gives Gem Shards; four make a Gem Cluster. They\'re the frames of the gem vault keys.', 'Il minerale di gemma — ardesia profonda con cristalli rosa, molto in basso — dà Gem Shard; quattro fanno un Gem Cluster. Sono le cornici delle chiavi dei caveau delle gemme.', 'Руда самоцветов — глубинный сланец с розовыми кристаллами, очень глубоко — даёт Gem Shard; из четырёх получается Gem Cluster. Это рамки для ключей от хранилищ самоцветов.')],
  ]},
  { name: L('Eclissi', 'Eclissi', 'Eclissi'), items: [
    ['☀️', 'Alba', L('The light blade, one of two, and only one exists. F throws it, and it really leaves your hand. F again pulls on the chain: if it bit a block you fly to it, if it bit someone they fly to you. Swing on the chain with WASD, Shift lets go and keeps your speed. By day its throws hit 15% harder and make people glow.',
                    'La lama della luce, una delle due, e ne esiste una sola. F la lancia, e la lama parte davvero dalla tua mano. Premi di nuovo F per tirare la catena: se si è conficcata in un blocco voli lì, se ha preso qualcuno è lui a volare da te. Con WASD ti dondoli sulla catena, Shift la molla e mantieni la velocità. Di giorno i suoi lanci fanno il 15% di danno in più e fanno brillare il bersaglio.',
                    'Клинок света, один из двух, и существует он в единственном экземпляре. F бросает его — и он по-настоящему вылетает из руки. Повторное F тянет за цепь: если клинок вонзился в блок, ты летишь к нему, если в кого-то — тот летит к тебе. На цепи можно раскачиваться с WASD, Shift отпускает её с сохранением скорости. Днём его броски бьют на 15% сильнее и подсвечивают цель.')],
    ['🌙', 'Tramonto', L('The shadow blade, the other half: the same throws and pulls. By night its throws slow people for 3 seconds and give them Darkness. Two people can hold one each, or one person both.',
                    'La lama dell\'ombra, l\'altra metà: stessi lanci e stesse trazioni. Di notte i suoi lanci rallentano per 3 secondi e danno Oscurità. Due persone possono tenerne una a testa, o una sola persona entrambe.',
                    'Клинок тени, вторая половина: те же броски и притягивания. Ночью его броски замедляют на 3 секунды и накладывают Тьму. Два человека могут держать по одному клинку, или один — оба.')],
    ['🌑', 'Eclissi', L('Both blades joined (Sneak + F, 1 Polvere): half a block more reach, every swing hits twice, a throw bounces on three times. Chain different moves (a throw, a pull, a swing on the chain, a crater, a star) and each makes the next hit 20% harder, up to +80%; speed adds damage too. Pull someone up in the air, look down and hit: straight into the ground. Die and it leaves you, and your killer gets nothing. It can\'t be dropped or stored.',
                    'Le due lame unite (Shift + F, 1 Polvere): mezzo blocco di portata in più, ogni fendente colpisce due volte, un lancio rimbalza altre tre volte. Concatena mosse diverse (un lancio, una trazione, un dondolo sulla catena, un cratere, una stella) e ognuna rende il colpo dopo più forte del 20%, fino al +80%; anche la velocità aggiunge danno. Tira qualcuno su in aria, guarda in basso e colpisci: dritto nel terreno. Se muori, la lama ti abbandona e chi ti uccide non prende niente. Non si può buttare né riporre.',
                    'Оба клинка вместе (Shift + F, 1 Polvere): на полблока больше дальность, каждый взмах бьёт дважды, бросок отскакивает ещё три раза. Чередуй разные приёмы (бросок, притягивание, раскачку на цепи, кратер, звезду) — каждый усиливает следующий удар на 20%, до +80%; скорость тоже добавляет урон. Подтяни кого-нибудь в воздух, посмотри вниз и ударь — прямо в землю. Если умрёшь, клинок покинет тебя, и твой убийца ничего не получит. Его нельзя выбросить или убрать в хранилище.')],
    ['✨', 'Polvere di Stelle', L('Stardust: 1 Starsteel Shard makes 4. Every throw costs 1, and so does joining the blades.',
                    'Polvere di Stelle: 1 Starsteel Shard ne fa 4. Ogni lancio costa 1, e anche unire le lame.',
                    'Polvere di Stelle: из 1 Starsteel Shard получается 4. Каждый бросок стоит 1 штуку, как и соединение клинков.')],
    ['🌠', 'Stella Cadente', L('2 Polvere and a glowstone dust make 2. In the off hand, right-click: a star drifts out through the air, and the blade holds on to it like a block. Star, pull, swing, let go, next star: that\'s how you cross the sky. In a fight they\'re no way out: 5 seconds between stars, and they don\'t drift.',
                    '2 Polvere e una polvere di luminite ne fanno 2. Nella mano secondaria, tasto destro: una stella si allontana lenta nell\'aria e la lama ci si aggrappa come a un blocco. Stella, trazione, dondolo, lascia, stella successiva: così si attraversa il cielo. In combattimento non sono una via di fuga: 5 secondi tra una stella e l\'altra, e non si allontanano.',
                    'Из 2 Polvere и светокаменной пыли получается 2. Возьми во вторую руку и нажми ПКМ: звезда медленно улетает по воздуху, и клинок цепляется за неё, как за блок. Звезда, притягивание, раскачка, отпустить, следующая звезда — так пересекают небо. В бою это не путь к отступлению: 5 секунд между звёздами, и они не улетают.')],
    ['🔆', 'Sigillo dell\'Eclissi', L('32 Polvere, a Nether Star, 4 Echo Shards and 4 Glowstone. Used at sunrise or sunset it opens the Sottosopra, a ruined copy of the place you stand in, for you alone. The blades\' makers wait inside, and they fight for them. Win and a free blade is yours; die and you lose everything you carry. While both blades are held, nobody can open it.',
                    '32 Polvere, una Stella del Nether, 4 Schegge di risonanza e 4 Luminite. Usato all\'alba o al tramonto apre il Sottosopra, una copia in rovina del posto in cui sei, solo per te. Dentro ti aspettano gli autori delle lame, pronti a combattere per tenersele. Vinci e una lama libera è tua; muori e perdi tutto ciò che porti. Finché entrambe le lame hanno un possessore, nessuno può aprirlo.',
                    '32 Polvere, Звезда Незера, 4 осколка эха и 4 светокамня. Если использовать на рассвете или закате, открывает Sottosopra — разрушенную копию места, где ты стоишь, только для тебя. Внутри ждут создатели клинков, и они сражаются за них. Победишь — свободный клинок твой; умрёшь — потеряешь всё, что при тебе. Пока у обоих клинков есть владельцы, открыть его не может никто.')],
  ]},
  { name: L('Relics', 'Reliquie', 'Реликвии'), items: [
    ['🥾', 'Blast Boots', L('Explosions barely hurt and throw you up instead — and that landing doesn\'t hurt. Every other fall hurts more.', 'Le esplosioni ti fanno pochissimo danno e invece ti lanciano in alto — e quell\'atterraggio non fa male. Ogni altra caduta fa più male.', 'Взрывы почти не ранят, а вместо этого подбрасывают тебя — и такое приземление не причиняет урона. Любое другое падение больнее.')],
    ['🥚', 'Dragon Egg', L('[ENTRY REDACTED]', '[VOCE OSCURATA]', '[ДАННЫЕ ЗАСЕКРЕЧЕНЫ]'), true],
    ['🎩', 'Vanishing Cap', L('Put it on and for 1 minute nobody sees you — not your armour, not what you hold, not even the cap — and mobs forget you. Attack someone and you\'re revealed. Then it slips off into your pack and rests for 2 minutes.', 'Indossalo e per 1 minuto nessuno ti vede — né l\'armatura, né ciò che tieni in mano, nemmeno il cappello — e i mob si dimenticano di te. Se attacchi qualcuno, torni visibile. Poi scivola nel tuo inventario e si riposa per 2 minuti.', 'Надень — и 1 минуту тебя никто не видит: ни брони, ни того, что в руках, ни даже шапки, а мобы забывают о тебе. Ударишь кого-нибудь — и тебя снова видно. Потом она соскальзывает в инвентарь и отдыхает 2 минуты.')],
    ['🕰️', 'The Stopped Clock', L('A boss reward — whoever lands the killing blow takes it. Right-click: time stops for everyone else within 8 blocks, players and bots alike. For 4 seconds they can\'t move, swing, shoot, eat or use anything (they can still look around, and still be hit). You aren\'t frozen. Reusable, 2-minute cooldown. A boss can never be stopped by it.', 'Ricompensa di un boss — la prende chi sferra il colpo mortale. Tasto destro: il tempo si ferma per tutti gli altri nel raggio di 8 blocchi, giocatori e bot. Per 4 secondi non possono muoversi, colpire, sparare, mangiare né usare nulla (possono ancora guardarsi intorno e subire colpi). Tu non resti bloccato. Riutilizzabile, cooldown di 2 minuti. Non può mai fermare un boss.', 'Награда за босса — достаётся тому, кто нанёс смертельный удар. ПКМ: время останавливается для всех остальных в радиусе 8 блоков, и для игроков, и для ботов. 4 секунды они не могут двигаться, бить, стрелять, есть или что-либо использовать (но могут осматриваться, и по ним можно бить). Тебя это не замораживает. Многоразового использования, перезарядка 2 минуты. Босса так остановить нельзя.')],
  ]},
  { name: L('Potions', 'Pozioni', 'Зелья'), items: [
    ['⚔️', 'Combat Potion', L('Fire Resistance, Speed and Strength II in one. Brew a Battle Catalyst (blaze rods, magma cream, sugar and a diamond) into a Potion of Strength II. Glowstone: Speed II.', 'Resistenza al fuoco, Velocità e Forza II in una. Distilla un Battle Catalyst (verghe di blaze, crema di magma, zucchero e un diamante) in una Pozione di forza II. Polvere di luminite: Velocità II.', 'Огнестойкость, Скорость и Сила II в одном зелье. Свари Battle Catalyst (огненные стержни, сгусток магмы, сахар и алмаз) с зельем силы II. Светокаменная пыль: Скорость II.')],
    ['⛏️', 'Potion of Haste', L('An amethyst shard on an Awkward Potion. Corrupted: Mining Fatigue.', 'Una scheggia di ametista su una Pozione strana. Corrotta: Affaticamento.', 'Осколок аметиста в мутное зелье. Испорченное: Утомление.')],
    ['🛡️', 'Potion of Armor Resistance', L('An armadillo scute on an Awkward Potion — your armour wears out half as fast.', 'Una squama di armadillo su una Pozione strana — la tua armatura si consuma la metà.', 'Щиток броненосца в мутное зелье — твоя броня изнашивается вдвое медленнее.')],
    ['💥', 'Potion of Fragility', L('Only from Armor Resistance and a Brittle Eye (4 echo shards round a fermented spider eye). Throw it: armour and shields wear far faster, Unbreaking or not, and every hit does more.', 'Solo da Armor Resistance e un Brittle Eye (4 schegge di risonanza intorno a un occhio di ragno fermentato). Lanciala: armature e scudi si consumano molto più in fretta, Indistruttibilità o no, e ogni colpo fa più danno.', 'Только из зелья Armor Resistance и Brittle Eye (4 осколка эха вокруг маринованного паучьего глаза). Брось его: броня и щиты изнашиваются гораздо быстрее, с Прочностью или без, а каждый удар наносит больше урона.')],
    ['🕊️', 'Elixir of Flight', L('A golden apple on Slow Falling. You fly until it runs out — even starting in mid-air. Not in a fight. Glowstone: faster. Corrupted: Levitation.', 'Una mela d\'oro su una Pozione di caduta lenta. Voli finché dura — anche partendo a mezz\'aria. Non durante uno scontro. Polvere di luminite: più veloce. Corrotta: Levitazione.', 'Золотое яблоко в зелье плавного падения. Ты летаешь, пока оно действует, — даже если начать в воздухе. Не в бою. Светокаменная пыль: быстрее. Испорченное: Левитация.')],
    ['🕶️', 'Potion of Concealment', L('An ink sac on an Awkward Potion. You vanish from the Locator Bar (Tracking Hour included), a Tracker\'s compass and the Echo Gem\'s senses — 2:00, or 5:00 with Redstone. Milk or dying ends it. Drink, splash or lingering.', 'Una sacca d\'inchiostro su una Pozione strana. Sparisci dalla Locator Bar (anche durante la Tracking Hour), dalla bussola di un Tracker e dai sensi della gemma Echo — 2:00, o 5:00 con la polvere di redstone. Il latte o la morte ne annullano l\'effetto. Da bere, da lancio o persistente.', 'Чернильный мешок в мутное зелье. Ты исчезаешь с Locator Bar (в том числе во время Tracking Hour), с компаса Tracker и из чутья самоцвета Echo — на 2:00 или на 5:00 с редстоуновой пылью. Действие прекращают молоко или смерть. Бывает обычным, взрывным и туманным.')],
  ]},
  { name: L('Consumables', 'Consumabili', 'Расходники'), items: [
    ['🪶', 'Phoenix Feather', L('Found in rift vaults. Revives a fallen teammate or restores a spent life. Does nothing outside a rift.', 'Si trova nei caveau delle rift. Rianima un compagno caduto o restituisce una vita. Fuori dalle rift non fa niente.', 'Встречается в хранилищах рифтов. Воскрешает павшего союзника или возвращает потраченную жизнь. Вне рифта ничего не делает.')],
  ]},
  { name: L('Tools', 'Strumenti', 'Инструменты'), items: [
    ['🛠️', 'Wifi Crafting Table / Ender Chest', L('Crafted (they\'re in your recipe book). Right-click to open anywhere; never placed.', 'Si craftano (sono nel ricettario). Tasto destro per aprirli ovunque; non si piazzano.', 'Крафтятся (они есть в книге рецептов). ПКМ открывает их где угодно; ставить их не нужно.')],
    ['🌀', 'Wifi Portal', L('Crafted: flint and steel ringed by obsidian. In the overworld it takes you to the matching spot in the Nether, carving out a room; from the Nether, back where you opened it — once.', 'Si crafta: acciarino circondato da ossidiana. Nell\'overworld ti porta nel punto corrispondente del Nether, scavando una stanza; dal Nether, di nuovo dove l\'hai aperto — una volta sola.', 'Крафтится: огниво в кольце обсидиана. В обычном мире переносит тебя в соответствующую точку Незера, вырезая там комнату; из Незера — обратно к месту, где его открыли, — один раз.')],
    ['🗝️', 'Rift Key', L('2 Echo Shards, an Ender Eye and an Amethyst Shard, shapeless. Lets you join a rift someone else has already started, to help them.', '2 Schegge di risonanza, un Occhio di ender e una Scheggia di ametista, senza forma. Ti fa entrare in una rift già avviata da altri, per aiutarli.', '2 осколка эха, Око Эндера и осколок аметиста, в любом порядке. Позволяет присоединиться к рифту, который уже начал кто-то другой, чтобы помочь.')],
    ['🧭', 'Tracker', L('Staff-given compass. Pick an online player: they\'re warned, and a minute later it locks onto them for 5 minutes. Then it\'s consumed.', 'Bussola data dallo staff. Scegli un giocatore online: viene avvisato e un minuto dopo la bussola punta su di lui per 5 minuti. Poi si consuma.', 'Компас, который выдаёт персонал. Выбери игрока онлайн: он получает предупреждение, а через минуту компас наводится на него на 5 минут. После этого компас исчезает.')],
    ['👁️', 'Sight Vial', L('Craftable. Toggles teammate glow for your whole team.', 'Craftabile. Attiva il bagliore dei compagni per tutto il team.', 'Крафтится. Включает и выключает подсветку союзников для всей команды.')],
    ['🎒', 'Super Bundle', L('Crafted. A bundle with 9 real slots. What you put in stays in, wherever it goes.', 'Si crafta. Un sacchetto con 9 slot veri. Quello che ci metti resta dentro, ovunque vada.', 'Крафтится. Мешок с 9 настоящими слотами — а содержимое хранится в самом предмете.')],
    ['🪨', 'Bedrock Drill', L('Craft a Drill Core, set it on a bedrock block and box it in with four iron blocks, then right-click: 30 seconds later that bedrock is gone — and most of the machine with it.', 'Crafta un Drill Core, mettilo su un blocco di roccia di fondo e chiudilo con quattro blocchi di ferro, poi tasto destro: 30 secondi dopo quella roccia di fondo non c\'è più — e con lei quasi tutta la macchina.', 'Скрафти Drill Core, поставь его на блок бедрока и обложи четырьмя железными блоками, затем ПКМ: через 30 секунд этого бедрока не станет — а вместе с ним и большей части машины.')],
  ]},
  { name: L('Traps', 'Trappole', 'Ловушки'), items: [
    ['💣', 'Landmine', L('Crafted. Planted at your feet, armed until something sets it off: a click, then a TNT-strength blast that breaks blocks. A faint wisp of smoke gives it away. Never goes off on you.', 'Si crafta. Piazzata ai tuoi piedi, armata finché qualcosa non la fa scattare: un clic, poi un\'esplosione da TNT che rompe i blocchi. Un debole filo di fumo la rivela. Non scatta mai su di te.', 'Крафтится. Ставится у тебя под ногами и остаётся взведённой, пока её что-нибудь не активирует: щелчок, затем взрыв силы динамита, ломающий блоки. Выдаёт её лёгкая струйка дыма. На тебе никогда не срабатывает.')],
    ['🥄', 'Fake Trapper', L('Looks like an iron shovel. Mark two corners on soft ground (up to 6 blocks); 5 s later it arms. Anyone who steps in — even you — drops through. A redstone-powered area won\'t spring.', 'Sembra una pala di ferro. Segna due angoli su terreno morbido (fino a 6 blocchi); dopo 5 s si arma. Chiunque ci passi — anche tu — ci cade dentro. Se l\'area riceve redstone non scatta.', 'Выглядит как железная лопата. Отметь два угла на мягком грунте (до 6 блоков); через 5 с ловушка взводится. Любой, кто на неё наступит, — даже ты — проваливается. Участок, запитанный редстоуном, не срабатывает.')],
  ]},
];

// ── Potion recipes (the Alchemy plugin's config.yml and Potion.java) ─────────
// from + with -> name. time: plain, with Redstone, with Glowstone (null: it can't be done). forms: which of
// drink / splash / lingering / arrow it comes in.
const N = {
  awkward: ['Awkward Potion', L('Awkward Potion', 'Pozione strana', 'Мутное зелье')],
  strength: ['Potion of Strength II', L('Potion of Strength II', 'Pozione di forza II', 'Зелье силы II')],
  slowfall: ['Potion of Slow Falling', L('Potion of Slow Falling', 'Pozione di caduta lenta', 'Зелье плавного падения')],
  ferm: ['Fermented Spider Eye', L('Fermented Spider Eye', 'Occhio di ragno fermentato', 'Маринованный паучий глаз')],
  catalyst: ['Battle Catalyst', 'Battle Catalyst'], brittle: ['Brittle Eye', 'Brittle Eye'],
};
const ALL_FORMS = ['drink', 'splash', 'lingering', 'arrow'];
export const BREWS = [
  { name: 'Combat Potion', from: N.strength, with: N.catalyst, time: ['1:30', '3:00', '0:45'], forms: ALL_FORMS,
    does: L('Fire Resistance, Speed I and Strength II. Glowstone makes it Speed II.', 'Resistenza al fuoco, Velocità I e Forza II. Con la polvere di luminite, Velocità II.', 'Огнестойкость, Скорость I и Сила II. Со светокаменной пылью — Скорость II.') },
  { name: 'Potion of Haste', from: N.awkward, with: ['Amethyst Shard', L('Amethyst Shard', 'Scheggia di ametista', 'Осколок аметиста')], time: ['3:00', '8:00', '1:30'], forms: ALL_FORMS,
    does: L('Haste I. Glowstone makes it Haste II.', 'Sollecitudine I. Con la polvere di luminite, Sollecitudine II.', 'Спешка I. Со светокаменной пылью — Спешка II.') },
  { name: 'Potion of Armor Resistance', from: N.awkward, with: ['Armadillo Scute', L('Armadillo Scute', 'Squama di armadillo', 'Щиток броненосца')], time: ['3:00', '8:00', '1:30'], forms: ALL_FORMS,
    does: L('Armour, shields and elytra wear out half as fast. With Glowstone, a quarter as fast.', 'Armatura, scudi ed elitre si consumano la metà. Con la polvere di luminite, un quarto.', 'Броня, щиты и элитры изнашиваются вдвое медленнее. Со светокаменной пылью — вчетверо.') },
  { name: 'Potion of Fragility', from: ['Potion of Armor Resistance', 'Potion of Armor Resistance'], with: N.brittle, time: ['0:40', '1:20', '0:20'], forms: ALL_FORMS,
    does: L('Armour, shields and elytra wear out up to 4 times as fast, and every hit does 10% more. With Glowstone, 20% more. Made to be thrown.', 'Armatura, scudi ed elitre si consumano fino a 4 volte più in fretta e ogni colpo fa il 10% di danno in più. Con la polvere di luminite, il 20%. Fatta per essere lanciata.', 'Броня, щиты и элитры изнашиваются до 4 раз быстрее, а каждый удар наносит на 10% больше урона. Со светокаменной пылью — на 20%. Создано, чтобы бросать.') },
  { name: 'Elixir of Flight', from: N.slowfall, with: ['Golden Apple', L('Golden Apple', 'Mela d\'oro', 'Золотое яблоко')], time: ['2:00', '4:00', '1:00'], forms: ['drink', 'splash'],
    does: L('You fly until it runs out. Glowstone makes you faster. It doesn\'t work within 15 seconds of fighting a player.', 'Voli finché dura. Con la polvere di luminite vai più veloce. Non funziona nei 15 secondi dopo uno scontro con un giocatore.', 'Ты летаешь, пока оно действует. Со светокаменной пылью — быстрее. Не работает в течение 15 секунд после боя с игроком.') },
  { name: 'Potion of Concealment', from: N.awkward, with: ['Ink Sac', L('Ink Sac', 'Sacca d\'inchiostro', 'Чернильный мешок')], time: ['2:00', '5:00', null], forms: ['drink', 'splash', 'lingering'],
    does: L('Hides you from the Locator Bar, Trackers and the Echo Gem. Milk or dying ends it.', 'Ti nasconde dalla Locator Bar, dai Tracker e dalla gemma Echo. Il latte o la morte ne annullano l\'effetto.', 'Скрывает тебя от Locator Bar, компасов Tracker и самоцвета Echo. Действие прекращают молоко или смерть.') },
  { name: 'Potion of Mining Fatigue', from: ['Potion of Haste', 'Potion of Haste'], with: N.ferm, time: ['1:30', '4:00', '0:45'], forms: ALL_FORMS,
    does: L('Mining Fatigue I. Glowstone makes it II.', 'Affaticamento I. Con la polvere di luminite, II.', 'Утомление I. Со светокаменной пылью — II.') },
  { name: 'Potion of Levitation', from: ['Elixir of Flight', 'Elixir of Flight'], with: N.ferm, time: ['0:10', '0:20', '0:05'], forms: ALL_FORMS,
    does: L('Levitation I. Glowstone makes it II.', 'Levitazione I. Con la polvere di luminite, II.', 'Левитация I. Со светокаменной пылью — II.') },
];
// The two ingredients made in a crafting table.
export const REAGENTS = [
  { name: 'Battle Catalyst', rows: [['B', 'M', 'B'], ['S', 'D', 'S'], ['B', 'M', 'B']],
    keys: [['B', L('Blaze Rod', 'Verga di blaze', 'Огненный стержень')], ['M', L('Magma Cream', 'Crema di magma', 'Сгусток магмы')], ['S', L('Sugar', 'Zucchero', 'Сахар')], ['D', L('Diamond', 'Diamante', 'Алмаз')]],
    does: L('Goes into the Combat Potion.', 'Serve per la Combat Potion.', 'Нужен для Combat Potion.') },
  { name: 'Brittle Eye', rows: [['', 'E', ''], ['E', 'F', 'E'], ['', 'E', '']],
    keys: [['E', L('Echo Shard', 'Scheggia di risonanza', 'Осколок эха')], ['F', N.ferm[1]]],
    does: L('Turns Armor Resistance into Fragility.', 'Trasforma la Armor Resistance in Fragility.', 'Превращает Armor Resistance в Fragility.') },
];
// What you add afterwards, as with vanilla's potions.
export const BREW_STEPS = [
  ['redstone', L('Redstone Dust', 'Polvere di redstone', 'Редстоуновая пыль'), L('Lasts longer.', 'Dura di più.', 'Действует дольше.')],
  ['glowstone_dust', L('Glowstone Dust', 'Polvere di luminite', 'Светокаменная пыль'), L('Stronger but shorter. Not together with Redstone.', 'Più forte ma più breve. Non insieme alla redstone.', 'Сильнее, но короче. Не сочетается с редстоуном.')],
  ['gunpowder', L('Gunpowder', 'Polvere da sparo', 'Порох'), L('Makes it a splash potion.', 'La rende una pozione da lancio.', 'Делает зелье взрывным.')],
  ['dragon_breath', L('Dragon\'s Breath', 'Soffio di drago', 'Дыхание дракона'), L('Turns a splash potion into a lingering one. It comes from the End, which is closed for now.', 'Trasforma una pozione da lancio in una persistente. Si trova nell\'End, che per ora è chiuso.', 'Превращает взрывное зелье в туманное. Его добывают в Энде, а он пока закрыт.')],
  ['arrow', L('8 Arrows', '8 Frecce', '8 стрел'), L('Placed round a lingering potion in a crafting table: 8 tipped arrows.', 'Intorno a una pozione persistente nel banco da lavoro: 8 frecce con l\'effetto.', 'Вокруг туманного зелья на верстаке: 8 стрел с эффектом.')],
];

// ── Commands players actually use ───────────────────────────────────────────
export const COMMANDS = [
  ['/guide', L('The in-game guide book — it fills in as the season opens up.', 'La guida in gioco — si riempie man mano che la stagione si apre.', 'Внутриигровая книга-гид — она пополняется по мере того, как раскрывается сезон.')],
  ['/team …  ·  /tc <msg>', L('Teams and team chat.', 'Team e chat di team.', 'Команды и командный чат.')],
  ['/bounty put · cancel · list  ·  /bounties', L('Bounties.', 'Taglie.', 'Награды за голову.')],
  ['/rule8', L('How long until rule 8 takes your one-of-a-kind items.', 'Quanto manca prima che la regola 8 ti tolga i tuoi oggetti unici.', 'Сколько осталось до того, как правило 8 заберёт твои уникальные предметы.')],
  ['/rift leave · status', L('Leave a rift / see its state.', 'Esci da una rift / vedine lo stato.', 'Выйти из рифта / узнать его состояние.')],
  ['/rift journal [player]', L('Your rift record book.', 'Il tuo diario delle rift.', 'Твой журнал рифтов.')],
  ['/rift top [cleared|bosses|rooms|deaths]', L('Server rankings.', 'Classifiche del server.', 'Рейтинги сервера.')],
  ['/alchemy recipes', L('Every potion recipe, in a menu.', 'Tutte le ricette delle pozioni, in un menu.', 'Все рецепты зелий в меню.')],
  ['/forge list', L('Every forge buff and frost technique, with its numbers.', 'Ogni potenziamento della forgia e tecnica del gelo, con i numeri.', 'Все усиления кузницы и морозные техники, с цифрами.')],
];

export const CONTROLS = [
  [L('F (swap hands)', 'F (cambia mano)', 'F (смена рук)'), L('Your gem\'s power', 'Il potere della tua gemma', 'Сила твоего самоцвета')],
  [L('Sneak + F', 'Shift + F', 'Shift + F'), L('Your gem\'s second power', 'Il secondo potere della gemma', 'Вторая сила твоего самоцвета')],
  [L('Right-click / Sneak + right-click', 'Tasto destro / Shift + tasto destro', 'ПКМ / Shift + ПКМ'), L('A relic\'s powers (The Stopped Clock…)', 'I poteri delle reliquie (The Stopped Clock…)', 'Силы реликвий (The Stopped Clock…)')],
];

// ── FAQ ─────────────────────────────────────────────────────────────────────
export const FAQ = [
  [L('When does everything open?', 'Quando si apre tutto?', 'Когда откроется всё?'),
   L('A piece at a time over the first nine days — see "The season" on the Rules page. The in-game guide (/guide) gets a new page each time something opens.', 'Un pezzo alla volta nei primi nove giorni — vedi "La stagione" nella pagina Regole. Nella guida in gioco (/guide) compare una pagina nuova ogni volta che si sblocca qualcosa.', 'По частям в течение первых девяти дней — см. «Сезон» на странице «Правила». Во внутриигровом гиде (/guide) появляется новая страница каждый раз, когда что-то открывается.')],
  [L('What happened to races and the race weapons?', 'Che fine hanno fatto le razze e le armi di razza?', 'Что стало с расами и расовым оружием?'),
   L('They\'re gone — no rolls, no race items. The twelve gems took their place: one of each, won in the Rift\'s gem vaults.', 'Non ci sono più — niente tiri, niente oggetti di razza. Al loro posto ci sono le dodici gemme: una per tipo, da conquistare nei caveau delle gemme della Rift.', 'Их больше нет — никаких роллов, никаких расовых предметов. Их место заняли двенадцать самоцветов: каждый в единственном экземпляре, их добывают в хранилищах самоцветов в Rift.')],
  [L('Do I lose my items if I die in the Rift?', 'Perdo gli oggetti se muoio nella Rift?', 'Теряю ли я вещи, если умираю в Rift?'),
   L('No — a killing blow knocks you down, a teammate can pick you up, and bleeding out only costs a life. Losing the whole rift (everyone out of lives, or time runs out) costs everything you carry. Your XP stays.', 'No — un colpo letale ti mette a terra, un compagno può rialzarti, e dissanguarti costa solo una vita. Perdere la rift intera (tutti senza vite o tempo scaduto) ti costa tutto ciò che porti. L\'XP resta.', 'Нет — смертельный удар сбивает тебя с ног, союзник может тебя поднять, а если истечёшь кровью, потеряешь лишь одну жизнь. Проигрыш всего рифта (у всех кончились жизни или вышло время) стоит всего, что при тебе. Опыт остаётся.')],
  [L('I stopped playing for a week — where\'s my gem?', 'Ho smesso di giocare per una settimana — dov\'è la mia gemma?', 'Меня не было неделю — где мой самоцвет?'),
   L('Rule 8: hold a one-of-a-kind item and don\'t really play for 7 days (at least 30 minutes, not AFK) and it\'s lost — free for someone else to win. /rule8 shows how long you have.', 'Regola 8: se tieni un oggetto unico e per 7 giorni non giochi davvero (almeno 30 minuti, non AFK) lo perdi — e qualcun altro può conquistarlo. /rule8 mostra quanto ti resta.', 'Правило 8: если у тебя уникальный предмет и ты 7 дней по-настоящему не играешь (хотя бы 30 минут, не в AFK), ты его теряешь — и его может добыть кто-то другой. /rule8 показывает, сколько у тебя осталось времени.')],
  [L('Can I forge the same piece twice?', 'Posso forgiare due volte lo stesso pezzo?', 'Можно ли ковать одну и ту же вещь дважды?'),
   L('No. Every piece gets exactly one forge, ever — except a Flawless chestplate, sword or pickaxe, which can take a second pass on the Cold Forge.', 'No. Ogni pezzo si forgia una volta sola — tranne corazza, spada o piccone Flawless, che possono avere un secondo passaggio sulla Forgia Fredda.', 'Нет. Каждую вещь можно ковать ровно один раз — кроме нагрудника, меча или кирки с Flawless: их можно ещё раз обработать в Холодной кузнице.')],
  [L('Why is there so little netherite?', 'Perché c\'è così poca netherite?', 'Почему так мало незерита?'),
   L('On purpose. Getting stronger should take time. Netherite comes from rifts, above all the red ones, and beyond it there\'s Starsteel and Riftborn gear.', 'È voluto: diventare più forti deve richiedere tempo. La netherite si trova nelle rift, soprattutto in quelle rosse, e poi ci sono Starsteel e Riftborn.', 'Так задумано. Прогресс должен идти медленно и стабильно. Незерит добывают в рифтах — прежде всего в красных, — а путь наверх — это Starsteel и Riftborn.')],
  [L('Can I use a minimap?', 'Posso usare una minimappa?', 'Можно ли пользоваться миникартой?'),
   L('No — minimaps and maps of any kind are banned. Waypoints are allowed.', 'No — minimappe e mappe di qualsiasi tipo sono vietate. I waypoint sono permessi.', 'Нет — миникарты и любые карты запрещены. Вейпоинты разрешены.')],
  [L('What happens if I log out mid-fight?', 'Cosa succede se esco durante un combattimento?', 'Что будет, если выйти посреди боя?'),
   L('A Zombie spawns in your place. Killing it counts as killing you — your loot drops.', 'Al tuo posto compare uno zombi. Ucciderlo vale come uccidere te — il tuo bottino cade.', 'На твоём месте появляется зомби. Убить его — всё равно что убить тебя: выпадает твой лут.')],
  [L('Where are the rules?', 'Dove sono le regole?', 'Где правила?'),
   L('On the Rules page, and in the Discord.', 'Nella pagina Regole, e sul Discord.', 'На странице «Правила» и в Discord.')],
];

// ── Special mechanics ───────────────────────────────────────────────────────
export const DIMENSIONS = [
  { key: 'nether', id: 'nether', tex: 'netherrack', icon: '🔥', name: L('The Nether', 'Il Nether', 'Незер'), opensAfterHours: 2,
    text: L('Opens two hours into the season, when the border grows to 2,500 blocks each way.', 'Si apre due ore dopo l\'inizio della stagione, quando il confine si allarga a 2.500 blocchi in ogni direzione.', 'Открывается через два часа после начала сезона, когда граница расширяется до 2500 блоков в каждую сторону.') },
  { key: 'end', id: 'finale', tex: 'ender_eye', icon: '🌌', name: L('The End', 'L\'End', 'Энд'), opensAt: '2027-01-02T18:00:00+01:00',
    text: L('Opens with the final battle: Saturday 2 January, 18:00 Italian time. Its portals work from then on.',
            'Si apre con la battaglia finale: sabato 2 gennaio, alle 18:00 ora italiana. Da lì i suoi portali funzionano.',
            'Откроется вместе с финальной битвой: суббота, 2 января, 18:00 по итальянскому времени (20:00 по Москве). С этого момента порталы работают.') },
];

export const MECHANICS = [
  { tex: 'ender_pearl', icon: '🟣', title: L('Pearls never vanish', 'Le perle non spariscono', 'Жемчуг не пропадает'),
    text: L('A thrown ender pearl stays until it pulls you: logging out, changing world or a restart don\'t eat it, and a stasis pearl survives your death. A pearl thrown mid-fight still disappears when you die.',
            'Una perla di ender lanciata resta finché non ti trasporta: uscire, cambiare mondo o un riavvio non la cancellano, e una perla in stasi sopravvive alla tua morte. Una perla lanciata in combattimento sparisce comunque quando muori.',
            'Брошенный эндер-жемчуг остаётся, пока не перенесёт тебя: выход из игры, смена мира или рестарт его не уничтожают, а стазис-жемчуг переживает твою смерть. Жемчуг, брошенный посреди боя, всё же исчезает, если ты умрёшь.') },
  { tex: 'end_crystal', icon: '💎', title: L('No crystal or anchor PvP', 'Niente PvP con cristalli o ancore', 'Никакого PvP на кристаллах и якорях'),
    text: L('End Crystals and Respawn Anchors can\'t be used to damage players.',
            'I Cristalli dell\'End e le Ancore della rinascita non possono danneggiare i giocatori.',
            'Кристаллами Энда и якорями возрождения нельзя наносить урон игрокам.') },
  { tex: 'netherite_chestplate', icon: '⛓️', title: L('Netherite armor is disabled', 'Armatura di netherite disattivata', 'Незеритовая броня отключена'),
    text: L('Armor can\'t be upgraded to netherite at the smithing table — there are other ways to get it. Netherite tools and weapons are crafted as normal.',
            'L\'armatura non si può potenziare in netherite al banco da forgiatura — ci sono altri modi per ottenerla. Strumenti e armi di netherite si craftano normalmente.',
            'Броню нельзя улучшить до незеритовой на столе кузнеца — есть другие способы её получить. Незеритовые инструменты и оружие крафтятся как обычно.') },
  { tex: 'invisibility_potion', icon: '🫥', title: L('Invisible kills are anonymous', 'Uccisioni invisibili anonime', 'Убийства под невидимостью анонимны'),
    text: L('Kill a player while invisible and your name is hidden from the death message.',
            'Se uccidi un giocatore mentre sei invisibile, il tuo nome non compare nel messaggio di morte.',
            'Если убьёшь игрока под невидимостью, твоё имя не появится в сообщении о смерти.') },
  { tex: 'emerald', icon: '🧑‍🌾', title: L('Endless villager trades', 'Scambi infiniti coi villici', 'Бесконечная торговля с крестьянами'),
    text: L('Villager trades restock infinitely — they never lock.', 'Gli scambi dei villici si rigenerano all\'infinito — non si bloccano mai.', 'Сделки крестьян пополняются бесконечно — они никогда не блокируются.') },
];

export const COMBAT_RULES = L([
  'Ender Pearl cooldown: <b>35 seconds</b>.',
  'Golden Apple cooldown: <b>1 second</b>.',
  '<b>Combat logging</b> spawns a Zombie in your place. Killing it counts exactly like killing you: it drops your loot and is a valid kill for your attacker.',
  '<b>Limits per fight:</b> 3 Totems, 64 Golden Apples, 5 Enchanted Golden Apples and 16 Ender Pearls. It counts what you use, wherever it comes from (Ender Chest and Shulkers too). After that, Totems don\'t save you and the rest can\'t be used. Back to zero after <b>3 minutes</b> without a hit between you and another player, or when you die.',
], [
  'Cooldown delle Perle di ender: <b>35 secondi</b>.',
  'Cooldown delle Mele d\'oro: <b>1 secondo</b>.',
  '<b>Uscire in combattimento</b> fa comparire uno zombi al tuo posto. Ucciderlo vale esattamente come uccidere te: lascia il tuo bottino e conta come uccisione valida per chi ti attaccava.',
  '<b>Limiti per combattimento:</b> 3 Totem, 64 Mele d\'oro, 5 Mele d\'oro incantate e 16 Perle di ender. Conta quello che usi, da qualunque parte arrivi (anche da Ender Chest e Shulker). Oltre il limite i Totem non ti salvano e il resto non si può usare. Si azzera dopo <b>3 minuti</b> senza colpi tra te e un altro giocatore, o quando muori.',
], [
  'Перезарядка эндер-жемчуга: <b>35 секунд</b>.',
  'Перезарядка золотого яблока: <b>1 секунда</b>.',
  '<b>Выход из игры в бою</b> оставляет на твоём месте зомби. Убить его — ровно то же самое, что убить тебя: выпадает твой лут, и атакующему засчитывается убийство.',
  '<b>Лимиты на один бой:</b> 3 тотема, 64 золотых яблока, 5 зачарованных золотых яблок и 16 эндер-жемчужин. Считается то, что ты использовал, откуда бы оно ни взялось (эндер-сундук и шалкеры тоже). Сверх лимита тотемы не спасают, а остальное нельзя использовать. Счёт обнуляется через <b>3 минуты</b> без ударов между тобой и другим игроком или после смерти.',
]);

// ── Rules ───────────────────────────────────────────────────────────────────
export const RULES_DISCORD = L([
  'Mutual respect: no serious insults, racism, NSFW or discriminatory content.',
  'No spamming, flooding, or advertising other servers/Discords without permission.',
  'Use channels for their intended purpose (help in the help channel, etc.).',
  'No doxxing or sharing others\' personal info.',
  'Staff decisions are final. If you disagree, open a ticket instead of arguing publicly.',
  'Keep nicknames and avatars appropriate (no NSFW or offensive images).',
  'PvP being intense in-game doesn\'t excuse toxic behavior in Discord chat.',
], [
  'Rispetto reciproco: niente insulti gravi, razzismo, contenuti NSFW o discriminatori.',
  'Niente spam, flood o pubblicità di altri server/Discord senza permesso.',
  'Usa i canali per il loro scopo (aiuto nel canale aiuto, ecc.).',
  'Niente doxxing o condivisione di dati personali altrui.',
  'Le decisioni dello staff sono definitive. Se non sei d\'accordo, apri un ticket invece di discutere in pubblico.',
  'Nickname e avatar appropriati (niente immagini NSFW o offensive).',
  'Un PvP intenso in gioco non giustifica comportamenti tossici nella chat di Discord.',
], [
  'Взаимное уважение: никаких серьёзных оскорблений, расизма, NSFW и дискриминационного контента.',
  'Никакого спама, флуда и рекламы других серверов/Discord без разрешения.',
  'Используй каналы по назначению (помощь — в канале помощи и т. д.).',
  'Никакого доксинга и распространения чужих личных данных.',
  'Решения персонала окончательны. Есть возражения — открой тикет вместо публичных споров.',
  'Ники и аватарки должны быть приличными (никаких NSFW и оскорбительных изображений).',
  'Жёсткое PvP в игре не оправдывает токсичное поведение в чате Discord.',
]);

export const RULES_GAME = L([
  '<b>PvP is allowed everywhere</b> except explicitly marked safe zones (if any). No complaints about being killed or looted.',
  '<b>No cheating</b>: no hacked clients, X-ray or mods that give an unfair advantage. No minimaps or maps of any kind — waypoints are allowed. <b>Permanent ban.</b>',
  'No lag machines, and no farms built to lag the server.',
  'No item duping or bug exploiting — report bugs to staff instead.',
  'Respect other players\' builds: raiding and stealing are allowed, but pointless destructive griefing (random TNT spam, wiping whole builds for no reason) is not.',
  'No alt accounts to get around the whitelist, bans or rules.',
  'Staff can step in for bug abuse or behavior that ruins the experience for everyone.',
  'If you hold a one-of-a-kind item (a gem, a Riftborn piece or a unique relic) and don\'t really play for 7 days — at least 30 minutes, not AFK — you lose it. (Logging in and leaving right after does not count.)',
  'Contracts are binding on the signer and the book owner: breaking one has consequences from the admins. To count, a contract must contain the word "contract" somewhere in its text and be signed by the second party.',
  '<b>Using an Elytra to run away is prohibited</b> (temp-ban and death).',
  'Max team size is 5. Every team must be created with the in-game team system; teams not registered in-game, or with extra members, will be punished.',
  'Killing a teammate for their bounty is not allowed.',
  '<b>No throwing gems away to farm their vault.</b> Don\'t get rid of a gem on purpose (into the void, left on the ground, or through a friend) so its vault opens again for more loot. Losing one by accident or in a fight is fine. First time: the loot is taken back. After that: temp-ban.',
], [
  '<b>Il PvP è permesso ovunque</b> tranne nelle zone sicure segnalate (se ce ne sono). Niente lamentele se vieni ucciso o derubato.',
  '<b>Vietato barare</b>: niente hacked client, X-ray o mod che danno un vantaggio sleale. Niente minimappe o mappe di alcun tipo — i waypoint sono permessi. <b>Ban permanente.</b>',
  'Niente lag machine, e niente farm fatte apposta per laggare il server.',
  'Niente duplicazione di oggetti o sfruttamento di bug — segnalali allo staff.',
  'Rispetta le costruzioni altrui: raid e furti sono permessi, ma il griefing senza senso (TNT a caso, radere al suolo intere costruzioni senza motivo) no.',
  'Niente account secondari per aggirare whitelist, ban o regole.',
  'Lo staff può intervenire per abusi di bug o comportamenti che rovinano l\'esperienza a tutti.',
  'Se hai un oggetto unico (una gemma, un pezzo Riftborn o una reliquia unica) e per 7 giorni non giochi davvero — almeno 30 minuti, non AFK — lo perdi. (Entrare e uscire subito dopo non conta.)',
  'I contratti vincolano chi firma e il proprietario del libro: chi non ne rispetta uno ne risponde agli admin. Per essere valido, un contratto deve contenere da qualche parte la parola inglese "contract" ed essere firmato dalla seconda parte.',
  '<b>È vietato usare le elitre per scappare</b> (ban temporaneo e morte).',
  'Massimo 5 persone per team. Ogni team va creato con il sistema di team in gioco; i team non registrati in gioco, o con membri in più, verranno puniti.',
  'È vietato uccidere un compagno di team per la sua taglia.',
  '<b>Vietato buttare via le gemme per farmare il loro caveau.</b> Non liberarti apposta di una gemma (nel vuoto, lasciandola a terra o tramite un amico) per far riaprire il caveau e prendere altro bottino. Perderla per sbaglio o in combattimento va bene. La prima volta: il bottino viene tolto. Poi: ban temporaneo.',
], [
  '<b>PvP разрешено везде</b>, кроме явно обозначенных безопасных зон (если они есть). Никаких жалоб на то, что тебя убили или ограбили.',
  '<b>Никаких читов</b>, X-ray, взломанных клиентов и модов, дающих нечестное преимущество. Никаких миникарт и карт любого рода — вейпоинты разрешены. <b>Перманентный бан.</b>',
  'Никаких лаг-машин и ферм, специально роняющих TPS.',
  'Никаких дюпов и абуза багов — вместо этого сообщай о багах персоналу.',
  'Уважай чужие постройки: рейды и кражи разрешены, а бессмысленный разрушительный гриф (случайный спам динамитом, снос целых построек без причины) — нет.',
  'Никаких твинков для обхода вайтлиста, банов или правил.',
  'Персонал может вмешаться при абузе багов или поведении, которое портит игру всем.',
  'Если у тебя уникальный предмет (самоцвет, вещь Riftborn или уникальная реликвия) и ты 7 дней по-настоящему не играешь — хотя бы 30 минут, не в AFK, — ты его теряешь. (Зайти и сразу выйти не считается.)',
  'Контракты обязательны для подписавшего и для владельца книги: за нарушение последуют меры от админов. Чтобы контракт считался, в его тексте должно быть английское слово «contract», и его должна подписать вторая сторона.',
  '<b>Убегать на элитрах запрещено</b> (временный бан и смерть).',
  'Максимальный размер команды — 5 человек. Каждую команду нужно создавать через внутриигровую систему команд; команды, не зарегистрированные в игре или с лишними участниками, будут наказаны.',
  'Убивать союзника ради награды за его голову запрещено.',
  '<b>Запрещено выбрасывать самоцветы ради фарма их хранилищ.</b> Нельзя нарочно избавляться от самоцвета (в пустоту, оставив на земле или через друга), чтобы хранилище открылось снова и дало ещё добычи. Потерять его случайно или в бою — не нарушение. Первый раз: добычу забирают. Дальше: временный бан.',
]);

// ── Credits (#/credits) ──────────────────────────────────────────────────────
// Each person is drawn in 3D from their own Minecraft skin, looked up by their in-game name, so a new skin shows up
// by itself. `fx` is the effect around them (css/style.css, .fx-*), `c` their colour.
export const CREDITS = {
  maker: {
    ign: 'nantag', c: '#1f9d55', fx: 'emerald',
    title: L('Made the whole server', 'Ha fatto tutto il server', 'Автор всего сервера'),
    text: L('Every plugin, every gem, every boss, every rift — built one at a time.',
            'Ogni plugin, ogni gemma, ogni boss, ogni rift — fatti uno per uno.',
            'Каждый плагин, каждый самоцвет, каждый босс, каждый рифт — всё сделано по одному.'),
  },
  // Here from day one, and balanced everything (there was a lot to balance): a card of their own, under the maker's.
  star: {
    ign: 'ItsSt4rDust', c: '#c23cff', fx: 'stardust',
    title: L('Here since day one', 'Qui dal primo giorno', 'Здесь с первого дня'),
    text: L('Balanced everything — and back then, everything needed it. Tested it all before anyone else had to suffer through it, gave half the ideas, and co-made Eclissi. If a fight feels fair, that was him.',
            'Ha bilanciato tutto — e all\'inizio tutto ne aveva bisogno. Ha provato ogni cosa prima che toccasse agli altri soffrirci, ha dato metà delle idee e ha fatto Eclissi insieme a ukingl_isback. Se uno scontro sembra equo, è merito suo.',
            'Отбалансировал всё — а тогда балансировать нужно было всё. Тестировал всё раньше, чем с этим пришлось мучиться кому-то ещё, подкинул половину идей и вместе с ukingl_isback сделал Eclissi. Если бой ощущается честным — это его заслуга.'),
    roles: [L('Day one', 'Dal primo giorno', 'С первого дня'), { patch: true, ...L('Balancer', 'Bilanciamento', 'Балансер') }, L('QoL tester', 'Tester QoL', 'Тестер QoL'), L('Concept giver', 'Ideatore', 'Генератор идей'), L('Co-made Eclissi', 'Co-autore di Eclissi', 'Соавтор Eclissi')],
  },
  eclissi: {
    name: 'Eclissi',
    text: L('The twin blades of the eclipse, made by these two.', 'Le lame gemelle dell\'eclissi, fatte da questi due.', 'клинки-близнецы затмения, созданные этими двумя.'),
    by: [
      { ign: 'ItsSt4rDust', c: '#c23cff', fx: 'stardust' },
      { ign: 'ukingl_isback', c: '#ff8a1f', fx: 'embers' },
    ],
  },
  crew: [
    { ign: 'LuckyFirstGold', c: '#ffc933', fx: 'gold',
      roles: [L('Honorable member', 'Membro d\'onore', 'Почётный участник'), { yt: true, ...L('YouTuber', 'YouTuber', 'Ютубер') }],
      // easter egg: click him 5 times fast and he turns into his other name (it has no skin of its own: sajgonek27's is worn)
      alt: { name: 'HallowAngel32', skin: 'sajgonek27', c: '#ff3b4e', fx: 'feathers' } },
    { ign: 'Keibongo', c: '#d2601a', fx: 'pixels',
      roles: [L('QoL tester', 'Tester QoL', 'Тестер QoL'), L('Concept giver', 'Ideatore', 'Генератор идей')] },
    { ign: 'ukingl_isback', c: '#ff8a1f', fx: 'embers',
      roles: [L('QoL tester', 'Tester QoL', 'Тестер QoL'), L('Concept giver', 'Ideatore', 'Генератор идей')] },
  ],
  // the bottom of the page: all of them together, each saying thanks their own way
  thanks: {
    title: L('Thank you for playing', 'Grazie per aver giocato', 'Спасибо за игру'),
    text: L('From all of us, to everyone who logged in, fought, died and came back for more.',
      'Da tutti noi, a chiunque sia entrato, abbia combattuto, sia morto e sia tornato a riprovarci.',
      'От всех нас — каждому, кто заходил, сражался, умирал и возвращался за добавкой.'),
    order: ['ItsSt4rDust', 'ukingl_isback', 'nantag', 'Keibongo', 'LuckyFirstGold'],
    // only the maker says something; the others just say thanks with what they do
    say: { nantag: L('thank you for playing ♥', 'grazie per aver giocato ♥', 'спасибо за игру ♥') },
  },
};
