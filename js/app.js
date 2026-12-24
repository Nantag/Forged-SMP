import {
  SITE, NEWS, PILLARS, GEM_TIERS, GEMS, OTHER_UNIQUES, GUARDIANS, RIFT_BOSSES, SEASON,
  RIFT_KINDS, RIFT_TIERS, RIFT_ROOMS, RIFT_CHALLENGES, GEM_KEY_FRAMES, GEM_VAULTS,
  FORGE, TEAM_COMMANDS, TEAM_PERKS, BOUNTY_RULES, ITEM_GROUPS, COMMANDS, CONTROLS, FAQ,
  DIMENSIONS, MECHANICS, COMBAT_RULES, RULES_DISCORD, RULES_GAME, GEM_DAMAGE, WEAPON_STATS, CREDITS,
  BREWS, REAGENTS, BREW_STEPS, EVENTS,
} from './data.js?v=20261224b';
import { initFx, mountFx, sparks } from './fx.js?v=20261224b';
import { TEAR_PAGE, tearPage, initTears, closeTear } from './tear.js?v=20261224b';
import { journalPage, mountJournal, askJournal, closeAsk } from './journal.js?v=20261224b';
import { SUPREME_PAGE, supremePage, mountSupreme, initSupreme, supremeRoll, supremeShelf, supremeCard } from './supreme.js?v=20261224b';

// ── Language ─────────────────────────────────────────────────────────────────
// Every text is L(english, italian, russian). The first visit opens in the browser's own language
// (English if we don't have it); the EN/IT/RU switch in the header stores the choice. index.html does the same before
// the page shows, and turns the browser's own translation off for those languages (it made "Discordia" out of Discord). Names from the game (gems, abilities, items, bosses, commands) stay English.
const L = (en, it, ru) => ({ en, it, ru });
const LANGS = ['en', 'it', 'ru'];
const MULTILANG = true;
let lang = 'en';
if (MULTILANG) {
  try { lang = localStorage.getItem('forged-lang') || ''; } catch { lang = ''; /* storage blocked */ }
  if (!LANGS.includes(lang)) lang = (navigator.languages || [navigator.language || '']).map(l => l.slice(0, 2).toLowerCase()).find(l => LANGS.includes(l)) || 'en';
}
// Russian plural: ruPl(5, 'час', 'часа', 'часов') -> 'часов'
function ruPl(n, one, few, many) {
  const a = Math.abs(n) % 100, b = a % 10;
  return a > 10 && a < 20 ? many : b === 1 ? one : b >= 2 && b <= 4 ? few : many;
}
// Decimal comma in Italian and Russian
const num = x => lang === 'en' ? String(x) : String(x).replace(/(\d)\.(\d)/g, '$1,$2');

const t = o => o == null ? '' : typeof o === 'string' || Array.isArray(o) ? o : (o[lang] ?? o.en);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

// UI copy (game facts live in data.js)
const U = {
  home: L('Home', 'Home', 'Главная'), gems: L('Gems', 'Gemme', 'Самоцветы'), rift: L('The Rift', 'La Rift', 'Rift'),
  forge: L('Forge', 'Forgia', 'Кузница'), bosses: L('Bosses', 'Boss', 'Боссы'), pvp: L('PvP', 'PvP', 'PvP'), items: L('Items', 'Oggetti', 'Предметы'), rules: L('Rules', 'Regole', 'Правила'), join: L('Join', 'Entra', 'Играть'), credits: L('Credits', 'Crediti', 'Авторы'), journal: L('Journal', 'Diario', 'Хроника'),
  tagline: L('Something in this world is wrong. Forge anyway.', 'Qualcosa in questo mondo non va. Forgia comunque.', 'В этом мире что-то не так. Куй несмотря ни на что.'),
  eyebrow: L('Minecraft Java · An SMP with a story · Season 3', 'Minecraft Java · Un SMP con una storia · Stagione 3', 'Minecraft Java · SMP с сюжетом · Сезон 3'),
  intro: L('A survival server with around forty plugins we made ourselves. Come and play it, record it, or just watch.',
           'Un server survival con una quarantina di plugin fatti da noi. Da giocare, da registrare o anche solo da guardare.',
           'Сервер на выживание, для которого мы сами сделали около сорока плагинов. Играй, снимай или просто смотри.'),
  discordBtn: L('Join the Discord', 'Entra nel Discord', 'Вступить в Discord'),
  howJoin: L('How to join', 'Come entrare', 'Как зайти'),
  address: L('Server address', 'Indirizzo del server', 'Адрес сервера'),
  addressDiscord: L('Address on Discord', 'Indirizzo sul Discord', 'Адрес — в Discord'),
  copy: L('Copy', 'Copia', 'Копировать'), copied: L('Copied!', 'Copiato!', 'Скопировано!'),
  online: L('online', 'online', 'онлайн'), offline: L('Offline', 'Offline', 'Офлайн'), players: L('players', 'giocatori', 'игроков'),
  seasonName: L('Season 3', 'Stagione 3', 'Сезон 3'),
  seasonSoon: L('starts December 12 — time TBA', 'inizia il 12 dicembre — orario da definire', 'старт 12 декабря — время уточняется'),
  seasonIn: L('starts in', 'inizia tra', 'начнётся через'),
  day: L('Day', 'Giorno', 'День'),
  pillarsTitle: L('What makes it different', 'Cosa lo rende diverso', 'Чем он отличается'),
  stepsTitle: L('Join in three steps', 'Entra in tre passi', 'Три шага, чтобы зайти'),
  step1: L('Join the Discord', 'Entra nel Discord', 'Вступи в Discord'), step1t: L('Rules, announcements and the server guide live there.', 'Lì trovi regole, annunci e la guida del server.', 'Там правила, объявления и гид по серверу.'),
  step2: L('Connect', 'Connettiti', 'Подключись'), step2t: L(`Launch Minecraft ${SITE.version} and add the server address.`, `Avvia Minecraft ${SITE.version} e aggiungi l'indirizzo del server.`, `Запусти Minecraft ${SITE.version} и добавь адрес сервера.`),
  step3: L('Make your team', 'Crea il tuo team', 'Собери команду'), step3t: L('The first hour is grace: nobody can hurt anybody. Team up with /team before PvP opens.', 'La prima ora è di tregua: nessuno può ferire nessuno. Fai squadra con /team prima che si apra il PvP.', 'Первый час — перемирие: никто никого не может ранить. Объединись в команду через /team, пока не включилось PvP.'),
  news: L('Latest news', 'Ultime novità', 'Последние новости'),
  updated: L('Last updated', 'Ultimo aggiornamento', 'Последнее обновление'),
  notMojang: L('Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft.', 'Non è un prodotto ufficiale Minecraft. Non approvato né associato a Mojang o Microsoft.', 'Не является официальным продуктом Minecraft. Не одобрено компаниями Mojang и Microsoft и не связано с ними.'),
  // gems
  gemsLead: L('Twelve gems, and only one of each exists, each won in its own vault in the Rift. Carry one and it\'s yours: F for its power, Sneak + F for its second one.',
              'Dodici gemme, e ne esiste una sola per tipo, ognuna vinta nel suo caveau nella Rift. Se ce l\'hai addosso è tua: F per il suo potere, Shift + F per il secondo.',
              'Двенадцать самоцветов, и каждый существует в единственном экземпляре; каждый добывается в своём хранилище в Rift. Носишь самоцвет — значит, он твой: F — его сила, Shift + F — вторая.'),
  gemRules: L('How gems work', 'Come funzionano le gemme', 'Как работают самоцветы'),
  gemTiersT: L('Tiers', 'Rarità', 'Редкость'),
  gemOpens: L('vaults open {d}', 'i caveau si aprono {d}', 'хранилища открываются {d}'),
  gemNoVault: L('no vault — only at events', 'nessun caveau — solo agli eventi', 'без хранилища — только на ивентах'),
  gemList: L('The twelve', 'Le dodici', 'Все двенадцать'),
  gifts: L('Always on', 'Sempre attivo', 'Всегда действует'),
  power1: L('Power', 'Potere', 'Сила'), power2: L('Second power', 'Secondo potere', 'Вторая сила'),
  vault: L('Vault', 'Caveau', 'Хранилище'),
  uniquesT: L('The other one-of-a-kind items', 'Gli altri oggetti unici', 'Другие уникальные предметы'),
  uniquesLead: L('Only one of each of these exists too: the Riftborn gear is forged, the relics are found. If one is lost, it can be obtained again.',
                 'Anche di questi ne esiste uno solo: l\'equipaggiamento Riftborn si forgia, le reliquie si trovano. Se va perso, si può riottenere.',
                 'Каждый из этих предметов тоже существует в единственном экземпляре: снаряжение Riftborn куют, реликвии находят. Если такой предмет потерян, его можно добыть снова.'),
  wsLive: L('Live from the server', 'In diretta dal server', 'Прямо с сервера'),
  wsUpdated: L('updated {t}', 'aggiornato {t}', 'обновлено {t}'),
  wsOwnedBy: L('Owned by', 'Appartiene a', 'Владелец:'),
  wsCarried: L('carrying it', 'ce l\'ha addosso', 'при себе'),
  wsStashed: L('Somewhere in the world', 'Da qualche parte nel mondo', 'Где-то в мире'),
  wsStashedT: L('not on them right now', 'non ce l\'ha addosso ora', 'сейчас не при себе'),
  wsNoOwner: L('owner unknown', 'proprietario sconosciuto', 'владелец неизвестен'),
  wsFree: L('In its vault', 'Nel suo caveau', 'В своём хранилище'),
  wsFreeT: L('nobody has it — its vault can be conquered', 'nessuno ce l\'ha — il suo caveau si può conquistare', 'ни у кого нет — его хранилище можно захватить'),
  wsFreeEvent: L('Not in the world', 'Non è nel mondo', 'Отсутствует в мире'),
  wsFreeEventT: L('it turns up only at events', 'compare solo agli eventi', 'появляется только на ивентах'),
  wsFreeOther: L('Not in the world', 'Non è nel mondo', 'Отсутствует в мире'),
  wsFreeOtherT: L('it can be obtained again', 'si può riottenere', 'можно добыть снова'),
  wsOut: L('Out in the world', 'Nel mondo', 'В мире'),
  wsOutT: L('not seen on anyone yet', 'nessun avvistamento finora', 'пока ни у кого не видели'),
  wsSeen: L('seen {t}', 'ultimo avvistamento {t}', 'видели {t}'),
  wsJustNow: L('just now', 'adesso', 'только что'),
  wsAgo: L('{t} ago', '{t} fa', '{t} назад'),
  wsCounts: L('{held} carried · {stashed} elsewhere · {free} unclaimed', '{held} addosso · {stashed} altrove · {free} non reclamate', '{held} при владельцах · {stashed} в тайниках · {free} без владельца'),
  redacted: L('[ENTRY REDACTED]', '[VOCE OSCURATA]', '[ДАННЫЕ ЗАСЕКРЕЧЕНЫ]'),
  // rift
  riftLead: L('Cave dungeons for a party of up to 4. Every party gets its own, and it\'s different every time. PvE only: players can\'t hurt each other inside. You\'re in adventure mode (water buckets still work), and you bring your own gear.',
              'Dungeon nelle grotte per gruppi fino a 4 giocatori. Ogni gruppo ha il suo, ed è diverso ogni volta. Solo PvE: dentro i giocatori non possono farsi male a vicenda. Sei in modalità avventura (i secchi d\'acqua funzionano) e ti porti il tuo equipaggiamento.',
              'Пещерные данжи для группы до 4 игроков. У каждой группы свой, и каждый раз он новый. Только PvE: внутри игроки не могут ранить друг друга. Ты в режиме приключений (вёдра с водой работают) и идёшь со своим снаряжением.'),
  gettingIn: L('Getting in', 'Come entrare', 'Как попасть внутрь'),
  kinds: L('Kinds of rift', 'Tipi di rift', 'Виды рифтов'), rooms: L('Rooms', 'Stanze', 'Комнаты'), timeLimit: L('Time', 'Tempo', 'Время'), lives: L('Lives', 'Vite', 'Жизни'),
  difficulty: L('Difficulty: gear score & tiers', 'Difficoltà: gear score e livelli', 'Сложность: gear score и уровни'),
  inside: L('Inside an ordinary rift', 'Dentro una rift ordinaria', 'Внутри обычного рифта'),
  livesLoot: L('Lives, death and loot', 'Vite, morte e bottino', 'Жизни, смерть и добыча'),
  modifiers: L('Loot modifiers', 'Modificatori del bottino', 'Модификаторы добычи'),
  challenges: L('Challenges', 'Sfide', 'Испытания'),
  gemVaults: L('The 12 gem vaults', 'I 12 caveau delle gemme', '12 хранилищ самоцветов'),
  keyVis: L('Key recipe', 'Ricetta della chiave', 'Рецепт ключа'),
  riftBosses: L('Rift bosses', 'Boss della Rift', 'Боссы рифтов'),
  riftCmds: L('Your record', 'Il tuo diario', 'Твой журнал'),
  // forge
  forgeLead: L('The Forge is a block you craft and place, like a smithing table. Hammer a piece of gear on it in a timing minigame: do well and it gets a permanent buff, do badly and it\'s ruined. Each piece gets one try, ever.',
               'La Forgia è un blocco che si crafta e si piazza, come un banco da forgiatura. Martellaci sopra un pezzo di equipaggiamento in un minigioco di tempismo: se va bene ottiene un potenziamento permanente, se va male si rovina. Ogni pezzo ha un solo tentativo, e basta.',
               'Кузница — это блок, который крафтят и ставят, как стол кузнеца. Куй на ней снаряжение в мини-игре на тайминг, чтобы получить постоянное усиление, — или испорти его. У каждой вещи ровно одна попытка, навсегда.'),
  forgeBlock: L('The Forge block', 'Il blocco della Forgia', 'Блок кузницы'),
  useForge: L('Using the forge', 'Usare la forgia', 'Как пользоваться кузницей'),
  grades: L('Grades', 'Voti', 'Оценки'),
  buffs: L('What each piece can roll', 'Cosa può uscire per ogni pezzo', 'Что может выпасть на каждую вещь'),
  buffsNote: L('The values are for Okay / Good / Flawless. Buffs always work: there\'s nothing to activate.',
               'I valori sono per Okay / Good / Flawless. I potenziamenti funzionano sempre: non c\'è niente da attivare.',
               'Значения для Okay / Good / Flawless. Усиления работают всегда, ничего активировать не нужно.'),
  coldTech: L('Frost techniques', 'Tecniche del gelo', 'Морозные техники'),
  coldTechNote: L('The values are for Okay / Good / Flawless. Okay and Good teach one technique. Flawless teaches two: you pick the first, with the Flawless value; the second has the Good value.',
                  'I valori sono per Okay / Good / Flawless. Okay e Good insegnano una tecnica. Flawless ne insegna due: la prima la scegli tu e ha il valore Flawless, la seconda ha il valore Good.',
                  'Значения для Okay / Good / Flawless. Okay и Good обучают одной технике, Flawless — двум: первую ты выбираешь на полной силе, вторая идёт на уровне Good.'),
  runesNote: L('Common / Rare / Epic: the rune\'s own rarity, rolled when it drops.', 'Comune / Rara / Epica: la rarità della runa, decisa quando cade.', 'Обычная / Редкая / Эпическая: собственная редкость руны, определяется при выпадении.'),
  coldForge: L('The Cold Forge', 'La Forgia Fredda', 'Холодная кузница'),
  runes: L('Runes', 'Rune', 'Руны'),
  forgeRules: L('Good to know', 'Da sapere', 'Полезно знать'),
  // bosses
  bossesLead: L('You fight each boss in its own arena, and it gets harder phase by phase. Some phases need teamwork: smash crystals, break weak points, hit the boss while its guard is down. Each fight has a boss bar, and music that goes from calm to intense.',
                'Ogni boss si affronta nella sua arena, con fasi sempre più difficili. In alcune serve il gioco di squadra: distruggere i cristalli, rompere i punti deboli, colpire il boss quando è scoperto. Ogni scontro ha la barra della vita del boss e una musica che diventa sempre più intensa.',
                'С каждым боссом сражаются на его собственной арене, и с каждой фазой бой всё сложнее. Некоторые фазы требуют командной игры: разбить кристаллы, сломать уязвимые точки, бить босса, пока он открыт. В каждом бою есть полоса здоровья босса и музыка, которая становится всё напряжённее.'),
  guardians: L('The gem guardians', 'I guardiani delle gemme', 'Стражи самоцветов'),
  guardiansT: L('Twelve, one at the end of each gem vault. Each one fights with the gem it guards: learn the gem and you know the fight.',
                'Dodici, uno in fondo a ogni caveau. Ognuno combatte con la gemma che custodisce: se conosci la gemma, sai già come combatte.',
                'Их двенадцать, по одному в конце каждого хранилища. Каждый сражается тем самым самоцветом, который охраняет: знаешь самоцвет — знаешь и бой.'),
  // pvp
  pvpLead: L('PvP is on — with rules. Teams for your crew, bounties with real items, and a daily hour where nobody can hide.',
             'Il PvP è attivo — ma con delle regole. Team per il tuo gruppo, taglie con oggetti veri e un\'ora al giorno in cui nessuno può nascondersi.',
             'PvP включено — но по правилам. Команды для твоей компании, награды за голову из настоящих предметов и ежедневный час, когда никому не спрятаться.'),
  teams: L('Teams', 'Team', 'Команды'), teamsT: L('Up to 5 players. No stat boosts — only teamplay tools.', 'Fino a 5 giocatori. Nessun bonus alle statistiche — solo strumenti di squadra.', 'До 5 игроков. Никаких бонусов к характеристикам — только инструменты для командной игры.'),
  bounties: L('Bounties', 'Taglie', 'Награды за голову'), bountiesT: L('Put real items on someone\'s head. Whoever kills them next gets every item, instantly.', 'Metti oggetti veri sulla testa di qualcuno. Chi lo uccide per primo prende tutto, all\'istante.', 'Назначь настоящие предметы в награду за чью-то голову. Тот, кто убьёт цель следующим, мгновенно получит все предметы.'),
  tracking: L('Tracking Hour', 'Tracking Hour', 'Tracking Hour'),
  trackingT: L('Every day at 17:30 (Italian time) the Locator Bar — the HUD strip showing the direction of every other online player — switches on for everyone, for 15 minutes. Five minutes before, everyone gets a warning in chat: hide better, get safe, or get ready to hunt.',
               'Ogni giorno alle 17:30 (ora italiana) la Locator Bar — la barra dell\'HUD che mostra la direzione di ogni altro giocatore online — si accende per tutti, per 15 minuti. Cinque minuti prima arriva un avviso in chat: nasconditi meglio, mettiti al sicuro o preparati a cacciare.',
               'Каждый день в 17:30 (по итальянскому времени) Locator Bar — полоса на HUD, показывающая направление на каждого другого игрока онлайн, — включается у всех на 15 минут. За пять минут до этого все получают предупреждение в чат: спрячься получше, уйди в безопасное место или готовься к охоте.'),
  tracker: L('The Tracker', 'Il Tracker', 'Tracker'),
  trackerT: L('A staff-given compass that ignores Tracking Hour and works any time. Pick an online player: they\'re warned immediately, a countdown sits on your action bar, and one minute later your compass locks onto their live position for 5 minutes. It can\'t be dropped or stored while running, and it\'s consumed at the end.',
              'Una bussola data dallo staff che ignora la Tracking Hour e funziona sempre. Scegli un giocatore online: viene avvisato subito, un conto alla rovescia appare sulla tua action bar e un minuto dopo la bussola punta la sua posizione in tempo reale per 5 minuti. Non si può buttare né riporre mentre è attiva, e alla fine si consuma.',
              'Компас, который выдаёт персонал: он игнорирует Tracking Hour и работает в любое время. Выбери игрока онлайн: он сразу получает предупреждение, на твоей панели действий идёт обратный отсчёт, а через минуту компас 5 минут указывает на текущую позицию цели. Пока компас работает, его нельзя выбросить или убрать в хранилище, а в конце он исчезает.'),
  // items
  itemsLead: L('All the items we made for the server. Most are crafted (look in your recipe book); the rest are found in the Rift or won from bosses.',
               'Tutti gli oggetti creati per il server. La maggior parte si crafta (guarda nel ricettario); gli altri si trovano nella Rift o si vincono dai boss.',
               'Особое снаряжение сервера. Многое крафтится (загляни в книгу рецептов); остальное находят в Rift или получают за победу над боссами.'),
  // join
  joinLead: L('Everything you need to get on the server and find your way around.', 'Tutto ciò che serve per entrare e orientarsi.', 'Всё, что нужно, чтобы зайти на сервер и освоиться.'),
  version: L('Version', 'Versione', 'Версия'),
  commands: L('Commands', 'Comandi', 'Команды'), controls: L('Controls', 'Controlli', 'Управление'), faq: L('FAQ', 'Domande frequenti', 'Частые вопросы'),
  rulesT: L('Read the rules and the special mechanics before you play — PvP is allowed everywhere.', 'Leggi le regole e le meccaniche speciali prima di giocare — il PvP è permesso ovunque.', 'Прочитай правила и особые механики перед игрой — PvP разрешено везде.'),
  readRules: L('Read the rules', 'Leggi le regole', 'Прочитать правила'),
  rulesLead: L('How this server differs from vanilla, and the rules for the server and the Discord. Staff decisions are final — if you disagree, open a ticket.',
               'In cosa questo server è diverso dal vanilla, e le regole per il server e il Discord. Le decisioni dello staff sono definitive — se non sei d\'accordo, apri un ticket.',
               'Чем этот сервер отличается от ванили, а также правила сервера и Discord. Решения персонала окончательны — есть возражения, открой тикет.'),
  mechanics: L('Special mechanics', 'Meccaniche speciali', 'Особые механики'),
  dimensions: L('Dimensions', 'Dimensioni', 'Измерения'),
  calamity: L('Calamity', 'Calamità', 'Бедствия'), calamityTitle: L('Calamity nights', 'Notti di calamità', 'Ночи бедствий'),
  calHow: L('How it works', 'Come funziona', 'Как это работает'), calNights: L('The three nights', 'Le tre notti', 'Три ночи'),
  calamityT: L('Now and then a night is not an ordinary night. A Blood Moon, a Starfall or a Thin Veil rises at dusk, and nobody sleeps until dawn.', 'Ogni tanto una notte non è una notte qualunque. Al tramonto sorge una Blood Moon, una Starfall o un Thin Veil, e nessuno dorme fino all\'alba.', 'Иногда ночь оказывается не простой. На закате восходит Blood Moon, Starfall или Thin Veil, и до рассвета никто не спит.'),
  calShare: L('Of calamities', 'Delle calamità', 'Доля бедствий'), calPortals: L('Portal every', 'Portale ogni', 'Портал каждые'), calLoot: L('Rift loot', 'Bottino delle rift', 'Добыча в рифтах'),
  calMore: L('Calamity nights open many more.', 'Le notti di calamità ne aprono molti di più.', 'В ночи бедствий их открывается гораздо больше.'),
  calStar: L('During a Starfall, star-touched meteors fall too: forging on them is free.', 'Durante una Starfall cadono anche meteore toccate dalle stelle: forgiarci sopra è gratis.', 'Во время Starfall падают и звёздные метеориты: ковать на них бесплатно.'),
  open: L('Open', 'Aperto', 'Открыто'), opensIn: L('Opens in', 'Si apre tra', 'Откроется через'), closed: L('Closed', 'Chiuso', 'Закрыто'),
  afterStart: L('{t} after the season starts', '{t} dopo l\'inizio della stagione', 'через {t} после начала сезона'),
  eventsT: L('Events', 'Eventi', 'Ивенты'),
  eventsLead: L('Server-wide events on a set date. Times are Italian time (CET).', 'Eventi per tutto il server, a una data precisa. Gli orari sono in ora italiana.', 'Ивенты для всего сервера в назначенный день. Время указано итальянское (CET, Москва +2 ч).'),
  seasonT: L('The season', 'La stagione', 'Сезон'),
  seasonLead: L('Season 3 doesn\'t hand you everything on day one. It opens up a piece at a time — each step arrives with a title on screen, and the in-game guide (/guide) gets its page.',
               'La Stagione 3 non ti dà tutto il primo giorno. Si apre un pezzo alla volta — ogni novità viene annunciata sullo schermo, e nella guida in gioco (/guide) compare la sua pagina.',
               'Сезон 3 не выдаёт всё в первый же день. Он раскрывается по частям — каждый этап появляется с заголовком на экране, а во внутриигровом гиде (/guide) появляется своя страница.'),
  seasonStart: L('Start', 'Inizio', 'Старт'),
  inCombat: L('While in combat', 'Durante il combattimento', 'Во время боя'),
  inCombatT: L('These apply only while you\'re in combat. Outside of combat, everything works like vanilla.', 'Valgono solo mentre sei in combattimento. Fuori dal combattimento funziona tutto come nel vanilla.', 'Это действует, только пока у тебя статус боя. Вне боя всё работает как в ванили.'),
  gameRules: L('In-game rules', 'Regole in gioco', 'Правила в игре'),
  discordRules: L('Discord rules', 'Regole del Discord', 'Правила Discord'),
  notFound: L('This page slipped through a rift.', 'Questa pagina è finita in una rift.', 'Эта страница провалилась в рифт.'),
  back: L('Back home', 'Torna alla home', 'На главную'),
};
const u = k => t(U[k]);

// ── Lookups ──────────────────────────────────────────────────────────────────
const GEM_TIER  = Object.fromEntries(GEM_TIERS.map(g => [g.key, g]));
const GEM_VAULT = Object.fromEntries(GEM_VAULTS.map(v => [v.gem, v]));
const GEM    = Object.fromEntries(GEMS.map(g => [g.key, g]));
const glitchSpan = (text, label) =>
  `<span class="glitch-text" data-text="${esc(text)}" aria-label="${esc(label)}"><span aria-hidden="true">${esc(text)}</span></span>`;
const list = arr => `<ul class="ticks">${t(arr).map(x => `<li>${x}</li>`).join('')}</ul>`;
const head = (title, lead, kicker = '') => `
  <header class="page-head">
    ${kicker ? `<p class="eyebrow">${kicker}</p>` : ''}
    <h1 class="decode">${title}</h1>
    ${lead ? `<p class="lead">${lead}</p>` : ''}
  </header>`;
const section = (title, body, id = '') => `
  <section class="block"${id ? ` id="${id}"` : ''}>
    <h2 class="decode"><span class="h-mark" aria-hidden="true">//</span> ${title}</h2>
    ${body}
  </section>`;
const fmtDate = iso => new Date(iso + 'T12:00:00').toLocaleDateString({ it: 'it-IT', ru: 'ru-RU' }[lang] || 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

// ── Address / status widget ──────────────────────────────────────────────────
function ipCard() {
  if (!SITE.ip) return `
    <div class="ip-card">
      <div class="ip-label">${u('address')}</div>
      <a class="ip-value ip-link" translate="no" href="${SITE.discord}" target="_blank" rel="noopener">${u('addressDiscord')} ↗</a>
      <div class="ip-meta">${esc(SITE.version)}</div>
    </div>`;
  return `
    <div class="ip-card">
      <div class="ip-label">${u('address')}</div>
      <button class="ip-value" type="button" data-copy="${esc(SITE.ip)}" title="${u('copy')}">
        <code>${esc(SITE.ip)}</code><span class="ip-copy">${u('copy')}</span>
      </button>
      <div class="ip-meta"><span class="status" data-status><span class="dot"></span>…</span> · ${esc(SITE.version)}</div>
    </div>`;
}

async function loadStatus() {
  const els = document.querySelectorAll('[data-status]');
  if (!els.length || !SITE.ip) return;
  try {
    const res = await fetch(`https://api.mcsrvstat.us/3/${encodeURIComponent(SITE.ip)}`);
    const d = await res.json();
    els.forEach(el => {
      el.classList.toggle('on', !!d.online);
      el.innerHTML = d.online
        ? `<span class="dot"></span>${d.players?.online ?? 0}/${d.players?.max ?? '?'} ${u('players')} ${u('online')}`
        : `<span class="dot"></span>${u('offline')}`;
    });
  } catch { els.forEach(el => { el.innerHTML = `<span class="dot"></span>—`; }); }
}

// ── Live item status (written by the server's WeaponTracker plugin) ─────────
const fillIn = (s, vars) => s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
function ago(ms) {
  const min = Math.max(0, Math.round((Date.now() - ms) / 60000));
  if (min < 2) return u('wsJustNow');
  const span = min < 60 ? `${min} ${lang === 'ru' ? 'мин' : 'min'}` : min < 48 * 60 ? `${Math.round(min / 60)} ${lang === 'ru' ? 'ч' : 'h'}` : `${Math.round(min / 1440)} ${t(L('days', 'giorni', `${ruPl(Math.round(min / 1440), 'день', 'дня', 'дней')}`))}`;
  return fillIn(u('wsAgo'), { t: span });
}

function itemStatusHtml(info) {
  // Who has it, never where it is: the file carries no positions, and none are shown.
  const sub = text => `<span class="ws-sub">${text}</span>`;
  const owner = info.owner ? `${u('wsOwnedBy')} <b>${esc(info.owner)}</b>` : '';
  const seen = info.seen ? ' · ' + fillIn(u('wsSeen'), { t: ago(info.seen) }) : '';
  const gem = String(info.id).startsWith('gem:') ? GEMS.find(g => g.id === info.id) : null;
  switch (info.state) {
    case 'held':
      return `<span class="ws-icon" aria-hidden="true">✋</span><span>${owner || u('wsOut')}</span>${sub(u('wsCarried') + seen)}`;
    case 'stashed':
      return owner
        ? `<span class="ws-icon" aria-hidden="true">📦</span><span>${owner}</span>${sub(u('wsStashedT') + seen)}`
        : `<span class="ws-icon" aria-hidden="true">📦</span><span>${u('wsStashed')}</span>${sub(u('wsNoOwner') + seen)}`;
    case 'out':
      return `<span class="ws-icon" aria-hidden="true">✨</span><span>${u('wsOut')}</span>${sub(u('wsOutT'))}`;
    case 'free':
      if (!gem) return `<span class="ws-icon" aria-hidden="true">🔓</span><span>${u('wsFreeOther')}</span>${sub(u('wsFreeOtherT'))}`;
      return gem.tier === 'chromatic'
        ? `<span class="ws-icon" aria-hidden="true">🔒</span><span>${u('wsFreeEvent')}</span>${sub(u('wsFreeEventT'))}`
        : `<span class="ws-icon" aria-hidden="true">🔒</span><span>${u('wsFree')}</span>${sub(u('wsFreeT'))}`;
    default:
      return '';
  }
}

async function loadItemStatus() {
  if (!SITE.itemStatus) return;
  const data = await liveData(); // no file yet, or offline: the page just shows no status
  if (!data || !Array.isArray(data.items)) return;
  const counts = { held: 0, stashed: 0, free: 0 };
  for (const info of data.items) {
    if (!info || !info.id) continue;
    const el = document.querySelector(`[data-item-status="${CSS.escape(info.id)}"]`);
    const html = itemStatusHtml(info);
    if (!el || !html) continue;
    el.innerHTML = html;
    el.className = `w-status ${info.state}`;
    el.hidden = false;
    if (!String(info.id).startsWith('gem:')) continue;
    if (info.state === 'held') counts.held++;
    else if (info.state === 'stashed' || info.state === 'out') counts.stashed++;
    else if (info.state === 'free') counts.free++;
  }
  const live = document.getElementById('gem-live');
  if (live && data.updated) {
    live.innerHTML = `<span><span class="dot"></span><b>${u('wsLive')}</b></span><span>${fillIn(u('wsCounts'), counts)}</span>`
      + `<span class="muted">${fillIn(u('wsUpdated'), { t: ago(data.updated) })}</span>`;
    live.hidden = false;
  }
}

// ── The server, live ─────────────────────────────────────────────────────────
// items.json (the server's WeaponTracker plugin writes it) carries the gems' state and, once /season prepare has been
// used, the season's clock: its state, when grace started (or when start-at will ignite it) and which unlocks have
// happened. The timelines follow it; without it they keep counting from SITE.launch. GitHub caches the file for up to
// five minutes.
let liveP = null, LIVE_SEASON = null;
const LAUNCH0 = SITE.launch;
const liveData = (fresh = false) => {
  if (fresh || !liveP) liveP = SITE.itemStatus ? fetch(SITE.itemStatus, { cache: 'no-cache' }).then(r => r.ok ? r.json() : null).catch(() => null) : Promise.resolve(null);
  return liveP;
};
function applySeason(s) {
  const before = SITE.launch + JSON.stringify(LIVE_SEASON);
  LIVE_SEASON = s && s.state && s.state !== 'none' ? s : null;
  SITE.launch = !LIVE_SEASON ? LAUNCH0
    : LIVE_SEASON.state === 'running' && LIVE_SEASON.startedAt ? new Date(LIVE_SEASON.startedAt).toISOString()
    : LIVE_SEASON.startAt ? new Date(LIVE_SEASON.startAt + 20000).toISOString() // grace begins 20 s after the ignition
    : LAUNCH0;
  return before !== SITE.launch + JSON.stringify(LIVE_SEASON);
}
// A step as the server has it: done, and when it comes; null when the clock isn't running on the server.
function liveStep(step) {
  const ls = LIVE_SEASON;
  if (!ls || ls.state !== 'running' || !ls.startedAt || !step) return null;
  const ids = step.ids || [];
  const us = ids.map(id => (ls.unlocks || []).find(x => x.id === id)).filter(Boolean);
  if (ids.length && !us.length) return null;
  return { done: us.every(x => x.done), due: ls.startedAt + (us.length ? Math.max(...us.map(x => +x.at || 0)) : 0) };
}
const liveBadge = () => LIVE_SEASON ? `<span class="live-dot"></span>${esc(t(L('Live from the server', 'In diretta dal server', 'В прямом эфире с сервера')))}` : '';
function repaintSeason() {
  const ht = document.querySelector('.ht');
  if (ht) ht.outerHTML = timelineHtml();
  document.querySelectorAll('.since').forEach(el => { el.innerHTML = seasonLine(); });
  document.querySelectorAll('[data-live-badge]').forEach(el => { el.innerHTML = liveBadge(); el.hidden = !LIVE_SEASON; });
}
async function refreshLive() {
  const d = await liveData(true);
  if (d && applySeason(d.season || null)) repaintSeason();
}

const launchAt = () => SITE.launch ? new Date(SITE.launch).getTime() : null;
const dayNumber = () => Math.max(1, Math.floor((Date.now() - launchAt()) / 86400000) + 1);
// "after 2 hours" / "after 3 days" for a point `h` hours into the season
const afterLabel = h => h < 24
  ? t(L(`after ${h} hour${h === 1 ? '' : 's'}`, `dopo ${h} or${h === 1 ? 'a' : 'e'}`, `через ${h} ${ruPl(h, 'час', 'часа', 'часов')}`))
  : t(L(`after ${h / 24} day${h === 24 ? '' : 's'}`, `dopo ${h / 24} giorn${h === 24 ? 'o' : 'i'}`, `через ${h / 24} ${ruPl(h / 24, 'день', 'дня', 'дней')}`));
// When a step comes, in hours from launchAt(): the steps after the first two hours carry the server's delay.
const stepHours = h => h > 2 && !LIVE_SEASON ? h + (SITE.delay || 0) : h;
// A step still to come once the season has started: its date and time, in the visitor's own time zone. Otherwise "after 3 days".
const whenLabel = (h, when = launchAt() == null ? null : launchAt() + stepHours(h) * 3600000) =>
  when != null && launchAt() <= Date.now() && when > Date.now()
    ? new Date(when).toLocaleString({ it: 'it-IT', ru: 'ru-RU' }[lang] || 'en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
    : afterLabel(h);
function seasonLine() {
  const at = launchAt();
  if (LIVE_SEASON?.state === 'opening') return `<span class="live-dot"></span><b>${u('seasonName')}</b> · ${esc(t(L('the Forge is igniting — now', 'la Forgia si sta accendendo — ora', 'Кузница разгорается — прямо сейчас')))}`;
  if (at == null && LIVE_SEASON?.state === 'waiting') return `<span class="live-dot off"></span><b>${u('seasonName')}</b> · ${esc(t(L('the Forge sleeps — starting soon', 'la Forgia dorme — si parte a breve', 'Кузница спит — скоро старт')))}`;
  if (at == null) return `<span class="live-dot off"></span><b>${u('seasonName')}</b> · ${u('seasonSoon')}`;
  if (at > Date.now()) return `<span class="live-dot off"></span><b>${u('seasonName')}</b> ${u('seasonIn')} <b data-launch>${countdown(at - Date.now())}</b>`;
  return `<span class="live-dot"></span><b>${u('seasonName')}</b> · ${u('day')} ${dayNumber()}`;
}

// ── Pages ────────────────────────────────────────────────────────────────────
const PAGES = {};

// The home page's cards: a texture for each page they lead to.
const PILLAR_TEX = { rules: 'clock', rift: 'rift_core', forge: 'smithing_table', items: 'starsteel_ingot', pvp: 'diamond_sword', bosses: 'nether_star' };

// The home page. A hero with the twelve gems orbiting the logo, a ticker, the season as a track, the features as a
// bento of small scenes (the Rift's portal, the Forge's timing bar, the gems by tier), the news, and the people
// behind it in 3D (as on the credits page), looking at the cursor.
const HOME = {
  ticker: [L('12 gems · one of each', '12 gemme · una per tipo', '12 самоцветов · по одному'), L('The Rift', 'La Rift', 'Rift'),
    L('The Forge', 'La Forgia', 'Кузница'), L('Starsteel', 'Starsteel', 'Starsteel'), L('Red rifts', 'Rift rosse', 'Красные рифты'),
    L('Bounties', 'Taglie', 'Награды за голову'), L('Tracking Hour', 'Tracking Hour', 'Tracking Hour'),
    L('Gem guardians', 'Guardiani delle gemme', 'Стражи самоцветов'), L('The Cold Forge', 'La Forgia Fredda', 'Холодная кузница')],
  timeTitle: L('The season, step by step', 'La stagione, passo dopo passo', 'Сезон шаг за шагом'),
  timeLead: L('It doesn\'t all open on day one. Move over a step to see what it brings.',
    'Non si apre tutto il primo giorno. Passa sopra un passo per vedere cosa porta.',
    'Не всё открывается в первый день. Наведи на шаг, чтобы увидеть, что он приносит.'),
  timeAll: L('The whole timeline', 'Il calendario completo', 'Вся хронология'),
  start: L('The start', 'L\'inizio', 'Старт'),
  now: L('now', 'ora', 'сейчас'),
  crewTitle: L('Made by players', 'Fatto da giocatori', 'Сделано игроками'),
  crewText: L('One maker, a few testers and a lot of ideas.', 'Un creatore, qualche tester e un sacco di idee.',
    'Один создатель, несколько тестеров и куча идей.'),
  crewLink: L('Meet them in the credits', 'Conoscili nei crediti', 'Познакомься с ними в разделе «Авторы»'),
  newer: L('Newest', 'La più recente', 'Свежее'),
  endTitle: L('See you in the world', 'Ci vediamo nel mondo', 'Увидимся в мире'),
  endText: L('Copy the address, join the Discord, and make your team before the grace hour ends.',
    'Copia l\'indirizzo, entra nel Discord e fai il tuo team prima che finisca l\'ora di tregua.',
    'Скопируй адрес, зайди в Discord и собери команду, пока не кончилось перемирие.'),
  gemsMore: L('See all twelve', 'Vedi tutte e dodici', 'Смотреть все двенадцать'),
};

// the season's steps, those that open at the same hour together
const seasonNodes = () => {
  const nodes = [];
  for (const s of SEASON) {
    const last = nodes[nodes.length - 1];
    if (last && last.at === s.at) last.steps.push(s); else nodes.push({ at: s.at, steps: [s] });
  }
  return nodes;
};
const hoursIn = () => { const at = launchAt(); return at == null || at > Date.now() ? -1 : (Date.now() - at) / HOUR_MS; };
const HOUR_MS = 3600000;
function timelineHtml() {
  const nodes = seasonNodes(), h = hoursIn(), start = launchAt(), now = Date.now();
  // each node: done, and when it comes - from the server when it is live, else counted from SITE.launch
  nodes.forEach(n => {
    const lv = n.steps.map(liveStep);
    n.live = lv.every(Boolean);
    n.done = n.live ? lv.every(x => x.done) : h >= stepHours(n.at);
    n.when = n.live ? Math.max(...lv.map(x => x.due)) : start == null ? null : start + stepHours(n.at) * HOUR_MS;
  });
  let fill = 0;
  nodes.forEach((n, i) => {
    if (!n.done) return;
    const next = nodes[i + 1];
    fill = next && next.when != null && n.when != null && next.when > n.when ? i + Math.max(0, Math.min(.95, (now - n.when) / (next.when - n.when))) : i;
  });
  return `
    <div class="ht" style="--n:${nodes.length};--fill:${(fill / (nodes.length - 1) * 100).toFixed(2)}%">
      ${LIVE_SEASON ? `<p class="ht-live">${liveBadge()}</p>` : ''}
      <div class="ht-rail" aria-hidden="true"><i></i></div>
      <ol class="ht-nodes">
        ${nodes.map((n, i) => {
          const glitch = n.steps.some(s => s.glitch), state = n.done ? 'done' : (i === 0 || nodes[i - 1].done) ? 'next' : '';
          return `<li class="ht-node ${state} ${glitch ? 'is-glitch' : ''}" tabindex="0">
            <span class="ht-dot" aria-hidden="true">${n.steps.map(s => s.tex ? mcImg(s.tex, 26) : s.icon).join('')}</span>
            <span class="ht-when">${n.at === 0 ? esc(t(HOME.start)) : esc(whenLabel(n.at, n.when))}</span>
            <span class="ht-name">${n.steps.map(s => s.glitch ? glitchSpan(t(s.name), 'Redacted') : esc(t(s.name))).join('<br>')}</span>
            <span class="ht-pop" role="tooltip">${n.steps.map(s => `<b>${s.glitch ? '???' : esc(t(s.name))}</b>${esc(t(s.text))}`).join('<br><br>')}</span>
          </li>`;
        }).join('')}
      </ol>
    </div>`;
}

// the bento's little scenes, one per page they lead to
const BENTO_ART = {
  gems: () => `<div class="bxa-tiers">${GEM_TIERS.map(tr => `
      <div class="bx-tier" style="--c:${tr.color}"><span class="bx-tier-n">${esc(t(tr.name))}</span>
        <div class="bx-tier-row">${GEMS.filter(g => g.tier === tr.key).map(g => `<span class="bx-gem" title="${esc(g.name)}">${gemImg(g, 46)}</span>`).join('')}</div>
      </div>`).join('')}</div>`,
  rift: () => `<div class="bx-portal" aria-hidden="true"><i class="p1"></i><i class="p2"></i><i class="p3"></i><span>${mcImg('rift_core', 54)}</span></div>`,
  forge: () => `<div class="bxa-forge" aria-hidden="true">${mcImg('smithing_table', 58)}<div class="bx-bar"><i class="z"></i><i class="m"></i></div></div>`,
  pvp: () => `<div class="bxa-pvp" aria-hidden="true"><span class="a">${mcImg('diamond_sword', 54)}</span><span class="b">${mcImg('mace', 54)}</span></div>`,
  items: () => `<div class="bx-ores" aria-hidden="true"><span class="no">${mcImg('netherite_ingot', 46)}</span><span class="arrow">→</span>${mcImg('starsteel_ingot', 50)}${mcImg('riftborn_chestplate', 50)}</div>`,
  bosses: () => `<div class="bx-boss" aria-hidden="true"><span>${mcImg('nether_star', 58)}</span><i></i></div>`,
};
const BENTO = ['gems', 'rift', 'forge', 'pvp', 'items', 'bosses'];

PAGES.home = () => {
  const crew = [CREDITS.star, CREDITS.crew[1], CREDITS.maker, CREDITS.crew[2], CREDITS.crew[0]];
  const tick = HOME.ticker.map(x => `<span>${esc(t(x))}</span><i aria-hidden="true">◆</i>`).join('')
    + `<span>${glitchSpan('???', 'Redacted')}</span><i aria-hidden="true">◆</i>`;
  const [first, ...older] = NEWS;
  return `
  <section class="hero hx">
    <div class="embers" aria-hidden="true">${Array.from({ length: 22 }, (_, i) => `<i style="--i:${i}"></i>`).join('')}</div>
    <div class="hx-glow" aria-hidden="true"></div>
    <p class="eyebrow">${u('eyebrow')}</p>
    <div class="hx-stage">
      <div class="hx-orbit" aria-hidden="true"><div class="hx-ring">
        ${GEMS.map((g, i) => `<span class="hx-gem" style="--a:${(i * 360 / GEMS.length).toFixed(2)}deg;--c:${GEM_TIER[g.tier]?.color || '#fff'}"><span class="hx-face">${gemImg(g, 40)}</span></span>`).join('')}
      </div></div>
      <h1 class="hero-logo"><img src="img/logo-s3.png" width="1024" height="138" alt="Forged SMP Season 3" /></h1>
    </div>
    <p class="tagline">${u('tagline')}</p>
    <p class="hero-intro">${u('intro')}</p>
    <div class="hero-row">
      ${ipCard()}
      <div class="hero-cta">
        <a class="btn btn-primary" translate="no" href="${SITE.discord}" target="_blank" rel="noopener">${discordIcon()} ${u('discordBtn')}</a>
        <a class="btn btn-ghost" href="#/join">${u('howJoin')} →</a>
      </div>
    </div>
    <p class="since">${seasonLine()}</p>
  </section>

  <div class="hx-ticker" aria-hidden="true"><div class="hx-track">${tick}${tick}</div></div>

  ${section(esc(t(HOME.timeTitle)), `
    <p>${esc(t(HOME.timeLead))}</p>
    ${timelineHtml()}
    <p class="hx-more"><a href="#/rules/season">${esc(t(HOME.timeAll))} →</a></p>`)}

  ${section(u('pillarsTitle'), `
    <div class="bento">
      ${BENTO.map(page => {
        const p = PILLARS.find(x => x.page === page);
        return p ? `
        <a class="card card-link bx bx-${page}" href="#/${page}">
          <div class="bx-art">${BENTO_ART[page]()}</div>
          <div class="bx-text"><h3>${esc(t(p.title))}</h3><p>${esc(t(p.text))}</p>${page === 'gems' ? `<span class="bx-go">${esc(t(HOME.gemsMore))} →</span>` : ''}</div>
        </a>` : '';
      }).join('')}
    </div>`)}

  ${section(u('stepsTitle'), `
    <ol class="steps hx-steps">
      <li><span class="step-n">01</span><div><h3>${u('step1')}</h3><p>${u('step1t')}</p></div></li>
      <li><span class="step-n">02</span><div><h3>${u('step2')}</h3><p>${u('step2t')}</p></div></li>
      <li><span class="step-n">03</span><div><h3>${u('step3')}</h3><p>${u('step3t')}</p></div></li>
    </ol>`)}

  ${section(u('news'), `
    <div class="hx-news">
      ${first ? `<article class="card news-item hx-lead">
        <p class="hx-badge">${esc(t(HOME.newer))}</p>
        <time datetime="${first.date}">${fmtDate(first.date)}</time>
        <h3>${t(first.title)}</h3><p>${t(first.body)}</p>
      </article>` : ''}
      <div class="hx-older">${older.map(n => `
        <article class="card news-item">
          <time datetime="${n.date}">${fmtDate(n.date)}</time>
          <h3>${t(n.title)}</h3><p>${t(n.body)}</p>
        </article>`).join('')}</div>
    </div>`)}

  ${section(esc(t(HOME.crewTitle)), `
    <a class="card hx-crew" href="#/credits">
      <div class="hx-crew-row">${crew.map(p => `<div class="hx-crew-p" style="--c:${p.c}">${stage(p, 4, 6)}${crName(p)}</div>`).join('')}</div>
      <p class="hx-crew-text">${esc(t(HOME.crewText))} <span class="bx-go">${esc(t(HOME.crewLink))} →</span></p>
    </a>`)}

  <section class="block hx-end">
    <div class="card hx-end-card">
      <h2>${esc(t(HOME.endTitle))}</h2>
      <p>${esc(t(HOME.endText))}</p>
      <div class="hero-row">${ipCard()}<div class="hero-cta">
        <a class="btn btn-primary" translate="no" href="${SITE.discord}" target="_blank" rel="noopener">${discordIcon()} ${u('discordBtn')}</a>
        <a class="btn btn-ghost" href="#/join">${u('howJoin')} →</a>
      </div></div>
    </div>
  </section>
`;
};

const gemTierBadge = key => `<span class="rarity" style="--c:${GEM_TIER[key].color};color:${GEM_TIER[key].color}">${esc(t(GEM_TIER[key].name))}</span>`;

// A gem's own texture from the resource pack: a 16-frame strip, a shine sweeping across it. Each one
// starts at its own point in the loop, so the shine doesn't cross every gem at once.
const gemImg = (g, size = 64, cls = '') =>
  `<span class="gem-sprite ${cls}" role="img" aria-label="${esc(g.name)}" style="--s:${size}px;background-image:url(img/gems/${g.key}.png?v=1);animation-delay:-${(GEMS.indexOf(g) * .53 % 1.6).toFixed(2)}s"></span>`;
// What a gem's powers hit for, and the weapons' numbers (data.js: GEM_DAMAGE, WEAPON_STATS).
const hearts = hp => `${num(+(hp / 2).toFixed(2))}❤`;
const dmgList = key => GEM_DAMAGE[key] ? `<ul class="dmg-list">${GEM_DAMAGE[key].map(([n, v, p, note]) => `
  <li><b>${esc(n)}</b><span class="dmg-v">${esc(num(v))}</span>${p ? `<span class="dmg-p" title="${esc(t(L('Goes straight through armour and Protection', 'Ignora armatura e Protezione', 'Проходит прямо сквозь броню и Защиту')))}">${p}% ${esc(t(L('through armour', 'attraverso l\'armatura', 'сквозь броню')))}</span>` : ''}<small>${esc(t(note))}</small></li>`).join('')}</ul>` : '';
const weaponRow = name => WEAPON_STATS.find(w => w[0] === name);
const weaponLine = w => `<p class="weapon-line"><span class="dmg-v">${hearts(w[1])}</span> ${esc(t(L('damage', 'danni', 'урон')))} · ${num(w[2])} ${esc(t(L('attack speed', 'velocità d\'attacco', 'скорость атаки')))} · ≈${hearts(w[1] * w[2])} ${esc(t(L('a second', 'al secondo', 'в секунду')))}${w[3] ? `<br>${esc(t(w[3]))}` : ''}</p>`;
const weaponTable = () => `
  <div class="card weapon-table-card">
    <h3>⚔️ ${esc(t(L('Weapon damage', 'Danni delle armi', 'Урон оружия')))}</h3>
    <div class="table-wrap"><table class="weapon-table">
      <thead><tr><th>${esc(t(L('Weapon', 'Arma', 'Оружие')))}</th><th>${esc(t(L('Damage', 'Danni', 'Урон')))}</th><th>${esc(t(L('Speed', 'Velocità', 'Скорость')))}</th><th>${esc(t(L('A second', 'Al secondo', 'В секунду')))}</th><th>${esc(t(L('Passive', 'Passiva', 'Пассивка')))}</th></tr></thead>
      <tbody>${WEAPON_STATS.map(([n, d, sp, pas]) => `
        <tr class="${n.startsWith('Diamond') ? 'is-ref' : n.startsWith('Riftborn') ? 'is-rift' : 'is-star'}">
          <td>${TEX[n] ? mcImg(TEX[n], 24, n) : ''} ${esc(n)}</td><td><b>${hearts(d)}</b> <span class="muted">(${num(d)})</span></td><td>${num(sp)}</td>
          <td>≈${hearts(d * sp)}</td><td>${pas ? esc(t(pas)) : '<span class="muted">—</span>'}</td></tr>`).join('')}
      </tbody></table></div>
    <p class="muted small">${esc(t(L('❤ = hearts, before armour, enchantments and the Forge. Diamond for comparison — netherite is disabled.', '❤ = cuori, prima di armatura, incantesimi e Forgia. Il diamante per confronto — la netherite è disattivata.', '❤ = сердца, до учёта брони, зачарований и Кузницы. Алмаз — для сравнения: незерит отключён.')))}</p>
  </div>`;
const gemOpensText = tier => tier.opensDay ? fillIn(u('gemOpens'), { d: whenLabel(tier.opensDay * 24) }) : u('gemNoVault');

PAGES.gems = () => {
  const order = GEM_TIERS.map(g => g.key);
  const supreme = supremeRoll(); // 1 in 20: the Extreme God Suprime Gem turns up, as a joke (js/supreme.js)
  const sorted = [...GEMS].sort((a, b) => order.indexOf(a.tier) - order.indexOf(b.tier));
  return `
  ${head(u('gems'), u('gemsLead'), t(L(`${GEMS.length} · ONE OF EACH`, `${GEMS.length} · UNA PER TIPO`, `${GEMS.length} · В ЕДИНСТВЕННОМ ЭКЗЕМПЛЯРЕ`)))}

  <div class="gem-shelf" aria-label="${esc(u('gemTiersT'))}">
    ${GEM_TIERS.map(tier => `
      <div class="shelf-tier" style="--c:${tier.color};--n:${GEMS.filter(g => g.tier === tier.key).length}">
        <div class="shelf-row">
          ${GEMS.filter(g => g.tier === tier.key).map((g, i) => `
            <a class="shelf-gem" href="#/gems/gem-${g.key}" style="--d:${(i * .45).toFixed(2)}s">
              ${gemImg(g, 64)}<span class="shelf-name">${esc(g.name.replace(' Gem', ''))}</span>
            </a>`).join('')}
        </div>
        <div class="shelf-label"><b>${esc(t(tier.name))}</b><span>${gemOpensText(tier)}</span></div>
      </div>`).join('')}
    ${supreme ? supremeShelf(esc) : ''}
  </div>

  ${section(u('gemRules'), `
    <div class="grid g2 rule-cards">
      <div class="card rule good"><h3>☝️ ${t(L('One at a time', 'Una alla volta', 'По одному за раз'))}</h3><p>${t(L('Only one gem works: the one in your hand (main hand first, then off hand) — or, with none in hand, the first gem on your hotbar. Gems deeper in your bag do nothing. Switching is easy.', 'Funziona una gemma sola: quella in mano (prima la mano principale, poi la secondaria) — oppure, senza gemme in mano, la prima gemma della hotbar. Quelle più in fondo all\'inventario non fanno niente. Cambiarla è facile.', 'Работает только один самоцвет: тот, что в руке (сначала основная рука, потом вторая), — или, если в руках нет ни одного, первый самоцвет на хотбаре. Самоцветы глубже в инвентаре ничего не делают. Переключаться легко.'))}</p></div>
      <div class="card rule"><h3>💀 ${t(L('Always dropped', 'Si perde sempre alla morte', 'Всегда выпадает при смерти'))}</h3><p>${t(L('Whoever dies with a gem drops it — always, even with keepInventory. No chest, ender chest, bundle, item frame or pot takes one, and mobs can\'t pick one up: a gem is in someone\'s hands, or on the ground.', 'Chi muore con una gemma la lascia cadere — sempre, anche con keepInventory. Nessun baule, baule di ender, sacchetto, cornice o vaso decorato la accetta, e i mob non la raccolgono: una gemma è in mano a qualcuno, o per terra.', 'Кто умирает с самоцветом, тот его роняет — всегда, даже с keepInventory. Его не принимают ни сундук, ни эндер-сундук, ни мешок, ни рамка, ни узорчатая ваза, и мобы не могут его подобрать: самоцвет либо в чьих-то руках, либо на земле.'))}</p></div>
      <div class="card rule"><h3>🕳️ ${t(L('Lost — and back in its vault', 'Persa — e di nuovo nel suo caveau', 'Потерян — и снова в своём хранилище'))}</h3><p>${t(L('A gem is lost if it falls into the void, lies on the ground for 30 minutes, or its holder stops playing for 7 days. Its vault can then be conquered again: at once if the holder stopped playing, otherwise after staying sealed for 24 hours. Dropped in a rift? When the rift closes, it comes back to you.', 'Una gemma va persa se cade nel vuoto, resta per terra 30 minuti, o chi la tiene smette di giocare per 7 giorni. Il suo caveau si può poi conquistare di nuovo: subito se chi la teneva ha smesso di giocare, altrimenti dopo essere rimasto sigillato per 24 ore. Caduta in una rift? Quando la rift si chiude, torna da te.', 'Самоцвет теряется, если падает в пустоту, лежит на земле 30 минут или его владелец перестаёт играть на 7 дней. После этого его хранилище снова можно захватить: сразу, если владелец перестал играть, иначе — после 24 часов под печатью. Самоцвет выпал в рифте? Когда рифт закроется, он вернётся к тебе.'))}</p></div>
      <div class="card rule"><h3>🪞 ${t(L('Copies crumble', 'Le copie si sbriciolano', 'Копии рассыпаются'))}</h3><p>${t(L('There is only one of each. Any copy that isn\'t the real one crumbles to dust.', 'Ce n\'è una sola per tipo. Qualsiasi copia che non sia quella vera si sbriciola in polvere.', 'Каждый самоцвет существует в единственном экземпляре. Любая подделка рассыпается в пыль.'))}</p></div>
    </div>`)}

  ${section(u('gemList'), `
    <p class="w-live" id="gem-live" hidden></p>
    <div class="grid g2 weapon-grid">
      ${supreme ? supremeCard(t, esc, { gifts: u('gifts'), power1: u('power1'), power2: u('power2'), dmg: esc(t(L('Damage', 'Danni', 'Урон'))) }) : ''}
      ${sorted.map(g => {
        const tier = GEM_TIER[g.tier], v = GEM_VAULT[g.key];
        return `
        <article class="card weapon gem gem-card" id="gem-${g.key}" style="--c:${tier.color}">
          <div class="gem-hero">
            <div class="gem-stage" data-inspect="gem:${g.key}" role="button" tabindex="0" aria-label="${esc(g.name)}">${gemImg(g, 96)}</div>
            <div class="gem-id">
              <h3>${esc(g.name)}</h3>
              <span class="muted small">${gemTierBadge(g.tier)} · ${esc(t(g.theme))}</span>
              <p class="gem-vault">${v
                ? `${u('vault')}: <a href="#/rift">${esc(v.dungeon)}</a><br><span>${t(L('Guarded by', 'Custodita da', 'Страж:'))} <a href="#/bosses">${esc(v.guardian)}</a></span>`
                : esc(u('gemNoVault'))}</p>
            </div>
          </div>
          <div class="w-status" data-item-status="${esc(g.id)}" hidden></div>
          <dl class="abilities">
            <div><dt>${u('gifts')}</dt><dd>${list(g.gifts)}</dd></div>
            <div><dt>${u('power1')} <kbd>F</kbd></dt><dd>${esc(t(g.f))}</dd></div>
            ${g.sf ? `<div class="own"><dt>${u('power2')} <kbd>⇧ + F</kbd></dt><dd>${esc(t(g.sf))}</dd></div>` : ''}
            ${GEM_DAMAGE[g.key] ? `<div class="dmg"><dt>${esc(t(L('Damage', 'Danni', 'Урон')))}</dt><dd>${dmgList(g.key)}</dd></div>` : ''}
          </dl>
        </article>`;
      }).join('')}
    </div>`)}

  ${section(u('uniquesT'), `
    <p>${u('uniquesLead')}</p>
    <div class="grid g3">
      ${OTHER_UNIQUES.map(o => `
        <div class="card item ${o.redacted ? 'is-glitch' : ''}">
          ${itemIcon(o.icon, o.name)}
          <h3>${esc(o.name)}</h3>
          <p class="muted small">${o.redacted ? `<span class="redact-text">${esc(t(o.note))}</span>` : esc(t(o.note))}</p>
          <div class="w-status" data-item-status="${esc(o.id)}" hidden></div>
        </div>`).join('')}
    </div>
    <p class="muted small"><a href="#/items">${t(L('Everything else on the Items page', 'Tutto il resto nella pagina Oggetti', 'Всё остальное — на странице «Предметы»'))} →</a></p>`)}
`;
};

PAGES.rift = () => `
  ${head(u('rift'), u('riftLead'), t(L('PvE · ENDGAME', 'PvE · ENDGAME', 'PvE · ЭНДГЕЙМ')))}

  ${section(u('gettingIn'), `
    <div class="grid g2">
      <div class="card"><h3 class="h-slot">${mcSlot('rift_core', 26, 'tiny')} ${t(L('Random portals', 'Portali casuali', 'Случайные порталы'))}</h3>
        <p>${t(L('Rifts are rare. Every 3 hours there\'s an even chance a tear opens, one at a time: 30–70 blocks from a player who has been on for at least 10 minutes, never near spawn. A beam of light marks it, and everyone within 1,200 blocks is told the direction. It stays open 25 minutes. Click it to ready up: everyone who clicks within 20 seconds goes in together, up to 4.',
                 'Le rift sono rare. Ogni 3 ore c\'è una possibilità su due che si apra uno squarcio, uno alla volta: a 30–70 blocchi da un giocatore online da almeno 10 minuti, mai vicino allo spawn. Un fascio di luce lo segna, e chi è entro 1.200 blocchi ne riceve la direzione. Resta aperto 25 minuti. Cliccalo per prepararti: chi clicca entro 20 secondi entra insieme agli altri, fino a 4.',
                 'Рифты — редкость. Каждые 3 часа с вероятностью 50% открывается разрыв, по одному за раз: в 30–70 блоках от игрока, который в сети не меньше 10 минут, и никогда возле спавна. Его отмечает луч света, и все в радиусе 1200 блоков узнают направление. Он остаётся открытым 25 минут. Кликни по нему, чтобы приготовиться: все, кто кликнет в течение 20 секунд, войдут вместе, до 4 человек.'))}</p></div>
      <div class="card"><h3 class="h-slot">${mcSlot('echo_shard', 26, 'tiny')} ${t(L('Rift Key: join to help', 'Rift Key: entra per aiutare', 'Rift Key: войти на помощь'))}</h3>
        <p>${t(L('A Rift Key lets you — and allies within 8 blocks — enter a rift someone else has already started, to help them. It can\'t open a rift on its own. A 60-minute key cooldown applies. Craft: 2 Echo Shards + an Ender Eye + an Amethyst Shard, shapeless.',
                 'Una Rift Key fa entrare te — e gli alleati entro 8 blocchi — in una rift già avviata da altri, per aiutarli. Da sola non apre rift. Si applica un cooldown di 60 minuti. Craft: 2 Schegge di risonanza + un Occhio di ender + una Scheggia di ametista, senza forma.',
                 'Rift Key позволяет тебе — и союзникам в радиусе 8 блоков — войти в рифт, который уже начал кто-то другой, чтобы помочь. Сам по себе ключ рифт не открывает. Действует перезарядка ключа — 60 минут. Крафт: 2 осколка эха + Око Эндера + осколок аметиста, в любом порядке.'))}</p>
        <div class="shapeless" aria-label="Rift Key recipe"><span title="Echo Shard">${ico('🔷', 'Echo Shard')}</span><span title="Echo Shard">${ico('🔷', 'Echo Shard')}</span><span title="Eye of Ender">${ico('👁️', 'Eye of Ender')}</span><span title="Amethyst Shard">${ico('💜', 'Amethyst Shard')}</span><b>→</b><span title="Rift Key">${ico('🗝️', 'Rift Key')}</span></div></div>
    </div>`)}

  ${section(u('kinds'), `
    <div class="kinds">
      ${RIFT_KINDS.map(k => `
        <article class="card kind ${k.glitch ? 'is-glitch' : ''}" style="--c:${k.color}">
          <h3>${k.glitch ? glitchSpan(t(k.name), 'Redacted rift') : esc(t(k.name))}</h3>
          <div class="kind-stats">
            <div><span>${u('rooms')}</span><b>${esc(t(k.rooms))}</b></div>
            <div><span>${u('timeLimit')}</span><b>${esc(t(k.time))}</b></div>
            <div><span>${u('lives')}</span><b>${esc(t(k.lives))}</b></div>
          </div>
          <p>${esc(t(k.notes))}</p>
        </article>`).join('')}
    </div>`)}

  ${section(u('difficulty'), `
    <p>${t(L('The rift looks at the party\'s gear (armor and Protection, best weapon, totems, potions, food and golden apples), gives it a gear score and picks one of five tiers. Every extra player adds mobs, health and damage. Mobs wear at most an iron helmet and chestplate: the difficulty is in how many there are and which kinds.',
             'La rift valuta l\'equipaggiamento del gruppo (armatura e Protezione, arma migliore, totem, pozioni, cibo e mele d\'oro), ne ricava un gear score e sceglie uno dei cinque livelli. Ogni giocatore in più aggiunge mob, vita e danni. I mob indossano al massimo elmo e corazza di ferro: la difficoltà sta in quanti sono e di che tipo.',
             'Рифт оценивает снаряжение группы — броню и Защиту, лучшее оружие, тотемы, зелья, еду и золотые яблоки — в gear score и выбирает один из пяти уровней. Каждый дополнительный игрок добавляет мобов, здоровья и урона. Мобы носят максимум железный шлем и нагрудник: сложность — в их количестве и типах.'))}</p>
    <div class="tiers">
      ${RIFT_TIERS.map(tr => `
        <div class="tier" style="--n:${tr.tier}">
          <div class="tier-n">T${tr.tier}</div>
          <div class="tier-score">${tr.score}</div>
          <div class="tier-text">${esc(t(tr.mobs))}</div>
        </div>`).join('')}
    </div>`)}

  ${section(u('inside'), `
    <p>${t(L('A chain of caverns joined by tunnels. Each room\'s exit is sealed by a purple barrier until the room is done.', 'Una catena di caverne unite da tunnel. L\'uscita di ogni stanza è sigillata da una barriera viola finché non la completi.', 'Цепь пещер, соединённых туннелями. Выход из каждой комнаты закрыт фиолетовым барьером, пока комната не пройдена.'))}</p>
    <div class="grid g5 rooms">
      ${RIFT_ROOMS.map(r => `<div class="card room"><div class="room-icon" aria-hidden="true">${r.tex ? mcSlot(r.tex, 34) : r.icon}</div><h3>${esc(t(r.name))}</h3><p>${esc(t(r.text))}</p></div>`).join('')}
    </div>`)}

  ${section(u('livesLoot'), `
    <div class="grid g2">
      <div class="card">
        ${list(L([
          'A killing blow doesn\'t kill you: you\'re <b>downed</b>, and you bleed out in 30 seconds unless a teammate crouches next to you for 3.5 seconds to pick you up. Nothing drops.',
          'Bleeding out costs a life and puts you back at the last room you cleared, with your items and XP.',
          'Out of lives, you spectate — you keep your things and the clear credit if the team wins, but you can\'t loot chests.',
          '<b class="warn">Losing the rift costs everything you carry</b> (everyone out of lives, or time runs out). XP stays. The gem vaults work the same way.',
          'Leaving through the lodestone in an ordinary rift, or winning, is always safe.',
          'Ender chests can\'t be used inside.',
        ], [
          'Un colpo letale non ti uccide: vai <b>a terra</b>, e ti dissangui in 30 secondi se un compagno non si accovaccia accanto a te per 3,5 secondi per rialzarti. Non cade niente.',
          'Dissanguarti costa una vita e ti riporta all\'ultima stanza completata, con oggetti e XP.',
          'Senza vite fai lo spettatore — tieni la tua roba e il completamento conta anche per te se il team vince, ma non puoi saccheggiare i bauli.',
          '<b class="warn">Perdere la rift ti costa tutto ciò che porti</b> (tutti senza vite o tempo scaduto). L\'XP resta. I caveau delle gemme funzionano allo stesso modo.',
          'Uscire tramite la magnetite in una rift ordinaria, o vincere, è sempre sicuro.',
          'I bauli di ender non si possono usare dentro.',
        ], [
          'Смертельный удар не убивает: ты <b>падаешь без сил</b> и истекаешь кровью за 30 секунд, если союзник не присядет рядом на 3,5 секунды, чтобы тебя поднять. Ничего не выпадает.',
          'Если истечёшь кровью, теряешь жизнь и возвращаешься в последнюю пройденную комнату — с вещами и опытом.',
          'Без жизней ты становишься наблюдателем — сохраняешь вещи и засчитанное прохождение, если команда победит, но не можешь лутать сундуки.',
          '<b class="warn">Проигрыш рифта стоит всего, что при тебе</b> (у всех кончились жизни или вышло время). Опыт остаётся. Хранилища самоцветов работают так же.',
          'Выйти через магнетит в обычном рифте или победить — всегда безопасно.',
          'Эндер-сундуки внутри использовать нельзя.',
        ]))}
      </div>
      <div class="card">
        ${list(L([
          'The boss drops 2 to 4 chests, more on the harder tiers — one more in a red rift. You have 3 minutes to loot before the rift closes.',
          'Diamonds, emeralds, XP bottles, golden apples, pearls, enchanted books (Mending, Protection IV, Sharpness V, Fortune III, Efficiency V from tier 3), totems, enchanted golden apples, diamond blocks, shulker shells. Top tier: a Netherite Upgrade template and, rarely, a Nether Star.',
          'Ordinary rifts give the least. <b>Red rifts give far more</b>, plus extra loot: Rift Cores, epic runes, netherite, totems and books.',
          'Netherite stays rare on every tier: a little ancient debris, some scrap and the occasional ingot.',
          'Chests sometimes hold a <b>forge rune</b> (the boss\'s chests far more often), and vaults sometimes a <b>Phoenix Feather</b>.',
        ], [
          'Il boss lascia da 2 a 4 bauli, di più ai livelli difficili — uno in più in una rift rossa. Hai 3 minuti per saccheggiare prima che la rift si chiuda.',
          'Diamanti, smeraldi, ampolle d\'esperienza, mele d\'oro, perle, libri incantati (Ripristino, Protezione IV, Affilatezza V, Fortuna III, Efficienza V dal livello 3), totem, mele d\'oro incantate, blocchi di diamante, gusci di shulker. Al livello massimo: uno schema di forgiatura per il miglioramento di netherite e, raramente, una Stella del Nether.',
          'Le rift ordinarie danno meno. <b>Quelle rosse danno molto di più</b>, e in più hanno un bottino extra: Rift Core, rune epiche, netherite, totem e libri.',
          'La netherite resta poca a ogni livello: qualche detrito antico, un po\' di frammenti e ogni tanto un lingotto.',
          'I bauli a volte hanno una <b>runa della forgia</b> (quelli del boss molto più spesso), e i caveau a volte una <b>Phoenix Feather</b>.',
        ], [
          'Босс оставляет от 2 до 4 сундуков, больше на сложных уровнях — и ещё один в красном рифте. На лут есть 3 минуты, потом рифт закроется.',
          'Алмазы, изумруды, пузырьки опыта, золотые яблоки, жемчуг, зачарованные книги (Починка, Защита IV, Острота V, Удача III, Эффективность V с 3-го уровня), тотемы, зачарованные золотые яблоки, алмазные блоки, панцири шалкеров. Высший уровень: кузнечный шаблон «Незеритовое улучшение» и изредка Звезда Незера.',
          'Обычные рифты дают меньше всего. <b>Красные дают гораздо больше</b>, плюс дополнительную добычу: Rift Core, эпические руны, незерит, тотемы и книги.',
          'Незерита мало на любом уровне: немного древних обломков, чуть-чуть лома и изредка слиток.',
          'В сундуках иногда попадается <b>руна кузницы</b> (в сундуках босса гораздо чаще), а в сокровищницах — иногда <b>Phoenix Feather</b>.',
        ]))}
      </div>
    </div>`)}

  ${section(u('modifiers'), `
    <div class="grid g2">
      <div class="card stat"><div class="stat-big">×1.35</div><h3>${t(L('Solo bonus', 'Bonus in solitaria', 'Бонус за соло'))}</h3><p>${t(L('Finish a rift alone, with nobody else ever entering, for more loot and XP.', 'Completa una rift senza che entri nessun altro: più bottino e più XP.', 'Пройди рифт в одиночку — так, чтобы никто больше не входил, — и получи больше добычи и опыта.'))}</p></div>
      <div class="card stat"><div class="stat-big">−15%</div><h3>${t(L('Too many in a row', 'Troppe di fila', 'Слишком много подряд'))}</h3><p>${t(L('Each rift boss you killed in the last hour cuts your next rift\'s loot by 15%, down to 40%.', 'Ogni boss di rift ucciso nell\'ultima ora riduce il bottino della prossima del 15%, fino a un minimo del 40%.', 'Каждый босс рифта, убитый тобой за последний час, урезает добычу следующего рифта на 15%, но не ниже 40%.'))}</p></div>
    </div>
    <h3 class="sub">${u('challenges')}</h3>
    <p>${t(L('Optional goals shown on floating boards above the start room, vaults and shrines. Every one kept when the boss falls adds to your loot and XP multiplier — <b>one broken by anyone is lost for the whole party.</b>',
             'Obiettivi facoltativi mostrati su pannelli sopra la stanza iniziale, i caveau e i santuari. Ogni obiettivo ancora rispettato quando cade il boss aumenta il moltiplicatore di bottino e XP — <b>se qualcuno ne viola uno, è perso per tutto il gruppo.</b>',
             'Необязательные цели на парящих табличках над стартовой комнатой, сокровищницами и святилищами. Каждая цель, соблюдённая до гибели босса, повышает множитель добычи и опыта — <b>если кто-то её нарушит, она потеряна для всей группы.</b>'))}</p>
    <div class="grid g3">
      ${RIFT_CHALLENGES.map(c => `
        <div class="card challenge c-${c.level}"><div class="ch-head"><h3>${esc(t(c.name))}</h3><span class="ch-bonus">${c.bonus} ${t(L('each', 'l\'una', 'за каждое'))}</span></div>${list(c.list)}</div>`).join('')}
    </div>`)}

  ${section(u('riftBosses'), `
    <div class="grid g2">
      ${RIFT_BOSSES.map(b => `
        <article class="card boss-card">${mcSlot('nether_star', 34, 'boss-star')}<p class="eyebrow">${esc(t(b.where))}</p><h3>${esc(b.name)}</h3>${list(b.moves)}</article>`).join('')}
    </div>`)}

  ${section(u('gemVaults'), `
    <p>${t(L('Twelve sealed, themed dungeons, one for each gem. At the end of each: a guardian that fights with the gem it guards, and a ritual that gives that gem\'s one real copy to whoever performs it. Each vault is conquered once — until its gem is lost.',
             'Dodici dungeon sigillati e a tema, uno per gemma. In fondo a ognuno: un guardiano che combatte con la gemma che custodisce, e un rituale che dà l\'unica copia vera di quella gemma a chi lo compie. Ogni caveau si conquista una volta — finché la sua gemma non va persa.',
             'Двенадцать запечатанных тематических данжей, по одному на каждый самоцвет. В конце каждого — страж, который сражается тем самым самоцветом, что охраняет, и ритуал, отдающий единственную настоящую копию этого самоцвета тому, кто его проведёт. Каждое хранилище покоряется один раз — пока его самоцвет не потеряется.'))}</p>
    <p>${t(L('A key is crafted from the gem\'s own item with a frame around it: the rarer the gem, the more the frame costs (Gem Shards and Clusters come from Gem Ore, Rift Cores from red rifts and bosses). Every key is in your recipe book from the start, but the tiers open as the season goes on: first Epic, then Legendary, then Mythic (the <a href="#/rules">timeline</a> says when). A key to a gem that\'s already in the world can\'t be made or used. Right-click it to go in — up to 4 nearby go with you.',
             'Una chiave si crafta con l\'oggetto della gemma al centro e una cornice intorno: più la gemma è rara, più la cornice costa (Gem Shard e Gem Cluster vengono dal minerale di gemma, i Rift Core dalle rift rosse e dai boss). Ogni chiave è nel ricettario dall\'inizio, ma le rarità si aprono durante la stagione: prima le Epiche, poi le Leggendarie, poi le Mitiche (il <a href="#/rules">calendario</a> dice quando). La chiave di una gemma già nel mondo non si può fare né usare. Tasto destro per entrare — fino a 4 giocatori vicini vengono con te.',
             'Ключ — это рамка вокруг собственного предмета самоцвета: чем реже самоцвет, тем дороже рамка (Gem Shard и Gem Cluster добываются из руды самоцветов, Rift Core — в красных рифтах и с боссов). Все ключи есть в книге рецептов с самого начала, но уровни открываются по ходу сезона: сначала эпические, потом легендарные, потом мифические (когда — смотри в <a href="#/rules">графике</a>). Ключ к самоцвету, который уже есть в мире, нельзя ни сделать, ни использовать. Нажми ПКМ, чтобы войти, — до 4 игроков поблизости пойдут с тобой.'))}</p>
    <p>${t(L('A Mythic key comes out dormant: carry it in the overworld for 20 minutes to attune it, under a beam of light that everyone can see — and come for. Log out and it starts over; die and the key drops. When any gem vault opens — every tier, not only Mythic — its breach stays open behind you: up to 4 others can follow you in, and inside, PvP is on. Whoever finishes the ritual gets the gem.',
             'Una chiave Mitica all\'inizio è dormiente: per attivarla devi tenerla addosso nell\'overworld per 20 minuti, sotto un fascio di luce che tutti vedono, e chiunque può venire a prendertela. Se esci dal gioco, si ricomincia da capo; se muori, la chiave cade. Quando si apre un caveau di qualsiasi rarità — non solo Mitico — la sua breccia resta aperta dietro di te: fino a 4 altri possono seguirti, e dentro il PvP è attivo. Chi completa il rituale prende la gemma.',
             'Мифический ключ появляется спящим: носи его в обычном мире 20 минут, чтобы активировать, — под лучом света, который видят все и по которому за тобой могут прийти. Выйдешь из игры — придётся начинать заново; умрёшь — ключ выпадет. Когда открывается любое хранилище самоцвета — не только мифическое, — разлом за тобой остаётся открытым: ещё до 4 игроков могут последовать за тобой, и внутри включено PvP. Самоцвет получает тот, кто завершит ритуал.'))}</p>

    <div class="card keyvis">
      <div class="keyvis-grid-wrap">
        <h3>${u('keyVis')}</h3>
        <div class="craft" id="key-grid" aria-live="polite"></div>
        <div class="craft-legend" id="key-legend"></div>
      </div>
      <div class="keyvis-info">
        <div class="key-races" role="group" aria-label="Gem">
          ${GEM_VAULTS.map((v, i) => {
            const g = GEMS.find(x => x.key === v.gem);
            return `<button type="button" class="key-race ${i === 0 ? 'on' : ''}" data-key="${v.gem}" title="${esc(g.name)}" style="--c:${GEM_TIER[g.tier].color}">${gemImg(g, 32)}</button>`;
          }).join('')}
        </div>
        <div id="key-info"></div>
      </div>
    </div>`)}

  ${section(u('riftCmds'), `
    <div class="cmd-table">
      ${COMMANDS.filter(([c]) => c.startsWith('/rift')).map(([c, d]) => `<div><code>${esc(c)}</code><span>${esc(t(d))}</span></div>`).join('')}
    </div>`)}
`;

// Item icons: the real textures (the server's pack for custom items, the game's own for vanilla ones),
// looked up by the item's English name. Anything without one keeps its emoji.
const TEX = {
  'Netherite Scrap': 'netherite_scrap', 'Anvil': 'anvil', 'Obsidian': 'obsidian', 'Smithing Table': 'smithing_table',
  'Diamond Block': 'diamond_block', 'Blast Furnace': 'blast_furnace', 'Blue Ice': 'blue_ice', 'Netherite Ingot': 'netherite_ingot',
  'Forge': 'smithing_table', 'Cold Forge': 'smithing_table', 'Nether Star': 'nether_star', 'Gem Cluster': 'gem_cluster', 'Eye of Ender': 'ender_eye', 'Rift Core': 'rift_core',
  'Blaze Rod': 'blaze_rod', 'Pufferfish': 'pufferfish', 'Emerald Block': 'emerald_block', 'Breeze Rod': 'breeze_rod',
  'Totem of Undying': 'totem_of_undying', 'Echo Shard': 'echo_shard', 'Sniffer Egg': 'sniffer_egg', 'Heart of the Sea': 'heart_of_the_sea',
  'Recovery Compass': 'recovery_compass', 'Ominous Trial Key': 'ominous_trial_key', 'Amethyst Shard': 'amethyst_shard', 'Rift Key': 'echo_shard',
  'Starsteel': 'starsteel_ingot', 'Riftborn': 'riftborn_chestplate', 'Gem Shard & Gem Cluster': 'gem_cluster',
  'Blast Boots': 'diamond_boots', 'Dragon Egg': 'dragon_egg', 'Vanishing Cap': 'vanishing_cap', 'The Stopped Clock': 'clock',
  'Combat Potion': 'combat_potion', 'Potion of Haste': 'haste_potion', 'Potion of Armor Resistance': 'armor_potion',
  'Potion of Fragility': 'fragility_splash', 'Elixir of Flight': 'flight_potion', 'Potion of Concealment': 'concealment_potion',
  'Potion of Mining Fatigue': 'fatigue_potion', 'Potion of Levitation': 'levitation_potion', 'Battle Catalyst': 'battle_catalyst',
  'Brittle Eye': 'fermented_spider_eye', 'Fermented Spider Eye': 'fermented_spider_eye', 'Awkward Potion': 'awkward_potion',
  'Potion of Strength II': 'strength_potion', 'Potion of Slow Falling': 'slow_falling_potion', 'Armadillo Scute': 'armadillo_scute',
  'Golden Apple': 'golden_apple', 'Ink Sac': 'ink_sac', 'Magma Cream': 'magma_cream', 'Sugar': 'sugar', 'Diamond': 'diamond',
  'Phoenix Feather': 'feather', 'Wifi Crafting Table / Ender Chest': 'crafting_table',
  'Wifi Portal': 'flint_and_steel', 'Tracker': 'compass', 'Sight Vial': 'spyglass', 'Super Bundle': 'bundle', 'Bedrock Drill': 'observer',
  'Landmine': 'tnt', 'Fake Trapper': 'iron_shovel',
  'Alba': 'alba', 'Tramonto': 'tramonto', 'Eclissi': 'eclissi', 'Polvere di Stelle': 'polvere_di_stelle', 'Stella Cadente': 'stella_cadente', "Sigillo dell'Eclissi": 'sigillo_eclissi',
  'Riftborn Helmet': 'riftborn_helmet', 'Riftborn Chestplate': 'riftborn_chestplate', 'Riftborn Leggings': 'riftborn_leggings',
  'Riftborn Boots': 'riftborn_boots', 'Riftborn Sword': 'riftborn_sword', 'Riftborn Axe': 'riftborn_axe', 'Riftborn Pickaxe': 'riftborn_pickaxe',
  'Helmet': 'diamond_helmet', 'Chestplate': 'diamond_chestplate', 'Leggings': 'diamond_leggings', 'Boots': 'diamond_boots',
  'Starsteel Sword': 'starsteel_sword', 'Starsteel Axe': 'starsteel_axe', 'Starsteel Pickaxe': 'starsteel_pickaxe',
  'Diamond Sword': 'diamond_sword', 'Diamond Axe': 'diamond_axe', 'Diamond Pickaxe': 'diamond_pickaxe',
  'Sword': 'diamond_sword', 'Axe': 'diamond_axe', 'Pickaxe': 'diamond_pickaxe', 'Weapon': 'diamond_sword',
};
const texName = n => typeof n === 'string' ? n : n && n.en;
const mcImg = (file, size, alt = '') => `<img class="mc-ico" src="img/mc/${file}.png?v=1" width="${size}" height="${size}" alt="${esc(alt)}" loading="lazy" draggable="false">`;
// A texture in an inventory slot, as the game shows it.
const mcSlot = (tex, size = 40, cls = '') => `<span class="mslot ${cls}" style="--ms:${size}px" aria-hidden="true">${mcImg(tex, size)}</span>`;
// Chips that jump to a page's sections.
const jumpNav = (items, page) => `<nav class="jump" aria-label="${esc(u(page))}">${items.map(([id, label]) => `<a href="#/${page}/${id}">${label}</a>`).join('')}</nav>`;
// The icon for an item: its texture if it has one, its emoji if not.
const ico = (emoji, name, size = 32) => { const f = TEX[texName(name)]; return f ? mcImg(f, size, texName(name)) : emoji; };

const craftGrid = (rows, keys, out, outName = 'Forge') => `
  <div class="craft"><div class="craft-3">${rows.flat().map(i => { const n = (keys.find(k => k[0] === i) || [, ''])[1]; return `<div class="slot" title="${esc(t(n))}">${ico(i, n, 40)}</div>`; }).join('')}</div>
    <div class="craft-arrow">→</div><div class="slot out" title="${esc(outName)}">${ico(out, outName, 40)}</div></div>
  <div class="craft-legend">${keys.map(([i, n]) => `<span>${ico(i, n, 20)} ${esc(t(n))}</span>`).join('')}</div>`;

const tabGroup = (group, sets) => `
  <div class="tabs" role="tablist" data-group="${group}">
    ${sets.map((b, i) => `<button type="button" role="tab" class="tab ${i === 0 ? 'on' : ''}" data-tab="${i}" aria-selected="${i === 0}">${ico(b.icon, b.slot, 20)} ${esc(t(b.slot))}</button>`).join('')}
  </div>
  <div class="tab-table" id="tab-${group}"></div>`;

const FG_TXT = {
  title: L('Try the hammer', 'Prova il martello', 'Попробуй молот'),
  strikes: L('Strikes', 'Colpi', 'Удары'),
  hint: L('Click, tap or press Space when the hammer is on the green slot. Yellow is worth half.', 'Clicca, tocca o premi Spazio quando il martello è sulla casella verde. Il giallo vale metà.', 'Кликни, коснись или нажми Пробел, когда молот на зелёной ячейке. Жёлтая — половина.'),
  start: L('Start forging', 'Inizia a forgiare', 'Начать ковку'),
  again: L('Again', 'Ancora', 'Ещё раз'),
  note: L('Just practice: the real one is in game, at a Forge — same track, same speed.', 'Solo allenamento: quella vera è in gioco, su una Forgia — stessa fila, stessa velocità.', 'Только тренировка: настоящая — в игре, у Кузницы, с той же дорожкой и скоростью.'),
};
PAGES.forge = () => `
  ${head(u('forge'), u('forgeLead'), t(L('CRAFT · STRIKE · BUFF', 'CRAFTA · COLPISCI · POTENZIA', 'КРАФТ · УДАР · УСИЛЕНИЕ')))}

  ${section(u('forgeBlock'), `
    <div class="grid g2">
      <div class="card">${craftGrid(FORGE.recipe, FORGE.recipeKey, '🔨')}</div>
      <div class="card">
        ${list(L([
          'The recipe unlocks <b>three days into the season</b> — it\'s in your recipe book from then on.',
          'Anyone can craft one and place it anywhere. Breaking it gives it back.',
          'It always works at full strength, and that\'s why it\'s expensive to craft.',
        ], [
          'La ricetta si sblocca <b>tre giorni dopo l\'inizio della stagione</b> — da quel momento è nel tuo ricettario.',
          'Chiunque può craftarne una e piazzarla ovunque. Rompendola la riprendi.',
          'Funziona sempre al massimo, ed è per questo che costa tanto.',
        ], [
          'Рецепт открывается <b>через три дня после начала сезона</b> — с этого момента он есть в книге рецептов.',
          'Скрафтить её может кто угодно и поставить где угодно. Если её сломать, блок выпадет обратно.',
          'Она всегда работает на полную силу — потому и стоит дорого.',
        ]))}
      </div>
    </div>`)}

  ${section(u('useForge'), `
    <div class="grid g2">
      <div class="card">
        ${list(L([
          'Hold a piece of armor — or a sword, axe, pickaxe, shovel or hoe — in your main hand and right-click the Forge.',
          `Each attempt costs <b>${FORGE.cost.en.replace(' a try', '')}</b> (a custom-named item takes 1 Netherite Ingot more). One person at a time.`,
          `A hammer sweeps back and forth along a row of slots. The green slot is the sweet spot, with yellow on either side. <b>${FORGE.strikes} strikes</b>; the hammer speeds up after the first; a strike not made within ${FORGE.timeout} seconds is a miss.`,
          'The finished piece gets an enchant glow, and its tooltip lists the grade, the buffs and who forged it.',
        ], [
          'Tieni nella mano principale un pezzo d\'armatura — o spada, ascia, piccone, pala o zappa — e fai tasto destro sulla Forgia.',
          `Ogni tentativo costa <b>${FORGE.cost.it.replace(' per tentativo', '')}</b> (un oggetto rinominato costa 1 Lingotto di netherite in più). Una persona alla volta.`,
          `Un martello scorre avanti e indietro su una fila di caselle. La casella verde è il punto giusto, con il giallo ai lati. <b>${FORGE.strikes} colpi</b>; dopo il primo il martello accelera; un colpo non dato entro ${FORGE.timeout} secondi conta come mancato.`,
          'Il pezzo finito brilla come incantato, e la descrizione mostra voto, potenziamenti e chi l\'ha forgiato.',
        ], [
          'Возьми в основную руку предмет брони — или меч, топор, кирку, лопату или мотыгу — и нажми ПКМ по Кузнице.',
          `Каждая попытка стоит <b>${FORGE.cost.ru.replace(' за попытку', '')}</b> (предмет с собственным именем — на 1 незеритовый слиток больше). Пользоваться может только один человек за раз.`,
          `Молот ходит туда-сюда по ряду ячеек. Зелёная ячейка — идеальное попадание, по бокам от неё жёлтые. <b>${FORGE.strikes} ${ruPl(FORGE.strikes, 'удар', 'удара', 'ударов')}</b>; после первого молот ускоряется; удар, не сделанный за ${FORGE.timeout} ${ruPl(FORGE.timeout, 'секунду', 'секунды', 'секунд')}, считается промахом.`,
          'Готовая вещь получает свечение зачарования, а в её описании указаны оценка, усиления и кто её выковал.',
        ]))}
      </div>
      <div class="card">
        <h3>${u('grades')}</h3>
        <div class="grades">
          ${FORGE.grades.map(g => `
            <div class="grade" style="--c:${g.color}"><div class="grade-pts">${g.min}–${g.max}</div><div><b>${esc(t(g.name))}</b><p>${esc(t(g.text))}</p></div></div>`).join('')}
        </div>
        <p class="muted small">${t(L('The score is how close your strikes land to the green slot.', 'Il punteggio dipende da quanto i tuoi colpi cadono vicino alla casella verde.', 'Очки зависят от того, насколько близко к зелёной ячейке ложатся твои удары.'))}</p>
      </div>
    </div>`)}

  ${section(esc(t(FG_TXT.title)), `
    <div class="card fg-game" data-fg>
      <div class="fg-top"><span class="fg-name">${mcSlot('anvil', 26, 'tiny')} ${esc(t(FG_TXT.title))}</span><span class="fg-pips" aria-label="${esc(t(FG_TXT.strikes))}">${Array.from({ length: FORGE.strikes }, () => '<i></i>').join('')}</span></div>
      <div class="fg-track" aria-hidden="true">${Array.from({ length: 9 }, (_, i) => `<span class="fg-slot ${i === 4 ? 'g' : i === 3 || i === 5 ? 'y' : ''}">${mcImg('mace', 30)}</span>`).join('')}</div>
      <p class="fg-msg" aria-live="polite">${esc(t(FG_TXT.hint))}</p>
      <div class="fg-row"><button class="btn btn-primary fg-go" type="button">${esc(t(FG_TXT.start))}</button><span class="muted small">${esc(t(FG_TXT.note))}</span></div>
    </div>`, 'try')}

  ${section(u('buffs'), `
    <p class="muted">${u('buffsNote')}</p>
    ${tabGroup('buffs', FORGE.buffs)}
    <p class="muted small">${t(L('Shovels and hoes roll similar tool buffs. A Flawless pickaxe breaks stone and ores essentially instantly.', 'Pale e zappe hanno potenziamenti simili. Un piccone Flawless rompe pietra e minerali praticamente all\'istante.', 'Лопаты и мотыги получают похожие усиления для инструментов. Кирка с Flawless ломает камень и руду практически мгновенно.'))}</p>`)}

  ${section(u('coldForge'), `
    <div class="grid g2">
      <div class="card cold">${craftGrid(FORGE.coldRecipe, FORGE.coldKey, '❄️', 'Cold Forge')}</div>
      <div class="card cold">
        ${list(L([
          'The recipe unlocks <b>seven days into the season</b>: a Forge, ringed with Netherite Ingots and Blue Ice, and a Nether Star.',
          `Only takes a chestplate, sword or pickaxe already forged <b>Flawless</b>, and costs <b>${FORGE.coldCost.en.replace(' a try', '')}</b>.`,
          'Same hammer, but instead of more stats it teaches the piece a <b>frost technique</b> — something it does in a fight, or while mining.',
          'It\'s also the only way to open a <b>rune slot</b>: miss at most one strike on that pass.',
        ], [
          'La ricetta si sblocca <b>sette giorni dopo l\'inizio della stagione</b>: una Forgia, circondata da Lingotti di netherite e Ghiaccio azzurro, e una Stella del Nether.',
          `Accetta solo corazza, spada o piccone già forgiati <b>Flawless</b>, e costa <b>${FORGE.coldCost.it.replace(' per tentativo', '')}</b>.`,
          'Stesso martello, ma invece di altre statistiche insegna al pezzo una <b>tecnica del gelo</b> — un effetto che si attiva in combattimento, o mentre scavi.',
          'È anche l\'unico modo per aprire uno <b>slot per rune</b>: puoi mancare al massimo un colpo in quel passaggio.',
        ], [
          'Рецепт открывается <b>через семь дней после начала сезона</b>: Кузница в кольце из незеритовых слитков и синего льда плюс Звезда Незера.',
          `Принимает только нагрудник, меч или кирку, уже выкованные на <b>Flawless</b>, и стоит <b>${FORGE.coldCost.ru.replace(' за попытку', '')}</b>.`,
          'Тот же молот, но вместо новых характеристик он обучает вещь <b>морозной технике</b> — чему-то, что она делает в бою или в шахте.',
          'Это также единственный способ открыть <b>слот для руны</b>: за этот проход можно промахнуться не больше одного раза.',
        ]))}
      </div>
    </div>
    <h3 class="sub">❄️ ${u('coldTech')}</h3>
    <p class="muted">${u('coldTechNote')}</p>
    ${tabGroup('cold', FORGE.cold)}`)}

  ${section(u('runes'), `
    <div class="card">
      ${list(L([
        'Separate items, found in rift chests (the boss\'s chests most often, epic ones in red rifts).',
        'A rune goes in a <b>rune slot</b> — a weapon, chestplate or pickaxe gets one from a good Cold Forge pass.',
        'Socket: the piece in your main hand, the rune in your off hand, sneak + right-click.',
        'Sneak + right-click with an empty off hand pulls it back out, unbroken.',
      ], [
        'Sono oggetti a sé, si trovano nei bauli delle rift (soprattutto in quelli del boss, quelle epiche nelle rift rosse).',
        'Una runa va in uno <b>slot per rune</b> — arma, corazza o piccone ne ottengono uno da un buon passaggio alla Forgia Fredda.',
        'Incastonare: il pezzo nella mano principale, la runa nella mano secondaria, shift + tasto destro.',
        'Shift + tasto destro con la mano secondaria vuota la toglie, intatta.',
      ], [
        'Отдельные предметы, их находят в сундуках рифтов (чаще всего в сундуках босса, эпические — в красных рифтах).',
        'Руна вставляется в <b>слот для руны</b> — оружие, нагрудник или кирка получают его после удачного прохода в Холодной кузнице.',
        'Вставка: вещь в основной руке, руна во второй, Shift + ПКМ.',
        'Shift + ПКМ с пустой второй рукой вынимает руну обратно, целой.',
      ]))}
    </div>
    <p class="muted">${u('runesNote')}</p>
    ${tabGroup('runes', FORGE.runes)}`)}

  ${section(u('forgeRules'), `
    <div class="card">
      ${list(L([
        'Each piece can be forged exactly once, ever — plus one Cold Forge pass for a Flawless chestplate, sword or pickaxe.',
        'The forge refuses non-forgeable items, already-forged or ruined pieces and one-of-a-kind items.',
        'Walk away before your first strike and you get everything back. After you\'ve started, remaining strikes count as misses.',
        'If the server restarts mid-attempt, you get everything back.',
        '/forge list shows every buff and technique with its numbers, in game.',
      ], [
        'Ogni pezzo si può forgiare una volta sola, più un passaggio alla Forgia Fredda per corazza, spada o piccone Flawless.',
        'La forgia rifiuta oggetti non forgiabili, pezzi già forgiati o rovinati e oggetti unici.',
        'Se te ne vai prima del primo colpo riavrai tutto. Dopo aver iniziato, i colpi rimasti contano come mancati.',
        'Se il server si riavvia durante un tentativo, riavrai tutto.',
        '/forge list mostra ogni potenziamento e tecnica con i numeri, in gioco.',
      ], [
        'Каждую вещь можно ковать ровно один раз за всё время — плюс один проход в Холодной кузнице для нагрудника, меча или кирки с Flawless.',
        'Кузница не принимает предметы, которые нельзя ковать, уже выкованные или испорченные вещи и уникальные предметы.',
        'Если уйдёшь до первого удара, получишь всё обратно. После начала оставшиеся удары засчитываются как промахи.',
        'Если сервер перезапустится посреди попытки, ты получишь всё обратно.',
        '/forge list показывает в игре все усиления и техники с цифрами.',
      ]))}
    </div>`)}
`;

PAGES.bosses = () => `
  ${head(u('bosses'), u('bossesLead'), t(L('BESTIARY', 'BESTIARIO', 'БЕСТИАРИЙ')))}
  ${section(u('riftBosses'), `
    <div class="grid g2">
      ${RIFT_BOSSES.map(b => `<article class="card boss-card">${mcSlot('nether_star', 34, 'boss-star')}<p class="eyebrow">${esc(t(b.where))}</p><h3>${esc(b.name)}</h3>${list(b.moves)}</article>`).join('')}
    </div>`)}
  ${section(u('guardians'), `
    <p>${u('guardiansT')}</p>
    <div class="grid g3 bestiary">
      ${GUARDIANS.map(b => {
        const g = GEM[b.gem], tier = GEM_TIER[g.tier], v = GEM_VAULT[b.gem];
        return `
        <article class="card boss" style="--c:${tier.color}">
          <div class="boss-sigil" aria-hidden="true">${gemImg(g, 128)}</div>
          <p class="eyebrow"><a href="#/gems/gem-${g.key}">${esc(g.name)}</a> · ${esc(t(tier.name))}</p>
          <h3>${esc(b.name)}</h3>
          <p class="boss-title">${esc(t(b.title))}</p>
          <p>${esc(t(b.style))}</p>
          <p class="muted small">${esc(v.dungeon)}</p>
        </article>`;
      }).join('')}
    </div>`)}
`;

PAGES.pvp = () => `
  ${head(u('pvp'), u('pvpLead'))}
  ${jumpNav([['teams', u('teams')], ['bounties', u('bounties')], ['tracking', u('tracking')]], 'pvp')}

  ${section(u('teams'), `
    <p>${u('teamsT')}</p>
    <div class="grid g2 px-teams">
      <div class="term" aria-label="/team">
        <div class="term-bar"><i></i><i></i><i></i>${mcSlot('name_tag', 22, 'tiny')}<span>/team</span></div>
        <div class="term-body">${TEAM_COMMANDS.map(([c, d]) => `<div class="term-line"><code><span class="term-p">&gt;</span> ${esc(c)}</code><span>${esc(t(d))}</span></div>`).join('')}</div>
      </div>
      <div class="perks">${TEAM_PERKS.map(([tex, , n, d]) => `<div class="card perk">${mcSlot(tex, 34, tex === 'iron_sword' ? 'no' : '')}<div><h3>${esc(t(n))}</h3><p>${esc(t(d))}</p></div></div>`).join('')}</div>
    </div>`, 'teams')}

  ${section(u('bounties'), `
    <p>${u('bountiesT')}</p>
    <div class="px-bounty">
      <div class="wanted" aria-hidden="true">
        <p class="wanted-t">${esc(t(L('Wanted', 'Ricercato', 'Разыскивается')))}</p>
        <div class="wanted-face"><span>?</span></div>
        <p class="wanted-r">${esc(t(L('Reward', 'Taglia', 'Награда')))}</p>
        <div class="wanted-loot">${['diamond', 'emerald', 'gold_ingot', 'netherite_ingot', 'totem_of_undying', 'golden_apple'].map(x => mcSlot(x, 26, 'tiny')).join('')}</div>
        <p class="wanted-s">${esc(t(L('up to 45 stacks · paid on the kill', 'fino a 45 stack · pagata all\'uccisione', 'до 45 стаков · выплата за убийство')))}</p>
      </div>
      <div class="card bounty">${list(BOUNTY_RULES)}</div>
    </div>`, 'bounties')}

  ${section(u('tracking'), `
    <div class="grid g2 px-track">
      <div class="card trk"><div class="trk-art radar" aria-hidden="true"><i class="sweep"></i><i class="blip b1"></i><i class="blip b2"></i><i class="blip b3"></i>${mcSlot('clock', 34)}</div>
        <div><h3>${u('tracking')}</h3><p>${u('trackingT')}</p></div></div>
      <div class="card trk"><div class="trk-art seek" aria-hidden="true"><i class="ring"></i><i class="ring r2"></i>${mcSlot('compass', 34)}</div>
        <div><h3>${u('tracker')}</h3><p>${u('trackerT')}</p></div></div>
    </div>`, 'tracking')}
`;

// The potion recipes: what goes in the stand, how long it lasts, and what it comes as.
const FORM_NAMES = {
  drink: L('Drink', 'Da bere', 'Питьё'), splash: L('Splash', 'Da lancio', 'Взрывное'),
  lingering: L('Lingering', 'Persistente', 'Туманное'), arrow: L('Arrows', 'Frecce', 'Стрелы'),
};
const brewItem = ([en, name], glint) => `<div class="brew-it"><div class="slot${glint ? ' glint' : ''}">${ico('', en, 40)}</div><span>${esc(t(name))}</span></div>`;
const recipesSection = () => section(t(L('Potion recipes', 'Ricette delle pozioni', 'Рецепты зелий')), `
    <p class="brew-lead">${t(L('Brewed in a normal brewing stand, with blaze powder as fuel. An Awkward Potion is a water bottle with nether wart.', 'Si distillano in un normale alambicco, con la polvere di blaze come combustibile. La Pozione strana è una bottiglia d\'acqua con una verruca del Nether.', 'Варятся в обычной варочной стойке, топливо — огненный порошок. Мутное зелье — это бутылочка воды с незерским наростом.'))}</p>
    <div class="grid g2">
      ${BREWS.map(b => `
        <div class="card item brew">
          <h3>${esc(b.name)}</h3>
          <div class="brew-row">${brewItem(b.from)}<b>+</b>${brewItem(b.with, b.with[0] === 'Brittle Eye')}<b>→</b>${brewItem([b.name, b.name])}</div>
          <p>${esc(t(b.does))}</p>
          <div class="brew-time">
            <span>${esc(t(L('Normal', 'Normale', 'Обычное')))} <b>${b.time[0]}</b></span>
            ${[['redstone', b.time[1]], ['glowstone_dust', b.time[2]]].map(([tex, v]) => v ? `<span>${mcImg(tex, 20, t(BREW_STEPS.find(x => x[0] === tex)[1]))} <b>${v}</b></span>` : '').join('')}
          </div>
          <p class="muted small">${b.forms.map(f => esc(t(FORM_NAMES[f]))).join(' · ')}</p>
        </div>`).join('')}
    </div>
    <h3 class="brew-h">${esc(t(L('Crafted ingredients', 'Ingredienti da craftare', 'Ингредиенты с верстака')))}</h3>
    <div class="grid g2">
      ${REAGENTS.map(r => `
        <div class="card item">
          <h3>${esc(r.name)}</h3>
          <p>${esc(t(r.does))}</p>
          ${craftGrid(r.rows, r.keys, '', r.name)}
        </div>`).join('')}
    </div>
    <h3 class="brew-h">${esc(t(L('Then, if you want', 'Poi, se vuoi', 'Затем, по желанию')))}</h3>
    <div class="card brew-steps">
      ${BREW_STEPS.map(([tex, name, does]) => `<div>${mcSlot(tex, 32)}<p><b>${esc(t(name))}</b><br>${esc(t(does))}</p></div>`).join('')}
    </div>`, 'recipes');
PAGES.items = () => `
  ${head(u('items'), u('itemsLead'))}
  <div class="find"><input type="search" class="find-in" data-find placeholder="${esc(t(L('Find an item…', 'Cerca un oggetto…', 'Найти предмет…')))}" aria-label="${esc(t(L('Find an item', 'Cerca un oggetto', 'Найти предмет')))}"><span class="find-n muted small" data-find-n></span></div>
  ${ITEM_GROUPS.map(g => section(t(g.name), `
    <div class="grid g3">
      ${g.items.map(([icon, name, desc, redacted]) => `
        <div class="card item ${redacted ? 'is-glitch' : ''}">
          ${itemIcon(icon, name)}
          <h3>${esc(name)}</h3>
          <p>${redacted ? `<span class="redact-text">${esc(t(desc))}</span>` : esc(t(desc))}</p>
        </div>`).join('')}
    </div>${g.name.en.startsWith('Starsteel') ? weaponTable() : ''}`) + (g.name.en === 'Potions' ? recipesSection() : '')).join('')}
`;

PAGES.join = () => `
  ${head(u('join'), u('joinLead'))}
  <div class="grid g2 join-top">
    ${ipCard()}
    <a class="card card-link discord-card" href="${SITE.discord}" target="_blank" rel="noopener">
      ${discordIcon()}<div><h3 translate="no">Discord</h3><p>${u('step1t')}</p></div><span class="arrow">↗</span>
    </a>
  </div>
  ${section(u('stepsTitle'), `
    <ol class="steps">
      <li><span class="step-n">01</span><div><h3>${u('step1')}</h3><p>${u('step1t')}</p></div></li>
      <li><span class="step-n">02</span><div><h3>${u('step2')}</h3><p>${u('step2t')}</p></div></li>
      <li><span class="step-n">03</span><div><h3>${u('step3')}</h3><p>${u('step3t')}</p></div></li>
    </ol>`)}
  ${section(u('rules'), `<div class="card"><p>${u('rulesT')}</p><a class="btn btn-ghost" href="#/rules">${u('readRules')} →</a></div>`)}
  ${section(u('commands'), `<div class="cmd-table">${COMMANDS.map(([c, d]) => `<div><code>${esc(c)}</code><span>${esc(t(d))}</span></div>`).join('')}</div>`)}
  ${section(u('controls'), `<div class="controls">${CONTROLS.map(([k, v]) => `<div><kbd>${t(k)}</kbd><span>${t(v)}</span></div>`).join('')}</div>`)}
  ${section(u('faq'), `<div class="faq">${FAQ.map(([q, a]) => `<details class="card"><summary>${esc(t(q))}</summary><p>${esc(t(a))}</p></details>`).join('')}</div>`)}
`;

// When a dimension opens: a fixed date, or hours after the season starts (null while the start isn't set).
const openAt = d => d.opensAt ? new Date(d.opensAt).getTime() : launchAt() == null ? null : launchAt() + d.opensAfterHours * 3600000;
function countdown(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60;
  const [ud, uh, um, us] = { it: ['g', 'h', 'm', 's'], ru: ['д', 'ч', 'м', 'с'] }[lang] || ['d', 'h', 'm', 's'];
  return (d ? `${d}${ud} ` : '') + `${h}${uh} ${String(m).padStart(2, '0')}${um} ${String(sec).padStart(2, '0')}${us}`;
}
const dimState = d => {
  if (d.closed) return `<span class="dim-closed">● ${u('closed')}</span>`;
  const live = d.id ? liveStep({ ids: [d.id] }) : null;
  if (live) return live.done ? `<span class="dim-open">● ${u('open')}</span>` : `${u('opensIn')} <b>${countdown(Math.max(0, live.due - Date.now()))}</b>`;
  const at = openAt(d);
  if (at == null) return esc(fillIn(u('afterStart'), { t: t(L(`${d.opensAfterHours} h`, `${d.opensAfterHours} ore`, `${d.opensAfterHours} ч`)) }));
  const left = at - Date.now();
  return left <= 0 ? `<span class="dim-open">● ${u('open')}</span>` : `${u('opensIn')} <b>${countdown(left)}</b>`;
};
// A season step: when it comes, and whether it already has.
const stepState = s => {
  const live = liveStep(s);
  if (live) return live.done ? `<span class="dim-open">● ${u('open')}</span>`
    : live.due <= Date.now() ? `<span class="dim-open">● ${esc(t(L('any moment now', 'a momenti', 'вот-вот')))}</span>`
    : `${u('opensIn')} <b>${countdown(live.due - Date.now())}</b>`;
  const at = launchAt();
  if (at == null || at > Date.now()) return s.at ? afterLabel(s.at) : u('seasonStart');
  const when = at + stepHours(s.at) * 3600000;
  return when <= Date.now() ? `<span class="dim-open">● ${u('open')}</span>` : `${u('opensIn')} <b>${countdown(when - Date.now())}</b>`;
};
// An event's countdown: days to go, "happening now" for its hours, then over.
function eventState(e) {
  const at = Date.parse(e.at), now = Date.now();
  if (now < at) return `<span class="ev-cd">⏳ ${esc(t(L('Starts in', 'Inizia tra', 'До начала')))} <b>${countdown(at - now)}</b></span>`;
  if (now < at + (e.hours || 3) * 3600e3) return `<span class="ev-live">● ${esc(t(L('Happening now', 'In corso', 'Идёт прямо сейчас')))}</span>`;
  return `<span class="ev-over">✓ ${esc(t(L('Over', 'Concluso', 'Завершено')))}</span>`;
}

function tickCountdowns() {
  const tick = () => {
    document.querySelectorAll('[data-dim]').forEach(el => { el.innerHTML = dimState(DIMENSIONS.find(d => d.key === el.dataset.dim)); });
    document.querySelectorAll('[data-step]').forEach(el => { el.innerHTML = stepState(SEASON[+el.dataset.step]); });
    document.querySelectorAll('[data-event]').forEach(el => { el.innerHTML = eventState(EVENTS[+el.dataset.event]); });
    document.querySelectorAll('[data-launch]').forEach(el => {
      const left = launchAt() - Date.now();
      if (left <= 0) el.closest('.since').innerHTML = seasonLine(); else el.textContent = countdown(left);
    });
  };
  tick();
  const id = setInterval(tick, 1000);
  cleanupFns.push(() => clearInterval(id));
}

PAGES.rules = () => `
  ${head(u('rules'), u('rulesLead'))}
  ${jumpNav([['events', u('eventsT')], ['season', u('seasonT')], ['dimensions', u('dimensions')], ['mechanics', u('mechanics')], ['game', u('gameRules')], ['discord', u('discordRules')]], 'rules')}

  ${section(u('eventsT'), `
    <p>${u('eventsLead')}</p>
    ${EVENTS.map((e, i) => `
      <div class="card event-card">
        <div class="ev-top">${mcSlot(e.tex, 40)}<div><h3>${esc(t(e.name))}</h3><p class="ev-when">${esc(t(e.when))}</p></div></div>
        <p class="ev-state" data-event="${i}">${eventState(e)}</p>
        <p>${esc(t(e.text))}</p>
        <ul class="ev-tips">${t(e.tips).map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      </div>`).join('')}`, 'events')}

  ${section(u('seasonT'), `
    <p>${u('seasonLead')}</p>
    <p class="ht-live" data-live-badge${LIVE_SEASON ? '' : ' hidden'}>${liveBadge()}</p>
    <ol class="season">
      ${SEASON.map((s, i) => `
        <li class="season-step ${s.glitch ? 'is-glitch' : ''}">
          <span class="season-icon" aria-hidden="true">${s.tex ? mcSlot(s.tex, 34) : `<span class="mslot glitchy">${s.icon}</span>`}</span>
          <div>
            <p class="season-when" data-step="${i}">${stepState(s)}</p>
            <h3>${s.glitch ? glitchSpan(t(s.name), 'Redacted') : esc(t(s.name))}</h3>
            <p>${esc(t(s.text))}</p>
          </div>
        </li>`).join('')}
    </ol>`, 'season')}

  ${section(u('dimensions'), `
    <div class="grid g2">
      ${DIMENSIONS.map(d => `
        <div class="card dim dim-${d.key}">
          <div class="dim-portal" aria-hidden="true"><i></i><i></i></div>
          <div class="dim-top">${mcSlot(d.tex, 34)}<h3>${esc(t(d.name))}</h3></div>
          <p>${esc(t(d.text))}</p><p class="dim-state" data-dim="${d.key}">${dimState(d)}</p>
        </div>`).join('')}
    </div>`, 'dimensions')}

  ${section(u('mechanics'), `
    <div class="grid g3 mech">
      ${MECHANICS.map(m => `<div class="card mech-card">${mcSlot(m.tex, 34)}<div><h3>${esc(t(m.title))}</h3><p>${esc(t(m.text))}</p></div></div>`).join('')}
    </div>
    <h3 class="sub">⚔️ ${u('inCombat')}</h3>
    <p class="muted">${u('inCombatT')}</p>
    <div class="grid g3 combat-tiles">
      ${t(COMBAT_RULES).map((r, i) => `<div class="card combat-tile ct-${i}"${i === 3 ? ' style="grid-column:1/-1"' : ''}>${mcSlot(['ender_pearl', 'golden_apple', 'rotten_flesh', 'totem_of_undying'][i] || 'iron_sword', 34, i < 2 ? 'cd' : '')}<p>${r}</p></div>`).join('')}
    </div>`, 'mechanics')}

  ${section(u('gameRules'), `<ol class="rules-list">${t(RULES_GAME).map(r => `<li>${r}</li>`).join('')}</ol>`, 'game')}
  ${section(u('discordRules'), `<ol class="rules-list rl-discord">${t(RULES_DISCORD).map(r => `<li>${esc(r)}</li>`).join('')}</ol>`, 'discord')}
`;

PAGES.journal = () => journalPage(t, esc, lang);
PAGES.notfound = () => `
  <section class="notfound">
    <h1 class="glitch" data-text="404">404</h1>
    <p>${u('notFound')}</p>
    <a class="btn btn-primary" href="#/">${u('back')}</a>
  </section>`;

// ── Page behaviour ───────────────────────────────────────────────────────────
// ── Credits: everyone in 3D, built from their own Minecraft skin ─────────────
// The skin is looked up by in-game name, so a new skin shows up by itself. First Mojang's own skin and arm model
// (through playerdb, which a browser may read); then minotar and mc-heads, guessing thin arms from the empty pixels.
const skins = {};
const loadImg = url => { const img = new Image(); img.crossOrigin = 'anonymous'; img.src = url; return img.decode().then(() => img); };
function loadSkin(ign) {
  return skins[ign] ??= (async () => {
    try {
      const res = await fetch(`https://playerdb.co/api/player/minecraft/${encodeURIComponent(ign)}`);
      const p = (await res.json())?.data?.player;
      const prop = p?.properties?.find(x => x.name === 'textures');
      const skin = prop && JSON.parse(atob(prop.value)).textures?.SKIN;
      if (skin?.url) {
        const img = await loadImg(skin.url.replace(/^http:/, 'https:'));
        return { url: img.src, slim: skin.metadata?.model === 'slim', legacy: img.naturalHeight === 32 };
      }
    } catch { /* try the others */ }
    for (const url of [`https://minotar.net/skin/${encodeURIComponent(ign)}`, `https://mc-heads.net/skin/${encodeURIComponent(ign)}`]) {
      let img;
      try { img = await loadImg(url); } catch { continue; }
      const legacy = img.naturalHeight === 32;
      let slim = false;
      try { // thin ("Alex") arms leave these pixels empty
        const c = document.createElement('canvas'); c.width = c.height = 64;
        const x = c.getContext('2d'); x.drawImage(img, 0, 0);
        slim = !legacy && x.getImageData(54, 20, 1, 1).data[3] === 0 && x.getImageData(55, 31, 1, 1).data[3] === 0;
      } catch { /* unreadable: wide arms */ }
      return { url, slim, legacy };
    }
    return null;
  })();
}
// One box of the model: six faces cut out of the skin, as the game folds it.
function skinBox(w, h, d, [u, v], s, style) {
  const f = (cls, fw, fh, fu, fv, tf) =>
    `<i class="mf ${cls}" style="width:${fw * s}px;height:${fh * s}px;margin:${-fh * s / 2}px 0 0 ${-fw * s / 2}px;background-position:${-fu * s}px ${-fv * s}px;transform:${tf}"></i>`;
  return `<b class="mb" style="${style}">`
    + f('front', w, h, u + d, v + d, `translateZ(${d * s / 2}px)`)
    + f('back', w, h, u + 2 * d + w, v + d, `rotateY(180deg) translateZ(${d * s / 2}px)`)
    + f('side', d, h, u, v + d, `rotateY(-90deg) translateZ(${w * s / 2}px)`)
    + f('side', d, h, u + d + w, v + d, `rotateY(90deg) translateZ(${w * s / 2}px)`)
    + f('top', w, d, u + d, v, `rotateX(90deg) translateZ(${h * s / 2}px)`)
    + f('bottom', w, d, u + d + w, v, `rotateX(-90deg) translateZ(${h * s / 2}px)`)
    + `</b>`;
}
function skinModel(skin, s) {
  const a = skin.slim ? 3 : 4, ax = 4 + a / 2;
  // part, size, skin, outer layer, pivot (x, y) and the box's drop below the pivot
  const parts = [
    ['head', [8, 8, 8], [0, 0], [32, 0], [0, -8], -4],
    ['body', [8, 12, 4], [16, 16], [16, 32], [0, -2], 0],
    ['arm-r', [a, 12, 4], [40, 16], [40, 32], [-ax, -6], 4],
    ['arm-l', [a, 12, 4], skin.legacy ? [40, 16] : [32, 48], [48, 48], [ax, -6], 4],
    ['leg-r', [4, 12, 4], [0, 16], [0, 32], [-2, 4], 6],
    ['leg-l', [4, 12, 4], skin.legacy ? [0, 16] : [16, 48], [0, 48], [2, 4], 6],
  ];
  return `<div class="mfig" style="--s:${s}px;--skin:url('${skin.url}');--sh:${skin.legacy ? 32 : 64}">${parts.map(([n, [w, h, d], uv, over, [px, py], drop]) => {
    const g = (x, k) => ((x * s + k) / (x * s)).toFixed(4); // the outer layer sits half a pixel out
    const outer = n === 'head' || !skin.legacy
      ? skinBox(w, h, d, over, s, `transform:translateY(${drop * s}px) scale3d(${g(w, s * .5)},${g(h, s * .5)},${g(d, s * .5)})`).replace('class="mb"', 'class="mb out"')
      : '';
    return `<b class="mp p-${n}" style="transform:translate3d(${px * s}px,${py * s}px,0)"><b class="mpr">${skinBox(w, h, d, uv, s, `transform:translateY(${drop * s}px)`)}${outer}</b></b>`;
  }).join('')}</div>`;
}
// Particles around a person, scattered the same way on every visit.
const fxLayer = (fx, n) => `<div class="mfx fx-${fx}" aria-hidden="true">${Array.from({ length: n }, (_, i) => {
  const r = k => ((Math.sin((i + 1) * 12.9898 * k) * 43758.5453) % 1 + 1) % 1;
  return `<i style="--x:${(r(1) * 100).toFixed(1)}%;--y:${(r(2) * 100).toFixed(1)}%;--d:${(-r(3) * 6).toFixed(2)}s;--t:${(3 + r(4) * 4).toFixed(2)}s;--z:${(.6 + r(5) * .9).toFixed(2)}"></i>`;
}).join('')}</div>`;
const stage = (p, s, n, extra = '') => `
  <div class="mstage fx-${p.fx}" style="--c:${p.c};--fh:${32 * s}px" data-ign="${esc(p.ign)}" data-s="${s}" role="button" tabindex="0" aria-label="${esc(p.ign)}">
    <div class="maura" aria-hidden="true"></div>${extra}
    ${fxLayer(p.fx, n)}
    <div class="mturn"><div class="mlook"><div class="mjump"></div></div></div>
    <div class="mshadow" aria-hidden="true"></div>
  </div>`;
const crName = p => `<span class="cr-name" style="--c:${p.c}" data-text="${esc(p.ign)}">${esc(p.ign)}</span>`;
const roleChip = r => r.yt
  ? `<span class="cr-role yt"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.7 15V9l5.8 3-5.8 3Z"/></svg>${esc(t(r))}</span>`
  : `<span class="cr-role"${r.patch ? ' data-patch' : ''}>${esc(t(r))}</span>`;

PAGES.credits = () => {
  const m = CREDITS.maker, st = CREDITS.star, e = CREDITS.eclissi;
  return `
  ${head(u('credits'), t(L('The people behind Forged SMP. Move over them, and click.', 'Le persone dietro Forged SMP. Passaci sopra col mouse e clicca.', 'Люди, стоящие за Forged SMP. Наведи на них курсор и кликни.')), t(L('FORGED SMP · CREDITS', 'FORGED SMP · CREDITI', 'FORGED SMP · АВТОРЫ')))}

  <section class="block">
    <article class="card cr-card cr-maker" style="--c:${m.c}">
      ${stage(m, 8, 22, '<div class="mrays" aria-hidden="true"></div><div class="mring" aria-hidden="true"><i></i><i></i><i></i><i></i></div>')}
      <div class="cr-info">
        <p class="eyebrow">${esc(t(L('The maker', 'Il creatore', 'Создатель')))}</p>
        <h2>${crName(m)}</h2>
        <p class="cr-title">${esc(t(m.title))}</p>
        <p>${esc(t(m.text))}</p>
      </div>
    </article>
    <article class="card cr-card cr-star" style="--c:${st.c}">
      <div class="mshoot" aria-hidden="true"><i></i><i></i><i></i></div>
      <div class="cr-info">
        <p class="eyebrow">${esc(t(L('The right hand', 'Il braccio destro', 'Правая рука')))}</p>
        <h2>${crName(st)}</h2>
        <p class="cr-title">${esc(t(st.title))}</p>
        <p>${esc(t(st.text))}</p>
        <div class="cr-roles">${st.roles.map(roleChip).join('')}</div>
      </div>
      ${stage(st, 7, 20, '<div class="mrays" aria-hidden="true"></div>')}
    </article>
  </section>

  ${section(esc(e.name), `
    <article class="card cr-card cr-duo">
      <div class="cr-duo-row">
        <div class="cr-duo-p" style="--base:28deg">${stage(e.by[0], 6, 16)}${crName(e.by[0])}</div>
        <div class="eclipse" role="button" tabindex="0" aria-label="${esc(e.name)}"><div class="eclipse-moon"></div><i class="eclipse-wave"></i><i class="eclipse-wave"></i><i class="eclipse-wave"></i></div>
        <div class="cr-duo-p" style="--base:-28deg">${stage(e.by[1], 6, 16)}${crName(e.by[1])}</div>
      </div>
      <p class="cr-duo-text"><b>${esc(e.name)}</b> — ${esc(t(e.text))}</p>
    </article>`)}

  ${section(esc(t(L('Thanks to', 'Grazie a', 'Благодарности'))), `
    <div class="grid g3 cr-crew">
      ${CREDITS.crew.map(p => `
        <article class="card cr-card cr-small" style="--c:${p.c}">
          ${stage(p, 5, 12)}
          <h3>${crName(p)}</h3>
          <div class="cr-roles">${p.roles.map(roleChip).join('')}</div>
        </article>`).join('')}
    </div>`)}

  <section class="block cr-thanks">
    <article class="card cr-card cr-thanks-card">
      <h2 class="cr-thanks-title">${esc(t(CREDITS.thanks.title))}</h2>
      <p class="cr-thanks-text">${esc(t(CREDITS.thanks.text))}</p>
      <div class="cr-thanks-row">
        ${CREDITS.thanks.order.map((ign, i) => {
          const p = [m, st, ...CREDITS.crew].find(x => x.ign === ign), [kind, item] = THANKS_POSE[ign];
          return `<div class="cr-thanks-p ty-${kind}" style="--c:${p.c};--i:${i}"${item ? ` data-item="${item}"` : ''}>
            ${CREDITS.thanks.say[ign] ? `<p class="cr-say"><b>&lt;${esc(ign)}&gt;</b> ${esc(t(CREDITS.thanks.say[ign]))}</p>` : ''}
            ${stage(p, 5, 8)}${crName(p)}
          </div>`;
        }).join('')}
      </div>
    </article>
  </section>
`;
};
// how each of them says thanks at the bottom of the page, and what they hold while doing it
const THANKS_POSE = { nantag: ['wave'], ItsSt4rDust: ['bow'], LuckyFirstGold: ['cheer'], Keibongo: ['salute', 'sword'], ukingl_isback: ['pump', 'mace'] };

const MOUNT = {};

MOUNT.home = () => {
  loadStatus(); tickCountdowns();
  // the hero leans toward the cursor
  const hero = document.querySelector('.hx');
  if (hero && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    hero.addEventListener('pointermove', ev => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty('--px', ((ev.clientX - r.left) / r.width * 2 - 1).toFixed(3));
      hero.style.setProperty('--py', ((ev.clientY - r.top) / r.height * 2 - 1).toFixed(3));
    }, { passive: true });
    hero.addEventListener('pointerleave', () => { hero.style.setProperty('--px', 0); hero.style.setProperty('--py', 0); });
  }
  // the people behind it, in 3D, looking at the cursor
  const crew = document.querySelector('.hx-crew');
  if (!crew) return;
  crew.querySelectorAll('.mstage').forEach(st => fillStage(st, st.dataset.ign));
  crew.addEventListener('pointermove', ev => crew.querySelectorAll('.mstage').forEach(st => {
    const r = st.getBoundingClientRect();
    const x = Math.max(-1, Math.min(1, (ev.clientX - r.left) / r.width * 2 - 1));
    const y = Math.max(-1, Math.min(1, (ev.clientY - r.top - r.height * .25) / r.height * 2 - 1));
    st.style.setProperty('--look', `${(x * 32).toFixed(1)}deg`);
    st.style.setProperty('--hy', `${(x * 28).toFixed(1)}deg`);
    st.style.setProperty('--hx', `${(-y * 22).toFixed(1)}deg`);
    st.classList.add('looking');
  }), { passive: true });
  crew.addEventListener('pointerleave', () => crew.querySelectorAll('.mstage').forEach(st => {
    st.classList.remove('looking');
    ['--look', '--hy', '--hx'].forEach(k => st.style.removeProperty(k));
  }));
};
MOUNT.rules = () => tickCountdowns();
MOUNT.journal = () => { cleanupFns.push(mountJournal(document.querySelector('.jr'), { loadSkin, reduceMotion })); };
MOUNT.join = () => loadStatus();
MOUNT.gems = () => loadItemStatus();
MOUNT.items = () => {
  const box = document.querySelector('[data-find]'), count = document.querySelector('[data-find-n]');
  if (!box) return;
  const cards = [...document.querySelectorAll('.page-items .card.item')];
  box.addEventListener('input', () => {
    const q = box.value.trim().toLowerCase();
    let n = 0;
    cards.forEach(c => { const ok = !q || c.textContent.toLowerCase().includes(q); c.hidden = !ok; if (ok) n++; });
    document.querySelectorAll('.page-items section.block').forEach(b => { b.hidden = !!q && !b.querySelector('.card.item:not([hidden])'); });
    count.textContent = q ? fillIn(t(L('{n} found', '{n} trovati', 'найдено: {n}')), { n }) : '';
  });
};
// Puts a skin on a stage; false if it couldn't be had.
async function fillStage(st, ign) {
  const skin = await loadSkin(ign);
  if (!st.isConnected) return false;
  if (!skin) { st.classList.add('no-skin'); st.querySelector('.mjump').innerHTML = `<span class="mnone">${esc(ign[0])}</span>`; return false; }
  st.classList.remove('no-skin');
  st.querySelector('.mjump').innerHTML = skinModel(skin, +st.dataset.s);
  requestAnimationFrame(() => st.classList.add('ready'));
  return true;
}
// The stardust easter egg, and the meme behind it: in season 1, nantag's fix for an overpowered ability was a counter
// that was even more overpowered. Then ItsSt4rDust showed up. The Balancer tag (or typing "buff") plays it out;
// typing "nerf" is the hotfix on its own.
const ESCALATION = [
  { size: 'b1', who: 'nantag', c: '#1f9d55', title: 'S1 · PATCH 1.0.1',
    lines: [L('An ability is too strong.', 'Un\'abilità è troppo forte.', 'Способность слишком сильная.'), L('Fix: added a counter to it. The counter is stronger.', 'Fix: aggiunto un counter. Il counter è più forte.', 'Фикс: добавлена контра. Контра сильнее.')] },
  { size: 'b2', who: 'nantag', c: '#1f9d55', title: 'S1 · PATCH 1.0.2',
    lines: [L('The counter is too strong.', 'Il counter è troppo forte.', 'Контра слишком сильная.'), L('Fix: added a counter to the counter. It one-shots.', 'Fix: aggiunto un counter al counter. Shotta.', 'Фикс: добавлена контра к контре. Ваншотает.')] },
  { size: 'b3', who: 'nantag', c: '#ff3b4e', title: 'S1 · PATCH 1.0.3',
    lines: [L('Everything counters everything.', 'Tutto fa da counter a tutto.', 'Всё контрит всё.'), L('Everyone one-shots everyone.', 'Tutti shottano tutti.', 'Все ваншотают всех.'), L('Working as intended.', 'Funziona come previsto.', 'Работает как задумано.')] },
  { size: '', who: 'ItsSt4rDust', c: '#c23cff', title: 'HOTFIX 1.0.4',
    lines: [L('ItsSt4rDust joined the game.', 'ItsSt4rDust si è unito/a alla partita.', 'ItsSt4rDust присоединился к игре.'), L('Everything nerfed. Balanced.', 'Tutto nerfato. Bilanciato.', 'Всё понерфлено. Сбалансировано.'), L('"Please stop adding counters."', '"Per favore smettila di aggiungere counter."', '«Пожалуйста, хватит добавлять контры».')] },
];
const MEME = {
  maker: [L('Ability too OP?', 'Abilità troppo OP?', 'Способность слишком OP?'), L('Make an even more OP counter', 'Fai un counter ancora più OP', 'Сделай контру ещё более OP')],
  star: [L('And that\'s why', 'Ed ecco perché', 'Вот поэтому'), L('ItsSt4rDust is the balancer', 'ItsSt4rDust si occupa del bilanciamento', 'ItsSt4rDust отвечает за баланс')],
};
const NERF = { size: 'nerf', who: 'ItsSt4rDust', c: '#c23cff', title: 'HOTFIX', lines: [L('Everyone: −45% size.', 'Tutti: −45% di dimensioni.', 'Все: −45% к размеру.'), L('Way too strong.', 'Decisamente troppo forti.', 'Слишком уж сильные.')] };
// Tiny pixel art for the crew eggs, drawn here: one character per pixel, '.' is empty.
const pixArt = (rows, pal) => {
  let px = '';
  rows.forEach((row, y) => [...row].forEach((ch, x) => { if (pal[ch]) px += `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${pal[ch]}"/>`; }));
  return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${rows[0].length} ${rows.length}" shape-rendering="crispEdges">${px}</svg>`)}")`;
};
const ARROW_ART = pixArt([
  'Ww.........d....',
  '.WwW.......dgd..',
  '..bbbbbbbbbbggGd',
  '.WwW.......dgd..',
  'Ww.........d....',
], { W: '#f2f2f2', w: '#b5b5b5', b: '#7a5230', d: '#363636', g: '#8c8c8c', G: '#d6d6d6' });
const HEART = ['..oo.oo..', '.offoffo.', 'ofhfffffo', 'offfffffo', '.offfffo.', '..offfo..', '...ofo...', '....o....'];
const heartArt = upTo => pixArt(HEART.map((row, y) => [...row].map((ch, x) => ch === 'o' || ch === '.' ? ch : x > upTo ? 'e' : y >= 4 ? 'r' : ch).join('')),
  { o: '#160404', f: '#e3262f', h: '#ffc2c2', r: '#a8141c', e: '#3b1414' });
const HEARTS = { full: heartArt(9), half: heartArt(4), empty: heartArt(-1) };
// Cracks out from a point, for the mace.
function crackSvg() {
  let d = '';
  for (let i = 0; i < 10; i++) {
    let a = i / 10 * Math.PI * 2 + Math.random() * .5, x = 0, y = 0, len = 0;
    const max = 55 + Math.random() * 42;
    d += 'M0 0';
    while (len < max) { const k = 9 + Math.random() * 11; a += (Math.random() - .5) * .9; x += Math.cos(a) * k; y += Math.sin(a) * k; len += k; d += ` L${x.toFixed(1)} ${y.toFixed(1)}`; }
  }
  return `<svg class="mcrack" viewBox="-100 -100 200 200" aria-hidden="true"><path class="k1" d="${d}"/><path class="k2" d="${d}"/></svg>`;
}
function patchNote(pt) {
  document.querySelector('.cr-patch')?.remove();
  const el = document.createElement('div');
  el.className = 'cr-patch';
  el.style.setProperty('--c', pt.c);
  el.setAttribute('role', 'status');
  el.innerHTML = `<b>${esc(pt.title)}</b>${pt.lines.map(l => `<span>${esc(t(l))}</span>`).join('')}<i>— ${esc(pt.who)}</i>`;
  document.body.appendChild(el);
  requestAnimationFrame(() => el.classList.add('in'));
  return el;
}
// Top text, bottom text, over a card.
function memeOn(card, [top, bottom]) {
  card.querySelector('.cr-meme')?.remove();
  card.insertAdjacentHTML('beforeend', `<div class="cr-meme" aria-hidden="true"><b>${esc(t(top))}</b><b>${esc(t(bottom))}</b></div>`);
}
MOUNT.credits = () => {
  document.querySelectorAll('.mstage').forEach(st => fillStage(st, st.dataset.ign).then(ok => {
    const item = ok && st.closest('.cr-thanks-p')?.dataset.item;
    if (item) st.querySelector('.p-arm-r > .mpr')?.insertAdjacentHTML('beforeend', `<b class="mmace${item === 'sword' ? ' sword' : ''}" aria-hidden="true"><i></i></b>`);
  }));
  // they look at the cursor
  document.querySelectorAll('.cr-card').forEach(card => {
    card.addEventListener('pointermove', ev => {
      card.querySelectorAll('.mstage').forEach(st => {
        const r = st.getBoundingClientRect();
        const x = Math.max(-1, Math.min(1, (ev.clientX - r.left) / r.width * 2 - 1));
        const y = Math.max(-1, Math.min(1, (ev.clientY - r.top - r.height * .25) / r.height * 2 - 1));
        st.style.setProperty('--look', `${(x * 32).toFixed(1)}deg`);
        st.style.setProperty('--hy', `${(x * 28).toFixed(1)}deg`);
        st.style.setProperty('--hx', `${(-y * 22).toFixed(1)}deg`);
        st.classList.add('looking');
      });
    }, { passive: true });
    card.addEventListener('pointerleave', () => card.querySelectorAll('.mstage').forEach(st => {
      st.classList.remove('looking');
      ['--look', '--hy', '--hx'].forEach(k => st.style.removeProperty(k));
    }));
  });
  // click: a jump, a wave and a burst in their colour
  const hit = st => {
    if (st.classList.contains('egg')) return;
    st.classList.remove('hop'); void st.offsetWidth; st.classList.add('hop');
    const r = st.getBoundingClientRect(), c = st.style.getPropertyValue('--c').trim();
    sparks(r.left + r.width / 2, r.top + r.height * .35, 40, { colors: palOf(c), speed: 6.5, lift: 2, size: 2 });
  };
  document.querySelectorAll('.mstage').forEach(st => {
    st.addEventListener('click', () => hit(st));
    st.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); hit(st); } });
  });
  // the eclipse: it pulls in, then flares out in both colours, shakes the card and throws both of them up
  document.querySelectorAll('.eclipse').forEach(ec => {
    const card = ec.closest('.cr-duo');
    const boom = () => {
      [ec, card].forEach(el => el.classList.remove('boom'));
      void ec.offsetWidth;
      [ec, card].forEach(el => el.classList.add('boom'));
      setTimeout(() => {
        const r = ec.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
        sparks(x, y, 45, { colors: palOf('#c23cff'), speed: 9, lift: .4, size: 2.2, gravity: .05 });
        sparks(x, y, 45, { colors: palOf('#ff8a1f'), speed: 9, lift: .4, size: 2.2, gravity: .05 });
        card.querySelectorAll('.mstage').forEach(hit);
      }, 260);
    };
    ec.addEventListener('click', boom);
    ec.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); boom(); } });
  });
  // LuckyFirstGold's easter egg: 5 quick clicks and he glitches into HallowAngel32 (sajgonek27's skin), halo and all.
  document.querySelectorAll('.cr-small').forEach(card => {
    const st = card.querySelector('.mstage'), nm = card.querySelector('.cr-name');
    const p = CREDITS.crew.find(x => x.ign === st.dataset.ign);
    if (!p?.alt) return;
    let clicks = [], back, busy = false;
    const swap = async toAlt => {
      if (busy) return;
      busy = true;
      endIdle(st);
      clearTimeout(back);
      card.classList.add('glitching');
      await new Promise(r => setTimeout(r, 420));
      const to = toAlt ? p.alt : p;
      card.classList.toggle('angel', toAlt);
      [card, st, nm].forEach(el => el.style.setProperty('--c', to.c));
      nm.textContent = nm.dataset.text = toAlt ? p.alt.name : p.ign;
      st.setAttribute('aria-label', nm.textContent);
      st.querySelector('.mfx').className = `mfx fx-${to.fx}`;
      st.classList.toggle('fx-gold', !toAlt);
      if (toAlt && !st.querySelector('.mhalo')) st.insertAdjacentHTML('beforeend', '<div class="mhalo" aria-hidden="true"></div>');
      await fillStage(st, toAlt ? p.alt.skin : p.ign);
      card.classList.remove('glitching');
      const r = st.getBoundingClientRect();
      sparks(r.left + r.width / 2, r.top + r.height * .3, 50, { colors: toAlt ? ['#ffffff', '#ffd6dc', '#ff3b4e', '#8a0f1d', '#1a1a1a'] : palOf(p.c), speed: 7, size: 2 });
      if (toAlt) back = setTimeout(() => swap(false), 30000);
      busy = false;
    };
    st.addEventListener('click', () => {
      const now = Date.now();
      clicks = clicks.filter(c => now - c < 2500).concat(now);
      if (clicks.length >= 5) { clicks = []; swap(!card.classList.contains('angel')); }
    });
    cleanupFns.push(() => clearTimeout(back));
  });
  // Two more on the crew, 5 quick clicks each. Keibongo stands in front of a skeleton farm: 40 arrows, until he drops.
  // ukingl_isback pulls out a mace, wind-charges up and smashes down hard enough to knock the other cards away.
  const root = document.documentElement;
  root.style.setProperty('--mc-arrow', ARROW_ART);
  let crewTimers = [];
  const crewLater = (ms, fn) => crewTimers.push(setTimeout(fn, ms));
  cleanupFns.push(() => { crewTimers.forEach(clearTimeout); crewTimers = []; document.querySelectorAll('.mc-arrow-fly, .mc-shock').forEach(e => e.remove()); });
  const crewStage = ign => [...document.querySelectorAll('.cr-small .mstage')].find(s => s.dataset.ign === ign);
  const onRapid = (st, n, fn) => {
    let clicks = [];
    st?.addEventListener('click', () => {
      const now = Date.now();
      clicks = clicks.filter(c => now - c < 2500).concat(now);
      if (clicks.length >= n) { clicks = []; fn(st); }
    });
  };
  const centerOf = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };

  // part: size (w, h, d), pivot (x, y) and the box's drop, as skinModel builds them
  const volley = st => {
    if (st.classList.contains('egg') || !st.querySelector('.mfig')) return;
    endIdle(st);
    const s = +st.dataset.s, card = st.closest('.card'), look = st.querySelector('.mlook'), jump = st.querySelector('.mjump');
    const a = (st.querySelector('.p-arm-r .mb:not(.out) > .front')?.offsetWidth || 4 * s) / s;
    const PARTS = { body: [8, 12, 4, 0], head: [8, 8, 8, -4], 'arm-r': [a, 12, 4, 4], 'arm-l': [a, 12, 4, 4], 'leg-r': [4, 12, 4, 6], 'leg-l': [4, 12, 4, 6] };
    const POOL = ['body', 'body', 'body', 'body', 'body', 'leg-r', 'leg-l', 'leg-r', 'leg-l', 'arm-r', 'arm-l', 'arm-r', 'arm-l', 'head', 'head'];
    const N = 40;
    let hp = 20, landed = 0, lastDir = 1;
    st.classList.add('egg');
    st.insertAdjacentHTML('beforeend', `<div class="mhearts" aria-hidden="true">${'<i></i>'.repeat(10)}</div>`);
    const hearts = st.querySelector('.mhearts');
    const drawHearts = () => {
      const shown = Math.ceil(hp);
      hearts.querySelectorAll('i').forEach((h, i) => { h.style.backgroundImage = HEARTS[shown >= 2 * i + 2 ? 'full' : shown >= 2 * i + 1 ? 'half' : 'empty']; });
      hearts.classList.toggle('low', shown <= 4);
    };
    drawHearts();
    const fire = () => {
      if (!st.isConnected) return;
      const name = POOL[Math.floor(Math.random() * POOL.length)], [w, h, d, drop] = PARTS[name];
      const part = st.querySelector(`.p-${name} > .mpr`);
      if (!part) return;
      const lx = (Math.random() - .5) * (w - 1) * s, ly = (drop + (Math.random() - .5) * (h - 1.6)) * s;
      // in place first, unseen, to learn where on screen it is
      part.insertAdjacentHTML('beforeend', `<b class="marrow" style="transform:translate3d(${lx.toFixed(1)}px,${ly.toFixed(1)}px,${(d / 2 * s + s * .3).toFixed(1)}px)"><i></i></b>`);
      const stuck = part.lastElementChild;
      const tr = stuck.getBoundingClientRect(), tx = tr.left, ty = tr.top;
      const dir = Math.random() < .5 ? 1 : -1;
      const sx = dir > 0 ? -70 : innerWidth + 70, sy = ty - 60 - Math.random() * 220;
      const deg = Math.atan2(ty - sy, tx - sx) * 180 / Math.PI;
      stuck.style.transform += ` rotateZ(${deg.toFixed(1)}deg) rotateY(38deg)`;
      const land = () => {
        if (!st.isConnected || st.classList.contains('dead')) return;
        stuck.classList.add('in');
        hp = Math.max(0, hp - .5); landed++; lastDir = dir;
        st.classList.remove('hurt'); void st.offsetWidth; st.classList.add('hurt');
        hearts.classList.remove('hit'); void hearts.offsetWidth; hearts.classList.add('hit');
        look.animate([{ translate: '0 0' }, { translate: `${dir * 6}px -3px` }, { translate: '0 0' }], { duration: 240, easing: 'ease-out' });
        sparks(tx, ty, 6, { colors: ['#7a0000', '#c21d1d', '#e84a4a', '#4a4a4a'], speed: 2.6, size: 1.3 });
        drawHearts();
        if (landed >= N) die();
      };
      if (reduceMotion) { land(); return; }
      const fl = document.createElement('i');
      fl.className = 'mc-arrow-fly';
      document.body.appendChild(fl);
      const T = (x, y) => `translate(${(x - 32).toFixed(1)}px, ${(y - 5).toFixed(1)}px) rotate(${deg.toFixed(1)}deg)`;
      fl.animate([{ transform: T(sx, sy) }, { transform: T(tx, ty) }], { duration: Math.max(150, Math.hypot(tx - sx, ty - sy) / 3.4), easing: 'linear' })
        .onfinish = () => { fl.remove(); land(); };
    };
    const die = () => {
      st.classList.add('dead');
      jump.animate([{ transform: 'none' }, { transform: `rotateZ(${lastDir * 90}deg)` }], { duration: reduceMotion ? 1 : 750, easing: 'cubic-bezier(.5,0,1,.6)', fill: 'forwards' });
      crewLater(1100, () => {
        const [x, y] = centerOf(st);
        sparks(x, y + s * 8, 46, { colors: ['#ffffff', '#e6e6e6', '#bdbdbd', '#8f8f8f'], up: true, spread: 2.2, speed: 3.2, gravity: -.02, size: 2.6, decay: .015 });
        st.classList.add('gone');
      });
      crewLater(1500, () => {
        card.insertAdjacentHTML('beforeend', `
          <div class="mc-died" role="status">
            <b>${esc(t(L('You Died!', 'Sei morto/a!', 'Вы умерли!')))}</b>
            <span>${esc(t(L('Keibongo was shot by Skeleton', 'Keibongo è stato/a trafitto/a da Scheletro', 'Keibongo был застрелен скелетом')))}</span>
            <span>${esc(t(L('Score', 'Punteggio', 'Счёт')))}: <em>${N}</em></span>
            <button type="button">${esc(t(L('Respawn', 'Rinasci', 'Возродиться')))}</button>
          </div>`);
        const box = card.querySelector('.mc-died');
        box.querySelector('button').addEventListener('click', respawn);
        crewLater(9000, respawn);
      });
    };
    let respawned = false;
    const respawn = () => {
      if (respawned || !st.isConnected) return;
      respawned = true;
      card.querySelector('.mc-died')?.remove();
      st.querySelectorAll('.marrow, .mhearts').forEach(e => e.remove());
      jump.getAnimations().forEach(an => an.cancel());
      st.classList.remove('dead', 'gone', 'hurt', 'egg');
      const [x, y] = centerOf(st);
      sparks(x, y, 40, { colors: palOf(st.style.getPropertyValue('--c').trim()), speed: 6, size: 2 });
    };
    let at = 250;
    for (let i = 0; i < N; i++) { crewLater(at, fire); at += Math.max(55, 270 - i * 15); }
  };
  onRapid(crewStage('Keibongo'), 5, volley);

  const smash = st => {
    if (st.classList.contains('egg') || !st.querySelector('.mfig')) return;
    endIdle(st);
    const s = +st.dataset.s, fh = 32 * s, card = st.closest('.card'), pg = document.querySelector('.page-credits');
    const jump = st.querySelector('.mjump'), arm = st.querySelector('.p-arm-r > .mpr'), shadow = st.querySelector('.mshadow');
    if (!arm) return;
    st.classList.add('egg', 'mace-up');
    arm.insertAdjacentHTML('beforeend', '<b class="mmace" aria-hidden="true"><i></i></b>');
    const feet = () => { const [x, y] = centerOf(st); return [x, y + fh / 2]; };
    const ring = (cls, x, y) => {
      document.body.insertAdjacentHTML('beforeend', `<div class="mc-shock ${cls}" style="left:${x.toFixed(0)}px;top:${y.toFixed(0)}px" aria-hidden="true"></div>`);
      const el = document.body.lastElementChild;
      crewLater(1000, () => el.remove());
    };
    const LAUNCH = 450, AIR = 1500, HIT = LAUNCH + AIR * .9;
    crewLater(LAUNCH, () => {
      const [x, y] = feet();
      ring('wind', x, y);
      sparks(x, y, 44, { colors: ['#ffffff', '#e3f4ff', '#bfe3ff', '#9fb9d6'], speed: 6, lift: .6, size: 1.8, gravity: .03 });
      if (reduceMotion) return;
      const up = `translateY(${(-1.35 * fh).toFixed(0)}px)`;
      jump.animate([
        { transform: 'none', offset: 0, easing: 'ease-out' },
        { transform: 'translateY(8px) scale3d(1.06,.9,1.06)', offset: .07, easing: 'cubic-bezier(.15,.85,.35,1)' },
        { transform: up, offset: .5, easing: 'ease-in-out' },
        { transform: `translateY(${(-1.42 * fh).toFixed(0)}px) rotateX(-12deg)`, offset: .72, easing: 'cubic-bezier(.7,0,1,.55)' },
        { transform: 'translateY(0) scale3d(1.14,.8,1.14)', offset: .9, easing: 'ease-out' },
        { transform: 'none', offset: 1 },
      ], { duration: AIR });
      shadow.animate([
        { scale: '1', opacity: 1, offset: 0 }, { scale: '.3', opacity: .3, offset: .5 }, { scale: '.25', opacity: .25, offset: .72 },
        { scale: '1.2', opacity: 1, offset: .9 }, { scale: '1', opacity: 1, offset: 1 },
      ], { duration: AIR });
    });
    crewLater(LAUNCH + AIR * .76, () => st.classList.add('mace-slam'));
    crewLater(HIT, () => {
      if (!st.isConnected) return;
      const [x, y] = feet();
      pg?.classList.remove('mc-smashed'); void pg?.offsetWidth; pg?.classList.add('mc-smashed');
      ring('', x, y);
      crewLater(120, () => ring('late', x, y));
      st.querySelector('.mturn').insertAdjacentHTML('beforebegin', crackSvg());
      sparks(x, y, 70, { colors: ['#5a5a5a', '#8a8a8a', '#bdbdbd', '#3d3d3d'], speed: 7, lift: 3, size: 2.2 });
      sparks(x, y, 50, { colors: palOf('#ff8a1f'), speed: 9, lift: 2.5, size: 2 });
      sparks(x, y - fh * .5, 26, { colors: ['#ffffff', '#e9e9e9', '#fff3b0'], speed: 8, size: 1.6, gravity: .05 });
      card.insertAdjacentHTML('beforeend', `<div class="mc-smash-txt" aria-hidden="true"><b>SMASH!</b><span>${esc(t(L('14 blocks fallen · 34 damage', '14 blocchi di caduta · 34 danni', 'Падение с 14 блоков · 34 урона')))}</span></div>`);
      if (reduceMotion) return;
      card.animate([{ transform: 'none' }, { transform: 'translateY(7px) scale(1.012, .975)', offset: .15 }, { transform: 'none' }], { duration: 520, easing: 'ease-out' });
      document.querySelectorAll('.page-credits .cr-card').forEach(c => {
        if (c === card) return;
        const [cx, cy] = centerOf(c), dx = cx - x, dy = cy - y, dist = Math.hypot(dx, dy) || 1, f = Math.max(0, 1 - dist / 1150);
        if (!f) return;
        const k = 80 * f, sg = Math.sign(dx) || 1;
        c.animate([
          { transform: 'none' },
          { transform: `translate(${(dx / dist * k).toFixed(1)}px, ${(dy / dist * k * .5 - 30 * f).toFixed(1)}px) rotate(${(sg * 8 * f).toFixed(2)}deg)`, offset: .2 },
          { transform: `translate(${(dx / dist * k * .15).toFixed(1)}px, 0) rotate(${(-sg * 1.6 * f).toFixed(2)}deg)`, offset: .58 },
          { transform: 'none' },
        ], { duration: 950, delay: dist * .22, easing: 'cubic-bezier(.2,.9,.3,1)' });
        crewLater(dist * .22, () => c.querySelectorAll('.mstage:not(.egg)').forEach(o => { o.classList.remove('hop'); void o.offsetWidth; o.classList.add('hop'); }));
      });
    });
    crewLater(HIT + 1900, () => st.querySelectorAll('.mmace, .mcrack').forEach(e => e.classList.add('out')));
    crewLater(HIT + 2400, () => {
      st.querySelectorAll('.mmace, .mcrack').forEach(e => e.remove());
      card.querySelector('.mc-smash-txt')?.remove();
      st.classList.remove('egg', 'mace-up', 'mace-slam');
      pg?.classList.remove('mc-smashed');
    });
  };
  onRapid(crewStage('ukingl_isback'), 5, smash);
  // ItsSt4rDust's easter egg: the Balancer tag (or typing "buff") plays season 1's balancing, "nerf" is the hotfix.
  const page = document.querySelector('.page-credits');
  let timers = [], playing = false;
  const clearEgg = () => {
    timers.forEach(clearTimeout); timers = [];
    document.querySelectorAll('.cr-meme, .cr-patch').forEach(el => el.remove());
    page.classList.remove('quake1', 'quake2', 'quake3');
    playing = false;
  };
  const puff = (sel, c) => {
    const el = document.querySelector(sel);
    if (!el) return;
    const r = el.getBoundingClientRect();
    sparks(r.left + r.width / 2, r.top + r.height / 2, 40, { colors: palOf(c), speed: 6, size: 1.8 });
  };
  const step = pt => {
    if (pt.size) page.dataset.patch = pt.size; else delete page.dataset.patch;
    page.classList.remove('quake1', 'quake2', 'quake3');
    if (pt.size && pt.size !== 'nerf') { void page.offsetWidth; page.classList.add('quake' + pt.size.slice(1)); }
    patchNote(pt);
  };
  const escalate = () => {
    if (playing) return;
    clearEgg();
    playing = true;
    const maker = document.querySelector('.cr-maker'), star = document.querySelector('.cr-star');
    memeOn(maker, MEME.maker);
    ESCALATION.forEach((pt, i) => timers.push(setTimeout(() => {
      step(pt);
      if (pt.who === 'ItsSt4rDust') { memeOn(star, MEME.star); puff('.cr-role[data-patch]', pt.c); }
      else puff('.cr-maker .mstage', pt.c);
    }, 300 + i * 2600)));
    timers.push(setTimeout(() => {
      document.querySelectorAll('.cr-meme, .cr-patch').forEach(el => el.classList.add('out'));
      timers.push(setTimeout(clearEgg, 500));
    }, 300 + ESCALATION.length * 2600 + 3200));
  };
  const nerf = () => {
    clearEgg();
    step(NERF);
    puff('.cr-role[data-patch]', NERF.c);
    timers.push(setTimeout(() => { delete page.dataset.patch; document.querySelector('.cr-patch')?.classList.add('out'); }, 4000));
    timers.push(setTimeout(clearEgg, 4500));
  };
  document.querySelector('.cr-role[data-patch]')?.addEventListener('click', escalate);
  let typed4 = '';
  const onPatchKey = ev => {
    if (ev.target.closest?.('input, textarea')) return;
    typed4 = (typed4 + (ev.key || '').toLowerCase()).slice(-4);
    if (typed4 === 'buff') { typed4 = ''; escalate(); }
    else if (typed4 === 'nerf') { typed4 = ''; nerf(); }
  };
  addEventListener('keydown', onPatchKey);
  cleanupFns.push(() => { removeEventListener('keydown', onPatchKey); clearEgg(); });
  // The maker's easter egg: click him 7 times fast, or type "f3" or "sudo". A hologram keyboard lights up under his hands,
  // a console projects beside him, and he codes live: a plugin types itself, gradle builds it, a deploy goes out to every
  // card on the page, and he tries to schedule some sleep. Click him again (or Escape) to close it.
  const mk = document.querySelector('.cr-maker'), mkStage = mk?.querySelector('.mstage');
  if (mk && mkStage) {
    let run = 0, open = false, clicks = [];
    const STOP = Symbol('stop');
    const wait = (ms, id) => new Promise((res, rej) => setTimeout(() => (id === run ? res() : rej(STOP)), ms));
    const span = (cls, text) => cls ? `<span class="h${cls}">${esc(text)}</span>` : esc(text);
    const CODE = [
      [['k', 'package'], ['', ' dev.nantag.forged;']],
      [],
      [['k', 'public final class '], ['t', 'ForgedSMP'], ['k', ' extends '], ['t', 'JavaPlugin'], ['', ' {']],
      [['a', '  @Override']],
      [['k', '  public void '], ['f', 'onEnable'], ['', '() {']],
      [['k', '    var '], ['', 'rift = '], ['t', 'Rift'], ['', '.'], ['f', 'open'], ['', '('], ['t', 'World'], ['', '.OVERWORLD);']],
      [['', '    rift.'], ['f', 'spawn'], ['', '('], ['t', 'Boss'], ['', '.'], ['f', 'random'], ['', '(), '], ['t', 'Difficulty'], ['', '.UNFAIR);']],
      [['', '    '], ['f', 'getServer'], ['', '().'], ['f', 'broadcast'], ['', '('], ['s', '"something is wrong."'], ['', ');']],
      [['c', '    // TODO: sleep']],
      [['', '  }']],
      [['', '}']],
    ];
    const TASKS = ['honoredone', 'armory', 'eclissi', 'season', 'rift', 'relics', 'forge', 'bossbattle'];
    const keysOn = on => mkStage.querySelectorAll('.mkeys i').forEach(k => k.classList.toggle('on', on && Math.random() < .18));
    let keyTimer = 0;
    const typing = on => { clearInterval(keyTimer); keysOn(false); if (on) keyTimer = setInterval(() => keysOn(true), 70); };
    const glyph = () => {
      const r = mkStage.getBoundingClientRect(), c = mk.getBoundingClientRect();
      const g = document.createElement('i');
      g.className = 'holo-glyph';
      g.textContent = '{}();<>/=01λ#&!*[]'[Math.floor(Math.random() * 18)];
      g.style.left = `${r.left - c.left + r.width * (.2 + Math.random() * .6)}px`;
      g.style.top = `${r.top - c.top + r.height * (.25 + Math.random() * .4)}px`;
      g.style.setProperty('--dx', `${(Math.random() - .5) * 60}px`);
      g.addEventListener('animationend', () => g.remove());
      mk.appendChild(g);
    };
    let glyphTimer = 0;
    const glyphs = on => { clearInterval(glyphTimer); if (on && !reduceMotion) glyphTimer = setInterval(glyph, 110); };
    // the beam from the keyboard to the console
    const beam = () => {
      mk.querySelector('.holo-beam')?.remove();
      const keys = mkStage.querySelector('.mkeys b'), panel = mk.querySelector('.holo-panel');
      if (!keys || !panel) return;
      const c = mk.getBoundingClientRect(), k = keys.getBoundingClientRect(), p = panel.getBoundingClientRect();
      const kx = k.left + k.width / 2 - c.left, ky = k.top + k.height / 2 - c.top;
      const side = p.left - c.left > kx + 30; // beside him, or (narrow screens) under him
      const pts = side
        ? [[kx, ky - 6], [p.left - c.left + 4, p.top - c.top + 10], [p.left - c.left + 4, p.bottom - c.top - 10], [kx, ky + 6]]
        : [[kx - 10, ky], [p.left - c.left + 10, p.top - c.top + 4], [p.right - c.left - 10, p.top - c.top + 4], [kx + 10, ky]];
      mk.insertAdjacentHTML('beforeend', `<svg class="holo-beam" aria-hidden="true" width="${c.width}" height="${c.height}">
        <defs><linearGradient id="holo-g" gradientUnits="userSpaceOnUse" x1="${kx}" y1="${ky}" x2="${pts[1][0]}" y2="${(pts[1][1] + pts[2][1]) / 2}">
          <stop offset="0" stop-color="#7dffb4" stop-opacity=".75"/><stop offset="1" stop-color="#1f9d55" stop-opacity=".08"/></linearGradient></defs>
        <polygon points="${pts.map(q => q.map(v => v.toFixed(1)).join(',')).join(' ')}" fill="url(#holo-g)"/></svg>`);
    };
    // deploy: a line of light from the console to every other card, which gets scanned and patched
    const deploy = async id => {
      const p = mk.querySelector('.holo-panel').getBoundingClientRect();
      const cards = [...document.querySelectorAll('.page-credits .cr-card')].filter(c => c !== mk);
      document.body.insertAdjacentHTML('beforeend', `<svg class="holo-net" aria-hidden="true" viewBox="0 0 ${innerWidth} ${innerHeight}" width="${innerWidth}" height="${innerHeight}"></svg>`);
      const net = document.querySelector('.holo-net');
      for (const c of cards) {
        const r = c.getBoundingClientRect();
        const x1 = p.left + p.width * .5, y1 = p.bottom - 10, x2 = r.left + r.width / 2, y2 = r.top + 14;
        net.insertAdjacentHTML('beforeend', `<path d="M${x1.toFixed(0)} ${y1.toFixed(0)} C${x1.toFixed(0)} ${((y1 + y2) / 2).toFixed(0)} ${x2.toFixed(0)} ${((y1 + y2) / 2).toFixed(0)} ${x2.toFixed(0)} ${y2.toFixed(0)}" pathLength="1"/>`);
        setTimeout(() => {
          if (id !== run) return;
          c.querySelector('.holo-scan')?.remove();
          c.insertAdjacentHTML('beforeend', '<div class="holo-scan" aria-hidden="true"><b>PATCHED ✓</b></div>');
          c.querySelectorAll('.mstage').forEach(st => { st.classList.remove('hop'); void st.offsetWidth; if (!st.classList.contains('egg')) st.classList.add('hop'); });
        }, 380);
        await wait(140, id);
      }
      await wait(700, id);
      net.classList.add('out');
    };
    const shut = () => {
      run++;
      open = false;
      typing(false); glyphs(false);
      mk.classList.remove('holo-mode');
      mkStage.classList.remove('egg', 'holo-on');
      mkStage.querySelector('.mkeys')?.remove();
      mk.querySelectorAll('.holo, .holo-beam, .holo-glyph').forEach(e => e.remove());
      document.querySelectorAll('.holo-net, .holo-scan').forEach(e => e.remove());
    };
    const close = async id => {
      typing(false); glyphs(false);
      mk.querySelector('.holo')?.classList.add('off');
      mk.querySelector('.holo-beam')?.classList.add('off');
      await wait(650, id);
      shut();
    };
    const play = async () => {
      if (open) { shut(); return; }
      shut();
      endIdle(mkStage);
      const id = run;
      open = true;
      mk.scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
      mk.classList.add('holo-mode');
      mkStage.classList.add('egg', 'holo-on');
      mkStage.querySelector('.mjump').insertAdjacentHTML('beforeend', `<div class="mkeys" style="--s:${mkStage.dataset.s}px" aria-hidden="true"><b>${'<i></i>'.repeat(36)}</b></div>`);
      mk.insertAdjacentHTML('beforeend', `
        <div class="holo" aria-hidden="true"><div class="holo-panel">
          <i class="holo-c tl"></i><i class="holo-c tr"></i><i class="holo-c bl"></i><i class="holo-c br"></i>
          <div class="holo-bar"><b>nantag@forged-smp</b><span>~/plugins/forged</span><em>● LIVE</em></div>
          <div class="holo-tabs"><span class="on">ForgedSMP.java</span><span>Rift.java</span><span>plugin.yml</span></div>
          <div class="holo-code"></div>
          <div class="holo-term"></div>
        </div></div>`);
      const code = mk.querySelector('.holo-code'), term = mk.querySelector('.holo-term');
      const say = (html, cls = '') => { term.insertAdjacentHTML('beforeend', `<p class="${cls}">${html}</p>`); term.scrollTop = term.scrollHeight; return term.lastElementChild; };
      const prompt = async cmd => {
        const line = say('<span class="hp">$</span> <span class="cmd"></span><span class="caret"></span>');
        const out = line.querySelector('.cmd');
        typing(true);
        for (let i = 1; i <= cmd.length; i++) { out.textContent = cmd.slice(0, i); await wait(32, id); }
        typing(false);
        line.querySelector('.caret').remove();
        await wait(200, id);
      };
      try {
        await wait(500, id);
        beam();
        // boot
        for (const [txt, ms] of [['FORGE//OS 26.2 · holo-term', 120], ['[ <b>OK</b> ] mounting ~/plugins (40+)', 160], ['[ <b>OK</b> ] linking brain → keyboard', 160], ['[ <b>OK</b> ] coffee.level = 0.7', 300]]) {
          say(txt, 'boot'); await wait(ms, id);
        }
        term.innerHTML = '';
        // the code types itself
        typing(true); glyphs(true);
        for (let n = 0; n < CODE.length; n++) {
          code.insertAdjacentHTML('beforeend', `<div class="hl"><span class="hn">${n + 1}</span><span class="hx"></span></div>`);
          const lc = code.lastElementChild.querySelector('.hx');
          let done = '';
          for (const [cls, text] of CODE[n]) {
            for (let i = 2; i < text.length + 2; i += 2) { lc.innerHTML = done + span(cls, text.slice(0, i)) + '<span class="caret"></span>'; await wait(16, id); }
            done += span(cls, text);
          }
          lc.innerHTML = done;
          await wait(40, id);
        }
        typing(false); glyphs(false);
        await wait(250, id);
        code.classList.add('mini'); // the editor scrolls up, the terminal gets the room
        code.scrollTop = code.scrollHeight;
        // build
        await prompt('./gradlew build');
        for (const p of TASKS) { say(`&gt; Task :${p}:compileJava`, 'dim'); await wait(110, id); }
        const bar = say('');
        for (let i = 0; i <= 20; i++) { bar.textContent = `[${'█'.repeat(i)}${'░'.repeat(20 - i)}] ${i * 5}%`; await wait(35, id); }
        say('BUILD SUCCESSFUL in 3.1s', 'good');
        await wait(350, id);
        // deploy
        await prompt('./deploy --live --all');
        say('pushing to forged-smp …', 'dim');
        await deploy(id);
        say('40+ plugins live · 0 known bugs', 'good');
        await wait(500, id);
        // and some rest
        await prompt('sudo sleep 8h');
        say('nantag is not in the sleepers file. This incident will be reported.', 'bad');
        await wait(1700, id);
        await prompt('exit');
        await close(id);
      } catch (e) { if (e !== STOP) throw e; }
    };
    mkStage.addEventListener('click', () => {
      if (open) { shut(); clicks = []; return; }
      const now = Date.now();
      clicks = clicks.filter(c => now - c < 2500).concat(now);
      if (clicks.length >= 7) { clicks = []; play(); }
    });
    let typed = '';
    const onKey = ev => {
      if (ev.target.closest?.('input, textarea')) return;
      if (ev.key === 'Escape' && open) { shut(); return; }
      typed = (typed + (ev.key || '').toLowerCase()).slice(-4);
      if (typed.endsWith('f3') || typed === 'sudo' || ev.key === 'F3') { if (ev.key === 'F3') ev.preventDefault(); typed = ''; play(); }
    };
    addEventListener('keydown', onKey);
    cleanupFns.push(() => { removeEventListener('keydown', onKey); shut(); });
  }

  // Idle actions, now and then, each doing their thing: nantag codes, ItsSt4rDust balances, LuckyFirstGold edits a video,
  // Keibongo fights with a sword and ukingl_isback with a mace. Only on screen, never during an easter egg.
  const idleRuns = new Map();
  function endIdle(st) {
    const r = idleRuns.get(st);
    if (!r) return;
    r.timers.forEach(clearTimeout); r.intervals.forEach(clearInterval);
    r.anims.forEach(a => a.cancel()); r.els.forEach(e => e.remove());
    st.classList.remove(...r.classes);
    idleRuns.delete(st);
  }
  const startIdle = (st, act) => {
    const r = { timers: [], intervals: [], anims: [], els: [], classes: [] };
    idleRuns.set(st, r);
    const s = +st.dataset.s;
    act(st, {
      s, fh: 32 * s,
      at: (ms, f) => r.timers.push(setTimeout(f, ms)),
      every: (ms, f) => r.intervals.push(setInterval(f, ms)),
      cls: (...c) => { r.classes.push(...c); st.classList.add(...c); },
      el: (parent, html) => { parent.insertAdjacentHTML('beforeend', html); r.els.push(parent.lastElementChild); return parent.lastElementChild; },
      anim: (el, kf, o) => { const a = el.animate(kf, o); r.anims.push(a); return a; },
      done: () => endIdle(st),
    });
  };
  const at = (st, kx, ky) => { const r = st.getBoundingClientRect(); return [r.left + r.width * kx, r.top + r.height * ky]; };
  const dmg = (st, c, n) => {
    const e = c.el(st, `<i class="idle-dmg" style="left:${(50 + (Math.random() - .5) * 30).toFixed(0)}%;top:${(30 + Math.random() * 14).toFixed(0)}%">-${n}</i>`);
    c.at(900, () => e.remove());
  };
  const IDLE = {
    nantag: (st, c) => {
      c.cls('idle-code');
      const keys = c.el(st.querySelector('.mjump'), `<div class="mkeys" style="--s:${c.s}px" aria-hidden="true"><b>${'<i></i>'.repeat(36)}</b></div>`);
      c.every(80, () => keys.querySelectorAll('i').forEach(k => k.classList.toggle('on', Math.random() < .16)));
      const win = c.el(st, `<div class="idle-win" aria-hidden="true"><b>ForgedSMP.java</b>${[[70, 0], [46, 1], [84, 1], [32, 2], [60, 2], [40, 1], [22, 0]].map(([w, ind], i) =>
        `<i style="--w:${w}%;--ind:${ind};--d:${(.25 + i * .38).toFixed(2)}s"></i>`).join('')}<em>✓ build ok</em></div>`);
      c.at(3100, () => { win.classList.add('ok'); const [x, y] = at(win, .5, .9); sparks(x, y, 18, { colors: palOf('#1f9d55'), speed: 3.5, size: 1.4 }); });
      c.at(4400, c.done);
    },
    ItsSt4rDust: (st, c) => {
      c.cls('idle-balance');
      const sc = c.el(st.querySelector('.mjump'), `<div class="mscale" style="--s:${c.s}px" aria-hidden="true"><b class="ms-post"></b><b class="ms-beam">`
        + `<i class="ms-pan l"><img src="img/mc/diamond_sword.png" alt=""></i><i class="ms-pan r"><img src="img/mc/totem_of_undying.png" alt=""></i></b></div>`);
      c.at(2900, () => {
        sc.classList.add('level');
        const r = sc.querySelector('.ms-beam').getBoundingClientRect();
        sparks(r.left + r.width / 2, r.top + r.height / 2, 30, { colors: palOf('#c23cff'), speed: 4.5, size: 1.6 });
      });
      c.at(4300, c.done);
    },
    LuckyFirstGold: (st, c) => {
      if (st.closest('.cr-card')?.classList.contains('angel')) return c.done();
      c.cls('idle-edit');
      const ui = c.el(st, `<div class="idle-ed" aria-hidden="true">
        <div class="ed-view"><b>▶</b><span>● REC</span></div>
        <div class="ed-tl"><i class="ed-v1"></i><i class="ed-v2"></i><i class="ed-a1"></i><i class="ed-a2"></i><s class="c1"></s><s class="c2"></s><u></u></div>
        <div class="ed-out"><em></em><span>${esc(t(L('rendering…', 'rendering…', 'рендеринг…')))}</span></div>
        <strong>▶ ${esc(t(L('UPLOADED', 'CARICATO', 'ЗАГРУЖЕНО')))}</strong></div>`);
      c.at(1150, () => ui.classList.add('cut1'));
      c.at(2050, () => ui.classList.add('cut2'));
      c.at(2900, () => ui.classList.add('render'));
      c.at(3900, () => { ui.classList.add('up'); const [x, y] = at(ui, .5, .85); sparks(x, y, 24, { colors: ['#ff3333', '#ffffff', '#ffc933'], speed: 4, size: 1.5 }); });
      c.at(5200, c.done);
    },
    Keibongo: (st, c) => {
      c.cls('idle-sword');
      c.el(st.querySelector('.p-arm-r > .mpr'), '<b class="mmace sword" aria-hidden="true"><i></i></b>');
      const sweep = (big, hits) => {
        const e = c.el(st, `<i class="msweep${big ? ' big' : ''}" aria-hidden="true"></i>`);
        c.at(400, () => e.remove());
        const [x, y] = at(st, .5, .42);
        sparks(x, y, big ? 26 : 8, { colors: big ? ['#ffffff', '#e8e8e8', '#b5b5b5', '#fff3b0'] : ['#ffffff', '#cfcfcf'], speed: big ? 6 : 3, size: 1.5 });
        dmg(st, c, hits);
      };
      [260, 1060, 1860].forEach((ms, i) => c.at(ms, () => sweep(false, [4, 5, 4][i])));
      c.at(2450, () => {
        c.cls('crit');
        c.anim(st.querySelector('.mjump'), [{ transform: 'none' }, { transform: `translateY(${(-.3 * c.fh).toFixed(0)}px)`, offset: .45, easing: 'ease-in' }, { transform: 'none' }], { duration: 640 });
      });
      c.at(2450 + 330, () => sweep(true, 9));
      c.at(3600, c.done);
    },
    ukingl_isback: (st, c) => {
      c.el(st.querySelector('.p-arm-r > .mpr'), '<b class="mmace" aria-hidden="true"><i></i></b>');
      c.at(200, () => c.cls('mace-up'));
      const AIR = 900;
      c.at(700, () => {
        const [x, y] = at(st, .5, .5);
        sparks(x, y + c.fh / 2, 20, { colors: ['#ffffff', '#e3f4ff', '#bfe3ff'], speed: 4, lift: .4, size: 1.4, gravity: .03 });
        c.anim(st.querySelector('.mjump'), [
          { transform: 'none', easing: 'cubic-bezier(.15,.85,.35,1)' },
          { transform: `translateY(${(-.55 * c.fh).toFixed(0)}px)`, offset: .45, easing: 'ease-in-out' },
          { transform: `translateY(${(-.58 * c.fh).toFixed(0)}px)`, offset: .62, easing: 'cubic-bezier(.7,0,1,.55)' },
          { transform: 'translateY(0) scale3d(1.1,.86,1.1)', offset: .85, easing: 'ease-out' },
          { transform: 'none' },
        ], { duration: AIR });
      });
      c.at(700 + AIR * .66, () => c.cls('mace-slam'));
      c.at(700 + AIR * .85, () => {
        const [x, y] = at(st, .5, .5);
        c.el(st, '<i class="idle-ring" aria-hidden="true"></i>');
        sparks(x, y + c.fh / 2, 30, { colors: ['#5a5a5a', '#8a8a8a', '#bdbdbd', '#ff8a1f', '#ffb04a'], speed: 5, lift: 2.4, size: 1.7 });
        dmg(st, c, 18);
        const card = st.closest('.card');
        if (card) c.anim(card, [{ transform: 'none' }, { transform: 'translateY(3px)', offset: .2 }, { transform: 'none' }], { duration: 300 });
      });
      c.at(3000, c.done);
    },
  };
  if (!reduceMotion) {
    const idleTimers = [];
    document.querySelectorAll('.mstage').forEach(st => {
      const act = !st.closest('.cr-thanks') && IDLE[st.dataset.ign];
      if (!act) return;
      const tick = () => {
        const r = st.getBoundingClientRect();
        const free = st.isConnected && !document.hidden && !idleRuns.has(st) && st.querySelector('.mfig')
          && !st.classList.contains('egg') && !st.closest('.cr-card')?.classList.contains('glitching')
          && r.bottom > 0 && r.top < innerHeight;
        if (free) startIdle(st, act);
        idleTimers.push(setTimeout(tick, 8000 + Math.random() * 6000));
      };
      idleTimers.push(setTimeout(tick, 1800 + Math.random() * 5000));
    });
    cleanupFns.push(() => { idleTimers.forEach(clearTimeout); [...idleRuns.keys()].forEach(endIdle); });
    const row = document.querySelector('.cr-thanks-row');
    if (row) {
      const people = [...row.querySelectorAll('.cr-thanks-p')];
      const boom = setInterval(() => {
        const r = row.getBoundingClientRect();
        if (document.hidden || r.bottom < 0 || r.top > innerHeight) return;
        const c = people[Math.floor(Math.random() * people.length)].style.getPropertyValue('--c').trim();
        const x = r.left + r.width * (.08 + Math.random() * .84), y = r.top - 10 - Math.random() * 70;
        sparks(x, r.bottom, 10, { colors: ['#fff3c4', '#ffd27a'], up: true, spread: .25, speed: 9, gravity: .1, size: 1.2, decay: .04 });
        setTimeout(() => sparks(x, y, 70, { colors: palOf(c).concat('#ffffff'), speed: 6.5, lift: .4, gravity: .06, size: 2, decay: .016 }), 380);
      }, 1500);
      cleanupFns.push(() => clearInterval(boom));
    }
  }
};

// Something under the snow. About one wrong address in five (or one that goes looking) and the 404 doesn't stay one:
// it gets cold, it snows, the floor cracks and the page falls through. Never named, never explained.
// /null (or /null.html, which 404.html sends here as #/null.html). The site forgets its words one by one, and someone
// with no name joins. He stands far off in the dark and turns his head to follow the cursor. Go near him and he's gone,
// and the words come back. All but the tab's title.
function nullSkin() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  g.fillStyle = '#0b0b0d';
  g.fillRect(0, 0, 64, 64);
  [[32, 0, 32, 16], [0, 32, 56, 16], [0, 48, 16, 16], [48, 48, 16, 16]].forEach(([x, y, w, h]) => g.clearRect(x, y, w, h)); // no outer layer
  g.fillStyle = '#ffffff';
  g.fillRect(9, 12, 2, 1); g.fillRect(13, 12, 2, 1); // the eyes
  return { url: c.toDataURL(), slim: false, legacy: false };
}
function nullEgg() {
  const box = document.querySelector('.page-notfound .notfound'), h1 = box?.querySelector('h1');
  if (!h1) return;
  const timers = [];
  const later = (ms, fn) => timers.push(setTimeout(fn, ms));
  // every word on the page, the header and footer too
  const words = [];
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: n => n.nodeValue.trim() && !n.parentElement.closest('script, style, #toast, .notfound h1') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT,
  });
  while (walk.nextNode()) words.push([walk.currentNode, walk.currentNode.nodeValue]);
  for (let i = words.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [words[i], words[j]] = [words[j], words[i]]; }
  const set = ([n, orig], v) => {
    n.nodeValue = v ? orig.replace(/\S[\s\S]*\S|\S/, 'null') : orig;
    if (n.parentElement?.dataset.text != null) n.parentElement.dataset.text = n.nodeValue.trim();
  };
  const head = v => { h1.textContent = h1.dataset.text = v; h1.classList.remove('null-flip'); void h1.offsetWidth; h1.classList.add('null-flip'); };
  let onMove = null, gone = false;
  const restoreAll = () => { words.forEach(w => set(w, false)); };
  cleanupFns.push(() => {
    timers.forEach(clearTimeout);
    if (onMove) { removeEventListener('pointermove', onMove); removeEventListener('pointerdown', onMove); }
    restoreAll();
    document.body.classList.remove('null-on');
    document.querySelectorAll('.null-fig, .null-chat, .null-dark').forEach(e => e.remove());
  });
  later(1400, () => { head('null'); document.title = 'null'; });
  later(2600, () => {
    document.body.insertAdjacentHTML('beforeend', '<div class="null-dark" aria-hidden="true"></div>');
    requestAnimationFrame(() => document.body.classList.add('null-on'));
  });
  const step = Math.max(25, Math.min(110, 4200 / Math.max(1, words.length)));
  words.forEach((w, i) => later(3200 + i * step, () => set(w, true)));
  const arrive = 3200 + words.length * step + 900;
  later(arrive, () => {
    document.body.insertAdjacentHTML('beforeend', `
      <div class="mc-chat null-chat" role="log" aria-live="polite"><div class="mc-lines"><p class="join">null joined the game</p></div></div>
      <div class="mstage ready null-fig" style="--c:#000;--fh:96px" data-s="3" aria-hidden="true">
        <div class="mturn"><div class="mlook"><div class="mjump">${skinModel(nullSkin(), 3)}</div></div></div>
      </div>`);
    const fig = document.querySelector('.null-fig');
    fig.classList.add('looking');
    onMove = ev => {
      if (gone) return;
      const r = fig.getBoundingClientRect(), dx = ev.clientX - (r.left + r.width / 2), dy = ev.clientY - (r.top + r.height * .3);
      fig.style.setProperty('--hy', `${Math.max(-55, Math.min(55, dx / 6)).toFixed(1)}deg`);
      fig.style.setProperty('--hx', `${Math.max(-30, Math.min(30, -dy / 8)).toFixed(1)}deg`);
      if (Math.hypot(dx, dy) < 190) leave();
    };
    addEventListener('pointermove', onMove, { passive: true });
    addEventListener('pointerdown', onMove, { passive: true });
    later(26000, leave);
  });
  const leave = () => {
    if (gone) return;
    gone = true;
    document.querySelector('.null-fig')?.remove(); // no smoke, no sound: just not there any more
    document.querySelector('.null-chat .mc-lines')?.insertAdjacentHTML('beforeend', '<p class="join">null left the game</p>');
    document.body.classList.remove('null-on');
    [...words].reverse().forEach((w, i) => later(700 + i * step * .5, () => set(w, false)));
    later(700 + words.length * step * .5 + 400, () => head('404'));
    later(6000, () => document.querySelector('.null-chat')?.classList.add('out'));
    later(7000, () => document.querySelectorAll('.null-chat, .null-dark').forEach(e => e.remove()));
  };
}
MOUNT.notfound = () => {
  if (/^#\/null(\.html?)?\/?$/i.test(location.hash || '')) { nullEgg(); return; }
  const hash = (location.hash || '').toLowerCase();
  if (!(Math.random() < .2 || /under|below|beneath|down|snow/.test(hash))) return;
  const page = document.querySelector('.page-notfound'), box = page?.querySelector('.notfound');
  if (!box) return;
  const timers = [];
  const later = (ms, fn) => timers.push(setTimeout(fn, ms));
  cleanupFns.push(() => { timers.forEach(clearTimeout); document.querySelectorAll('.uw-snow, .uw-void').forEach(e => e.remove()); });
  later(2600, () => {
    document.body.insertAdjacentHTML('beforeend', `<div class="uw-void" aria-hidden="true"></div><div class="uw-snow" aria-hidden="true">${Array.from({ length: 46 }, (_, i) =>
      `<i style="--x:${(i * 37 % 100)}%;--d:${(-(i * .53 % 7)).toFixed(2)}s;--t:${5 + i % 6}s;--s:${1 + i % 3}px;--w:${(i % 2 ? 1 : -1) * (8 + i % 14)}px"></i>`).join('')}</div>`);
    page.classList.add('uw-cold');
  });
  later(5800, () => box.insertAdjacentHTML('beforeend',
    '<svg class="uw-crack" viewBox="0 0 600 40" aria-hidden="true"><path d="M0 22 L70 18 L95 26 L150 14 L190 24 L240 16 L262 28 L300 20 L340 30 L372 15 L420 24 L470 12 L505 25 L560 17 L600 22"/></svg>'));
  later(7400, () => page.classList.add('uw-fall'));
  later(10200, () => page.insertAdjacentHTML('beforeend', `
    <div class="uw-below">
      <p class="uw-1">${esc(t(L('the snow was never the floor.', 'la neve non è mai stata il pavimento.', 'снег никогда не был полом.')))}</p>
      <p class="uw-2">${esc(t(L('it is warmer further down.', 'più giù fa più caldo.', 'чем глубже, тем теплее.')))}<span aria-hidden="true">↓</span></p>
      <div class="uw-deep">
        <p class="uw-3">${esc(t(L('we kept a seat warm for you.', 'ti abbiamo tenuto un posto al caldo.', 'мы придержали для тебя тёплое местечко.')))}</p>
        <a class="uw-up" href="#/">${esc(t(L('climb back up', 'risali', 'подняться обратно')))}</a>
      </div>
    </div>`));
};

PAGES[TEAR_PAGE] = () => tearPage(t);
PAGES[SUPREME_PAGE] = () => supremePage(t, esc);
MOUNT[SUPREME_PAGE] = () => {
  document.title = `✦ Extreme God Suprime Gem ✦ · ${SITE.name}`;
  cleanupFns.push(mountSupreme(document.querySelector('.sg'), t, esc));
};
MOUNT[TEAR_PAGE] = () => {
  document.title = '██████';
  document.body.classList.add('tr-on');
  cleanupFns.push(() => document.body.classList.remove('tr-on'));
};

MOUNT.rift = () => {
  const grid = document.getElementById('key-grid');
  const info = document.getElementById('key-info');
  const legend = document.getElementById('key-legend');
  const render = key => {
    const v = GEM_VAULT[key], g = GEMS.find(x => x.key === key), tier = GEM_TIER[g.tier], F = GEM_KEY_FRAMES[g.tier];
    const cells = [F.corner, F.vert, F.corner, F.side, { icon: v.centre[0], name: v.centre[1], centre: true }, F.side, F.corner, F.vert, F.corner];
    grid.innerHTML = `<div class="craft-3">${cells.map(c => `<div class="slot ${c.centre ? 'centre' : ''}" title="${esc(t(c.name))}" style="--c:${tier.color}">${ico(c.icon, c.name, 40)}</div>`).join('')}</div>`
      + `<div class="craft-arrow">→</div><div class="slot out" style="--c:${tier.color}" title="${esc(g.name.replace(' Gem', ''))} Key">${mcImg(g.tier === 'mythic' ? 'ominous_trial_key' : 'trial_key', 40, 'Key')}</div>`;
    legend.innerHTML = [F.corner, F.vert, F.side].map(c => `<span>${ico(c.icon, c.name, 20)} ${esc(t(c.name))}</span>`).join('');
    info.innerHTML = `
      <p class="eyebrow" style="color:${tier.color}">${esc(g.name)} · ${esc(t(tier.name))}</p>
      <h3>${esc(v.dungeon)}</h3>
      <p><b>${t(L('Centre item', 'Oggetto centrale', 'Центральный предмет'))}:</b> ${ico(v.centre[0], v.centre[1], 20)} ${esc(t(v.centre[1]))}</p>
      ${v.note ? `<p>${esc(t(v.note))}</p>` : ''}
      <p class="muted small">${t(L('Guardian', 'Guardiano', 'Страж'))}: ${esc(v.guardian)} · <a href="#/gems/gem-${g.key}">${esc(g.name)}</a></p>`;
  };
  document.querySelectorAll('.key-race').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.key-race').forEach(x => x.classList.toggle('on', x === b));
    render(b.dataset.key);
  }));
  render(GEM_VAULTS[0].gem);
};

// The practice hammer: the in-game track (9 slots, green in the middle, yellow either side), the plugin's speeds
// (3 ticks a step for the first strikes, then 2), FORGE.strikes strikes, a strike not made in FORGE.timeout s is a miss.
function forgeGame(g) {
  const slots = [...g.querySelectorAll('.fg-slot')], pips = [...g.querySelectorAll('.fg-pips i')];
  const msg = g.querySelector('.fg-msg'), btn = g.querySelector('.fg-go'), steps = [150, 150, 100, 100, 100, 100, 100];
  let pos = 0, dir = 1, strike = -1, score = 0, timer = 0, wait = 0, running = false;
  const draw = () => slots.forEach((el, i) => el.classList.toggle('on', i === pos));
  const stop = () => { clearInterval(timer); clearTimeout(wait); running = false; g.classList.remove('live'); };
  const finish = () => {
    stop();
    const top = FORGE.strikes * 2, share = score / top;
    const G = FORGE.grades.find(x => x.key === (share >= .85 ? 'flawless' : share >= .6 ? 'good' : share >= .35 ? 'okay' : 'botched'));
    msg.innerHTML = `<b style="color:${G.color}">${esc(t(G.name))}</b> · ${score}/${top} — ${esc(t(G.text))}`;
    btn.textContent = t(FG_TXT.again);
    btn.hidden = false;
    if (G.key === 'flawless') { const r = g.getBoundingClientRect(); sparks(r.left + r.width / 2, r.top + r.height / 2, 70, { colors: ['#fff', '#e0b3ff', '#c07bff'], speed: 8, lift: 2, size: 2.4 }); }
  };
  const next = () => {
    strike++;
    if (strike >= FORGE.strikes) return finish();
    clearInterval(timer);
    timer = setInterval(() => { if (pos + dir < 0 || pos + dir > 8) dir = -dir; pos += dir; draw(); }, steps[Math.min(strike, steps.length - 1)]);
    clearTimeout(wait);
    wait = setTimeout(() => hit(true), FORGE.timeout * 1000);
  };
  const hit = missed => {
    if (!running) return;
    const p = missed ? 0 : pos === 4 ? 2 : pos === 3 || pos === 5 ? 1 : 0;
    score += p;
    pips[strike].className = ['miss', 'near', 'hit'][p];
    const r = slots[pos].getBoundingClientRect();
    if (p) sparks(r.left + r.width / 2, r.top + r.height / 2, p === 2 ? 30 : 12, { colors: p === 2 ? ['#fff', '#ffd36b', '#ff8a1f'] : ['#ffd84a', '#ff8a1f'], speed: 5, lift: 1.5, size: 2 });
    slots[pos].classList.remove('struck'); void slots[pos].offsetWidth; slots[pos].classList.add('struck');
    g.classList.remove('jolt'); void g.offsetWidth; g.classList.add('jolt');
    next();
  };
  const start = () => {
    stop();
    score = 0; strike = -1; pos = 0; dir = 1;
    pips.forEach(x => { x.className = ''; });
    msg.textContent = t(FG_TXT.hint);
    btn.hidden = true;
    running = true;
    g.classList.add('live');
    draw();
    next();
  };
  btn.addEventListener('click', start);
  g.addEventListener('pointerdown', e => { if (running && !e.target.closest('button')) { e.preventDefault(); hit(false); } });
  const key = e => { if (running && (e.code === 'Space' || e.code === 'Enter')) { e.preventDefault(); hit(false); } };
  addEventListener('keydown', key);
  cleanupFns.push(() => { stop(); removeEventListener('keydown', key); });
}
MOUNT.forge = () => {
  document.querySelectorAll('[data-fg]').forEach(forgeGame);
  const cols = {
    buffs: [FORGE.grades[2].name, FORGE.grades[1].name, FORGE.grades[0].name],
    cold:  [FORGE.grades[2].name, FORGE.grades[1].name, FORGE.grades[0].name],
    runes: [L('Common', 'Comune', 'Обычная'), L('Rare', 'Rara', 'Редкая'), L('Epic', 'Epica', 'Эпическая')],
  };
  const sets = { buffs: FORGE.buffs, cold: FORGE.cold, runes: FORGE.runes };
  document.querySelectorAll('.tabs[data-group]').forEach(bar => {
    const group = bar.dataset.group, table = document.getElementById('tab-' + group);
    const head = group === 'cold' ? L('What it does', 'Cosa fa', 'Что делает') : L('Stat', 'Statistica', 'Параметр');
    const render = i => {
      const [c1, c2, c3] = cols[group];
      table.innerHTML = `<div class="table-wrap"><table class="table buffs">
        <thead><tr><th>${group === 'runes' ? t(L('Rune', 'Runa', 'Руна')) : group === 'cold' ? t(L('Technique', 'Tecnica', 'Техника')) : 'Buff'}</th><th>${t(head)}</th><th class="c-okay">${t(c1)}</th><th class="c-good">${t(c2)}</th><th class="c-flaw">${t(c3)}</th></tr></thead>
        <tbody>${sets[group][i].rows.map(([n, o, g, f, stat]) => `<tr><td><b>${esc(n)}</b></td><td class="muted">${esc(t(stat))}</td><td>${o}</td><td>${g}</td><td class="flaw">${f}</td></tr>`).join('')}</tbody>
      </table></div>`;
    };
    bar.querySelectorAll('.tab').forEach(tab => tab.addEventListener('click', () => {
      bar.querySelectorAll('.tab').forEach(x => { x.classList.toggle('on', x === tab); x.setAttribute('aria-selected', x === tab); });
      render(+tab.dataset.tab);
    }));
    render(0);
  });
};

const GLYPHS = '▓▒░█▚▞#%&@$<>/\\';
function decode(el) {
  if (reduceMotion) return;
  const text = el.textContent;
  const nodes = [...el.childNodes];
  let frame = 0; const frames = 12;
  const tick = () => {
    frame++;
    const revealed = Math.floor((frame / frames) * text.length);
    el.textContent = text.split('').map((c, i) => i < revealed || c === ' ' ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]).join('');
    if (frame < frames) requestAnimationFrame(() => setTimeout(tick, 25));
    else { el.textContent = ''; nodes.forEach(n => el.appendChild(n)); }
  };
  tick();
}

// ── Chrome: nav, footer, language ────────────────────────────────────────────
const NAV = ['home', 'journal', 'gems', 'rift', 'forge', 'bosses', 'pvp', 'items', 'rules', 'join', 'credits'];
let cleanupFns = [];

function renderChrome(page) {
  document.documentElement.lang = lang;
  document.getElementById('nav').innerHTML = NAV.map(p =>
    `<a href="#/${p === 'home' ? '' : p}" class="${p === page ? 'on' : ''}"${p === page ? ' aria-current="page"' : ''}>${u(p)}</a>`).join('')
    + `<a class="nav-discord" translate="no" href="${SITE.discord}" target="_blank" rel="noopener">${discordIcon()} Discord</a>`;
  const langBtn = document.getElementById('lang');
  langBtn.hidden = !MULTILANG;
  langBtn.innerHTML = LANGS.map(k => `<span data-lang="${k}" class="${lang === k ? 'on' : ''}">${k.toUpperCase()}</span>`).join('');
  document.getElementById('footer').innerHTML = `
    <div class="footer-inner">
      <div class="footer-brand"><span class="glitch" data-text="FORGED SMP">FORGED SMP</span><p class="muted small">${u('tagline')}</p></div>
      <nav class="footer-nav" aria-label="Footer">${NAV.map(p => `<a href="#/${p === 'home' ? '' : p}">${u(p)}</a>`).join('')}</nav>
      <div class="footer-meta">
        <a class="btn btn-ghost btn-sm" translate="no" href="${SITE.discord}" target="_blank" rel="noopener">${discordIcon()} Discord</a>
        <p class="muted small">${u('updated')}: ${fmtDate(SITE.updated)}</p>
        <p class="muted tiny">${u('notMojang')}</p>
      </div>
    </div>`;
}

// The long pages get a row of chips under their title that jump to each section (rules and PvP build their own).
const AUTO_JUMP = ['gems', 'rift', 'forge', 'items'];
function autoJump(page) {
  if (!AUTO_JUMP.includes(page)) return;
  const blocks = [...document.querySelectorAll('.page > section.block')].filter(b => b.querySelector(':scope > h2'));
  if (blocks.length < 3) return;
  const items = blocks.map((b, i) => {
    if (!b.id) b.id = `s-${i + 1}`;
    return [b.id, esc(b.querySelector(':scope > h2').textContent.replace('//', '').trim())];
  });
  (document.querySelector('.page > .find') || document.querySelector('.page-head'))?.insertAdjacentHTML('afterend', jumpNav(items, page));
}
function route() {
  closeInspect(); closeTear(); closeAsk();
  cleanupFns.forEach(f => f()); cleanupFns = [];
  const [, raw = '', anchor] = (location.hash || '#/').match(/^#\/?([^#/]*)(?:\/(.*))?/) || [];
  const name = raw === 'weapons' ? 'gems' : raw; // the old weapons page is the gems page now
  const page = name === '' ? 'home' : PAGES[name] ? name : 'notfound';
  renderChrome(page);
  const app = document.getElementById('app');
  app.innerHTML = `<div class="page page-${page}">${PAGES[page]()}</div>`;
  document.title = page === 'home' ? `${SITE.name} — ${u('tagline')}` : `${u(page) || '404'} · ${SITE.name}`;
  autoJump(page);
  MOUNT[page]?.();
  bindCopy();
  document.querySelectorAll('.page-head h1.decode, .block h2.decode').forEach((h, i) => setTimeout(() => decode(h), i * 40));
  mountFx();
  if (anchor) document.getElementById(decodeURIComponent(anchor))?.scrollIntoView();
  else window.scrollTo(0, 0);
  closeMenu();
}

function bindCopy() {
  document.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); toast(u('copied')); }
    catch { toast(b.dataset.copy); }
  }));
}

function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg; el.classList.add('show');
  clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('show'), 1800);
}

const menuBtn = document.getElementById('menu-btn');
function closeMenu() { document.body.classList.remove('menu-open'); menuBtn.setAttribute('aria-expanded', 'false'); }
menuBtn.addEventListener('click', () => {
  const open = document.body.classList.toggle('menu-open');
  menuBtn.setAttribute('aria-expanded', String(open));
});

document.getElementById('lang').addEventListener('click', e => {
  // a click on one of the spans picks that language; a click elsewhere on the button (or the keyboard) cycles
  const pick = e.target.closest('[data-lang]')?.dataset.lang;
  const next = pick || LANGS[(LANGS.indexOf(lang) + 1) % LANGS.length];
  if (next === lang) return;
  lang = next;
  try { localStorage.setItem('forged-lang', lang); } catch { /* ignore */ }
  const y = window.scrollY;
  route();
  window.scrollTo(0, y);
});

function discordIcon() {
  return `<svg class="i-discord" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.3 4.4A19.8 19.8 0 0 0 15.4 3l-.6 1.3a18.3 18.3 0 0 0-5.6 0L8.6 3a19.7 19.7 0 0 0-4.9 1.5C.6 9.1-.3 13.6.1 18.1a19.9 19.9 0 0 0 6 3l1.3-2.1a12.9 12.9 0 0 1-2-1l.5-.4a14.2 14.2 0 0 0 12.2 0l.5.4c-.6.4-1.3.7-2 1l1.3 2.1a19.8 19.8 0 0 0 6-3c.5-5.2-.8-9.7-3.6-13.7ZM8 15.4c-1.2 0-2.2-1.1-2.2-2.4S6.8 10.6 8 10.6s2.2 1.1 2.2 2.4-1 2.4-2.2 2.4Zm8 0c-1.2 0-2.2-1.1-2.2-2.4s1-2.4 2.2-2.4 2.2 1.1 2.2 2.4-1 2.4-2.2 2.4Z"/></svg>`;
}

// ── The item viewer: every textured item and gem can be picked up and looked at ──────────────
// Hover: the icon tilts toward the cursor. Click (or Enter): it opens big, spinning like a dropped
// item, with sparks in its own colour; click it again for more.
const itemIcon = (emoji, name) => TEX[texName(name)]
  ? `<div class="item-icon has-tex" data-inspect="item" role="button" tabindex="0" aria-label="${esc(name)}">${ico(emoji, name, 48)}</div>`
  : `<div class="item-icon" aria-hidden="true">${emoji}</div>`;
const ITEM_COLOR = [[/^Riftborn/, '#b56cff'], [/^Starsteel/, '#8fd8ff'], [/Gem Shard|Gem Cluster/, '#ff5fa2'],
  [/Rift Core|Rift Key/, '#35f2e0'], [/^Alba/, '#ffd27a'], [/^Tramonto/, '#8a5cff'], [/Eclissi|Polvere|Stella Cadente/, '#c23cff'], [/Potion|Splash|Catalyst/, '#ff6fd0'], [/Phoenix/, '#ff7a1a']];
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const mixHex = (c, w, k) => '#' + hex(c).map((v, i) => Math.round(v + ((w ? 255 : 0) - v) * k).toString(16).padStart(2, '0')).join('');
const palOf = c => ['#ffffff', mixHex(c, 1, .55), c, c, mixHex(c, 0, .35)];

function inspectData(el) {
  const [kind, key] = el.dataset.inspect.split(':');
  if (kind === 'gem') {
    const g = GEMS.find(x => x.key === key), tier = GEM_TIER[g.tier];
    return {
      name: g.name, color: tier.color, art: s => gemImg(g, s),
      sub: `${gemTierBadge(g.tier)} · ${esc(t(g.theme))}`,
      body: `${list(g.gifts)}<p><kbd>F</kbd> ${esc(t(g.f))}</p>${g.sf ? `<p><kbd>⇧ + F</kbd> ${esc(t(g.sf))}</p>` : ''}${dmgList(g.key)}`,
    };
  }
  const card = el.closest('.card'), name = card.querySelector('h3').textContent, img = el.querySelector('img');
  const ps = card.querySelectorAll('p');
  return {
    name, glitch: card.classList.contains('is-glitch'),
    color: (ITEM_COLOR.find(([re]) => re.test(name)) || [, '#ffb04a'])[1],
    art: s => `<img class="mc-ico" src="${img.getAttribute('src')}" width="${s}" height="${s}" alt="" draggable="false">`,
    sub: '', body: (ps.length ? `<p>${ps[ps.length - 1].innerHTML}</p>` : '') + (weaponRow(name) ? weaponLine(weaponRow(name)) : ''),
  };
}

let inspectEl = null;
function closeInspect() {
  if (!inspectEl) return;
  const el = inspectEl; inspectEl = null;
  el.classList.add('out');
  setTimeout(() => el.remove(), 220);
  el._from?.focus({ preventScroll: true });
}
function openInspect(from) {
  closeInspect();
  const d = inspectData(from), big = matchMedia('(max-width: 560px)').matches ? 150 : 200;
  // a few copies stacked a pixel apart give the flat texture some thickness while it turns
  const layers = Array.from({ length: 7 }, (_, i) => `<div class="inspect-layer" style="--z:${i - 3}">${d.art(big)}</div>`).join('');
  const el = document.createElement('div');
  el.className = `inspect ${d.glitch ? 'is-glitch' : ''}`;
  el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', d.name);
  el.style.setProperty('--c', d.color);
  el.innerHTML = `
    <div class="inspect-rays" aria-hidden="true"></div>
    <button type="button" class="inspect-x" aria-label="${esc(t(L('Close', 'Chiudi', 'Закрыть')))}">✕</button>
    <div class="inspect-body">
      <button type="button" class="inspect-stage" aria-label="${esc(d.name)}">
        <div class="inspect-spin" style="--b:${big}px">${layers}</div>
        <div class="inspect-shadow" aria-hidden="true"></div>
      </button>
      <h2 class="inspect-name">${esc(d.name)}</h2>
      ${d.sub ? `<p class="inspect-sub">${d.sub}</p>` : ''}
      <div class="inspect-text">${d.body}</div>
      <p class="inspect-hint">${esc(t(L('Click the item · Esc to close', 'Clicca l\'oggetto · Esc per chiudere', 'Нажми на предмет · Esc — закрыть')))}</p>
    </div>`;
  el._from = from;
  document.body.appendChild(el);
  inspectEl = el;
  const stage = el.querySelector('.inspect-stage');
  const pop = n => {
    const r = stage.getBoundingClientRect();
    sparks(r.left + r.width / 2, r.top + r.height * .45, n, d.glitch ? { pal: 'corrupt', speed: 6, lift: 1.5 } : { colors: palOf(d.color), speed: 6, lift: 1.5, size: 2 });
  };
  requestAnimationFrame(() => { el.classList.add('in'); setTimeout(() => pop(46), 140); });
  stage.addEventListener('click', e => {
    e.stopPropagation();
    stage.classList.remove('punch'); void stage.offsetWidth; stage.classList.add('punch');
    pop(28);
  });
  el.querySelector('.inspect-x').addEventListener('click', closeInspect);
  el.addEventListener('click', e => { if (!e.target.closest('.inspect-stage, .inspect-text a')) closeInspect(); });
  stage.focus({ preventScroll: true });
}
document.addEventListener('click', e => {
  const el = e.target.closest('[data-inspect]');
  if (el) { e.preventDefault(); openInspect(el); }
});
addEventListener('keydown', e => {
  if (e.key === 'Escape') closeInspect();
  else if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('[data-inspect]')) { e.preventDefault(); openInspect(e.target); }
});
// the tilt toward the cursor
document.addEventListener('pointermove', e => {
  const el = e.target.closest?.('[data-inspect]');
  if (!el) return;
  const r = el.getBoundingClientRect();
  el.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - .5) * 30}deg`);
  el.style.setProperty('--rx', `${(.5 - (e.clientY - r.top) / r.height) * 30}deg`);
}, { passive: true });
document.addEventListener('pointerout', e => {
  const el = e.target.closest?.('[data-inspect]');
  if (el && !el.contains(e.relatedTarget)) { el.style.removeProperty('--rx'); el.style.removeProperty('--ry'); }
}, { passive: true });

addEventListener('hashchange', route);
route();
refreshLive();
setInterval(refreshLive, 120000);
initFx({ SEASON, SITE, t, esc, launchAt, stepHours });
initTears(t);
initSupreme();
// the journal, offered once to whoever hasn't seen it
setTimeout(() => { if (!/^#\/journal/.test(location.hash)) askJournal(t, esc); }, 1800);
