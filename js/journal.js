// The journal: the season, a day at a time, told while you scroll. Every chapter has a scene pinned behind its text, drawn in
// whole pixels on a small canvas, with the players in their own skins; the scene moves on with the text.
// Facts and chat lines come from the server's Chronicle and log. Chat stays in the language it was written in.
// The story is in the present tense on purpose: in Italian and Russian the past would need everybody's gender.
const L = (en, it, ru) => ({ en, it, ru });

const COLOR = {
  Shido93: '#ff5a52', ItsSt4rdust: '#c9a6ff', nantag: '#ff9a4a', keibongo: '#5fe08d', ukingl_isback: '#f7d04a', Aresbello10: '#7db4ff',
  TofuuqMC: '#f1e6cf', GoofyIsHere_: '#ff9ad2', Ffranci_: '#5fe0e0', DaveTheGex: '#d9a873', BatuDream: '#b7e06a', Mo0_0on: '#b9c4da',
  R3pl4yk: '#f08a63', Excavity: '#9fb2cc', LuckyFirstGold: '#ffe08a', shigan00: '#86e6c4', skubimurfi: '#e3b0f2',
  B_WordSpamming: '#8fd0ff', BestPabloYT: '#ffb38a', Fenrift: '#a6b8ff', '2bd7': '#c8d08a',
  Wyzz111: '#ff7fa8', fragganox: '#9cf29c', BQWN: '#d8c08a', Waffles_and_Dogs: '#e8b46a', MikyTiratore: '#6ad0a0',
  MMysticat: '#e87ae8', CrafterRa: '#f0b860', Pape_2244: '#40c8ff',
};

// A beat is one stop of the text. say: chat lines; at: the mace's clock, in seconds left.
// from, to, ticks: the line of the count, in the minutes the players' deaths and kills are given in.
const DAY1 = {
  id: 1, cover: 'cover', from: 0, to: 450, ticks: [[0, '16:30'], [150, '19:00'], [300, '21:30'], [450, '24:00']],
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
  countLead: L('From 16:30 to midnight. Shido93 is the only fighter who never died.', 'Dalle 16:30 a mezzanotte. Tra chi ha ucciso, solo Shido93 non è mai morto.', 'С 16:30 до полуночи. Из тех, кто убивал, без единой смерти только Shido93.'),
  end: L('Midnight. Four are still awake.', 'Mezzanotte. Quattro sono ancora svegli.', 'Полночь. Четверо ещё не спят.'),
  source: L('Taken from the server\'s own Chronicle. Chat lines are the players\' words; some lines between them are left out. Four deaths, three of TofuuqMC\'s and one of GoofyIsHere_\'s, came from the world border, most of them through a bug.', 'Tratto dal Chronicle del server. Le righe di chat sono parole dei giocatori; alcune in mezzo sono state tolte. Quattro morti, tre di TofuuqMC e una di GoofyIsHere_, sono del confine del mondo, quasi tutte per un bug.', 'По записям Chronicle самого сервера. Реплики — слова игроков, часть строк между ними опущена. Четыре смерти, три у TofuuqMC и одна у GoofyIsHere_, — от границы мира, и почти все из-за бага.'),
  askSub: L('The first day of Season 3, as it happened.', 'Il primo giorno della Stagione 3, com\'è andato davvero.', 'Первый день третьего сезона — как всё было.'),
};
const DAY2 = {
  id: 2, cover: 'cover2', from: 0, to: 780, ticks: [[0, '09:00'], [180, '12:00'], [360, '15:00'], [540, '18:00'], [780, '22:00']],
  title: L('Day two', 'Giorno due', 'День второй'),
  date: L('Season 3, Sunday 13 December 2026', 'Stagione 3, domenica 13 dicembre 2026', 'Сезон 3, воскресенье, 13 декабря 2026'),
  lead: L('Sixteen players. Twenty-three deaths. Three gems.', 'Sedici giocatori. Ventitré morti. Tre gemme.', 'Шестнадцать игроков. Двадцать три смерти. Три гема.'),
  askSub: L('Day two: three gems, and a fight that takes four totems.', 'Giorno due: tre gemme e uno scontro da quattro totem.', 'День второй: три гема и бой ценой в четыре тотема.'),
  chapters: [
    { id: 'late', time: '09:14', title: L('A day late', 'Un giorno dopo', 'На день позже'), beats: [
      { text: L('B_WordSpamming steps into the world for the first time, one day after everybody else.',
                'B_WordSpamming entra nel mondo per la prima volta, un giorno dopo tutti gli altri.',
                'B_WordSpamming впервые заходит в этот мир, на день позже остальных.'),
        say: [['B_WordSpamming', 'I couldnt participate on the 1st day'], ['B_WordSpamming', 'bcuz it was my bday']] },
      { text: L('nantag says where to read what happened. Four minutes later there\'s a verdict.',
                'nantag spiega dove leggere com\'è andata. Quattro minuti dopo arriva il verdetto.',
                'nantag подсказывает, где прочитать о первом дне. Через четыре минуты готов вердикт.'),
        say: [['nantag', 'its on the site'], ['B_WordSpamming', 'stardust and shido are tuff']] },
      { text: L('At 10:30 the gem vaults open. Every vault holds one gem, and there is only one of each in the whole world.',
                'Alle 10:30 aprono i caveau delle gemme. Ognuno custodisce una gemma, e di ogni gemma ce n\'è una sola in tutto il mondo.',
                'В 10:30 открываются хранилища гемов. В каждом лежит один гем, и каждый из них единственный на весь мир.') },
    ] },
    { id: 'hoard', time: '11:00', title: L('Seventy-five seconds', 'Settantacinque secondi', 'Семьдесят пять секунд'), beats: [
      { text: L('nantag and keibongo open the first vault of the season: The Gilded Hoard. A light goes up over the breach, and anyone may follow them in.',
                'nantag e keibongo aprono il primo caveau della stagione: The Gilded Hoard. Sopra la breccia si alza una luce, e chiunque può seguirli dentro.',
                'nantag и keibongo открывают первое хранилище сезона: The Gilded Hoard. Над проломом поднимается свет, и войти следом может кто угодно.') },
      { text: L('Four guards: two for keibongo, two for nantag. The last one leaves nantag with three hearts.',
                'Quattro guardie: due per keibongo, due per nantag. L\'ultima lascia a nantag tre cuori.',
                'Четыре стража: двое на счету keibongo, двое на счету nantag. После последнего у nantag остаётся три сердца.') },
      { text: L('11:06:42. Aurum, the Gilded Hoarder, appears and calls its keepers. Seventy-five seconds later keibongo strikes the last blow.',
                '11:06:42. Compare Aurum, l\'Avaro Dorato, e chiama i suoi custodi. Settantacinque secondi dopo keibongo dà il colpo finale.',
                '11:06:42. Появляется Aurum, Золочёный Скряга, и зовёт своих хранителей. Через семьдесят пять секунд keibongo наносит последний удар.') },
      { text: L('11:09. nantag takes the Fortune Gem, the first gem anyone has claimed this season.',
                '11:09. nantag prende la Fortune Gem, la prima gemma conquistata in questa stagione.',
                '11:09. nantag забирает Fortune Gem: это первый добытый гем сезона.') },
    ] },
    { id: 'deep', time: '11:12', title: L('One hit away', 'A un colpo dalla fine', 'В одном ударе'), beats: [
      { text: L('Three minutes later Shido93 and ItsSt4rdust open the second vault, The Listening Deep. Whatever lives down there hears everything that moves.',
                'Tre minuti dopo Shido93 e ItsSt4rdust aprono il secondo caveau, The Listening Deep. Quello che vive là sotto sente tutto ciò che si muove.',
                'Через три минуты Shido93 и ItsSt4rdust открывают второе хранилище, The Listening Deep. Тот, кто живёт внизу, слышит каждое движение.') },
      { text: L('Four guards stand in the way. Shido93 kills all of them.',
                'Quattro guardie sbarrano la strada. Shido93 le uccide tutte.',
                'Путь преграждают четыре стража. Shido93 убивает всех.') },
      { text: L('11:29. ItsSt4rdust falls in the room of Hollowmaw, the Listener. The fight goes on.',
                '11:29. ItsSt4rdust cade nella sala di Hollowmaw, l\'Ascoltatore. Lo scontro continua.',
                '11:29. ItsSt4rdust погибает в зале, где ждёт Hollowmaw, Слушатель. Бой продолжается.') },
      { text: L('11:30:00. The server restarts.', '11:30:00. Il server si riavvia.', '11:30:00. Сервер перезагружается.'),
        say: [['ItsSt4rdust', 'the server restart took us out of the rift'], ['Shido93', 'and the boss was one shot']] },
      { text: L('The vault opens for them again, and Hollowmaw starts from full health. It lasts three minutes, to the second. An arrow from ItsSt4rdust ends it, from twenty blocks away.',
                'Il caveau si riapre per loro, e Hollowmaw riparte con tutta la vita. Dura tre minuti esatti. La chiude una freccia di ItsSt4rdust, da venti blocchi.',
                'Хранилище открывается для них снова, и у Hollowmaw опять полное здоровье. Бой длится ровно три минуты. Всё решает стрела ItsSt4rdust с двадцати блоков.') },
      { text: L('11:38. The Echo Gem goes to ItsSt4rdust.', '11:38. La Echo Gem va a ItsSt4rdust.', '11:38. Echo Gem достаётся ItsSt4rdust.') },
    ] },
    { id: 'heads', time: '17:23', title: L('Collecting heads', 'Collezione di teste', 'Коллекция голов'), beats: [
      { text: L('BestPabloYT joins, and has a teammate in under two minutes.',
                'Arriva BestPabloYT, e in meno di due minuti ha già qualcuno in squadra.',
                'Заходит BestPabloYT, и меньше чем через две минуты напарник уже найден.'),
        say: [['BestPabloYT', 'i lowk need a teammate'], ['BestPabloYT', 'i have nothing'], ['skubimurfi', 'we can be teammates']] },
      { text: L('17:35. Shido93 comes down out of the sky with the mace. It has a name now: Fallen Angel.',
                '17:35. Shido93 piomba dal cielo con la mazza. Adesso ha un nome: Fallen Angel.',
                '17:35. Shido93 обрушивается с неба с булавой. Теперь у неё есть имя: Fallen Angel.'),
        say: [['BestPabloYT', 'yo bro lowk ur evil'], ['Shido93', 'sorry i need the heads'], ['BestPabloYT', 'can i have one']] },
      { text: L('Four minutes later, three more kills go to Shido93 in sixty-two seconds: LuckyFirstGold, TofuuqMC, and LuckyFirstGold again.',
                'Quattro minuti dopo, altre tre uccisioni per Shido93 in sessantadue secondi: LuckyFirstGold, TofuuqMC e di nuovo LuckyFirstGold.',
                'Ещё через четыре минуты у Shido93 три новых убийства за шестьдесят две секунды: LuckyFirstGold, TofuuqMC и снова LuckyFirstGold.') },
    ] },
    { id: 'ember', time: '18:36', title: L('How to get a gem', 'Come si ottiene una gemma', 'Как достать гем'), beats: [
      { text: L('shigan00 has a question.', 'shigan00 ha una domanda.', 'У shigan00 есть вопрос.'),
        say: [['shigan00', 'btw how can i get gems?'], ['ItsSt4rdust', 'with a rift'], ['shigan00', 'mh']] },
      { text: L('First come two creepers, five minutes apart. shigan00 survives neither.',
                'Prima arrivano due creeper, a cinque minuti l\'uno dall\'altro. shigan00 non sopravvive a nessuno dei due.',
                'Сначала приходят два крипера с разницей в пять минут. Ни одной встречи shigan00 не переживает.') },
      { text: L('19:04. The third vault opens, The Ember Forge, and ItsSt4rdust and shigan00 are both inside. ItsSt4rdust kills the four guards in two minutes and seventeen seconds.',
                '19:04. Si apre il terzo caveau, The Ember Forge, e dentro ci sono sia ItsSt4rdust sia shigan00. ItsSt4rdust uccide le quattro guardie in due minuti e diciassette secondi.',
                '19:04. Открывается третье хранилище, The Ember Forge, и внутри оба: ItsSt4rdust и shigan00. ItsSt4rdust убивает четырёх стражей за две минуты и семнадцать секунд.') },
      { text: L('Then comes Pyrrhos, the Living Forge. ItsSt4rdust brings it down with a spear.',
                'Poi tocca a Pyrrhos, la Forgia Vivente. ItsSt4rdust l\'abbatte con una lancia.',
                'Потом очередь Pyrrhos, Живой Кузницы. ItsSt4rdust добивает её копьём.') },
      { text: L('And then ItsSt4rdust doesn\'t take the gem. shigan00 does: the Magma Gem, fifty minutes after the question.',
                'E poi la gemma non la prende ItsSt4rdust. La prende shigan00: è la Magma Gem, cinquanta minuti dopo la domanda.',
                'Но гем забирает не ItsSt4rdust, а shigan00. Это Magma Gem, через пятьдесят минут после вопроса.') },
    ] },
    { id: 'fight', time: '19:50', title: L('Four totems', 'Quattro totem', 'Четыре тотема'), beats: [
      { text: L('An hour earlier, ItsSt4rdust offers keibongo a duel. The prize is the Fortune Gem.',
                'Un\'ora prima, ItsSt4rdust propone un duello a keibongo. In palio c\'è la Fortune Gem.',
                'Часом раньше ItsSt4rdust предлагает keibongo дуэль. На кону Fortune Gem.'),
        say: [['keibongo', 'hmmm whats the catch?'], ['ItsSt4rdust', 'no catch'], ['keibongo', 'hmmmm'], ['ItsSt4rdust', 'I want the lucky gem'], ['keibongo', 'idk']] },
      { text: L('That duel never appears in the record. What comes is Shido93, for the same gem. At 19:50:49 a blow that should kill keibongo breaks a totem of undying instead.',
                'Di quel duello non c\'è traccia. Chi arriva è Shido93, per la stessa gemma. Alle 19:50:49 un colpo che dovrebbe uccidere keibongo spezza invece un totem dell\'immortalità.',
                'Следов той дуэли в записях нет. Зато появляется Shido93, и за тем же гемом. В 19:50:49 удар, который должен убить keibongo, разбивает тотем бессмертия.') },
      { text: L('Four minutes later they are fighting somewhere else, underground. Two more totems go, two seconds apart.',
                'Quattro minuti dopo si combatte altrove, sottoterra. Se ne vanno altri due totem, a due secondi l\'uno dall\'altro.',
                'Через четыре минуты бой идёт уже в другом месте, под землёй. Ещё два тотема, один за другим, за две секунды.') },
      { text: L('19:56:42. The fourth.', '19:56:42. Il quarto.', '19:56:42. Четвёртый.') },
      { text: L('19:57:18. There is no fifth. Shido93 has six hearts left, and the Fortune Gem. The server announces the death without naming the killer: keibongo was slain by ???',
                '19:57:18. Un quinto non c\'è. A Shido93 restano sei cuori, e la Fortune Gem. Il server annuncia la morte senza dire chi è stato: keibongo was slain by ???',
                '19:57:18. Пятого нет. У Shido93 остаётся шесть сердец и Fortune Gem. Сервер сообщает о смерти, не называя убийцу: keibongo was slain by ???'),
        say: [['keibongo', 'gg'], ['Shido93', 'gg']] },
      { text: L('In the quiet that follows, somebody remembers the afternoon.',
                'Nel silenzio che segue, qualcuno si ricorda del pomeriggio.',
                'В наступившей тишине кое-кто вспоминает о том, что было днём.'),
        say: [['TofuuqMC', 'Shido can i get my head back']] },
      { text: L('20:07:07. The mace comes down on nantag. One last totem breaks, and nantag is still standing.',
                '20:07:07. La mazza cade su nantag. Si spezza un ultimo totem, e nantag è ancora in piedi.',
                '20:07:07. Булава обрушивается на nantag. Разбивается последний тотем, и nantag всё ещё на ногах.') },
    ] },
  ],
  // name, hours online from 09:00 to 22:00, deaths and kills of other players (minutes since 09:00)
  players: [
    ['Shido93', 6.5, [], [515.8, 519.9, 520.1, 520.9, 657.3]], ['keibongo', 6.2, [657.3], [641.7]], ['GoofyIsHere_', 1.9, [], [416.3]],
    ['ItsSt4rdust', 9.6, [149.1], []], ['nantag', 6.3, [], []], ['shigan00', 1.8, [589.1, 594.3], []], ['Excavity', 9.7, [], []],
    ['LuckyFirstGold', 7.1, [308.2, 314, 519.9, 520.9], []], ['TofuuqMC', 6.5, [416.3, 520.1], []], ['B_WordSpamming', 5.3, [143.9, 149.6], []],
    ['skubimurfi', 4.1, [367.3, 370.7, 374.1, 390.2, 417, 462.3], []], ['DaveTheGex', 2, [], []], ['Aresbello10', 1.5, [], []],
    ['Fenrift', .6, [641.7], []], ['2bd7', .6, [607.9], []], ['BestPabloYT', .3, [503.2, 515.8, 519.9], []],
  ],
  countLead: L('From 09:00 to 22:00. Five of the seven kills are Shido93\'s, with no deaths yet this season.', 'Dalle 09:00 alle 22:00. Cinque delle sette uccisioni sono di Shido93, che in questa stagione non ha ancora nemmeno una morte.', 'С 09:00 до 22:00. Пять из семи убийств на счету Shido93, и за весь сезон там пока ни одной смерти.'),
  end: L('Ten in the evening. Four are still playing.', 'Le dieci di sera. Quattro stanno ancora giocando.', 'Десять вечера. Четверо всё ещё играют.'),
  source: L('Taken from the server\'s own Chronicle and log, up to 22:00. Chat lines are the players\' words; some lines between them are left out. Kills of vault guards and bosses aren\'t counted.', 'Tratto dal Chronicle e dal log del server, fino alle 22:00. Le righe di chat sono parole dei giocatori; alcune in mezzo sono state tolte. Le guardie e i boss dei caveau non sono nel conto.', 'По записям Chronicle и логу самого сервера, до 22:00. Реплики — слова игроков, часть строк между ними опущена. Стражи и боссы хранилищ не учитываются.'),
};
const DAY3 = {
  id: 3, cover: 'cover3', from: 0, to: 1440, ticks: [[0, '00:00'], [360, '06:00'], [720, '12:00'], [1080, '18:00'], [1440, '24:00']],
  title: L('Day three', 'Giorno tre', 'День третий'),
  date: L('Season 3, Monday 14 December 2026', 'Stagione 3, lunedì 14 dicembre 2026', 'Сезон 3, понедельник, 14 декабря 2026'),
  lead: L('A quiet Monday. Sixteen deaths, and seven of them are Wyzz111\'s.', 'Un lunedì tranquillo. Sedici morti, e sette sono di Wyzz111.', 'Тихий понедельник. Шестнадцать смертей, и семь из них — у Wyzz111.'),
  askSub: L('Day three: a quiet Monday, a dripleaf nobody sells, and a prison.', 'Giorno tre: un lunedì tranquillo, una foglia gocciolante che nessuno vende e una prigione.', 'День третий: тихий понедельник, большой капельный лист, который никто не продаёт, и тюрьма.'),
  chapters: [
    { id: 'friends', time: '00:05', title: L('We\'re all friends', 'Siamo tutti amici', 'Мы же все друзья'), beats: [
      { text: L('Just past midnight. skubimurfi, on the second day on the server, builds ItsSt4rdust a nether portal near spawn, and decorates it.',
                'Mezzanotte passata. skubimurfi, al secondo giorno sul server, costruisce a ItsSt4rdust un portale per il Nether vicino allo spawn, e lo decora.',
                'Только что перевалило за полночь. skubimurfi, второй день на сервере, строит для ItsSt4rdust портал в Незер у спавна и украшает его.'),
        say: [['skubimurfi', 'wtf was that yellow beam'], ['ItsSt4rdust', 'my gem'], ['skubimurfi', 'oh i dont know anything about these mods'], ['ItsSt4rdust', 'its not mod its plugins']] },
      { text: L('ItsSt4rdust asks what skubimurfi will do against powers they know nothing about.',
                'ItsSt4rdust chiede cosa farà skubimurfi contro poteri che non conosce.',
                'ItsSt4rdust спрашивает, что skubimurfi будет делать против сил, о которых ничего не знает.'),
        say: [['skubimurfi', 'im used to vanilla'], ['ItsSt4rdust', 'I know but what will u do if I try to kill u and u dont know what I\'m using and how to counter'], ['skubimurfi', 'but you won\'t right'], ['skubimurfi', 'we;re all friends'], ['skubimurfi', '(im delusional)'], ['ItsSt4rdust', 'yeah yeah I wont kill u']] },
      { text: L('Two Starsteel ingots for skubimurfi\'s boots: a fall from five blocks won\'t hurt any more. Then skubimurfi goes through the new portal, on a college dorm\'s wifi.',
                'Due lingotti di Starsteel per gli stivali di skubimurfi: una caduta da cinque blocchi non fa più male. Poi skubimurfi attraversa il portale nuovo, con il wifi di uno studentato.',
                'Два слитка Starsteel для ботинок skubimurfi: падение с пяти блоков больше не страшно. Потом skubimurfi проходит через новый портал — на вайфае студенческой общаги.'),
        say: [['skubimurfi', 'if i die it\'s because of lag'], ['ItsSt4rdust', 'dont die pls'], ['skubimurfi', 'there are like 4929 blazes in here']] },
      { text: L('The wifi drops skubimurfi at 00:30, and again at 00:36. At 00:37 a blaze\'s fireball does the rest, and thirty-six levels go with it.',
                'Il wifi butta fuori skubimurfi alle 00:30, e di nuovo alle 00:36. Alle 00:37 la palla di fuoco di un blaze fa il resto, e trentasei livelli se ne vanno con lei.',
                'Вайфай выкидывает skubimurfi в 00:30 и ещё раз в 00:36. В 00:37 огненный шар ифрита довершает дело, и с ним уходят тридцать шесть уровней.'),
        say: [['skubimurfi', 'my college really wants me to study instead of playing'], ['skubimurfi', 'freaking dorm wifi']] },
      { text: L('ItsSt4rdust goes back for the things with skubimurfi, then adds a combat potion, blaze rods and an enchanted golden apple.',
                'ItsSt4rdust torna con skubimurfi a recuperare la roba, poi aggiunge una pozione da combattimento, delle verghe di blaze e una mela d\'oro incantata.',
                'ItsSt4rdust возвращается со skubimurfi за вещами, а сверху дарит боевое зелье, огненные стержни и зачарованное золотое яблоко.'),
        say: [['skubimurfi', 'my hero'], ['ItsSt4rdust', 'dont die you all']] },
    ] },
    { id: 'team', time: '13:44', title: L('Looking for a team', 'In cerca di una squadra', 'В поисках команды'), beats: [
      { text: L('B_WordSpamming has been coming and going since three in the morning, with nobody else online. At 13:44 there is finally someone to ask.',
                'B_WordSpamming va e viene dalle tre di notte, senza nessun altro online. Alle 13:44 finalmente c\'è qualcuno a cui chiedere.',
                'B_WordSpamming то заходит, то выходит с трёх часов ночи, и больше никого в сети. В 13:44 наконец есть кого спросить.'),
        say: [['B_WordSpamming', 'do you have a team'], ['Excavity', 'nah, solo atm'], ['B_WordSpamming', 'wanna team up?'], ['Excavity', 'depends'], ['Excavity', 'are u chill and what do u do?'], ['B_WordSpamming', 'Im chill to anyone I trust and I do traps and pvp']] },
      { text: L('They compare gear, and it\'s about the same: maxed diamond armour and a stack and a half of golden apples. Then they compare friends.',
                'Confrontano l\'equipaggiamento, ed è più o meno lo stesso: armatura di diamante al massimo e una pila e mezza di mele d\'oro. Poi confrontano gli amici.',
                'Сравнивают снаряжение — почти одно и то же: прокачанная алмазная броня и полтора стака золотых яблок. Потом сравнивают друзей.'),
        say: [['B_WordSpamming', 'I also have decent connections with some of the better players in the server'], ['Excavity', 'like who?'], ['B_WordSpamming', 'stardust and shido'], ['Excavity', 'not on the best terms with star and shido tbh'], ['Excavity', 'jumped me day 1'], ['Excavity', 'escaped tho']] },
      { text: L('One last thing: B_WordSpamming plays on two hundred milliseconds of ping.',
                'Un\'ultima cosa: B_WordSpamming gioca con duecento millisecondi di ping.',
                'И последнее: у B_WordSpamming пинг двести миллисекунд.'),
        say: [['Excavity', 'that isnt horrid'], ['B_WordSpamming', 'wanna svc group?'], ['Excavity', 'sure, gimme 1 sec to connect mic']] },
    ] },
    { id: 'dripleaf', time: '16:24', title: L('Sixty-four netherite', 'Sessantaquattro netherite', 'Шестьдесят четыре незерита'), beats: [
      { text: L('The afternoon brings people back. BQWN hasn\'t played here since the first season; Wyzz111 turns up a few minutes later.',
                'Il pomeriggio riporta gente. BQWN non gioca qui dalla prima stagione; Wyzz111 arriva pochi minuti dopo.',
                'Днём народ возвращается. BQWN не играет здесь с первого сезона; через несколько минут появляется Wyzz111.'),
        say: [['BQWN', 'omg its lowk been so long'], ['ItsSt4rdust', 'Yeah, have u kept up with the updates'], ['BQWN', 'kinda but not much']] },
      { text: L('16:40. ItsSt4rdust needs a big dripleaf.', '16:40. A ItsSt4rdust serve una foglia gocciolante grande.', '16:40. ItsSt4rdust нужен большой капельный лист.'),
        say: [['ItsSt4rdust', 'yo guys does anybody have big dripleaf?'], ['Wyzz111', 'ye i do'], ['Wyzz111', 'selling it for 64 netherite'], ['ItsSt4rdust', '4 netherite'], ['Wyzz111', 'LOL']] },
      { text: L('Asked where, Wyzz111 is "nowhere". The offer goes up.', 'Alla domanda «dove?», Wyzz111 è «da nessuna parte». L\'offerta sale.', 'На вопрос «где?» Wyzz111 отвечает: «нигде». Цена растёт.'),
        say: [['ItsSt4rdust', 'bro?'], ['ItsSt4rdust', 'I CAN RAISE PRICE TO 8 PLSSSS'], ['ItsSt4rdust', 'BROOOO']] },
      { text: L('Five minutes later, to everybody else:', 'Cinque minuti dopo, a tutti gli altri:', 'Через пять минут, всем остальным:'),
        say: [['Wyzz111', 'guys i think i left him on read XD']] },
    ] },
    { id: 'prison', time: '17:04', title: L('A prison for Wyzz', 'Una prigione per Wyzz', 'Тюрьма для Wyzz'), beats: [
      { text: L('17:04. GoofyIsHere_ kills Wyzz111 eighteen blocks underground, almost three thousand blocks from spawn. ItsSt4rdust remembers the dripleaf.',
                '17:04. GoofyIsHere_ uccide Wyzz111 diciotto blocchi sottoterra, a quasi tremila blocchi dallo spawn. ItsSt4rdust si ricorda della foglia.',
                '17:04. GoofyIsHere_ убивает Wyzz111 в восемнадцати блоках под землёй, почти в трёх тысячах блоков от спавна. ItsSt4rdust вспоминает про лист.'),
        say: [['ItsSt4rdust', 'this is what u get for not giving me the big drip leafe'], ['Wyzz111', 'it was good business']] },
      { text: L('Meanwhile Excavity loses two fights in eleven minutes: to Shido93 in the nether, then to ItsSt4rdust near spawn.',
                'Intanto Excavity perde due scontri in undici minuti: con Shido93 nel Nether, poi con ItsSt4rdust vicino allo spawn.',
                'Тем временем Excavity проигрывает два боя за одиннадцать минут: Shido93 в Незере, потом ItsSt4rdust у спавна.'),
        say: [['Excavity', 'tabbed out, gg']] },
      { text: L('17:28. 17:29. 17:55, nine seconds after Wyzz111 logs back in. GoofyIsHere_ every time, and every time in the same few blocks.',
                '17:28. 17:29. 17:55, nove secondi dopo che Wyzz111 rientra. Sempre GoofyIsHere_, e sempre negli stessi pochi blocchi.',
                '17:28. 17:29. 17:55 — через девять секунд после того, как Wyzz111 снова заходит. Каждый раз GoofyIsHere_, и каждый раз на тех же нескольких блоках.'),
        say: [['GoofyIsHere_', 'srry']] },
      { text: L('18:14. ItsSt4rdust comes down to the same spot and ends GoofyIsHere_\'s streak of five.',
                '18:14. ItsSt4rdust scende nello stesso punto e chiude la serie di cinque di GoofyIsHere_.',
                '18:14. ItsSt4rdust спускается туда же и обрывает серию GoofyIsHere_ из пяти убийств.'),
        say: [['ItsSt4rdust', 'I\'ll put all of your stuff in chests']] },
      { text: L('Wyzz111 tells the others what it was like.', 'Wyzz111 racconta agli altri com\'è andata.', 'Wyzz111 рассказывает остальным, как всё было.'),
        say: [['Wyzz111', 'no he held me captive lmao'], ['Wyzz111', 'ye but he spam killed me']] },
      { text: L('18:25. A skeleton at spawn, then TofuuqMC twice in ten seconds, back in the same few blocks. Three seconds later Wyzz111 logs out for the day: seven deaths in under fifty minutes online.',
                '18:25. Uno scheletro allo spawn, poi TofuuqMC due volte in dieci secondi, di nuovo negli stessi pochi blocchi. Tre secondi dopo Wyzz111 esce per oggi: sette morti in meno di cinquanta minuti online.',
                '18:25. Скелет у спавна, потом дважды за десять секунд TofuuqMC — снова на тех же блоках. Через три секунды Wyzz111 выходит до конца дня: семь смертей меньше чем за пятьдесят минут в игре.') },
      { text: L('At 19:18 GoofyIsHere_ explains.', 'Alle 19:18 GoofyIsHere_ spiega.', 'В 19:18 GoofyIsHere_ объясняет.'),
        say: [['GoofyIsHere_', 'we made our base into a prison for wyzz'], ['ItsSt4rdust', 'poor guy'], ['GoofyIsHere_', 'it was deserved'], ['TofuuqMC', 'bro he leaked our base']] },
    ] },
    { id: 'first', time: '20:46', title: L('First evening', 'La prima sera', 'Первый вечер'), beats: [
      { text: L('20:46. fragganox joins for the first time and suffocates in a wall thirteen seconds later.',
                '20:46. fragganox entra per la prima volta e soffoca in un muro tredici secondi dopo.',
                '20:46. fragganox впервые заходит на сервер и через тринадцать секунд задыхается в стене.'),
        say: [['ItsSt4rdust', 'what'], ['fragganox', 'yo theres no naked killing right'], ['fragganox', 'u cant kill naked players'], ['ItsSt4rdust', 'yes u cant'], ['fragganox', 'thank god'], ['ItsSt4rdust', 'unless u have a sword in your hand']] },
      { text: L('ItsSt4rdust hands out spare gear at spawn.', 'ItsSt4rdust distribuisce equipaggiamento di scorta allo spawn.', 'ItsSt4rdust раздаёт запасное снаряжение у спавна.'),
        say: [['fragganox', 'ur not ganna kill me right'], ['ItsSt4rdust', 'well'], ['ItsSt4rdust', 'aAHAHAHAHAH JK'], ['fragganox', 'i was about to run']] },
      { text: L('21:03. A creeper. Four minutes later:', '21:03. Un creeper. Quattro minuti dopo:', '21:03. Крипер. Через четыре минуты:'),
        say: [['fragganox', 'got my stuff back']] },
      { text: L('Then the question every newcomer asks sooner or later.', 'Poi la domanda che prima o poi fa ogni nuovo arrivato.', 'Потом вопрос, который рано или поздно задаёт каждый новичок.'),
        say: [['fragganox', 'who has the mace'], ['ItsSt4rdust', 'shido9'], ['fragganox', 'oh no']] },
      { text: L('And the best advice of the day.', 'E il miglior consiglio della giornata.', 'И лучший совет дня.'),
        say: [['fragganox', 'i dont know how to build one efficient'], ['ItsSt4rdust', 'just build something that makes u laugh even if not efficient']] },
    ] },
  ],
  // name, hours online, deaths and kills of other players (minutes since midnight)
  players: [
    ['GoofyIsHere_', 2.6, [1094.5], [1024.3, 1048.2, 1049.3, 1075.2]], ['ItsSt4rdust', 9.9, [], [1043.7, 1094.5]], ['Shido93', 1.1, [], [1032.7, 1072.3]],
    ['TofuuqMC', 3.4, [1072.3], [1105.2, 1105.3]], ['Wyzz111', .8, [1024.3, 1048.2, 1049.3, 1075.2, 1104.8, 1105.2, 1105.3], []],
    ['Excavity', 8.8, [1032.7, 1043.7], []], ['fragganox', 2.7, [1246.8, 1263.5], []], ['LuckyFirstGold', 2.1, [1073], []],
    ['skubimurfi', 1, [37.7], []], ['BatuDream', .5, [976.2], []], ['B_WordSpamming', 3, [], []], ['DaveTheGex', 1.6, [], []],
    ['keibongo', 1.4, [], []], ['shigan00', .2, [], []], ['BQWN', .1, [], []],
  ],
  countLead: L('The whole day. Wyzz111 dies seven times between 17:04 and 18:25; nobody else dies more than twice.', 'Tutta la giornata. Wyzz111 muore sette volte tra le 17:04 e le 18:25; nessun altro muore più di due volte.', 'Весь день. Wyzz111 погибает семь раз с 17:04 до 18:25; больше никто не умирает чаще двух раз.'),
  end: L('Midnight. Three are still on.', 'Mezzanotte. Tre sono ancora online.', 'Полночь. Трое всё ещё в игре.'),
  source: L('Taken from the server\'s own Chronicle and log, for the whole day. Chat lines are the players\' words; some lines between them are left out. Staff and their tests are left out of the story and the count.', 'Tratto dal Chronicle e dal log del server, per tutta la giornata. Le righe di chat sono parole dei giocatori; alcune in mezzo sono state tolte. Lo staff e i suoi test sono fuori dal racconto e dal conto.', 'По записям Chronicle и логу самого сервера, за весь день. Реплики — слова игроков, часть строк между ними опущена. Администрация и её тесты не входят ни в рассказ, ни в итог.'),
};
const DAY4 = {
  id: 4, cover: 'cover4', from: 0, to: 1440, ticks: [[0, '00:00'], [360, '06:00'], [720, '12:00'], [1080, '18:00'], [1440, '24:00']],
  title: L('Day four', 'Giorno quattro', 'День четвёртый'),
  date: L('Season 3, Tuesday 15 December 2026', 'Stagione 3, martedì 15 dicembre 2026', 'Сезон 3, вторник, 15 декабря 2026'),
  lead: L('All day, not one player kills another. Two newcomers, a bounty, a Gauntlet, and at half past ten, the Forge.', 'Per tutto il giorno nessun giocatore ne uccide un altro. Due nuovi arrivati, una taglia, un Gauntlet e, alle dieci e mezza, la Forgia.', 'За весь день ни один игрок не убивает другого. Двое новичков, награда за голову, Gauntlet и в половине одиннадцатого — Кузница.'),
  askSub: L('Day four: two newcomers, a bounty on ItsSt4rdust, a Gauntlet, and the Forge.', 'Giorno quattro: due nuovi arrivati, una taglia su ItsSt4rdust, un Gauntlet e la Forgia.', 'День четвёртый: двое новичков, награда за голову ItsSt4rdust, Gauntlet и Кузница.'),
  chapters: [
    { id: 'honey', time: '00:22', title: L('Bees are slow', 'Le api sono lente', 'Пчёлы медленные'), beats: [
      { text: L('Twenty past midnight. ItsSt4rdust needs honey: one block, to start.',
                'Mezzanotte e venti. A ItsSt4rdust serve del miele: un blocco, per cominciare.',
                'Двадцать минут первого. ItsSt4rdust нужен мёд: один блок, для начала.'),
        say: [['ItsSt4rdust', 'do u have some honey?'], ['ItsSt4rdust', 'I just need 1 to start'], ['Excavity', 'sorry was afk real quick'], ['Excavity', 'if u give me like 10 ish minutes ill prob have the full 16']] },
      { text: L('A normal piston too, please. ItsSt4rdust wants to go to sleep soon; Excavity is waiting on the bees.',
                'Anche un pistone normale, per favore. ItsSt4rdust vuole andare a dormire presto; Excavity aspetta le api.',
                'И ещё обычный поршень, пожалуйста. ItsSt4rdust скоро хочет спать; Excavity ждёт пчёл.'),
        say: [['ItsSt4rdust', 'how much time do u need cs I plan to go to sleep in a bit'], ['Excavity', 'I need 2 more honey and im done'], ['Excavity', 'bees are fking slow'], ['ItsSt4rdust', 'I know']] },
      { text: L('00:44. Ready, at spawn. Sixteen minutes later they say goodnight.',
                '00:44. Tutto pronto, allo spawn. Sedici minuti dopo si danno la buonanotte.',
                '00:44. Готово, встреча на спавне. Через шестнадцать минут оба желают спокойной ночи.'),
        say: [['Excavity', 'alr im ready'], ['ItsSt4rdust', 'ok I\'m at spawn'], ['ItsSt4rdust', 'gn'], ['Excavity', 'gn']] },
      { text: L('Noon. B_WordSpamming asks to see Excavity\'s base.',
                'Mezzogiorno. B_WordSpamming chiede di vedere la base di Excavity.',
                'Полдень. B_WordSpamming просит показать базу Excavity.'),
        say: [['B_WordSpamming', 'may I go to your base?'], ['Excavity', 'nah sorry, id like to keep it private since im working on something'], ['B_WordSpamming', 'do you have enough slime for atleast one block of slime?'], ['Excavity', 'nope ,no slime']] },
    ] },
    { id: 'warm', time: '15:58', title: L('It has never been warm', 'Non è mai stato caldo', 'Никогда не было тепло'), beats: [
      { text: L('15:58. A line in chat that no player wrote: "The ground is warm this morning. It has never been warm."',
                '15:58. Una riga in chat che nessun giocatore ha scritto: "The ground is warm this morning. It has never been warm."',
                '15:58. Строка в чате, которую не писал ни один игрок: "The ground is warm this morning. It has never been warm."') },
      { text: L('16:44. The same line again. This time people notice.', '16:44. Di nuovo la stessa riga. Stavolta qualcuno se ne accorge.', '16:44. Та же строка ещё раз. На этот раз её замечают.'),
        say: [['ItsSt4rdust', 'did a massage pop up for u guys also?'], ['Excavity', 'ye'], ['LuckyFirstGold', 'yes']] },
      { text: L('18:58: "The stars were one short tonight."', '18:58: "The stars were one short tonight."', '18:58: "The stars were one short tonight."'),
        say: [['ItsSt4rdust', 'what?']] },
      { text: L('20:38: "You dreamed of a fire last night. So did everyone else." And at 23:12: "For a moment every animal stopped and looked the same way."',
                '20:38: "You dreamed of a fire last night. So did everyone else." E alle 23:12: "For a moment every animal stopped and looked the same way."',
                '20:38: "You dreamed of a fire last night. So did everyone else." А в 23:12: "For a moment every animal stopped and looked the same way."'),
        say: [['fragganox', 'random shi happens too?'], ['ItsSt4rdust', 'yeah']] },
    ] },
    { id: 'waffles', time: '17:04', title: L('Eight hundred blocks', 'Ottocento blocchi', 'Восемьсот блоков'), beats: [
      { text: L('17:04. Waffles_and_Dogs joins for the first time.', '17:04. Waffles_and_Dogs entra per la prima volta.', '17:04. Waffles_and_Dogs заходит впервые.'),
        say: [['Waffles_and_Dogs', 'yo guys'], ['Waffles_and_Dogs', 'bruh i spawned like 800 blocks away from spawn'], ['ItsSt4rdust', 'lol']] },
      { text: L('No food, either.', 'E niente da mangiare.', 'И еды тоже нет.'),
        say: [['Waffles_and_Dogs', 'i got no food'], ['Waffles_and_Dogs', 'im abt to starve lmao'], ['Waffles_and_Dogs', 'bruh since when was there a spawn command'], ['ItsSt4rdust', 'season 1'], ['Waffles_and_Dogs', 'AND I DIDNT REALIZE LMAO']] },
      { text: L('17:16. A skeleton\'s arrow, seventy blocks from spawn. Fifty seconds later:', '17:16. La freccia di uno scheletro, a settanta blocchi dallo spawn. Cinquanta secondi dopo:', '17:16. Стрела скелета в семидесяти блоках от спавна. Через пятьдесят секунд:'),
        say: [['Waffles_and_Dogs', 'brb until its day']] },
      { text: L('Five minutes later GoofyIsHere_ finds something at spawn. Waffles_and_Dogs doesn\'t come back today.',
                'Cinque minuti dopo GoofyIsHere_ trova qualcosa allo spawn. Waffles_and_Dogs oggi non torna.',
                'Через пять минут GoofyIsHere_ находит кое-что на спавне. Waffles_and_Dogs сегодня больше не заходит.'),
        say: [['GoofyIsHere_', 'I JUST FOUND WAFFLESS HEAD IN SPAWN LMAO'], ['ItsSt4rdust', 'he rage quitted 2 min ago'], ['GoofyIsHere_', 'i thought he never joined lmao']] },
    ] },
    { id: 'bounty', time: '18:15', title: L('Twenty-five stacks (not really)', 'Venticinque stack (più o meno)', 'Двадцать пять стаков (не совсем)'), beats: [
      { text: L('18:15. Wyzz111 is back, for eighty seconds.', '18:15. Wyzz111 torna, per ottanta secondi.', '18:15. Wyzz111 возвращается — на восемьдесят секунд.'),
        say: [['Wyzz111', 'what is this base dude'], ['GoofyIsHere_', 'a prison'], ['GoofyIsHere_', 'lmao'], ['Wyzz111', 'u serious']] },
      { text: L('18:48. LuckyFirstGold puts a bounty on ItsSt4rdust, then describes it in chat. The real one is a good deal smaller.', '18:48. LuckyFirstGold mette una taglia su ItsSt4rdust, poi la descrive in chat. Quella vera è parecchio più piccola.', '18:48. LuckyFirstGold назначает награду за голову ItsSt4rdust и расписывает её в чате. Настоящая — куда скромнее.'),
        say: [['LuckyFirstGold', 'Stardust, I’ve put a lot of valuable things on your head (25 stacks of diamonds)'], ['LuckyFirstGold', 'use /bounty list'], ['ItsSt4rdust', 'yeah I see']] },
      { text: L('GoofyIsHere_ has something to add.', 'GoofyIsHere_ ha qualcosa da aggiungere.', 'GoofyIsHere_ есть что добавить.'),
        say: [['GoofyIsHere_', 'nah u blind asf'], ['GoofyIsHere_', 'u cant even see a future'], ['ItsSt4rdust', ':/'], ['GoofyIsHere_', 'yo mb bru it was my fingers not me'], ['GoofyIsHere_', 'they typed too fast']] },
      { text: L('19:10. Someone is watching ItsSt4rdust. Nobody collects the bounty today.', '19:10. Qualcuno sta guardando ItsSt4rdust. Oggi la taglia non la riscuote nessuno.', '19:10. Кто-то следит за ItsSt4rdust. Сегодня награду никто не забирает.'),
        say: [['TofuuqMC', 'Stardust i see u :)'], ['ItsSt4rdust', 'where?'], ['ItsSt4rdust', 'up?'], ['ItsSt4rdust', 'brb'], ['GoofyIsHere_', 'YOO WE WERE SPYING ON HIM'], ['GoofyIsHere_', 'NOW HES NOT HERE?!?!+1?!']] },
    ] },
    { id: 'wall', time: '19:14', title: L('Thirteen seconds, again', 'Tredici secondi, di nuovo', 'Снова тринадцать секунд'), beats: [
      { text: L('19:14. MikyTiratore joins for the first time and suffocates in a wall thirteen seconds later, exactly like fragganox yesterday.',
                '19:14. MikyTiratore entra per la prima volta e soffoca in un muro tredici secondi dopo, proprio come fragganox ieri.',
                '19:14. MikyTiratore впервые заходит и через тринадцать секунд задыхается в стене — точно как fragganox вчера.'),
        say: [['MikyTiratore', 'i spawnd in a wall...'], ['TofuuqMC', 'maybe he suffocated in the christmas three?'], ['MikyTiratore', 'idk this is my first time here']] },
      { text: L('Then MikyTiratore finds out the server speaks Italian too.', 'Poi MikyTiratore scopre che sul server si parla anche italiano.', 'Потом MikyTiratore узнаёт, что на сервере говорят и по-итальянски.'),
        say: [['MikyTiratore', 'nn so se è normale ma quando sono spawnato sono soffocato dentro qualosa'], ['ukingl_isback', 'si e visto broski'], ['MikyTiratore', 'mannaccia parli italano, e io che mi ero pure impegnato con l\'inglese']] },
      { text: L('keibongo calls everyone into voice chat. MikyTiratore needs a shower first, then the way to spawn.',
                'keibongo chiama tutti nel gruppo vocale. MikyTiratore prima deve farsi la doccia, poi trovare lo spawn.',
                'keibongo зовёт всех в голосовой чат. MikyTiratore сначала нужно в душ, потом — найти спавн.'),
        say: [['keibongo', 'venite gruppo vc'], ['MikyTiratore', 'tra 10 min, vado a farmi la doccia'], ['MikyTiratore', 'dove spawn'], ['keibongo', 'fai /spawn'], ['MikyTiratore', 'okiiiiiii'], ['MikyTiratore', 'non ti sento se stai parlando'], ['keibongo', 'bruhhhhhhhhhhhhhhhh']] },
    ] },
    { id: 'gauntlet', time: '20:00', title: L('The Gauntlet', 'Il Gauntlet', 'Gauntlet'), beats: [
      { text: L('20:00. The Gauntlet opens: six rounds, from the Midway to the Purge, and nothing anyone carries can be lost. Eight are in when it starts.',
                '20:00. Si apre il Gauntlet: sei round, dal Midway alla Purge, e niente di quello che si porta dietro può andare perso. Quando comincia, dentro sono in otto.',
                '20:00. Открывается Gauntlet: шесть раундов, от Midway до Purge, и ничего из того, что при себе, потерять нельзя. К старту внутри восемь человек.'),
        say: [['ItsSt4rdust', 'shido is goin to loose it, can he enter later?']] },
      { text: L('20:14. Shido93 arrives, twelve minutes after the start, and asks to be let in: eight times with the same sentence, a few more without it.',
                '20:14. Arriva Shido93, dodici minuti dopo l\'inizio, e chiede di entrare: otto volte con la stessa frase, qualcuna in più senza.',
                '20:14. Появляется Shido93 — через двенадцать минут после начала — и просит пустить: восемь раз одной и той же фразой и ещё несколько раз без неё.'),
        say: [['Shido93', 'tp'], ['Shido93', 'pls'], ['Shido93', 'nantag tp i just wanna play for fun'], ['Shido93', 'pls'], ['Shido93', 'im looking stardust stream it looks fun'], ['ItsSt4rdust', 'dai bro tippalo']] },
      { text: L('Inside, GoofyIsHere_\'s connection gives out nine times in ten minutes.', 'Dentro, la connessione di GoofyIsHere_ salta nove volte in dieci minuti.', 'Внутри соединение GoofyIsHere_ обрывается девять раз за десять минут.') },
      { text: L('20:23. Excavity wins with 151 points. nantag is second with 145, ukingl_isback third with 133.', '20:23. Vince Excavity con 151 punti. Al secondo posto nantag con 145, al terzo ukingl_isback con 133.', '20:23. Побеждает Excavity со 151 очком. На втором месте nantag со 145, на третьем ukingl_isback со 133.'),
        say: [['Excavity', 'GG'], ['ItsSt4rdust', 'gg'], ['keibongo', 'gg']] },
      { text: L('Then the crates. GoofyIsHere_\'s Epic Crate holds a Starsteel Sword, TofuuqMC\'s five Starsteel Ingots, ukingl_isback\'s a Wifi Portal.',
                'Poi le casse. Nella Epic Crate di GoofyIsHere_ c\'è una Starsteel Sword, in quella di TofuuqMC cinque Starsteel Ingot, in quella di ukingl_isback un Wifi Portal.',
                'Потом ящики. В Epic Crate у GoofyIsHere_ — Starsteel Sword, у TofuuqMC — пять Starsteel Ingot, у ukingl_isback — Wifi Portal.') },
    ] },
    { id: 'forge', time: '22:30', title: L('Flawless', 'Flawless', 'Flawless'), beats: [
      { text: L('22:30. The Forge opens. Two minutes later ItsSt4rdust hammers out the first Flawless piece; twenty seconds after that, Excavity the second.',
                '22:30. Si apre la Forgia. Due minuti dopo ItsSt4rdust martella il primo pezzo Flawless; venti secondi dopo, Excavity il secondo.',
                '22:30. Открывается Кузница. Через две минуты ItsSt4rdust выковывает первую вещь Flawless, через двадцать секунд Excavity — вторую.') },
      { text: L('In twelve minutes there are thirteen, eight of them Excavity\'s.', 'In dodici minuti sono tredici, otto di Excavity.', 'За двенадцать минут их уже тринадцать, восемь — у Excavity.') },
      { text: L('Not everyone has read the guide.', 'Non tutti hanno letto la guida.', 'Гайд читали не все.'),
        say: [['fragganox', 'is it only me that doesnt know how were supposed to forge thingd'], ['ItsSt4rdust', 'kinda'], ['fragganox', 'wheres the forge'], ['ItsSt4rdust', 'in the guide'], ['ItsSt4rdust', 'u have to craft it'], ['Excavity', 'well im hopping of for a bit, gn!']] },
      { text: L('ItsSt4rdust keeps going: six more before midnight, the last at 23:58. Nineteen Flawless pieces on the day the Forge opens.',
                'ItsSt4rdust continua: altri sei prima di mezzanotte, l\'ultimo alle 23:58. Diciannove pezzi Flawless nel giorno in cui apre la Forgia.',
                'ItsSt4rdust не останавливается: ещё шесть до полуночи, последняя в 23:58. Девятнадцать вещей Flawless в день открытия Кузницы.') },
    ] },
    { id: 'bots', time: '23:12', title: L('Advanced AI', 'IA avanzata', 'Продвинутый ИИ'), beats: [
      { text: L('23:12. fragganox can\'t afford to forge anything. ItsSt4rdust has an offer.', '23:12. fragganox non può permettersi di forgiare niente. ItsSt4rdust ha un\'offerta.', '23:12. fragganox не по карману никакая ковка. У ItsSt4rdust есть предложение.'),
        say: [['fragganox', 'too broke to forge anything tho'], ['ItsSt4rdust', 'do u want some netherite?'], ['ItsSt4rdust', 'I just want a favor'], ['fragganox', 'my armorisnt maxed out so i probably wouldnt want to waste netherite one it']] },
      { text: L('23:29. Two of them jump fragganox, who has no enchantments on any tool.', '23:29. In due saltano addosso a fragganox, che non ha un incantesimo su nessun attrezzo.', '23:29. Двое нападают на fragganox, у которого ни одного зачарования на инструментах.'),
        say: [['fragganox', 'they alr killed me'], ['fragganox', '2v1 i wasnt even geared'], ['fragganox', 'u didnt need to 2v1'], ['ItsSt4rdust', 'be caucius']] },
      { text: L('fragganox never saw them join.', 'fragganox non li ha mai visti entrare.', 'В чате не было ни строчки о том, что они зашли.'),
        say: [['fragganox', 'why didnt it show them log off'], ['ItsSt4rdust', 'because the bots dont count as players'], ['fragganox', 'i thought they were players'], ['ItsSt4rdust', 'they are advanced ai'], ['fragganox', 'so they can jump me again'], ['ItsSt4rdust', 'not now but in the future']] },
      { text: L('23:38. fragganox logs off. ItsSt4rdust goes back to the forge.', '23:38. fragganox esce. ItsSt4rdust torna alla forgia.', '23:38. fragganox выходит. ItsSt4rdust возвращается к кузнице.'),
        say: [['fragganox', 'byeee'], ['ItsSt4rdust', 'byee']] },
    ] },
  ],
  // name, hours online, deaths and kills of other players (minutes since midnight)
  players: [
    ['LuckyFirstGold', 4, [1022.3, 1030], []], ['fragganox', 3.3, [1409.9], []], ['MikyTiratore', 2.7, [1154.8], []], ['GoofyIsHere_', 2.7, [1217.3], []],
    ['Waffles_and_Dogs', .2, [1036.1], []], ['Excavity', 13.8, [], []], ['ItsSt4rdust', 8.2, [], []], ['ukingl_isback', 6.2, [], []],
    ['keibongo', 2.2, [], []], ['TofuuqMC', 2.2, [], []], ['Shido93', 1, [], []], ['B_WordSpamming', .4, [], []], ['Wyzz111', 0, [], []],
  ],
  cast: ['nantag'], // in a scene, not in the count
  countLead: L('The whole day. No player kills another: the six deaths go to the void (twice), a skeleton, a wall, the Gauntlet and a bot.', 'Tutta la giornata. Nessun giocatore ne uccide un altro: le sei morti sono del vuoto (due), di uno scheletro, di un muro, del Gauntlet e di un bot.', 'Весь день. Ни один игрок не убивает другого: шесть смертей — это пустота (дважды), скелет, стена, Gauntlet и бот.'),
  end: L('Midnight. ItsSt4rdust is still at the forge.', 'Mezzanotte. ItsSt4rdust è ancora alla forgia.', 'Полночь. ItsSt4rdust всё ещё у кузницы.'),
  source: L('Taken from the server\'s own Chronicle and log, for the whole day. Chat lines are the players\' words; some lines between them are left out. Staff tests are left out of the story, and staff out of the count.', 'Tratto dal Chronicle e dal log del server, per tutta la giornata. Le righe di chat sono parole dei giocatori; alcune in mezzo sono state tolte. I test dello staff sono fuori dal racconto, e lo staff è fuori dal conto.', 'По записям Chronicle и логу самого сервера, за весь день. Реплики — слова игроков, часть строк между ними опущена. Тесты администрации не входят в рассказ, а сама администрация — в итог.'),
};
const DAY5 = {
  id: 5, cover: 'cover5', from: 0, to: 1440, ticks: [[0, '00:00'], [360, '06:00'], [720, '12:00'], [1080, '18:00'], [1440, '24:00']],
  title: L('Day five', 'Giorno cinque', 'День пятый'),
  date: L('Season 3, Wednesday 16 December 2026', 'Stagione 3, mercoledì 16 dicembre 2026', 'Сезон 3, среда, 16 декабря 2026'),
  lead: L('At six the legendary vaults open. Four gems by half past eight, a Time Rift, a Riftborn Helmet, and three against two.', 'Alle sei si aprono i caveau leggendari. Quattro gemme entro le otto e mezza, un Time Rift, un Riftborn Helmet e un tre contro due.', 'В шесть открываются легендарные хранилища. К половине девятого — четыре гема, Time Rift, Riftborn Helmet и бой трое против двоих.'),
  askSub: L('Day five: four legendary gems, a Time Rift, an argument about aura, and three against two.', 'Giorno cinque: quattro gemme leggendarie, un Time Rift, una lite sull\'aura e un tre contro due.', 'День пятый: четыре легендарных гема, Time Rift, спор об ауре и бой трое против двоих.'),
  chapters: [
    { id: 'trip', time: '00:29', title: L('A whole mining trip', 'Un\'intera spedizione in miniera', 'Целый поход в шахту'), beats: [
      { text: L('Half past midnight. ItsSt4rdust puts a bounty on GoofyIsHere_.',
                'Mezzanotte e mezza. ItsSt4rdust mette una taglia su GoofyIsHere_.',
                'Половина первого ночи. ItsSt4rdust назначает награду за голову GoofyIsHere_.'),
        say: [['ItsSt4rdust', 'look at your bounty'], ['GoofyIsHere_', 'bruh']] },
      { text: L('A minute later ItsSt4rdust takes it back.', 'Un minuto dopo ItsSt4rdust la ritira.', 'Через минуту ItsSt4rdust её отменяет.'),
        say: [['ItsSt4rdust', 'its my whole mining trip ahhah']] },
      { text: L('00:53. ItsSt4rdust lights a full beacon.', '00:53. ItsSt4rdust accende un faro a piena potenza.', '00:53. ItsSt4rdust зажигает маяк на полной пирамиде.') },
      { text: L('01:09. GoofyIsHere_ is out hunting magma. The answer to the question back takes twenty-five minutes.',
                '01:09. GoofyIsHere_ è a caccia di magma. La risposta alla domanda di ritorno arriva dopo venticinque minuti.',
                '01:09. GoofyIsHere_ охотится за магмой. Ответ на встречный вопрос приходит через двадцать пять минут.'),
        say: [['ItsSt4rdust', 'what are u doing?'], ['GoofyIsHere_', 'magma hunting'], ['ItsSt4rdust', 'ok'], ['GoofyIsHere_', 'whar r you doing?'], ['ItsSt4rdust', 'yo sorry I was afk at a farm'], ['ItsSt4rdust', 'gn guys']] },
    ] },
    { id: 'video', time: '16:43', title: L('Good job with it', 'Bel lavoro', 'Хорошая работа'), beats: [
      { text: L('16:43. LuckyFirstGold logs in. Excavity is already there, and has seen last season\'s video.',
                '16:43. Entra LuckyFirstGold. Excavity è già online e ha visto il video della scorsa stagione.',
                '16:43. Заходит LuckyFirstGold. Excavity уже здесь, и видео прошлого сезона Excavity знакомо.'),
        say: [['Excavity', 'o/'], ['LuckyFirstGold', 'Hiiii'], ['Excavity', 'saw your vid of last season, good job with it!'], ['LuckyFirstGold', 'Thank youu']] },
      { text: L('16:48. Excavity hammers out three Flawless pieces in ninety-three seconds.',
                '16:48. Excavity martella tre pezzi Flawless in novantatré secondi.',
                '16:48. Excavity выковывает три вещи Flawless за девяносто три секунды.') },
      { text: L('17:04. At the end of a rift, LuckyFirstGold brings down the Rift Sovereign. Among the loot: twenty-seven diamonds, seven ancient debris, three netherite scraps.',
                '17:04. In fondo a un rift, LuckyFirstGold abbatte il Rift Sovereign. Nel bottino: ventisette diamanti, sette detriti antichi, tre frammenti di netherite.',
                '17:04. В конце рифта LuckyFirstGold валит Rift Sovereign. В добыче — двадцать семь алмазов, семь древних обломков, три обломка незерита.') },
      { text: L('17:15. GoofyIsHere_ gets three Flawless pieces in six minutes, LuckyFirstGold one in between.',
                '17:15. GoofyIsHere_ fa tre pezzi Flawless in sei minuti, LuckyFirstGold uno nel mezzo.',
                '17:15. GoofyIsHere_ получает три вещи Flawless за шесть минут, LuckyFirstGold в промежутке — одну.') },
    ] },
    { id: 'mystic', time: '17:51', title: L('Three years ago', 'Tre anni fa', 'Три года назад'), beats: [
      { text: L('17:51. MMysticat joins for the first time.', '17:51. MMysticat entra per la prima volta.', '17:51. MMysticat заходит впервые.'),
        say: [['MMysticat', 'hello?'], ['GoofyIsHere_', 'yo'], ['MMysticat', 'hi']] },
      { text: L('18:11. Spawn, a skeleton, an arrow. Thirty-six seconds after getting there.',
                '18:11. Lo spawn, uno scheletro, una freccia. Trentasei secondi dopo l\'arrivo.',
                '18:11. Спавн, скелет, стрела. Через тридцать шесть секунд после появления там.') },
      { text: L('18:31. A cave spider. Then /back, fifteen times in twenty-three seconds.',
                '18:31. Un ragno delle caverne. Poi /back, quindici volte in ventitré secondi.',
                '18:31. Пещерный паук. Потом /back — пятнадцать раз за двадцать три секунды.') },
      { text: L('19:25, another skeleton. At 19:52 keibongo asks about the name.',
                '19:25, un altro scheletro. Alle 19:52 keibongo chiede del nome.',
                '19:25 — ещё один скелет. В 19:52 keibongo спрашивает про ник.'),
        say: [['keibongo', 'whos misticat?'], ['MMysticat', 'idk'], ['MMysticat', 'i put it like 3 years ago'], ['MMysticat', 'i forgot who he was'], ['Aresbello10', 'couldn be me']] },
      { text: L('20:43, a stalagmite: four deaths on the first day. At 21:01 MMysticat says goodnight.',
                '20:43, una stalagmite: quattro morti il primo giorno. Alle 21:01 MMysticat dà la buonanotte.',
                '20:43 — сталагмит: четыре смерти в первый же день. В 21:01 MMysticat желает всем спокойной ночи.'),
        say: [['MMysticat', 'gtg'], ['MMysticat', 'goodnight yall']] },
    ] },
    { id: 'spire', time: '18:00', title: L('Legendary', 'Leggendario', 'Легендарное'), beats: [
      { text: L('18:00. The legendary vaults open, and the red rifts with them. Spawn fills up.',
                '18:00. Si aprono i caveau leggendari, e con loro i rift rossi. Lo spawn si riempie.',
                '18:00. Открываются легендарные хранилища, а с ними и красные рифты. Спавн заполняется.'),
        say: [['DaveTheGex', 'so what brings so many people to spawn?']] },
      { text: L('18:11. nantag and keibongo open the Tempest Spire. A light rises over the breach, and anyone may follow. nantag takes all four guards in under two minutes.',
                '18:11. nantag e keibongo aprono la Tempest Spire. Sopra la breccia si alza una luce, e chiunque può seguirli. nantag fa fuori tutte e quattro le guardie in meno di due minuti.',
                '18:11. nantag и keibongo открывают Tempest Spire. Над проломом поднимается свет, и войти следом может кто угодно. Всех четырёх стражей nantag снимает меньше чем за две минуты.') },
      { text: L('Then Kaelos. Outside, somebody calls it.', 'Poi Kaelos. Fuori, qualcuno se lo sente.', 'Потом Kaelos. Снаружи кто-то это предчувствует.'),
        say: [['Aresbello10', 'i think someone boutta die guys'], ['DaveTheGex', 'sure ig']] },
      { text: L('18:22. Kaelos breaks a totem off keibongo, and a second later one off nantag. At 18:23 nantag finishes Kaelos, with six hearts left.',
                '18:22. Kaelos fa saltare un totem a keibongo, e un secondo dopo uno a nantag. Alle 18:23 nantag finisce Kaelos, con sei cuori rimasti.',
                '18:22. Kaelos сбивает тотем с keibongo, а через секунду — с nantag. В 18:23 nantag добивает Kaelos, и у nantag остаётся шесть сердец.'),
        say: [['DaveTheGex', 'oh damn'], ['DaveTheGex', 'that one guy predicted it'], ['TofuuqMC', 'where was it at bruh']] },
      { text: L('18:24. nantag takes the Tempest Gem, and gives it to keibongo.',
                '18:24. nantag prende la Tempest Gem e la dà a keibongo.',
                '18:24. nantag забирает Tempest Gem и отдаёт его keibongo.') },
      { text: L('18:30, a line in chat that no player wrote: "The wells taste of iron."',
                '18:30, una riga in chat che nessun giocatore ha scritto: "The wells taste of iron."',
                '18:30 — строка в чате, которую не писал ни один игрок: "The wells taste of iron."'),
        say: [['DaveTheGex', 'the server just keeps sending us ominous messages in chat like bro it\'s not that deep']] },
      { text: L('Six minutes later, philosophy.', 'Sei minuti dopo, filosofia.', 'Через шесть минут — философия.'),
        say: [['Aresbello10', '"when people say i\'ts nothing, it\'s most certainly something" -Sun Tzu propably'], ['DaveTheGex', 'I know that guy'], ['GoofyIsHere_', 'youre nothing! - tsun zoo'], ['DaveTheGex', 'Taught him all he knows about fighting with shovels']] },
      { text: L('18:47. Shido93 and ItsSt4rdust open the Hollow Between. Three guards go to Shido93, one to ItsSt4rdust.',
                '18:47. Shido93 e ItsSt4rdust aprono la Hollow Between. Tre guardie le prende Shido93, una ItsSt4rdust.',
                '18:47. Shido93 и ItsSt4rdust открывают Hollow Between. Трое стражей на счету Shido93, один — на счету ItsSt4rdust.') },
      { text: L('19:02. ItsSt4rdust brings down Sable with almost seventeen hearts left, and at 19:04 takes the Umbral Gem.',
                '19:02. ItsSt4rdust abbatte Sable con quasi diciassette cuori rimasti, e alle 19:04 prende la Umbral Gem.',
                '19:02. ItsSt4rdust валит Sable, сохранив почти семнадцать сердец, и в 19:04 забирает Umbral Gem.'),
        say: [['keibongo', 'ggg'], ['ItsSt4rdust', 'thx']] },
    ] },
    { id: 'aura', time: '19:07', title: L('The most aura', 'Più aura di tutti', 'Больше всех ауры'), beats: [
      { text: L('19:07. TofuuqMC has a gem back.', '19:07. TofuuqMC ha di nuovo una gemma.', '19:07. К TofuuqMC возвращается гем.'),
        say: [['TofuuqMC', 'YO I GOT MY AURA GEM BACK!!!'], ['Shido93', 'no thats my gem'], ['TofuuqMC', 'NO SHIDO'], ['TofuuqMC', 'ITS MINE AURA GEM'], ['GoofyIsHere_', 'yall shut up'], ['GoofyIsHere_', 'its mine'], ['Shido93', 'its mine i have aura'], ['TofuuqMC', 'IM THE ONE WHO HOLDS IT']] },
      { text: L('Everyone has the most.', 'Tutti ne hanno più di tutti.', 'У каждого её больше всех.'),
        say: [['LuckyFirstGold', 'I have more aura than you Shido'], ['ItsSt4rdust', 'you all can argue about whatever u want but I have the most aura'], ['Aresbello10', 'I am Aresbello10'], ['GoofyIsHere_', 'i am GoofyIsHere_'], ['GoofyIsHere_', 'yall aura losers'], ['GoofyIsHere_', 'i have nothing'], ['GoofyIsHere_', '(literally)']] },
      { text: L('Shido93 has one answer for everybody.', 'Shido93 ha una risposta per tutti.', 'У Shido93 один ответ для всех.'),
        say: [['LuckyFirstGold', 'I’m ready to bet absolutely anything that I have more aura than you, Shido'], ['Shido93', 'say that to my mace'], ['ItsSt4rdust', 'come to spawn to make a aura battle'], ['LuckyFirstGold', '"Mace, I have more aura than Shido"'], ['GoofyIsHere_', '\'\'Mace, I am Shido\'\''], ['GoofyIsHere_', '\'\'Mace, summon me Shido\'\'']] },
      { text: L('19:29. TofuuqMC tries to say the gem\'s full name.', '19:29. TofuuqMC prova a dire il nome completo della gemma.', '19:29. TofuuqMC пытается произнести полное название гема.'),
        say: [['TofuuqMC', 'i just found out that mine Extreme Ultra Mega Hyper Super Duper Omega Absolute Ultimate Transcendent Celestial Divine Primordial Eternal Infinite Omnipotent Legendary Mythic Chromatic Godly Supreme Gem doesnt want to leave my inventory…'], ['GoofyIsHere_', 'shut yo ass up'], ['GoofyIsHere_', 'im not reading ts'], ['TofuuqMC', 'i am the only one who can hold it']] },
    ] },
    { id: 'clock', time: '19:29', title: L('The Stopped Clock', 'L\'Orologio Fermo', 'Остановленные часы'), beats: [
      { text: L('19:29. A Time Rift: Chronarch\'s trials, then Chronarch, Keeper of the Final Hour. Whoever deals the most damage takes the Stopped Clock. Up to ten may go.',
                '19:29. Un Time Rift: le prove di Chronarch, poi Chronarch in persona, Keeper of the Final Hour. Chi fa più danni si prende lo Stopped Clock. Possono entrare fino a dieci.',
                '19:29. Time Rift: испытания Chronarch, а потом и сам Chronarch, Keeper of the Final Hour. Кто нанесёт больше всего урона, забирает Stopped Clock. Войти могут до десяти человек.') },
      { text: L('The command comes in from all over. TofuuqMC and ItsSt4rdust type it eleven times each.',
                'Il comando arriva da tutte le parti. TofuuqMC e ItsSt4rdust lo scrivono undici volte a testa.',
                'Команду вводят со всех сторон. TofuuqMC и ItsSt4rdust — по одиннадцать раз каждый.') },
      { text: L('19:31. The rift takes six, keibongo, Aresbello10, Shido93, GoofyIsHere_, LuckyFirstGold and TofuuqMC, and swallows them. It closes with the Stopped Clock still with Chronarch.',
                '19:31. Il rift ne prende sei, keibongo, Aresbello10, Shido93, GoofyIsHere_, LuckyFirstGold e TofuuqMC, e li inghiotte. Si chiude con lo Stopped Clock ancora a Chronarch.',
                '19:31. Рифт забирает шестерых — keibongo, Aresbello10, Shido93, GoofyIsHere_, LuckyFirstGold и TofuuqMC — и проглатывает их. Он закрывается, а Stopped Clock так и остаётся у Chronarch.'),
        say: [['LuckyFirstGold', 'uhhh'], ['ItsSt4rdust', 'bugs'], ['ItsSt4rdust', 'one sec']] },
      { text: L('19:32. It opens again, forty-five seconds to join. Four go in: keibongo, Aresbello10, Shido93 and ItsSt4rdust.',
                '19:32. Si riapre, quarantacinque secondi per entrare. Ne entrano quattro: keibongo, Aresbello10, Shido93 e ItsSt4rdust.',
                '19:32. Он открывается снова, на вход сорок пять секунд. Заходят четверо: keibongo, Aresbello10, Shido93 и ItsSt4rdust.') },
      { text: L('19:38, Chronarch. At 19:40 ItsSt4rdust deals the most damage and takes the Stopped Clock. The last blow is ItsSt4rdust\'s too, with a heart and a half left.',
                '19:38, Chronarch. Alle 19:40 ItsSt4rdust fa più danni di tutti e si prende lo Stopped Clock. Anche l\'ultimo colpo è di ItsSt4rdust, con un cuore e mezzo rimasto.',
                '19:38 — Chronarch. В 19:40 больше всех урона наносит ItsSt4rdust и забирает Stopped Clock. Последний удар тоже за ItsSt4rdust — с полутора сердцами в запасе.') },
      { text: L('19:45. Shido93 had a Rift Core.', '19:45. Shido93 aveva un Rift Core.', '19:45. У Shido93 был Rift Core.'),
        say: [['Shido93', 'i had the rift core'], ['ItsSt4rdust', 'shido lost the rift core'], ['ItsSt4rdust', 'like he had it'], ['ItsSt4rdust', 'and then it disappeard']] },
    ] },
    { id: 'sanctum', time: '19:48', title: L('Where is the Lumen Gem', 'Dov\'è la Lumen Gem', 'Где Lumen Gem'), beats: [
      { text: L('19:48. nantag and keibongo open the Frozen Cathedral. Three of the four guards go to keibongo.',
                '19:48. nantag e keibongo aprono la Frozen Cathedral. Tre delle quattro guardie le prende keibongo.',
                '19:48. nantag и keibongo открывают Frozen Cathedral. Трое из четырёх стражей — на счету keibongo.') },
      { text: L('19:56. Isolde breaks a totem off keibongo. At 19:58 nantag finishes Isolde, and the Rime Gem is theirs. Then they swap: the Tempest Gem goes back to nantag, the Rime Gem to keibongo.',
                '19:56. Isolde fa saltare un totem a keibongo. Alle 19:58 nantag finisce Isolde, e la Rime Gem è loro. Poi si scambiano: la Tempest Gem torna a nantag, la Rime Gem va a keibongo.',
                '19:56. Isolde сбивает тотем с keibongo. В 19:58 nantag добивает Isolde, и Rime Gem достаётся им. Потом обмен: Tempest Gem возвращается к nantag, а Rime Gem уходит к keibongo.') },
      { text: L('20:07. The Sky Sanctum. nantag takes all four guards in under two minutes.',
                '20:07. Il Sky Sanctum. nantag fa fuori tutte e quattro le guardie in meno di due minuti.',
                '20:07. Sky Sanctum. Всех четырёх стражей nantag снимает меньше чем за две минуты.'),
        say: [['TofuuqMC', 'where is the lumen gem????'], ['TofuuqMC', 'where is da lumen gem bruh'], ['ItsSt4rdust', 'they are getting it rn'], ['ItsSt4rdust', 'they are fighting the rift']] },
      { text: L('20:19. keibongo brings down Auriel with four and a half hearts left. At 20:20 nantag takes the Lumen Gem: four legendary gems in two hours and nine minutes.',
                '20:19. keibongo abbatte Auriel con quattro cuori e mezzo rimasti. Alle 20:20 nantag prende la Lumen Gem: quattro gemme leggendarie in due ore e nove minuti.',
                '20:19. keibongo валит Auriel, и у keibongo остаётся четыре с половиной сердца. В 20:20 nantag забирает Lumen Gem: четыре легендарных гема за два часа девять минут.') },
    ] },
    { id: 'poor', time: '20:06', title: L('Poor and friendless', 'Al verde e senza amici', 'Без денег и друзей'), beats: [
      { text: L('Aresbello10 has been putting up bounties since 18:58: on keibongo, then from 20:06 on TofuuqMC, then on Shido93. ItsSt4rdust adds one on Shido93 too.',
                'Aresbello10 mette taglie dalle 18:58: su keibongo, poi dalle 20:06 su TofuuqMC, poi su Shido93. Anche ItsSt4rdust ne aggiunge una su Shido93.',
                'Aresbello10 назначает награды с 18:58: за keibongo, потом с 20:06 за TofuuqMC, потом за Shido93. ItsSt4rdust тоже добавляет одну за Shido93.'),
        say: [['Aresbello10', 'can i have a rift core please?']] },
      { text: L('Nobody is collecting.', 'Nessuno le riscuote.', 'Никто их не забирает.'),
        say: [['Aresbello10', 'guys kill eachother'], ['Aresbello10', 'tor my bunties are going to be left unclaimed']] },
      { text: L('20:19.', '20:19.', '20:19.'),
        say: [['Aresbello10', 'alr guys'], ['Aresbello10', 'im going away'], ['Aresbello10', 'poor'], ['Aresbello10', 'and friendless']] },
      { text: L('20:20. Aresbello10 suffocates in a wall, and logs off thirty seconds later. Then Shido93 looks at the bounty list.',
                '20:20. Aresbello10 soffoca in un muro ed esce trenta secondi dopo. Poi Shido93 guarda la lista delle taglie.',
                '20:20. Aresbello10 задыхается в стене и через тридцать секунд выходит. А потом Shido93 заглядывает в список наград.'),
        say: [['Shido93', 'WTF'], ['Shido93', 'HOLY'], ['Shido93', 'SHI'], ['Shido93', 'WTF IS MY BOUNTY'], ['LuckyFirstGold', 'lol'], ['GoofyIsHere_', 'HAHAAHA']] },
    ] },
    { id: 'helmet', time: '20:10', title: L('Come and get it', 'Venite a prenderlo', 'Попробуйте отнять'), beats: [
      { text: L('Since 19:56 Shido93 has been saying it: the helmet is getting made, at spawn, and whoever wants a fight can come.',
                'Dalle 19:56 Shido93 lo ripete: l\'elmo si fa, allo spawn, e chi vuole combattere può venire.',
                'С 19:56 Shido93 повторяет: шлем будет скован на спавне, и кто хочет драки — приходите.'),
        say: [['Shido93', 'me and stardust gonna craft the helmet so come spawn if you wanna fight'], ['Aresbello10', 'I'], ['Aresbello10', 'do'], ['Aresbello10', 'not'], ['ItsSt4rdust', 'aahahhaAHAHAHHAHAHAHAHHA']] },
      { text: L('20:10. The Riftborn Helmet is forged, by ItsSt4rdust. There is only one.',
                '20:10. Il Riftborn Helmet viene forgiato, da ItsSt4rdust. Ce n\'è uno solo.',
                '20:10. Riftborn Helmet выкован — руками ItsSt4rdust. Он такой один.'),
        say: [['ItsSt4rdust', 'i THOUGTH IT WAS GOING TO MAKE A RITUAL']] },
      { text: L('20:28.', '20:28.', '20:28.'),
        say: [['Shido93', 'i have the helmet'], ['Shido93', 'come and get it'], ['Shido93', 'nantag keibongo nobody'], ['keibongo', 'SHIDO 2V1?'], ['nantag', '2v1 or 2v2'], ['ItsSt4rdust', 'we can do 2 1v1'], ['Excavity', 'can I PLEASE come watch, im bored']] },
      { text: L('The terms.', 'Le regole.', 'Условия.'),
        say: [['keibongo', 'we go for kill or pop?'], ['ItsSt4rdust', 'kill'], ['nantag', 'can we get ur stuff or?'], ['nantag', 'if u die'], ['ItsSt4rdust', 'yeah'], ['ItsSt4rdust', 'in your dream']] },
      { text: L('20:55. keibongo against ItsSt4rdust, one on one. keibongo wins with seventeen hearts left, and collects the bounty on ItsSt4rdust.',
                '20:55. keibongo contro ItsSt4rdust, uno contro uno. Vince keibongo con diciassette cuori rimasti, e riscuote la taglia su ItsSt4rdust.',
                '20:55. keibongo против ItsSt4rdust, один на один. Побеждает keibongo, сохранив семнадцать сердец, и забирает награду за ItsSt4rdust.') },
      { text: L('21:08. Three against two: nantag, keibongo and Excavity against Shido93 and ItsSt4rdust. nantag takes Shido93 alone while ItsSt4rdust holds off the other two.',
                '21:08. Tre contro due: nantag, keibongo ed Excavity contro Shido93 e ItsSt4rdust. nantag affronta Shido93 in uno contro uno, mentre ItsSt4rdust tiene testa agli altri due.',
                '21:08. Трое против двоих: nantag, keibongo и Excavity против Shido93 и ItsSt4rdust. nantag в одиночку берёт на себя Shido93, а ItsSt4rdust сдерживает остальных двоих.'),
        say: [['ItsSt4rdust', 'count to 3'], ['keibongo', '3'], ['keibongo', '2'], ['keibongo', '1'], ['keibongo', 'go']] },
      { text: L('By 21:11 Shido93 has burned three totems on nantag. keibongo leaves Excavity with ItsSt4rdust and comes to help. At 21:15 the fourth totem goes, and Shido93 dies in a hole dug with Shido93\'s own hands. nantag collects the bounty: one of Aresbello10\'s.',
                'Alle 21:11 Shido93 ha già bruciato tre totem contro nantag. keibongo lascia Excavity con ItsSt4rdust e viene a dare una mano. Alle 21:15 salta il quarto totem, e Shido93 muore in una buca scavata con le proprie mani. nantag riscuote la taglia: una di quelle di Aresbello10.',
                'К 21:11 у Shido93 позади три тотема, сожжённых в бою с nantag. keibongo оставляет Excavity с ItsSt4rdust и идёт на помощь. В 21:15 уходит четвёртый тотем, и Shido93 погибает в собственноручно вырытой яме. nantag забирает награду — одну из тех, что назначает Aresbello10.'),
        say: [['nantag', 'gg'], ['keibongo', 'gg'], ['Shido93', 'gg']] },
      { text: L('21:17, the second round. keibongo goes back to ItsSt4rdust, and at 21:22 Excavity finishes it with a TNT minecart.',
                '21:17, il secondo round. keibongo torna su ItsSt4rdust, e alle 21:22 Excavity chiude con un carrello di TNT.',
                '21:17, второй раунд. keibongo возвращается к ItsSt4rdust, и в 21:22 Excavity заканчивает дело вагонеткой с динамитом.'),
        say: [['Excavity', 'gg']] },
      { text: L('They keep sparring until 21:36. A few more totems go, and nobody else dies.',
                'Continuano ad allenarsi fino alle 21:36. Salta qualche altro totem, e non muore più nessuno.',
                'Спарринг продолжается до 21:36. Уходит ещё несколько тотемов, но больше никто не погибает.'),
        say: [['keibongo', 'ggs everyone'], ['ItsSt4rdust', 'ggs'], ['Excavity', 'ggs'], ['nantag', 'ggs'], ['TofuuqMC', 'ggs']] },
    ] },
  ],
  // name, hours online, deaths and kills of other players (minutes since midnight)
  players: [
    ['MMysticat', 3, [1091.7, 1111.9, 1165.9, 1243.4], []], ['Aresbello10', 2, [1157.9, 1163.5, 1220], []], ['ItsSt4rdust', 7.3, [1255.9, 1282.9], []],
    ['Shido93', 4.3, [1275], [1163.5]], ['GoofyIsHere_', 5.6, [1074.2], []], ['Excavity', 8.4, [], [1282.9]], ['keibongo', 3.1, [], [1255.9]],
    ['TofuuqMC', 4.9, [], []], ['LuckyFirstGold', 3.7, [], []], ['DaveTheGex', .6, [], []], ['MikyTiratore', 0, [], []],
  ],
  cast: ['nantag'], // in a scene, not in the count
  countLead: L('The whole day. Eleven deaths, four of them at another player\'s hand, three in the evening\'s fights. MMysticat, on the first day here, dies four times.', 'Tutta la giornata. Undici morti, quattro per mano di un altro giocatore, tre negli scontri della sera. MMysticat, al primo giorno qui, muore quattro volte.', 'Весь день. Одиннадцать смертей, четыре из них — от рук других игроков, три — в вечерних боях. MMysticat в первый же день здесь погибает четыре раза.'),
  end: L('After the ggs the night goes quiet. At midnight Excavity is still on, asking for somebody to sleep.', 'Dopo i gg la notte si calma. A mezzanotte Excavity è ancora online e chiede se qualcuno può dormire.', 'После ggs ночь затихает. В полночь Excavity всё ещё в игре и просит кого-нибудь лечь спать.'),
  source: L('Taken from the server\'s own Chronicle and log, for the whole day. Chat lines are the players\' words; some lines between them are left out. Staff and their tests are left out of the story, and staff out of the count.', 'Tratto dal Chronicle e dal log del server, per tutta la giornata. Le righe di chat sono parole dei giocatori; alcune in mezzo sono state tolte. Lo staff e i suoi test sono fuori dal racconto, e lo staff è fuori dal conto.', 'По записям Chronicle и логу самого сервера, за весь день. Реплики — слова игроков, часть строк между ними опущена. Администрация и её тесты не входят в рассказ, а сама администрация — в итог.'),
};
const DAY6 = {
  id: 6, cover: 'cover6', from: 0, to: 1440, ticks: [[0, '00:00'], [360, '06:00'], [720, '12:00'], [1080, '18:00'], [1440, '24:00']],
  title: L('Day six', 'Giorno sei', 'День шестой'),
  date: L('Season 3, Thursday 17 December 2026', 'Stagione 3, giovedì 17 dicembre 2026', 'Сезон 3, четверг, 17 декабря 2026'),
  lead: L('A red rift cleared alone at midnight. In the evening old friends come back, Waffles_and_Dogs gears up in six minutes, and two players die seventeen times between them.', 'Un rift rosso ripulito in solitaria a mezzanotte. In serata tornano vecchi amici, Waffles_and_Dogs si equipaggia in sei minuti, e due giocatori muoiono diciassette volte in due.', 'Красный рифт, пройденный в одиночку в полночь. Вечером возвращаются старые друзья, Waffles_and_Dogs экипируется за шесть минут, а двое игроков на двоих умирают семнадцать раз.'),
  askSub: L('Day six: a red rift alone, a creeper over an ancient city, old friends back, and ten Flawless pieces.', 'Giorno sei: un rift rosso in solitaria, un creeper sopra una città antica, vecchi amici di ritorno e dieci pezzi Flawless.', 'День шестой: красный рифт в одиночку, крипер над древним городом, возвращение старых друзей и десять вещей Flawless.'),
  chapters: [
    { id: 'redrift', time: '00:00', title: L('Nine rooms', 'Nove stanze', 'Девять комнат'), beats: [
      { text: L('Midnight. Excavity is still on.', 'Mezzanotte. Excavity è ancora online.', 'Полночь. Excavity всё ещё в игре.'),
        say: [['Excavity', 'damn']] },
      { text: L('00:26. A red rift tears open next to Excavity, and drags Excavity in. Tier five, nine rooms, and nobody else.',
                '00:26. Un rift rosso si apre accanto a Excavity e trascina dentro Excavity. Livello cinque, nove stanze, e nessun altro.',
                '00:26. Рядом с Excavity разверзается красный рифт и затягивает Excavity внутрь. Пятый уровень, девять комнат — и больше никого.') },
      { text: L('00:35, seven minutes in, it is cleared. The Crimson Sovereign dies suffocated in a wall.',
                '00:35, dopo sette minuti, è ripulito. Il Crimson Sovereign muore soffocato in un muro.',
                '00:35, через семь минут, рифт пройден. Crimson Sovereign задыхается в стене.') },
      { text: L('Five chests. Among them: 159 diamonds, 181 golden apples, 24 ancient debris, 5 netherite ingots and 2 nether stars.',
                'Cinque forzieri. Dentro, tra le altre cose: 159 diamanti, 181 mele d\'oro, 24 detriti antichi, 5 lingotti di netherite e 2 stelle del Nether.',
                'Пять сундуков. Среди прочего — 159 алмазов, 181 золотое яблоко, 24 древних обломка, 5 незеритовых слитков и 2 звезды Незера.') },
      { text: L('Excavity stays on, alone, until almost seven. At 03:24 a totem saves Excavity from a fall. At 05:07, a line in chat that no player wrote: "Somewhere below, something turned over in its sleep."',
                'Excavity resta online, senza nessun altro, fin quasi alle sette. Alle 03:24 un totem salva Excavity da una caduta. Alle 05:07, una riga in chat che nessun giocatore ha scritto: "Somewhere below, something turned over in its sleep."',
                'Excavity остаётся в игре — больше на сервере никого — почти до семи. В 03:24 тотем спасает Excavity от падения. В 05:07 — строка в чате, которую не писал ни один игрок: "Somewhere below, something turned over in its sleep."') },
      { text: L('Much later, at 20:14, LuckyFirstGold clears an ordinary rift, tier four, and brings down the Rift Sovereign at the end of it.',
                'Molto più tardi, alle 20:14, LuckyFirstGold ripulisce un rift normale, livello quattro, e in fondo abbatte il Rift Sovereign.',
                'Гораздо позже, в 20:14, LuckyFirstGold проходит обычный рифт четвёртого уровня и в конце валит Rift Sovereign.') },
    ] },
    { id: 'carts', time: '16:29', title: L('Record this, Journal', 'Registralo, Diario', 'Запиши это, хроника'), beats: [
      { text: L('16:29. Excavity is back, and has a reason to farm creepers.', '16:29. Excavity è di nuovo online, e ha un motivo per farmare creeper.', '16:29. Excavity снова в игре, и у Excavity есть причина фармить криперов.'),
        say: [['Excavity', 'o/'], ['TofuuqMC', 'so how you doing?'], ['Excavity', 'farming gunpowder'], ['Excavity', 'cuz I used all my carts yesterday']] },
      { text: L('TofuuqMC is mining magma blocks, for something.', 'TofuuqMC scava blocchi di magma, per qualcosa.', 'TofuuqMC добывает блоки магмы — для чего-то.'),
        say: [['Excavity', 'gold farm?'], ['TofuuqMC', 'nah im making smh else'], ['TofuuqMC', 'but i will prob make a gold farm later']] },
      { text: L('17:12. MMysticat, on the second day here, is looking for cats.', '17:12. MMysticat, al secondo giorno qui, cerca dei gatti.', '17:12. MMysticat, второй день на сервере, ищет кошек.'),
        say: [['TofuuqMC', 'can you sleep?'], ['MMysticat', 'sure'], ['TofuuqMC', 'are you in any team btw?'], ['MMysticat', 'no'], ['MMysticat', 'have you ever found a village with any kind of cats?'], ['TofuuqMC', 'there is one near spawn']] },
      { text: L('17:42. Aresbello10 has a team in mind. Nobody answers.', '17:42. Aresbello10 ha in mente un team. Nessuno risponde.', '17:42. У Aresbello10 есть идея команды. Никто не отвечает.'),
        say: [['Aresbello10', 'yo TofuuqMC we gotta team up: me, you and Miky_tiratore'], ['Aresbello10', 'why is nobody talking guys?']] },
      { text: L('18:18. A request for this journal. Recorded.', '18:18. Una richiesta per questo diario. Registrata.', '18:18. Просьба к этой хронике. Записано.'),
        say: [['Aresbello10', 'i just placed a sign at somebody\'s base, record this Journal']] },
    ] },
    { id: 'warden', time: '18:25', title: L('Creepers are pure evil', 'I creeper sono il male', 'Криперы — чистое зло'), beats: [
      { text: L('18:25. A creeper gets Aresbello10.', '18:25. Un creeper prende Aresbello10.', '18:25. Aresbello10 подрывает крипер.'),
        say: [['Aresbello10', 'frick'], ['LuckyFirstGold', 'Creepers are pure evil']] },
      { text: L('18:51. Where it happened.', '18:51. Dove è successo.', '18:51. Где это случилось.'),
        say: [['Aresbello10', 'i just escaped a warden by going to spawn'], ['LuckyFirstGold', 'Were you in an Ancient City?'], ['Aresbello10', 'yeah'], ['Aresbello10', 'found it after I died there']] },
      { text: L('How it happened.', 'Come è successo.', 'Как это случилось.'),
        say: [['Aresbello10', 'i swear that creepers dont do damage in water'], ['Aresbello10', 'he one-shots me full health'], ['Aresbello10', 'right on top of falling water over the ancient city'], ['Aresbello10', 'my stuff fell all over the place'], ['Aresbello10', 'i summoned like 6 wardens']] },
      { text: L('18:54. Before logging off, a present for LuckyFirstGold. At 18:59 Aresbello10 finds something lost. At 19:00, gone.',
                '18:54. Prima di uscire, un regalo per LuckyFirstGold. Alle 18:59 Aresbello10 ritrova una cosa persa. Alle 19:00 esce.',
                '18:54. Перед выходом — подарок для LuckyFirstGold. В 18:59 Aresbello10 находит потерянное. В 19:00 выходит из игры.'),
        say: [['Aresbello10', 'so I\'m going to gift you something'], ['LuckyFirstGold', 'tysm'], ['Aresbello10', 'real useful'], ['Aresbello10', 'found my ball']] },
    ] },
    { id: 'seven', time: '18:39', title: L('Seven', 'Sette', 'Семь'), beats: [
      { text: L('18:39. MMysticat\'s second day. An enderman.', '18:39. Secondo giorno di MMysticat. Un enderman.', '18:39. Второй день MMysticat. Эндермен.') },
      { text: L('18:56. A web, next to LuckyFirstGold. A few seconds later, dead.',
                '18:56. Una ragnatela, accanto a LuckyFirstGold. Pochi secondi dopo, la morte.',
                '18:56. Паутина, рядом LuckyFirstGold. Через несколько секунд — смерть.'),
        say: [['LuckyFirstGold', 'He is in the web'], ['MMysticat', '??'], ['LuckyFirstGold', 'That was not me'], ['LuckyFirstGold', 'I swear']] },
      { text: L('18:57, a minute later, a fall, at MikyTiratore\'s hand.', '18:57, un minuto dopo, una caduta, per mano di MikyTiratore.', '18:57, через минуту, падение — от руки MikyTiratore.'),
        say: [['MikyTiratore', 'wopsi']] },
      { text: L('19:02, a zombie. A question about pearls.', '19:02, uno zombie. Una domanda sulle perle.', '19:02 — зомби. Вопрос про жемчуг.'),
        say: [['MMysticat', 'why do ender pearls take half of my health'], ['MikyTiratore', 'beacouse u dont have good armor']] },
      { text: L('19:32, a creeper. At 19:52, something else.', '19:32, un creeper. Alle 19:52, qualcos\'altro.', '19:32 — крипер. В 19:52 — кое-что другое.'),
        say: [['MMysticat', 'something fell out of the sky and almost hit my house'], ['MikyTiratore', 'crazy']] },
      { text: L('20:35 and 21:01. Shido93 comes down out of the sky with Fallen Angel, twice. Seven deaths. Then Shido93 calls.',
                '20:35 e 21:01. Shido93 piomba dal cielo con Fallen Angel, due volte. Sette morti. Poi Shido93 chiama.',
                '20:35 и 21:01. Shido93 обрушивается с неба с Fallen Angel — дважды. Семь смертей. А потом Shido93 зовёт.'),
        say: [['Shido93', 'mystic'], ['Shido93', 'come get your loot']] },
    ] },
    { id: 'second', time: '19:24', title: L('That was not me', 'Non sono stato io', 'Это был не я'), beats: [
      { text: L('19:24. LuckyFirstGold, somewhere far from spawn, and it is getting dark.',
                '19:24. LuckyFirstGold, da qualche parte lontano dallo spawn, e si fa buio.',
                '19:24. LuckyFirstGold где-то далеко от спавна, и темнеет.') },
      { text: L('19:26. LuckyFirstGold says something. Not in chat, and not to anyone online.',
                '19:26. LuckyFirstGold dice qualcosa. Non in chat, e non a qualcuno online.',
                '19:26. LuckyFirstGold что-то произносит. Не в чат и никому из тех, кто в игре.') },
      { text: L('For the next two minutes LuckyFirstGold moves faster than the server can follow. The server\'s log fills with complaints.',
                'Per i due minuti successivi LuckyFirstGold si muove più veloce di quanto il server riesca a seguire. Il log del server si riempie di proteste.',
                'Следующие две минуты LuckyFirstGold движется быстрее, чем сервер успевает следить. Лог сервера забивается жалобами.') },
      { text: L('19:28. Then it stops, and something goes quiet for a while. It is not the first time.',
                '19:28. Poi si ferma, e qualcosa resta in silenzio per un po\'. Non è la prima volta.',
                '19:28. Потом всё кончается, и что-то надолго затихает. Уже не в первый раз.') },
      { text: L('Back at 18:56, in the web, LuckyFirstGold swore it was not him. Maybe it wasn\'t.',
                'Alle 18:56, nella ragnatela, LuckyFirstGold giurava di non essere stato lui. Forse non lo era.',
                'В 18:56, у паутины, LuckyFirstGold клялся, что это был не он. Может, и правда не он.'),
        say: [['LuckyFirstGold', 'That was not me'], ['LuckyFirstGold', 'I swear']] },
    ] },
    { id: 'caduto', time: '19:42', title: L('Caduto', 'Caduto', 'Caduto'), beats: [
      { text: L('19:42. MikyTiratore, a creeper.', '19:42. MikyTiratore, un creeper.', '19:42. MikyTiratore — крипер.') },
      { text: L('20:10 and 20:11, two zombies. 20:25, two more, thirty seconds apart. 20:28, an iron golem.',
                '20:10 e 20:11, due zombie. 20:25, altri due, a trenta secondi l\'uno dall\'altro. 20:28, un golem di ferro.',
                '20:10 и 20:11 — два зомби. 20:25 — ещё два, с разницей в тридцать секунд. 20:28 — железный голем.') },
      { text: L('20:42, two drowned, ten seconds apart. 21:01, lava. 21:38, another drowned. Ten deaths.',
                '20:42, due annegati, a dieci secondi l\'uno dall\'altro. 21:01, la lava. 21:38, un altro annegato. Dieci morti.',
                '20:42 — два утопленника, с разницей в десять секунд. 21:01 — лава. 21:38 — ещё один утопленник. Десять смертей.') },
      { text: L('21:58.', '21:58.', '21:58.'),
        say: [['MikyTiratore', 'guys'], ['MikyTiratore', 'caduto'], ['ItsSt4rdust', 'what?']] },
    ] },
    { id: 'back', time: '20:10', title: L('Funny how we\'re back', 'Che strano essere di nuovo qui', 'Забавно, что мы снова здесь'), beats: [
      { text: L('20:10. fragganox is back, and looking for a team.', '20:10. fragganox è di nuovo online, e cerca un team.', '20:10. fragganox снова в игре и ищет команду.'),
        say: [['fragganox', 'who\'s down to team'], ['GoofyIsHere_', 'maybe'], ['fragganox', 'u got a base?'], ['GoofyIsHere_', 'no i just became homeless'], ['GoofyIsHere_', 'half joking lmao']] },
      { text: L('20:19. Waffles_and_Dogs is back too. At 20:23 amoregore joins for the first time.',
                '20:19. Torna anche Waffles_and_Dogs. Alle 20:23 amoregore entra per la prima volta.',
                '20:19. Возвращается и Waffles_and_Dogs. В 20:23 впервые заходит amoregore.'),
        say: [['Waffles_and_Dogs', 'yo'], ['GoofyIsHere_', 'yo'], ['ItsSt4rdust', 'yo'], ['Waffles_and_Dogs', 'can i get gear?'], ['GoofyIsHere_', 'no']] },
      { text: L('20:40. Shido93 against fragganox.', '20:40. Shido93 contro fragganox.', '20:40. Shido93 против fragganox.'),
        say: [['Shido93', '3'], ['Shido93', '2'], ['Shido93', '1'], ['Shido93', 'GO'], ['fragganox', 'how did u break cobweb so fast'], ['fragganox', 'i hv a totem'], ['Shido93', 'ye'], ['fragganox', 'since when']] },
      { text: L('Somebody gives Waffles_and_Dogs gear after all. Between 20:50 and 20:56: Postmortal, Cover Me in Debris and Sky\'s the Limit.',
                'Alla fine qualcuno l\'equipaggiamento a Waffles_and_Dogs lo dà. Tra le 20:50 e le 20:56: Postmortal, Cover Me in Debris e Sky\'s the Limit.',
                'В итоге кто-то всё же даёт Waffles_and_Dogs снаряжение. С 20:50 до 20:56 — Postmortal, Cover Me in Debris и Sky\'s the Limit.'),
        say: [['Waffles_and_Dogs', 'can we take a screenie btw us 4?'], ['Waffles_and_Dogs', 'btw star thx for the gear']] },
      { text: L('21:06. Old times.', '21:06. I vecchi tempi.', '21:06. Старые времена.'),
        say: [['Waffles_and_Dogs', 'bruh we were friends for so long lol'], ['Waffles_and_Dogs', 'funny how were back'], ['Waffles_and_Dogs', 'also what happened with davethegex'], ['Waffles_and_Dogs', 'bro i miss him LOL']] },
      { text: L('21:21. This journal comes up again.', '21:21. Si torna a parlare di questo diario.', '21:21. Снова речь об этой хронике.'),
        say: [['Waffles_and_Dogs', 'u died to fall damage like 10 min after server start'], ['Waffles_and_Dogs', 'in journal lmao']] },
      { text: L('22:02. Starsteel.', '22:02. Starsteel.', '22:02. Starsteel.'),
        say: [['Waffles_and_Dogs', 'we got reversed chestplates lmao'], ['GoofyIsHere_', 'how did u get starsteel lmao'], ['Waffles_and_Dogs', 'grinded'], ['GoofyIsHere_', 'HMMMMMMMMMMMMMMMM'], ['Waffles_and_Dogs', 'staring contest?'], ['GoofyIsHere_', 'i alr won']] },
    ] },
    { id: 'flawless', time: '21:31', title: L('A cinematic getaway', 'Una fuga da film', 'Киношный побег'), beats: [
      { text: L('21:31. ItsSt4rdust at the forge. By 22:12, ten Flawless pieces.', '21:31. ItsSt4rdust alla forgia. Entro le 22:12, dieci pezzi Flawless.', '21:31. ItsSt4rdust у кузни. К 22:12 — десять вещей Flawless.') },
      { text: L('22:58. Excavity and ItsSt4rdust, trying things out.', '22:58. Excavity e ItsSt4rdust fanno delle prove.', '22:58. Excavity и ItsSt4rdust кое-что проверяют.'),
        say: [['Excavity', 'hearts?'], ['ItsSt4rdust', '7'], ['Excavity', 'not that much damage then'], ['Excavity', '4 hearts'], ['ItsSt4rdust', 'I wanted to do a cinematic getaway']] },
      { text: L('23:01, one more line no player wrote: "The stars were one short tonight."', '23:01, un\'altra riga che nessun giocatore ha scritto: "The stars were one short tonight."', '23:01 — ещё одна строка, которую не писал ни один игрок: "The stars were one short tonight."') },
    ] },
  ],
  // name, hours online, deaths and kills of other players (minutes since midnight)
  players: [
    ['MikyTiratore', 2.4, [1182, 1211, 1211.7, 1225.3, 1225.8, 1228.8, 1242.9, 1243.1, 1261.3, 1299], [1138]],
    ['MMysticat', 4.2, [1119.3, 1137, 1138, 1142.1, 1172.7, 1236, 1261.5], []], ['fragganox', 1.9, [1259.1, 1261.6], []],
    ['Aresbello10', 1.7, [1105.2], []], ['Shido93', .5, [], [1236, 1261.5]], ['LuckyFirstGold', 3, [], [1137]],
    ['Excavity', 11.4, [], []], ['ItsSt4rdust', 2.8, [], []], ['TofuuqMC', 1.7, [], []], ['Waffles_and_Dogs', 1.5, [], []], ['GoofyIsHere_', 1.3, [], []],
  ],
  countLead: L('The whole day. Twenty deaths, four at another player\'s hand. MikyTiratore dies ten times, MMysticat seven.', 'Tutta la giornata. Venti morti, quattro per mano di un altro giocatore. MikyTiratore muore dieci volte, MMysticat sette.', 'Весь день. Двадцать смертей, четыре из них — от рук других игроков. MikyTiratore погибает десять раз, MMysticat — семь.'),
  end: L('23:49. Excavity is back once more: o/', '23:49. Excavity torna ancora una volta: o/', '23:49. Excavity снова в игре: o/'),
  source: L('Taken from the server\'s own Chronicle and log, for the whole day. Chat lines are the players\' words; some lines between them are left out. Staff and their tests are left out of the story, and staff out of the count.', 'Tratto dal Chronicle e dal log del server, per tutta la giornata. Le righe di chat sono parole dei giocatori; alcune in mezzo sono state tolte. Lo staff e i suoi test sono fuori dal racconto, e lo staff è fuori dal conto.', 'По записям Chronicle и логу самого сервера, за весь день. Реплики — слова игроков, часть строк между ними опущена. Администрация и её тесты не входят в рассказ, а сама администрация — в итог.'),
};
const DAY7 = {
  id: 7, cover: 'cover7', from: 0, to: 1440, ticks: [[0, '00:00'], [360, '06:00'], [720, '12:00'], [1080, '18:00'], [1440, '24:00']],
  title: L('Day seven', 'Giorno sette', 'День седьмой'),
  date: L('Season 3, Friday 18 December 2026', 'Stagione 3, venerdì 18 dicembre 2026', 'Сезон 3, пятница, 18 декабря 2026'),
  lead: L('A stick-up at spawn, a burnt crater nobody should go near, and a parasite. In the evening the sky tears open, something smiling wins every game, and LuckyFirstGold kills a teammate.', 'Una rapina allo spawn, un cratere bruciato a cui è meglio non avvicinarsi, e un parassita. In serata il cielo si squarcia, qualcosa di sorridente vince ogni partita, e LuckyFirstGold uccide un compagno di team.', 'Ограбление на спавне, выжженный кратер, к которому лучше не подходить, и паразит. Вечером небо разрывается, что-то улыбчивое выигрывает каждую игру, а LuckyFirstGold убивает союзника.'),
  askSub: L('Day seven: a stick-up, a crater, a parasite, and a friend nobody beats.', 'Giorno sette: una rapina, un cratere, un parassita, e un amico che nessuno batte.', 'День седьмой: ограбление, кратер, паразит и друг, которого никто не побеждает.'),
  chapters: [
    { id: 'sleep', time: '00:09', title: L('Please sleep', 'Dormite, per favore', 'Пожалуйста, ложитесь спать'), beats: [
      { text: L('00:09. Just past midnight. fragganox asks for one thing.', '00:09. Appena passata la mezzanotte. fragganox chiede una cosa sola.', '00:09. Только что за полночь. fragganox просит об одном.'),
        say: [['fragganox', 'please sleep'], ['Excavity', 'cant'], ['Excavity', 'not at base'], ['fragganox', 'ok']] },
      { text: L('So fragganox goes to the Nether instead. 00:23, Hot Stuff. 00:25, A Terrible Fortress.',
                'Allora fragganox va nel Nether. 00:23, Hot Stuff. 00:25, A Terrible Fortress.',
                'Тогда fragganox отправляется в Незер. 00:23 — Hot Stuff. 00:25 — A Terrible Fortress.') },
      { text: L('Then the server is quiet until morning.', 'Poi il server resta in silenzio fino al mattino.', 'Потом на сервере тихо до самого утра.') },
    ] },
    { id: 'oldsmp', time: '10:05', title: L('That old SMP', 'Quel vecchio SMP', 'Тот старый SMP'), beats: [
      { text: L('10:05. MMysticat, alone on the server, thinking about something else.', '10:05. MMysticat, senza nessun altro sul server, pensa ad altro.', '10:05. На сервере только MMysticat, и мысли — о другом.'),
        say: [['MMysticat', 'i feel like some things cannot be replaced'], ['MMysticat', 'that old smp....']] },
      { text: L('10:52, a fall. 10:54, a skeleton in the Nether. 10:55, another fall.', '10:52, una caduta. 10:54, uno scheletro nel Nether. 10:55, un\'altra caduta.', '10:52 — падение. 10:54 — скелет в Незере. 10:55 — ещё одно падение.') },
      { text: L('11:49, a creeper. 11:50, a skeleton again. Five deaths before lunch.', '11:49, un creeper. 11:50, di nuovo uno scheletro. Cinque morti prima di pranzo.', '11:49 — крипер. 11:50 — снова скелет. Пять смертей до обеда.') },
      { text: L('17:19. Back in the evening, with carrots for anyone who wants them. Nobody does. 17:26, a zombie. Six.',
                '17:19. Di nuovo online la sera, con carote per chi le vuole. Nessuno le vuole. 17:26, uno zombie. Sei.',
                '17:19. Вечером MMysticat снова в игре — с морковкой для всех желающих. Желающих нет. 17:26 — зомби. Шесть.'),
        say: [['MMysticat', 'want carrots?'], ['MMysticat', 'want carrots'], ['MMysticat', 'ok']] },
    ] },
    { id: 'stickup', time: '13:52', title: L('This is a stick up', 'Questa è una rapina', 'Это ограбление'), beats: [
      { text: L('13:52. Excavity, at spawn, wants fragganox there too.', '13:52. Excavity, allo spawn, vuole lì anche fragganox.', '13:52. Excavity на спавне и хочет видеть там и fragganox.'),
        say: [['Excavity', 'fragganox come to spawn rq'], ['Excavity', 'pretty please'], ['fragganox', 'im coming give me 5 mins'], ['fragganox', 'hope u aint ganna kill me'], ['Excavity', 'I wont its funny']] },
      { text: L('13:54. It is not that kind of funny.', '13:54. Non è quel tipo di divertente.', '13:54. Не настолько смешно.'),
        say: [['Excavity', 'this is a stick up, drop all your valluable loot'], ['fragganox', 'give me ur valueable loot']] },
      { text: L('13:56. fragganox has nothing left to give.', '13:56. fragganox non ha più niente da dare.', '13:56. Отдавать fragganox уже нечего.'),
        say: [['fragganox', 'i burnt my wifi echest'], ['fragganox', 'lwk have to go tn'], ['fragganox', 'i didnt take anything'], ['Excavity', 'dw dw'], ['fragganox', 'byeee'], ['Excavity', 'o/']] },
    ] },
    { id: 'crater', time: '16:03', title: L('A big, scary monster', 'Un mostro grosso e spaventoso', 'Большой страшный монстр'), beats: [
      { text: L('16:03. LuckyFirstGold walks into a Nether fortress for the first time.', '16:03. LuckyFirstGold entra per la prima volta in una fortezza del Nether.', '16:03. LuckyFirstGold впервые заходит в крепость Незера.'),
        say: [['Waffles_and_Dogs', 'is it rlly ur first time in a fortress?'], ['LuckyFirstGold', 'yeah'], ['Waffles_and_Dogs', 'i havent gone to one yet']] },
      { text: L('16:04. Up in the overworld, Waffles_and_Dogs finds something in the ground.', '16:04. Su nell\'overworld, Waffles_and_Dogs trova qualcosa nel terreno.', '16:04. Наверху, в обычном мире, Waffles_and_Dogs находит кое-что в земле.'),
        say: [['Waffles_and_Dogs', 'ayo wtf i found a weirdass looking crater'], ['Waffles_and_Dogs', 'in the ground like its burnt'], ['LuckyFirstGold', 'OH'], ['LuckyFirstGold', 'Get out of there'], ['LuckyFirstGold', 'A big, scary monster lives there'], ['Waffles_and_Dogs', 'is it u?'], ['Waffles_and_Dogs', 'jk ik ur in the nether']] },
      { text: L('16:16. LuckyFirstGold explains, a little proudly, that the crater was almost full strength. Full strength of what, LuckyFirstGold doesn\'t say.',
                '16:16. LuckyFirstGold spiega, con un po\' di orgoglio, che quel cratere era quasi a piena potenza. Piena potenza di cosa, LuckyFirstGold non lo dice.',
                '16:16. LuckyFirstGold не без гордости объясняет, что кратер — это почти полная сила. Сила чего — LuckyFirstGold не говорит.'),
        say: [['Waffles_and_Dogs', 'tf']] },
      { text: L('16:56. At spawn, Excavity has a question.', '16:56. Allo spawn, Excavity ha una domanda.', '16:56. На спавне у Excavity есть вопрос.'),
        say: [['Excavity', 'LuckyFirstGold Do you know who destroyed my entire trap over here?'], ['LuckyFirstGold', 'No'], ['LuckyFirstGold', 'sorry'], ['Excavity', 'damn that hurt'], ['LuckyFirstGold', 'I can\'t control it sometimes'], ['Excavity', 'dw']] },
    ] },
    { id: 'parasite', time: '17:22', title: L('A parasite', 'Un parassita', 'Паразит'), beats: [
      { text: L('17:22. LuckyFirstGold wants to know who Waffles_and_Dogs is against.', '17:22. LuckyFirstGold vuole sapere contro chi è Waffles_and_Dogs.', '17:22. LuckyFirstGold хочет знать, против кого Waffles_and_Dogs.'),
        say: [['LuckyFirstGold', 'Waffles, who are your enemies on the server?'], ['Waffles_and_Dogs', 'idk'], ['Waffles_and_Dogs', 'who r u with?'], ['LuckyFirstGold', 'I\'m with Goofy and Tofuu'], ['Waffles_and_Dogs', 'WHO r ur enemies'], ['LuckyFirstGold', 'Shido']] },
      { text: L('17:29. Then, out of nowhere:', '17:29. Poi, dal nulla:', '17:29. А потом, ни с того ни с сего:'),
        say: [['LuckyFirstGold', 'Hey Waffles'], ['Waffles_and_Dogs', 'hej'], ['LuckyFirstGold', 'Where were you a minute ago?'], ['Waffles_and_Dogs', 'in a nether portal?'], ['LuckyFirstGold', 'So, I\'m having hallucinations'], ['Waffles_and_Dogs', '?'], ['LuckyFirstGold', 'Nevermind']] },
      { text: L('17:38. A line in chat that no player wrote: "The wells taste of iron."', '17:38. Una riga in chat che nessun giocatore ha scritto: "The wells taste of iron."', '17:38. Строка в чате, которую не писал ни один игрок: "The wells taste of iron."'),
        say: [['Waffles_and_Dogs', 'thats creepy asf']] },
      { text: L('17:44. Waffles_and_Dogs has a theory.', '17:44. Waffles_and_Dogs ha una teoria.', '17:44. У Waffles_and_Dogs есть теория.'),
        say: [['Waffles_and_Dogs', 'btw lucky i can see u'], ['LuckyFirstGold', 'I know'], ['Waffles_and_Dogs', 'isnt a demon inside someone tuff'], ['LuckyFirstGold', 'I would say it\'s a parasite'], ['Waffles_and_Dogs', 'WOW'], ['Waffles_and_Dogs', 'i also have a parasite'], ['LuckyFirstGold', 'What kind of parasite is this?'], ['Waffles_and_Dogs', 'lemme show u soon']] },
    ] },
    { id: 'friendship', time: '17:59', title: L('Friendship is deadly', 'L\'amicizia uccide', 'Дружба смертельна'), beats: [
      { text: L('17:59. Two lines no player wrote, a few seconds apart: "Somewhere, a universe just went out." "The stars over a world you\'ve never seen have stopped moving."',
                '17:59. Due righe che nessun giocatore ha scritto, a pochi secondi l\'una dall\'altra: "Somewhere, a universe just went out." "The stars over a world you\'ve never seen have stopped moving."',
                '17:59. Две строки, которые не писал ни один игрок, с разницей в несколько секунд: "Somewhere, a universe just went out." "The stars over a world you\'ve never seen have stopped moving."') },
      { text: L('Then the sky over spawn tears open. LuckyFirstGold and CrafterRa step into it. Two minutes later it closes again, quietly, as if hoping nobody noticed. At 18:00, the Cold Forge can be crafted.',
                'Poi il cielo sopra lo spawn si squarcia. LuckyFirstGold e CrafterRa ci entrano. Due minuti dopo si richiude, in silenzio, come sperando che nessuno se ne sia accorto. Alle 18:00 si può craftare la Forgia Fredda.',
                'Потом небо над спавном разрывается. LuckyFirstGold и CrafterRa шагают внутрь. Через две минуты разрыв тихо закрывается, будто надеясь, что никто не заметил. В 18:00 можно скрафтить Холодную кузницу.') },
      { text: L('18:06. Something smiling asks who wants to play. LuckyFirstGold, Waffles_and_Dogs and CrafterRa say yes.',
                '18:06. Qualcosa di sorridente chiede chi vuole giocare. LuckyFirstGold, Waffles_and_Dogs e CrafterRa dicono di sì.',
                '18:06. Что-то улыбчивое спрашивает, кто хочет поиграть. LuckyFirstGold, Waffles_and_Dogs и CrafterRa соглашаются.'),
        say: [['LuckyFirstGold', 'We are going to die :sob:'], ['CrafterRa', 'yeses'], ['Waffles_and_Dogs', 'TF I DIED'], ['Waffles_and_Dogs', 'BRO']] },
      { text: L('18:08. Nobody wins. Nobody ever does.', '18:08. Nessuno vince. Nessuno vince mai.', '18:08. Никто не побеждает. Никто никогда не побеждает.'),
        say: [['LuckyFirstGold', 'The most difficult boss'], ['CrafterRa', 'friendship is deadly'], ['CrafterRa', 'now im become death the destroyer of worlds'], ['Waffles_and_Dogs', 'nah its me'], ['Waffles_and_Dogs', 'i once killed luckyfirstgold'], ['CrafterRa', 'it was just a oppenheimer refrence']] },
      { text: L('18:12. LuckyFirstGold strikes down CrafterRa, who has only just started playing here. Waffles_and_Dogs, still alive, takes it well.',
                '18:12. LuckyFirstGold abbatte CrafterRa, che qui ha appena cominciato a giocare. Waffles_and_Dogs, ancora in vita, la prende bene.',
                '18:12. LuckyFirstGold сражает CrafterRa — новичка на сервере. Waffles_and_Dogs всё ещё в живых и воспринимает это хорошо.'),
        say: [['Waffles_and_Dogs', 'im the best bcz im still nonchalantly living my life'], ['Waffles_and_Dogs', 'HAHAHAHAHAHAHAAHAAHHAHAHAHA'], ['LuckyFirstGold', 'gg']] },
    ] },
    { id: 'gone', time: '18:22', title: L('It\'s gone', 'Non c\'è più', 'Его больше нет'), beats: [
      { text: L('18:22. GoofyIsHere_ is back, and something is missing.', '18:22. Torna GoofyIsHere_, e manca qualcosa.', '18:22. GoofyIsHere_ снова в игре, и кое-чего не хватает.'),
        say: [['GoofyIsHere_', 'theres no nether portal'], ['LuckyFirstGold', 'It\'s gone'], ['GoofyIsHere_', 'why?'], ['LuckyFirstGold', 'Kei broke the portal']] },
      { text: L('18:25. Waffles_and_Dogs wants a rematch from April.', '18:25. Waffles_and_Dogs vuole la rivincita di aprile.', '18:25. Waffles_and_Dogs хочет реванш за апрель.'),
        say: [['Waffles_and_Dogs', 'lucky wanna 1v1 in playtest?'], ['LuckyFirstGold', 'I\'m a bit busy right now'], ['Waffles_and_Dogs', 'lucky wanna 1v1 in playtest?'], ['Waffles_and_Dogs', 'lucky wanna 1v1 in playtest?'], ['Waffles_and_Dogs', 'lucky wanna 1v1 in playtest?'], ['Waffles_and_Dogs', 'lucky wanna 1v1 in playtest?'], ['LuckyFirstGold', 'no']] },
      { text: L('18:28, once more, a line no player wrote: "The stars were one short tonight."', '18:28, ancora una volta, una riga che nessun giocatore ha scritto: "The stars were one short tonight."', '18:28 — снова строка, которую не писал ни один игрок: "The stars were one short tonight."') },
    ] },
    { id: 'refused', time: '19:10', title: L('It refused', 'Si è rifiutata', 'Отказалась'), beats: [
      { text: L('19:10. TofuuqMC falls in the Nether. A minute later, a statement for this journal.', '19:10. TofuuqMC cade nel Nether. Un minuto dopo, una dichiarazione per questo diario.', '19:10. TofuuqMC падает в Незере. Через минуту — заявление для этой хроники.'),
        say: [['TofuuqMC', 'my explanation: i thought scafolding would catch me but ig it refused']] },
      { text: L('19:16. Getting the things back.', '19:16. Recuperare la roba.', '19:16. Возвращаем вещи.'),
        say: [['TofuuqMC', 'OBSIDIAN'], ['TofuuqMC', 'perals and ladder'], ['TofuuqMC', 'grab that and go to spawn'], ['LuckyFirstGold', 'Are we cooked?']] },
      { text: L('19:22. LuckyFirstGold kills TofuuqMC, a teammate. Then tells something, out loud, exactly what LuckyFirstGold thinks of it.',
                '19:22. LuckyFirstGold uccide TofuuqMC, del suo stesso team. Poi dice a qualcosa, ad alta voce, esattamente cosa ne pensa.',
                '19:22. LuckyFirstGold убивает TofuuqMC, союзника по команде. А потом вслух высказывает чему-то всё, что о нём думает.'),
        say: [['LuckyFirstGold', 'We are so unlucky'], ['TofuuqMC', 'i at spawn'], ['LuckyFirstGold', 'Tofuu where are you? :sob:']] },
      { text: L('19:37. An explanation, of sorts: something took hold of LuckyFirstGold, and almost killed Tofuu. By 19:53, things are looking up.',
                '19:37. Una specie di spiegazione: qualcosa ha preso il controllo di LuckyFirstGold, e per poco non ha ucciso Tofuu. Alle 19:53 le cose vanno meglio.',
                '19:37. Что-то вроде объяснения: нечто взяло LuckyFirstGold под контроль и чуть не убило Tofuu. К 19:53 дела налаживаются.'),
        say: [['LuckyFirstGold', 'We are rich now'], ['LuckyFirstGold', 'Most likely, a rift just appeared there'], ['LuckyFirstGold', 'I\'ll probably go to the Rift']] },
    ] },
    { id: 'finaly', time: '22:01', title: L('FINALY', 'FINALY', 'FINALY'), beats: [
      { text: L('22:01. MikyTiratore is back.', '22:01. Torna MikyTiratore.', '22:01. MikyTiratore снова в игре.'),
        say: [['MikyTiratore', 'FINALY'], ['GoofyIsHere_', 'yo miky'], ['GoofyIsHere_', 'im coming after u'], ['MikyTiratore', 'WHY']] },
      { text: L('A minute later, an inventory check.', 'Un minuto dopo, un controllo dell\'inventario.', 'Через минуту — проверка инвентаря.'),
        say: [['TofuuqMC', 'Miky do you have starsteel shards?'], ['MikyTiratore', 'nope'], ['GoofyIsHere_', 'do u have netherite?'], ['MikyTiratore', 'nope'], ['TofuuqMC', 'he wont kill btw'], ['TofuuqMC', 'or we wont'], ['TofuuqMC', 'or i wont'], ['MikyTiratore', 'top']] },
      { text: L('Somewhere in between, at 22:01, the line from two nights ago comes back: "Somewhere below, something turned over in its sleep."',
                'Da qualche parte in mezzo, alle 22:01, torna la riga di due notti fa: "Somewhere below, something turned over in its sleep."',
                'Где-то посреди этого, в 22:01, возвращается строка двухдневной давности: "Somewhere below, something turned over in its sleep."') },
    ] },
  ],
  // name, hours online, deaths and kills of other players (minutes since midnight)
  players: [
    ['MMysticat', 3.7, [652, 654.3, 655.7, 709.1, 710.2, 1046.1], []], ['TofuuqMC', 1.7, [1150.7, 1162.6], []], ['CrafterRa', 6.2, [1092.1], []],
    ['LuckyFirstGold', 4, [], [1092.1, 1162.6]], ['Excavity', 3.3, [], []], ['MikyTiratore', 2.1, [], []], ['Waffles_and_Dogs', 1.9, [], []],
    ['fragganox', 1.3, [], []], ['GoofyIsHere_', 1, [], []], ['keibongo', .1, [], []],
  ],
  countLead: L('The whole day. Nine deaths, two at another player\'s hand, both LuckyFirstGold\'s. MMysticat dies six times.', 'Tutta la giornata. Nove morti, due per mano di un altro giocatore, tutte e due di LuckyFirstGold. MMysticat muore sei volte.', 'Весь день. Девять смертей, две — от рук другого игрока, и обе на счету LuckyFirstGold. MMysticat погибает шесть раз.'),
  end: L('22:06. MikyTiratore: "yo guys do u have strings?"', '22:06. MikyTiratore: "yo guys do u have strings?"', '22:06. MikyTiratore: "yo guys do u have strings?"'),
  source: L('Taken from the server\'s own Chronicle and log, for the whole day. Chat lines are the players\' words; some lines between them are left out. Staff and their tests are left out of the story, and staff out of the count. Deaths inside events don\'t count.', 'Tratto dal Chronicle e dal log del server, per tutta la giornata. Le righe di chat sono parole dei giocatori; alcune in mezzo sono state tolte. Lo staff e i suoi test sono fuori dal racconto, e lo staff è fuori dal conto. Le morti dentro gli eventi non contano.', 'По записям Chronicle и логу самого сервера, за весь день. Реплики — слова игроков, часть строк между ними опущена. Администрация и её тесты не входят в рассказ, а сама администрация — в итог. Смерти внутри ивентов не считаются.'),
};
const DAY8 = {
  id: 8, cover: 'cover8', from: 0, to: 1440, ticks: [[0, '00:00'], [360, '06:00'], [720, '12:00'], [1080, '18:00'], [1440, '24:00']],
  title: L('Day eight', 'Giorno otto', 'День восьмой'),
  date: L('Season 3, Saturday 19 December 2026', 'Stagione 3, sabato 19 dicembre 2026', 'Сезон 3, суббота, 19 декабря 2026'),
  lead: L('A head for a base, a destroyer of multiverses nobody turns up for, and a vote about a bug. In the evening The Overgrowth opens, Morwen falls, and Aresbello10 remembers a promise.', 'Una testa in cambio di una base, un distruttore di multiversi per cui non si presenta nessuno, e una votazione su un bug. In serata si apre The Overgrowth, Morwen cade, e Aresbello10 si ricorda di una promessa.', 'Голова в обмен на базу, разрушитель мультивселенных, к которому никто не выходит, и голосование из-за бага. Вечером открывается The Overgrowth, Morwen падает, а Aresbello10 вспоминает об обещании.'),
  askSub: L('Day eight: a head, a vote, a vault grown over, and a promise.', 'Giorno otto: una testa, una votazione, un caveau ricoperto di rovi, e una promessa.', 'День восьмой: голова, голосование, заросшее хранилище и обещание.'),
  chapters: [
    { id: 'early', time: '10:06', title: L('Everything has its time', 'Ogni cosa ha il suo tempo', 'Всему своё время'), beats: [
      { text: L('10:06. Aresbello10 expected more company this early. nantag has a question from the first day.', '10:06. Aresbello10 si aspettava più gente a quest\'ora. nantag ha una domanda che viene dal primo giorno.', '10:06. Aresbello10 ждал(а) больше народу в такую рань. У nantag есть вопрос ещё с первого дня.'),
        say: [['Aresbello10', 'i thought more people would be online rn'], ['nantag', 'non dovevi tipo uccidermi te?'], ['Aresbello10', 'ogni cosa ha il suo tempo'], ['nantag', 'someday somehow peggio di parrot']] },
      { text: L('11:03. MikyTiratore is building a new base, and Aresbello10 is moving house. At 11:08, a line no player wrote: "The ground is warm this morning. It has never been warm."',
                '11:03. MikyTiratore si sta facendo una base nuova, e Aresbello10 sta traslocando. Alle 11:08, una riga che nessun giocatore ha scritto: "The ground is warm this morning. It has never been warm."',
                '11:03. MikyTiratore строит новую базу, а Aresbello10 переезжает. В 11:08 — строка, которую не писал ни один игрок: "The ground is warm this morning. It has never been warm."'),
        say: [['MikyTiratore', 'STO FACENDO BASE NUOVA'], ['Aresbello10', 'ti porto veloce alla mia base così mi aiuti a trasferire roba'], ['MikyTiratore', 'lesc-gooooooo']] },
      { text: L('11:38. The villagers at Aresbello10\'s base have reset themselves, and the one that matters won\'t offer Fortune.', '11:38. I villager alla base di Aresbello10 si sono resettati da soli, e quello che conta non vuole dare Fortuna.', '11:38. Жители у базы Aresbello10 сбросились сами, а тот, что нужен, не даёт Удачу.'),
        say: [['Aresbello10', 'bro si sono resettati da soli'], ['MikyTiratore', 'nuuuuuuuuuuuuuuuuu'], ['Aresbello10', 'voglio fare fortuna sul piccone veloce'], ['Aresbello10', 'non mi vuole dare fortune']] },
      { text: L('12:02. They meet at spawn, with a horse and nowhere to put it. At 12:09 MikyTiratore has to go.', '12:02. Si ritrovano allo spawn, con un cavallo e nessun posto dove metterlo. Alle 12:09 MikyTiratore deve andare.', '12:02. Встреча на спавне — с лошадью, которую некуда деть. В 12:09 MikyTiratore пора уходить.'),
        say: [['Aresbello10', 'dove metto il cavallo ora che ci penso'], ['MikyTiratore', 'devo andareeeeeeeeeeeeeeeeeeee']] },
    ] },
    { id: 'gimme', time: '13:17', title: L('Gimme ur head', 'Dammi la tua testa', 'Отдай голову'), beats: [
      { text: L('13:17. TofuuqMC dies, and everything goes with it.', '13:17. TofuuqMC muore, e se ne va tutto.', '13:17. TofuuqMC погибает, и вместе с этим пропадает всё.'),
        say: [['TofuuqMC', 'tf'], ['TofuuqMC', 'my stuff are gone now so ig thats cool'], ['TofuuqMC', 'bro do you have free starsteel'], ['Waffles_and_Dogs', 'no srry']] },
      { text: L('13:22. Waffles_and_Dogs asks for a moment to flex. At 13:23 Waffles_and_Dogs kills TofuuqMC with a diamond sword.', '13:22. Waffles_and_Dogs chiede un momento per vantarsi. Alle 13:23 Waffles_and_Dogs uccide TofuuqMC con una spada di diamante.', '13:22. Waffles_and_Dogs просит минутку, чтобы похвастаться. В 13:23 Waffles_and_Dogs убивает TofuuqMC алмазным мечом.'),
        say: [['Waffles_and_Dogs', 'ok so cn i have a moment to flex'], ['TofuuqMC', 'ok'], ['TofuuqMC', 'im at spawn'], ['Waffles_and_Dogs', 'wheres ur head?'], ['TofuuqMC', 'YOUR SO STUPID']] },
      { text: L('13:28. Then a threat. Waffles_and_Dogs names a place. It\'s the wrong one.', '13:28. Poi una minaccia. Waffles_and_Dogs dice un posto. È quello sbagliato.', '13:28. Потом угроза. Waffles_and_Dogs называет место. Не то.'),
        say: [['Waffles_and_Dogs', 'TOFUU GIMME UR HEAD'], ['Waffles_and_Dogs', 'or im gonna leak ur base'], ['TofuuqMC', 'ok where is my base?'], ['TofuuqMC', 'thats the prison for Wyzz dumbass']] },
      { text: L('TofuuqMC and Wyzz111 are not a duo any more.', 'TofuuqMC e Wyzz111 non sono più un duo.', 'TofuuqMC и Wyzz111 больше не дуэт.'),
        say: [['Waffles_and_Dogs', 'u and wyzz are duos'], ['TofuuqMC', 'we abandoned that base'], ['Waffles_and_Dogs', 'did u backstab him??'], ['TofuuqMC', 'Nah he was just stupid and leaked our base'], ['TofuuqMC', 'to SHido and stardust'], ['TofuuqMC', 'so we lowk abandoned him']] },
    ] },
    { id: 'coal', time: '13:31', title: L('Coal for the naughty', 'Carbone per i cattivi', 'Уголь для непослушных'), beats: [
      { text: L('13:31. TofuuqMC has read this journal, and answers Aresbello10 a day late.', '13:31. TofuuqMC ha letto questo diario, e risponde ad Aresbello10 con un giorno di ritardo.', '13:31. TofuuqMC читает эту хронику и отвечает Aresbello10 с опозданием на день.'),
        say: [['TofuuqMC', 'Ares btw i checked the journal and you said you wanted to team? i was afk when you asked me that'], ['Aresbello10', 'because (i think) we aren\'t really good at PvP'], ['TofuuqMC', 'well i am kinda in a team already'], ['Aresbello10', 'so we form a coalition against the greater powers']] },
      { text: L('13:34. Aresbello10 has a stack of coal blocks, and a use for them.', '13:34. Aresbello10 ha uno stack di blocchi di carbone, e sa cosa farne.', '13:34. У Aresbello10 есть стак угольных блоков — и понятно, для чего.'),
        say: [['Aresbello10', 'i have a stack of blocks of coal guys'], ['Aresbello10', 'for all the naughty people on the server'], ['Aresbello10', 'you will all get coal']] },
      { text: L('13:36. Aresbello10\'s sulfur cube is gone. At 13:47, in broad daylight, a line no player wrote: "The stars were one short tonight."', '13:36. Il cubo di zolfo di Aresbello10 è sparito. Alle 13:47, in pieno giorno, una riga che nessun giocatore ha scritto: "The stars were one short tonight."', '13:36. Серный куб Aresbello10 исчез. В 13:47, средь бела дня, строка, которую не писал ни один игрок: "The stars were one short tonight."'),
        say: [['Aresbello10', 'NOOOO'], ['Aresbello10', 'my sulfur cube disappeared']] },
    ] },
    { id: 'nobody', time: '15:49', title: L('Nobody?', 'Nessuno?', 'Никого?'), beats: [
      { text: L('15:49. TofuuqMC kills GoofyIsHere_, a teammate, with a diamond spear.', '15:49. TofuuqMC uccide GoofyIsHere_, del suo stesso team, con una lancia di diamante.', '15:49. TofuuqMC убивает GoofyIsHere_, союзника по команде, алмазным копьём.') },
      { text: L('15:57. The sky announces Neutrax, Destroyer of Multiverses. He has ended ten thousand realities, and in twenty seconds he ends this one. Nobody steps into the tear. He waits: "...Hello? Is anyone going to... no? Nobody?" Then: "Fine. FINE. I have other multiverses to destroy, you know."',
                '15:57. Il cielo annuncia Neutrax, Distruttore di Multiversi. Ha posto fine a diecimila realtà, e tra venti secondi pone fine a questa. Nessuno entra nello squarcio. Lui aspetta: "...Hello? Is anyone going to... no? Nobody?" Poi: "Fine. FINE. I have other multiverses to destroy, you know."',
                '15:57. Небо возвещает: идёт Neutrax, Разрушитель Мультивселенных. Он покончил с десятью тысячами реальностей, и через двадцать секунд покончит с этой. В разрыв никто не входит. Он ждёт: "...Hello? Is anyone going to... no? Nobody?" А потом: "Fine. FINE. I have other multiverses to destroy, you know."') },
      { text: L('15:58. He tries again, and this time keibongo steps in. Neutrax falls in three hits. His entrance lasted 1:06; the fight, five seconds.', '15:58. Ci riprova, e stavolta keibongo entra. Neutrax cade in tre colpi. La sua entrata è durata 1:06; lo scontro, cinque secondi.', '15:58. Он пробует снова, и на этот раз keibongo входит. Neutrax падает с трёх ударов. Его появление длилось 1:06, бой — пять секунд.') },
      { text: L('16:01. Bob wants to play. keibongo, TofuuqMC and GoofyIsHere_ go. Nobody beats Bob. The longest anyone lasts is 1:26.', '16:01. Bob vuole giocare. Vanno keibongo, TofuuqMC e GoofyIsHere_. Nessuno batte Bob. Chi resiste di più arriva a 1:26.', '16:01. Bob хочет поиграть. Идут keibongo, TofuuqMC и GoofyIsHere_. Боба никто не побеждает. Дольше всех продержались 1:26.'),
        say: [['keibongo', 'miky join bobbbb'], ['MikyTiratore', 'i cant hear']] },
      { text: L('16:13. In the Nether, GoofyIsHere_ kills Waffles_and_Dogs with a starsteel sword.', '16:13. Nel Nether, GoofyIsHere_ uccide Waffles_and_Dogs con una spada di starsteel.', '16:13. В Незере GoofyIsHere_ убивает Waffles_and_Dogs мечом из звёздной стали.'),
        say: [['Waffles_and_Dogs', 'BRO GET OUT'], ['Waffles_and_Dogs', 'fuxk u'], ['GoofyIsHere_', 'L']] },
    ] },
    { id: 'vote', time: '16:46', title: L('Vote', 'Votate', 'Голосуем'), beats: [
      { text: L('16:46. Pape_2244 joins the season for the first time. Four minutes later, an enderman.', '16:46. Pape_2244 entra nella stagione per la prima volta. Quattro minuti dopo, un enderman.', '16:46. Pape_2244 впервые заходит в сезон. Через четыре минуты — эндермен.'),
        say: [['Pape_2244', 'non sapevo i fossero italiani']] },
      { text: L('16:56. Down in the Underworld, nantag falls out of the world. The Tempest Gem and the Lumen Gem go into the void too. nantag says it nine times.', '16:56. Giù nell\'Underworld, nantag cade fuori dal mondo. Nel vuoto finiscono anche la Gemma Tempest e la Gemma Lumen. nantag lo scrive nove volte.', '16:56. Внизу, в Подземном мире, nantag выпадает за пределы мира. В пустоту уходят и Самоцвет Бури, и Самоцвет Света. nantag пишет это девять раз.'),
        say: [['nantag', 'guys i died in a bug, yes i get my stuff back no i don\'tà'], ['keibongo', 'bug'], ['nantag', 'GUYS VOTE'], ['nantag', 'here in chat just say yes or no, i died bya bug']] },
      { text: L('The votes come in.', 'Arrivano i voti.', 'Голоса поступают.'),
        say: [['LuckyFirstGold', 'yes'], ['GoofyIsHere_', 'yes'], ['MikyTiratore', 'yea, if its a bug yea'], ['Pape_2244', 'i dont have any proof so idk'], ['Pape_2244', 'why there are people dying in chat constantly']] },
      { text: L('They aren\'t people. The Underworld is full of bots, and keibongo and nantag are fighting them. MikyTiratore would like them gone.', 'Non sono persone. L\'Underworld è pieno di bot, e keibongo e nantag li stanno combattendo. MikyTiratore li vorrebbe via.', 'Это не люди. Подземный мир полон ботов, и keibongo с nantag с ними сражаются. MikyTiratore хочет, чтобы их убрали.'),
        say: [['MikyTiratore', 'nantag puoi togliere sti bot? (immagino lo siano'], ['keibongo', 'no, perche dovrebbe'], ['MikyTiratore', 'danno fastidio']] },
    ] },
    { id: 'overgrowth', time: '18:00', title: L('The Overgrowth', 'The Overgrowth', 'The Overgrowth'), beats: [
      { text: L('18:00. The Mythic gem vaults unlock. A minute later a Mythic key starts to attune: the key to The Overgrowth. At 18:21 it is ready, and at 18:22: "Somewhere below, something turned over in its sleep."',
                '18:00. Si sbloccano i caveau delle gemme mitiche. Un minuto dopo una chiave mitica comincia a sintonizzarsi: la chiave di The Overgrowth. Alle 18:21 è pronta, e alle 18:22: "Somewhere below, something turned over in its sleep."',
                '18:00. Открываются мифические хранилища самоцветов. Через минуту начинает настраиваться мифический ключ — ключ к The Overgrowth. В 18:21 он готов, а в 18:22: "Somewhere below, something turned over in its sleep."') },
      { text: L('18:48. keibongo and nantag open The Overgrowth. Four Thornwoven guards: one for keibongo, three for nantag.', '18:48. keibongo e nantag aprono The Overgrowth. Quattro guardie Thornwoven: una per keibongo, tre per nantag.', '18:48. keibongo и nantag открывают The Overgrowth. Четыре стража Thornwoven: один достаётся keibongo, три — nantag.') },
      { text: L('Then Morwen. Two of nantag\'s totems go, and three of keibongo\'s.', 'Poi Morwen. Saltano due totem di nantag, e tre di keibongo.', 'Потом Morwen. Сгорают два тотема nantag и три — keibongo.') },
      { text: L('18:59. MMysticat wanders in.', '18:59. MMysticat entra per caso.', '18:59. MMysticat забредает внутрь.'),
        say: [['MMysticat', 'what is happening'], ['MMysticat', 'genuinely what is happening'], ['keibongo', 'its a boss'], ['nantag', 'bossfight'], ['MMysticat', 'aaaaaa'], ['keibongo', 'just leave']] },
      { text: L('19:05. Morwen kills MMysticat. A minute later keibongo kills Morwen, and nantag takes the Briar Gem.', '19:05. Morwen uccide MMysticat. Un minuto dopo keibongo uccide Morwen, e nantag prende la Gemma Briar.', '19:05. Morwen убивает MMysticat. Через минуту keibongo убивает Morwen, а nantag забирает Терновый самоцвет.'),
        say: [['Pape_2244', 'gg'], ['keibongo', 'take what u whant from the chests misti']] },
    ] },
    { id: 'asleep', time: '19:14', title: L('Hate is sleeping', 'Hate dorme', 'Hate спит'), beats: [
      { text: L('19:14. LuckyFirstGold kills MMysticat with a golden apple. Eleven minutes later a zombie does it again, and the connection does the rest.', '19:14. LuckyFirstGold uccide MMysticat con una mela d\'oro. Undici minuti dopo ci pensa uno zombie, e la connessione fa il resto.', '19:14. LuckyFirstGold убивает MMysticat золотым яблоком. Через одиннадцать минут то же самое делает зомби, а интернет довершает дело.'),
        say: [['MMysticat', 'my internet so bad it reseted me to my old items or smth']] },
      { text: L('20:17. In the Underworld, LuckyFirstGold and a sword called HATE kill five at once.', '20:17. Nell\'Underworld, LuckyFirstGold e una spada chiamata HATE ne uccidono cinque in un colpo.', '20:17. В Подземном мире LuckyFirstGold и меч по имени HATE убивают пятерых разом.'),
        say: [['LuckyFirstGold', 'I LOST MY SWORD'], ['LuckyFirstGold', 'keibongo Can you kill all of them?']] },
      { text: L('20:19. Up in the overworld, a creeper blows up Aresbello10. Eighteen seconds later, another one.', '20:19. Su nell\'overworld, un creeper fa esplodere Aresbello10. Diciotto secondi dopo, un altro.', '20:19. Наверху, в обычном мире, крипер взрывает Aresbello10. Через восемнадцать секунд — ещё один.') },
      { text: L('20:22. It is not going well downstairs.', '20:22. Di sotto non va bene.', '20:22. Внизу дела плохи.'),
        say: [['LuckyFirstGold', 'We are cooked'], ['LuckyFirstGold', 'MY WHOLE ARMOR IS COOKED'], ['LuckyFirstGold', 'And Hate is sleeping rn'], ['LuckyFirstGold', 'I lost all my powers'], ['keibongo', 'its alr i got a keeper key'], ['LuckyFirstGold', 'What is it even for?'], ['keibongo', 'to open the dorts in the fortres']] },
    ] },
    { id: 'promise', time: '21:28', title: L('A promise', 'Una promessa', 'Обещание'), beats: [
      { text: L('21:28. Pape_2244 and MikyTiratore open a vault together. 21:29: "The wells taste of iron."', '21:28. Pape_2244 e MikyTiratore aprono insieme un caveau. 21:29: "The wells taste of iron."', '21:28. Pape_2244 и MikyTiratore вместе открывают хранилище. 21:29: "The wells taste of iron."') },
      { text: L('22:00. Down in the Underworld, keibongo reaches twenty in a row. At 22:11 a bot kills MikyTiratore. At 22:15 keibongo kills Pape_2244.', '22:00. Giù nell\'Underworld, keibongo arriva a venti di fila. Alle 22:11 un bot uccide MikyTiratore. Alle 22:15 keibongo uccide Pape_2244.', '22:00. Внизу, в Подземном мире, keibongo доходит до двадцати подряд. В 22:11 бот убивает MikyTiratore. В 22:15 keibongo убивает Pape_2244.'),
        say: [['MikyTiratore', 'sono morto'], ['Aresbello10', 'ma ti ha ucciso il bro'], ['Pape_2244', 'i bot']] },
      { text: L('22:23. At the forge, Pape_2244 hammers out Flawless piece after Flawless piece: eight before midnight. Aresbello10, three.', '22:23. Alla forgia, Pape_2244 tira fuori un pezzo Impeccabile dopo l\'altro: otto prima di mezzanotte. Aresbello10, tre.', '22:23. У кузни Pape_2244 выковывает один Безупречный предмет за другим: восемь до полуночи. Aresbello10 — три.'),
        say: [['Aresbello10', 'ma quindi quanta roba avete ricevuto da tutto questo'], ['MikyTiratore', '-2146'], ['MikyTiratore', 'siamo andati in negativo e basta']] },
      { text: L('23:03. The wifi throws Aresbello10 out of a rift.', '23:03. Il wifi butta Aresbello10 fuori da una rift.', '23:03. Wi-Fi выкидывает Aresbello10 из разлома.'),
        say: [['Aresbello10', 'wifi disconected and kicked me out of the rift'], ['Aresbello10', 'i was doing good']] },
      { text: L('23:11. Before logging off, a message for someone.', '23:11. Prima di uscire, un messaggio per qualcuno.', '23:11. Перед выходом — сообщение кое-кому.'),
        say: [['Aresbello10', 'Nantag, I know you can see this: I didn\'t forhet my promise, soon I will strike'], ['Aresbello10', 'where it hurts more'], ['Pape_2244', '?']] },
    ] },
  ],
  cast: ['Wyzz111'], // in a scene, not in the count
  // name, hours online, deaths and kills of other players (minutes since midnight)
  players: [
    ['TofuuqMC', 2.8, [797.6, 803.7], [949.5]], ['GoofyIsHere_', 3.3, [949.5], [973.1]], ['Waffles_and_Dogs', 1.7, [973.1], [803.7]],
    ['Aresbello10', 5.3, [1219.6, 1219.9], []], ['Pape_2244', 4, [1010.5, 1335.6], []], ['MMysticat', .6, [1155, 1165.2], []],
    ['keibongo', 6, [], [1335.6]], ['LuckyFirstGold', .9, [], [1155]], ['MikyTiratore', 5.4, [1331.5], []], ['nantag', 3.7, [1016.7], []],
    ['BQWN', .2, [1433.8], []], ['fragganox', .7, [], []],
  ],
  countLead: L('The whole day. Thirteen deaths, five at another player\'s hand, and nobody kills twice.', 'Tutta la giornata. Tredici morti, cinque per mano di un altro giocatore, e nessuno uccide due volte.', 'Весь день. Тринадцать смертей, пять — от рук другого игрока, и никто не убивает дважды.'),
  end: L('23:53. BQWN, alone on the server, is killed by a zombie.', '23:53. BQWN, da solo sul server, viene ucciso da uno zombie.', '23:53. BQWN, один на сервере, погибает от зомби.'),
  source: L('Taken from the server\'s own Chronicle, for the whole day; most of the day\'s log is gone, so the hours are worked out from when each player was active. Chat lines are the players\' words; some lines between them are left out. Staff and their tests are left out of the story, and staff out of the count. Deaths inside events and vaults don\'t count.', 'Tratto dal Chronicle del server, per tutta la giornata; quasi tutto il log del giorno non c\'è più, quindi le ore sono ricavate da quando ciascuno era attivo. Le righe di chat sono parole dei giocatori; alcune in mezzo sono state tolte. Lo staff e i suoi test sono fuori dal racconto, e lo staff è fuori dal conto. Le morti dentro eventi e caveau non contano.', 'По записям Chronicle самого сервера, за весь день; лог за этот день почти не сохранился, поэтому часы посчитаны по тому, когда каждый игрок был активен. Реплики — слова игроков, часть строк между ними опущена. Администрация и её тесты не входят в рассказ, а сама администрация — в итог. Смерти внутри ивентов и хранилищ не считаются.'),
};
const DAY9 = {
  id: 9, cover: 'cover9', from: 0, to: 1440, ticks: [[0, '00:00'], [360, '06:00'], [720, '12:00'], [1080, '18:00'], [1440, '24:00']],
  title: L('Day nine', 'Giorno nove', 'День девятый'),
  date: L('Season 3, Sunday 20 December 2026', 'Stagione 3, domenica 20 dicembre 2026', 'Сезон 3, воскресенье, 20 декабря 2026'),
  lead: L('Fifty in a row in the Underworld, a lever that isn\'t there, and a kelp deal that ends in a chase. Then Hate wakes up: fragganox dies seven times in twenty-three minutes, and LuckyFirstGold shows a final form.', 'Cinquanta di fila nell\'Underworld, una leva che non c\'è più, e uno scambio di alghe che finisce in un inseguimento. Poi Hate si sveglia: fragganox muore sette volte in ventitré minuti, e LuckyFirstGold mostra una forma finale.', 'Пятьдесят подряд в Подземном мире, рычаг, которого больше нет, и сделка с ламинарией, которая заканчивается погоней. Потом Hate просыпается: fragganox погибает семь раз за двадцать три минуты, а LuckyFirstGold показывает последнюю форму.'),
  askSub: L('Day nine: fifty in a row, seven deaths in twenty-three minutes, and a final form.', 'Giorno nove: cinquanta di fila, sette morti in ventitré minuti, e una forma finale.', 'День девятый: пятьдесят подряд, семь смертей за двадцать три минуты и последняя форма.'),
  chapters: [
    { id: 'nothing', time: '10:04', title: L('Crafting nothing', 'Craftare il nulla', 'Скрафтить пустоту'), beats: [
      { text: L('10:04. MikyTiratore blows up, by MikyTiratore\'s own hand. 10:14: "The wells taste of iron."', '10:04. MikyTiratore salta in aria, per mano di MikyTiratore stesso. 10:14: "The wells taste of iron."', '10:04. MikyTiratore взрывается — от собственной руки. 10:14: "The wells taste of iron."') },
      { text: L('10:17. An experiment.', '10:17. Un esperimento.', '10:17. Эксперимент.'),
        say: [['MikyTiratore', 'si è aggiunta una testa lol7'], ['MikyTiratore', 'ho cartato il nulla per vedere se cambiava qualcosa, a quanto pare no hahhaha'], ['keibongo', 'nruhhhhh']] },
      { text: L('10:31. keibongo is wanted in the voice group.', '10:31. keibongo è richiesto nel gruppo vocale.', '10:31. keibongo ждут в голосовом чате.'),
        say: [['MikyTiratore', 'entra nel groppo'], ['MikyTiratore', '!'], ['MikyTiratore', '!t'], ['MikyTiratore', '!tt']] },
      { text: L('10:42. In the Underworld, a bot called DocUndead20 kills MikyTiratore. Six minutes later keibongo finds DocUndead20. It\'s keibongo\'s thirtieth in a row.', '10:42. Nell\'Underworld, un bot chiamato DocUndead20 uccide MikyTiratore. Sei minuti dopo keibongo trova DocUndead20. È il trentesimo di fila per keibongo.', '10:42. В Подземном мире бот по имени DocUndead20 убивает MikyTiratore. Через шесть минут keibongo находит DocUndead20. Это тридцатое убийство keibongo подряд.') },
    ] },
    { id: 'peace', time: '11:42', title: L('Eternal peace', 'Pace eterna', 'Вечный покой'), beats: [
      { text: L('11:42. BQWN falls from a high place.', '11:42. BQWN cade da molto in alto.', '11:42. BQWN падает с высоты.'),
        say: [['BQWN', 'wth my pc is lagging so bad i gotta fix ts brb'], ['Aresbello10', 'poor'], ['Aresbello10', 'peasant']] },
      { text: L('11:55. fragganox wants to know who has a gem.', '11:55. fragganox vuole sapere chi ha una gemma.', '11:55. fragganox хочет знать, у кого есть самоцвет.'),
        say: [['fragganox', 'who has a gem rn'], ['keibongo', 'i do'], ['Aresbello10', 'I'], ['Aresbello10', 'do'], ['Aresbello10', 'bot'], ['Aresbello10', 'not'], ['fragganox', 'so only keibongo']] },
      { text: L('12:05. A line no player wrote: "For a moment every animal stopped and looked the same way."', '12:05. Una riga che nessun giocatore ha scritto: "For a moment every animal stopped and looked the same way."', '12:05. Строка, которую не писал ни один игрок: "For a moment every animal stopped and looked the same way."'),
        say: [['BQWN', 'wtf'], ['BQWN', 'i am doom'], ['Aresbello10', 'I am death'], ['Aresbello10', 'destroyer of worlds'], ['BQWN', 'i was jk i wanna be the eternal peace']] },
      { text: L('12:21. GoofyIsHere_ kills BQWN at spawn. At 12:23, again.', '12:21. GoofyIsHere_ uccide BQWN allo spawn. Alle 12:23, di nuovo.', '12:21. GoofyIsHere_ убивает BQWN на спавне. В 12:23 — ещё раз.'),
        say: [['BQWN', 'GET OUT'], ['BQWN', 'sad'], ['BQWN', 'WAIT'], ['BQWN', 'I STILL HAVE MY GEAR'], ['Aresbello10', 'cheater'], ['BQWN', 'WHY R U AT SPAWN']] },
    ] },
    { id: 'fifty', time: '12:45', title: L('Fifty', 'Cinquanta', 'Пятьдесят'), beats: [
      { text: L('12:45. keibongo goes back down to the Underworld, and doesn\'t stop. Pape_2244, down there too, falls out of the world at 12:55.', '12:45. keibongo torna giù nell\'Underworld, e non si ferma più. Pape_2244, anche lui laggiù, cade fuori dal mondo alle 12:55.', '12:45. keibongo снова спускается в Подземный мир — и не останавливается. Pape_2244, тоже там, в 12:55 выпадает за пределы мира.') },
      { text: L('13:19. Up top, fragganox notices.', '13:19. Di sopra, fragganox se ne accorge.', '13:19. Наверху fragganox это замечает.'),
        say: [['fragganox', 'y so many bots']] },
      { text: L('13:28. Fifty in a row, a fair number with the Rime Gem.', '13:28. Cinquanta di fila, parecchi con la Gemma Rime.', '13:28. Пятьдесят подряд, немало из них — Инеевым самоцветом.') },
      { text: L('13:47: "Somewhere below, something turned over in its sleep." Ten minutes later fragganox asks why raids aren\'t working, and then whether there\'s an event on.', '13:47: "Somewhere below, something turned over in its sleep." Dieci minuti dopo fragganox chiede perché i raid non funzionano, e poi se c\'è un evento in corso.', '13:47: "Somewhere below, something turned over in its sleep." Через десять минут fragganox спрашивает, почему не работают рейды, а потом — не идёт ли какой-нибудь ивент.'),
        say: [['fragganox', 'why arent raids working'], ['fragganox', 'is there an event going on pls???'], ['keibongo', 'no'], ['MikyTiratore', 'no']] },
    ] },
    { id: 'kelp', time: '14:24', title: L('Stop following', 'Smettila di seguirmi', 'Хватит ходить за мной'), beats: [
      { text: L('14:24. MikyTiratore needs kelp, and offers an ender pearl for sixteen.', '14:24. A MikyTiratore servono alghe, e offre una perla di ender per sedici.', '14:24. MikyTiratore нужна ламинария — одна жемчужина Края за шестнадцать штук.'),
        say: [['MikyTiratore', 'yo fragganox do u have kelp?'], ['MikyTiratore', 'i can pay u with 1 pearl for 16'], ['fragganox', 'ok im down']] },
      { text: L('14:35. fragganox gives it away instead.', '14:35. fragganox gliele regala.', '14:35. В итоге fragganox отдаёт её даром.'),
        say: [['fragganox', 'just take i dont need the rest'], ['MikyTiratore', 'thank u'], ['fragganox', 'np']] },
      { text: L('14:37. Then MikyTiratore runs.', '14:37. Poi MikyTiratore scappa.', '14:37. А потом MikyTiratore убегает.'),
        say: [['fragganox', 'yo y u running'], ['MikyTiratore', 'im scared'], ['fragganox', 'if i wanted to jump u i would have'], ['MikyTiratore', 'bro let me leave'], ['fragganox', 'im the one who commands here'], ['Aresbello10', 'criny ahh statement'], ['MikyTiratore', 'stop following please']] },
      { text: L('14:42. MikyTiratore gets away through a stasis chamber.', '14:42. MikyTiratore se ne va con una stasi.', '14:42. MikyTiratore уходит через стазис.'),
        say: [['fragganox', 'wow u stasis out'], ['fragganox', 'ill find u one day']] },
    ] },
    { id: 'prisoners', time: '15:09', title: L('Prisoners', 'Prigionieri', 'Пленники'), beats: [
      { text: L('15:09. The Underworld\'s lever is gone.', '15:09. La leva dell\'Underworld non c\'è più.', '15:09. Рычага Подземного мира больше нет.'),
        say: [['keibongo', 'ehm admin'], ['keibongo', 'la leva dell underworld non ce piu'], ['Aresbello10', 'it seems, that we are fated to remain prisoners in this forsaken world']] },
      { text: L('LuckyFirstGold has seen this before.', 'LuckyFirstGold l\'ha già visto succedere.', 'LuckyFirstGold такое уже видел(а).'),
        say: [['LuckyFirstGold', 'This has happened before'], ['LuckyFirstGold', 'Underworld restores Bedrock itself'], ['LuckyFirstGold', 'idk']] },
      { text: L('15:28. Two of LuckyFirstGold\'s totems go. Then, a little history.', '15:28. Saltano due totem di LuckyFirstGold. Poi, un po\' di storia.', '15:28. Сгорают два тотема LuckyFirstGold. А потом — немного истории.'),
        say: [['LuckyFirstGold', 'You said something happened to you there? If so, it wasn’t entirely my doing, Hate. He used to own the entire underworld'], ['LuckyFirstGold', 'But something called The Anomaly conquered the underworld']] },
      { text: L('15:34, once more: "Somewhere below, something turned over in its sleep."', '15:34, ancora una volta: "Somewhere below, something turned over in its sleep."', '15:34, ещё раз: "Somewhere below, something turned over in its sleep."') },
    ] },
    { id: 'mutation', time: '15:45', title: L('Why the mutation', 'Perché la mutazione', 'Откуда мутация'), beats: [
      { text: L('15:45. fragganox is looking for MikyTiratore, and finds Aresbello10.', '15:45. fragganox cerca MikyTiratore, e trova Aresbello10.', '15:45. fragganox ищет MikyTiratore, а находит Aresbello10.'),
        say: [['fragganox', 'he called a whole grp to treaten me'], ['fragganox', 'so u tell me where he is or u die'], ['Aresbello10', 'well, i think u kinda scared him to do it']] },
      { text: L('fragganox wants a fight. Aresbello10 doesn\'t, and offers a head instead.', 'fragganox vuole combattere. Aresbello10 no, e offre una testa.', 'fragganox хочет драки. Aresbello10 — нет, и предлагает вместо этого голову.'),
        say: [['fragganox', 'well im looking for a fight'], ['Aresbello10', 'i swear I\'m not that good'], ['fragganox', 'ill give loot back i promise'], ['Aresbello10', 'dont worry I always keep my promises'], ['fragganox', 'sry for the uneccesary fight ive been craving a fight and also need clips']] },
      { text: L('16:17. Somebody else arrives.', '16:17. Arriva qualcun altro.', '16:17. Появляется кое-кто ещё.'),
        say: [['LuckyFirstGold', 'Hi'], ['fragganox', 'why the mutatuon'], ['LuckyFirstGold', 'Aresbello10 Can you leave?'], ['Aresbello10', 'he scary i know'], ['LuckyFirstGold', 'hey fragganox'], ['fragganox', 'ur not ganna kill me right'], ['LuckyFirstGold', 'uhhhhh']] },
      { text: L('16:18. LuckyFirstGold kills fragganox with a blade called Wrath.', '16:18. LuckyFirstGold uccide fragganox con una lama chiamata Wrath.', '16:18. LuckyFirstGold убивает fragganox клинком по имени Wrath.'),
        say: [['MikyTiratore', 'LESGOOOOOOOOOOOOOOO'], ['fragganox', 'no killing armorless players'], ['LuckyFirstGold', 'ok']] },
      { text: L('16:25. Again, with a blade called =).', '16:25. Di nuovo, con una lama chiamata =).', '16:25. Снова — клинком по имени =).'),
        say: [['fragganox', 'that shld not be allowed'], ['LuckyFirstGold', 'Hate killed you btw'], ['LuckyFirstGold', 'I was afk bro']] },
      { text: L('Then two zombies, LuckyFirstGold again, another zombie, and LuckyFirstGold once more at 16:41. Seven deaths in twenty-three minutes, and the things on the ground despawn.', 'Poi due zombie, di nuovo LuckyFirstGold, un altro zombie, e ancora LuckyFirstGold alle 16:41. Sette morti in ventitré minuti, e la roba a terra sparisce.', 'Потом два зомби, снова LuckyFirstGold, ещё один зомби и опять LuckyFirstGold в 16:41. Семь смертей за двадцать три минуты, и вещи на земле исчезают.'),
        say: [['LuckyFirstGold', 'fragganox take your loot PLS :sob:'], ['LuckyFirstGold', 'IT\'S GONE BRO'], ['fragganox', 'cause i kept lagging and dying'], ['LuckyFirstGold', 'Hate chill out']] },
    ] },
    { id: 'finalform', time: '16:42', title: L('My final form', 'La mia forma finale', 'Моя последняя форма'), beats: [
      { text: L('16:42. nantag wants to know what Hate can do. A minute later one of LuckyFirstGold\'s totems goes, against nantag.', '16:42. nantag vuole sapere cosa sa fare Hate. Un minuto dopo salta un totem di LuckyFirstGold, contro nantag.', '16:42. nantag хочет знать, на что способен Hate. Через минуту сгорает тотем LuckyFirstGold — в бою с nantag.'),
        say: [['nantag', 'btw LuckyFirstGold can u tell me how much dmg it does'], ['LuckyFirstGold', '2 hearts'], ['LuckyFirstGold', 'I got 1 tapped'], ['nantag', 'Lucky can you demostrate ur last form']] },
      { text: L('17:13. ItsSt4rdust hammers out seven Flawless pieces in ten minutes.', '17:13. ItsSt4rdust tira fuori sette pezzi Impeccabili in dieci minuti.', '17:13. ItsSt4rdust выковывает семь Безупречных предметов за десять минут.'),
        say: [['GoofyIsHere_', 'u genuinly forging infinite stuff'], ['Waffles_and_Dogs', 'bob the forger'], ['Waffles_and_Dogs', 'im getting every one of my enemies\' head']] },
      { text: L('17:42. Waffles_and_Dogs spots LuckyFirstGold.', '17:42. Waffles_and_Dogs avvista LuckyFirstGold.', '17:42. Waffles_and_Dogs замечает LuckyFirstGold.'),
        say: [['Waffles_and_Dogs', 'LUCKY I SEE U LOL'], ['LuckyFirstGold', 'I was afk'], ['Waffles_and_Dogs', 'hes not lucky anymore'], ['Waffles_and_Dogs', 'hes unlucky'], ['Waffles_and_Dogs', 'unlucky that hate got him']] },
      { text: L('17:47. In the same second, ItsSt4rdust kills GoofyIsHere_ and LuckyFirstGold kills Waffles_and_Dogs.', '17:47. Nello stesso secondo, ItsSt4rdust uccide GoofyIsHere_ e LuckyFirstGold uccide Waffles_and_Dogs.', '17:47. В одну и ту же секунду ItsSt4rdust убивает GoofyIsHere_, а LuckyFirstGold — Waffles_and_Dogs.'),
        say: [['ItsSt4rdust', 'why no drops?'], ['Waffles_and_Dogs', 'MY STUFF']] },
      { text: L('17:57. LuckyFirstGold against ItsSt4rdust. Three of LuckyFirstGold\'s totems go.', '17:57. LuckyFirstGold contro ItsSt4rdust. Saltano tre totem di LuckyFirstGold.', '17:57. LuckyFirstGold против ItsSt4rdust. Сгорают три тотема LuckyFirstGold.'),
        say: [['LuckyFirstGold', 'i have some problems'], ['LuckyFirstGold', 'Let\'s fight']] },
      { text: L('18:08. LuckyFirstGold kills Waffles_and_Dogs again, and then ItsSt4rdust, bare-handed. A streak of fifteen.', '18:08. LuckyFirstGold uccide di nuovo Waffles_and_Dogs, e poi ItsSt4rdust, a mani nude. Una serie di quindici.', '18:08. LuckyFirstGold снова убивает Waffles_and_Dogs, а затем ItsSt4rdust — голыми руками. Серия из пятнадцати.'),
        say: [['MikyTiratore', 'SHEEESH BRO'], ['LuckyFirstGold', 'GG'], ['GoofyIsHere_', 'did i miss smt'], ['LuckyFirstGold', 'This was my final form']] },
    ] },
    { id: 'trident', time: '18:12', title: L('Who has my trident', 'Chi ha il mio tridente', 'У кого мой трезубец'), beats: [
      { text: L('18:12. Counting the losses.', '18:12. Si contano le perdite.', '18:12. Подсчёт потерь.'),
        say: [['GoofyIsHere_', 'fuxk i lost half of my stuff'], ['GoofyIsHere_', 'ill give u ur chestplate if i get my trident'], ['Waffles_and_Dogs', 'i dont have it'], ['Waffles_and_Dogs', 'I DIED']] },
      { text: L('18:26. Waffles_and_Dogs asks, seventeen times in two minutes.', '18:26. Waffles_and_Dogs lo chiede diciassette volte in due minuti.', '18:26. Waffles_and_Dogs спрашивает семнадцать раз за две минуты.'),
        say: [['Waffles_and_Dogs', 'WHO HAS MY TRIDENT'], ['Waffles_and_Dogs', '?!'], ['Waffles_and_Dogs', '?!'], ['Waffles_and_Dogs', 'WHO HAS MY TRIDENT']] },
      { text: L('19:20. Waffles_and_Dogs explains it to ItsSt4rdust.', '19:20. Waffles_and_Dogs lo spiega a ItsSt4rdust.', '19:20. Waffles_and_Dogs объясняет всё ItsSt4rdust.'),
        say: [['Waffles_and_Dogs', 'lucky killed me'], ['Waffles_and_Dogs', 'and the only dude who wanted to give me stuff was killed by stardst'], ['ItsSt4rdust', 'whait he was going to give your stuff back?'], ['ItsSt4rdust', 'I was avenging u'], ['Waffles_and_Dogs', 'well i get the revenge but now both of us are missing stuff:sob:']] },
      { text: L('19:46. A deal after all: a gem for a chestplate, boots thrown in. At 20:06 the trident turns up.', '19:46. Alla fine un accordo: una gemma per una corazza, stivali in omaggio. Alle 20:06 salta fuori il tridente.', '19:46. Сделка всё-таки состоялась: самоцвет за нагрудник, ботинки в придачу. В 20:06 трезубец находится.'),
        say: [['GoofyIsHere_', 'gimme my gem'], ['Waffles_and_Dogs', 'chestplate first pls'], ['GoofyIsHere_', 'take boots too'], ['Waffles_and_Dogs', 'good business lmao'], ['GoofyIsHere_', 'ok i found it']] },
    ] },
    { id: 'onlyheads', time: '20:38', title: L('Only heads', 'Solo teste', 'Одни головы'), beats: [
      { text: L('20:38. keibongo offers TofuuqMC a 1v1 at spawn, totem included.', '20:38. keibongo offre a TofuuqMC un 1v1 allo spawn, totem compreso.', '20:38. keibongo предлагает TofuuqMC дуэль на спавне, тотем в комплекте.'),
        say: [['keibongo', 'toofu 1v1 to pop at spawn? i can give u the totem'], ['TofuuqMC', 'nah'], ['TofuuqMC', 'i love lagging']] },
      { text: L('20:54. keibongo pops one of GoofyIsHere_\'s totems. At 20:59 MikyTiratore, fighting keibongo, is impaled on a stalagmite. Thirty-two seconds later, a skeleton.', '20:54. keibongo fa saltare un totem a GoofyIsHere_. Alle 20:59 MikyTiratore, combattendo contro keibongo, finisce infilzato su una stalagmite. Trentadue secondi dopo, uno scheletro.', '20:54. keibongo сжигает тотем GoofyIsHere_. В 20:59 MikyTiratore в бою с keibongo насаживается на сталагмит. Через тридцать две секунды — скелет.') },
      { text: L('21:33. TofuuqMC would like to buy a MikyTiratore head.', '21:33. TofuuqMC vorrebbe comprare una testa di MikyTiratore.', '21:33. TofuuqMC хочет купить голову MikyTiratore.'),
        say: [['TofuuqMC', 'stardust how many Miky heads do you have?'], ['MikyTiratore', 'HEY ITS PERSONAL STUFF'], ['ItsSt4rdust', 'less than yours'], ['TofuuqMC', 'bc i dont wanna kill him'], ['MikyTiratore', 'thank u <3']] },
      { text: L('21:42. Then TofuuqMC wants a trident, and offers everything.', '21:42. Poi TofuuqMC vuole un tridente, e offre di tutto.', '21:42. Потом TofuuqMC хочет трезубец и предлагает за него что угодно.'),
        say: [['TofuuqMC', 'maybe like a god apple and a stack of normal gaps?'], ['TofuuqMC', 'echo shards?'], ['TofuuqMC', 'Waffles head'], ['TofuuqMC', 'Wyzz head'], ['TofuuqMC', 'Keibongo head'], ['ItsSt4rdust', 'no sorry'], ['MikyTiratore', 'why do u guys talk only about heds???'], ['ItsSt4rdust', 'then no trident for u'], ['TofuuqMC', 'noooooooooooooooooooooooooooooooooooo']] },
      { text: L('21:54. DaveTheGex is back, with news.', '21:54. Torna DaveTheGex, con delle novità.', '21:54. DaveTheGex возвращается — с новостями.'),
        say: [['DaveTheGex', 'sup gang'], ['DaveTheGex', 'Ik I said I wouldn\'t come back'], ['DaveTheGex', 'the divorce is hitting and the court ruled I give him the fortune gem'], ['DaveTheGex', 'I hope I don\'t see you ever again MEGAN'], ['ItsSt4rdust', 'bruh'], ['TofuuqMC', 'what did bro just say']] },
    ] },
    { id: 'shriek', time: '22:22', title: L('I couldn\'t see', 'Non vedevo niente', 'Ничего не было видно'), beats: [
      { text: L('22:22: "The ground is warm this morning. It has never been warm." It is ten at night.', '22:22: "The ground is warm this morning. It has never been warm." Sono le dieci di sera.', '22:22: "The ground is warm this morning. It has never been warm." На часах десять вечера.') },
      { text: L('22:40. One of TofuuqMC\'s totems goes, and TofuuqMC is proud of it, and of a build.', '22:40. Salta un totem di TofuuqMC, e TofuuqMC ne va fiero, e anche di una costruzione.', '22:40. Сгорает тотем TofuuqMC, и TofuuqMC этим гордится — а ещё одной постройкой.'),
        say: [['TofuuqMC', 'i clutched'], ['ItsSt4rdust', 'ofc'], ['TofuuqMC', 'bro ts fire'], ['TofuuqMC', 'the build'], ['ItsSt4rdust', 'the nantag stuf?']] },
      { text: L('22:45. ItsSt4rdust has a plan, and says it out loud.', '22:45. ItsSt4rdust ha un piano, e lo dice ad alta voce.', '22:45. У ItsSt4rdust есть план, и он озвучен вслух.'),
        say: [['ItsSt4rdust', 'I need to kill nantag and keibongo to craft my weapon'], ['ItsSt4rdust', 'yeah, I need alba and tramonto toghether to craft eclissi'], ['ItsSt4rdust', 'I\'ll probably kill nantag free']] },
      { text: L('22:54. Deep down, a warden\'s shriek kills TofuuqMC. ItsSt4rdust digs a staircase to get the things back. At 23:02, the shriek again. At 23:04, a zombie.', '22:54. Molto in basso, l\'urlo di un warden uccide TofuuqMC. ItsSt4rdust scava una scala per recuperare la roba. Alle 23:02, di nuovo l\'urlo. Alle 23:04, uno zombie.', '22:54. Глубоко внизу крик вардена убивает TofuuqMC. ItsSt4rdust копает лестницу, чтобы достать вещи. В 23:02 — снова крик. В 23:04 — зомби.'),
        say: [['TofuuqMC', 'i coulndt see shi'], ['ItsSt4rdust', 'I \'ll save it in a chest'], ['ItsSt4rdust', 'I\'m making a staircase']] },
    ] },
  ],
  cast: ['Wyzz111'], // in a scene, not in the count
  // name, hours online, deaths and kills of other players (minutes since midnight)
  players: [
    ['fragganox', 5.5, [978.5, 985.1, 988.5, 990.5, 993.5, 994.2, 1001.5], []], ['LuckyFirstGold', 3.7, [], [978.5, 985.1, 993.5, 1001.5, 1067.9, 1088.1, 1088.8]],
    ['MikyTiratore', 7.7, [604.4, 642.5, 1259.2, 1259.8], []], ['BQWN', 1.1, [702.4, 741.5, 743.6], []], ['TofuuqMC', 4, [1374.8, 1382.7, 1384.3], []],
    ['GoofyIsHere_', 3.2, [1067.7], [741.5, 743.6]], ['ItsSt4rdust', 5.4, [1088.8], [1067.7]], ['Waffles_and_Dogs', 1.8, [1067.9, 1088.1], []],
    ['keibongo', 7.9, [], [1259.2]], ['Pape_2244', 2.8, [775.1], []], ['Aresbello10', 5.7, [], []], ['nantag', 1.4, [], []], ['DaveTheGex', .1, [], []],
  ],
  countLead: L('The whole day. Twenty-two deaths, eleven at another player\'s hand, seven of them LuckyFirstGold\'s. fragganox dies seven times, four of them to LuckyFirstGold.', 'Tutta la giornata. Ventidue morti, undici per mano di un altro giocatore, sette di queste di LuckyFirstGold. fragganox muore sette volte, quattro per mano di LuckyFirstGold.', 'Весь день. Двадцать две смерти, одиннадцать — от рук другого игрока, семь из них на счету LuckyFirstGold. fragganox погибает семь раз, четыре — от LuckyFirstGold.'),
  end: L('23:15. TofuuqMC: "can i get a sword?" "any sword"', '23:15. TofuuqMC: "can i get a sword?" "any sword"', '23:15. TofuuqMC: "can i get a sword?" "any sword"'),
  source: L('Taken from the server\'s own Chronicle and log, for the whole day; the log only covers the evening, so the hours before it are worked out from when each player was active. Chat lines are the players\' words; some lines between them are left out. Staff and their tests are left out of the story, and staff out of the count. Deaths inside events don\'t count.', 'Tratto dal Chronicle e dal log del server, per tutta la giornata; il log copre solo la sera, quindi le ore prima sono ricavate da quando ciascuno era attivo. Le righe di chat sono parole dei giocatori; alcune in mezzo sono state tolte. Lo staff e i suoi test sono fuori dal racconto, e lo staff è fuori dal conto. Le morti dentro gli eventi non contano.', 'По записям Chronicle и логу самого сервера, за весь день; лог покрывает только вечер, поэтому часы до него посчитаны по тому, когда каждый игрок был активен. Реплики — слова игроков, часть строк между ними опущена. Администрация и её тесты не входят в рассказ, а сама администрация — в итог. Смерти внутри ивентов не считаются.'),
};
const DAYS = [DAY1, DAY2, DAY3, DAY4, DAY5, DAY6, DAY7, DAY8, DAY9], LATEST = DAYS[DAYS.length - 1];
let DAY = LATEST; // the one being read: #/journal is the latest, #/journal/1 the first
const W_ = {
  scroll: L('Scroll', 'Scorri', 'Листай'),
  count: L('The count', 'Il conto', 'Итог'),
  death: L('death', 'morte', 'смерть'), kill: L('player killed', 'giocatore ucciso', 'убийство игрока'),
  hours: L('Hours', 'Ore', 'Часы'), deaths: L('Deaths', 'Morti', 'Смерти'), kills: L('Kills', 'Uccisioni', 'Убийства'),
  ask: L('Would you like to see the journal?', 'Vuoi vedere il diario?', 'Хочешь заглянуть в хронику?'),
  yes: L('Open the journal', 'Apri il diario', 'Открыть хронику'), no: L('Not now', 'Non ora', 'Не сейчас'),
  chapters: L('Chapters', 'Capitoli', 'Главы'), days: L('Days', 'Giorni', 'Дни'),
};

// ── The page ─────────────────────────────────────────────────────────────────
const who = n => `<b translate="no" style="color:${COLOR[n]}">${n}</b>`;
const dayLinks = (t, esc) => `<nav class="jr-days" aria-label="${esc(t(W_.days))}">${DAYS.map(d => `<a href="#/journal/${d.id}"${d === DAY ? ' aria-current="page"' : ''}>${esc(t(d.title))}</a>`).join('')}</nav>`;
export function journalPage(t, esc, lang) {
  DAY = DAYS.find(d => d.id === +(location.hash.match(/^#\/journal\/(\d+)/)?.[1])) || LATEST;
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
  const pos = m => ((m - DAY.from) / (DAY.to - DAY.from) * 100).toFixed(2) + '%';
  return `<div class="jr">
    <section class="jr-ch jr-cover" data-scene="${DAY.cover}">
      <div class="jr-bg" aria-hidden="true"><canvas></canvas></div>
      <div class="jr-in"><div class="jr-title">
        <h1>${esc(t(DAY.title))}</h1>
        <p class="jr-date">${esc(t(DAY.date))}</p>
        <p class="jr-lead">${esc(t(DAY.lead))}</p>
        ${dayLinks(t, esc)}
        <button type="button" class="btn btn-ghost jr-down" data-go="${DAY.chapters[0].id}">${esc(t(W_.scroll))} ↓</button>
      </div></div>
    </section>
    ${DAY.chapters.map(chapter).join('')}
    <section class="jr-count" id="count">
      <h2>${esc(t(W_.count))}</h2>
      <p>${rich(DAY.countLead)}</p>
      <p class="jr-key"><i class="d"></i>${esc(t(W_.death))} <i class="k"></i>${esc(t(W_.kill))}</p>
      <div class="jr-rows" role="table">
        <div class="jr-row jr-hrow" role="row"><span role="columnheader"></span><span class="jr-line" role="presentation">${DAY.ticks.map(([m, l]) => `<em style="left:${pos(m)}">${l}</em>`).join('')}</span>
          <span role="columnheader">${esc(t(W_.hours))}</span><span role="columnheader">${esc(t(W_.deaths))}</span><span role="columnheader">${esc(t(W_.kills))}</span></div>
        ${DAY.players.map(([n, h, d, k]) => `<div class="jr-row" role="row"><span class="jr-who" role="rowheader"><i class="jr-head" data-head="${n}"></i>${who(n)}</span>
          <span class="jr-line" role="presentation">${d.map(m => `<i class="d" style="left:${pos(m)}"></i>`).join('')}${k.map(m => `<i class="k" style="left:${pos(m)}"></i>`).join('')}</span>
          <span role="cell">${num(h)}</span><span role="cell">${d.length}</span><span role="cell">${k.length}</span></div>`).join('')}
      </div>
      <p class="jr-end">${esc(t(DAY.end))}</p>
      <p class="muted small">${esc(t(DAY.source))}</p>
      ${dayLinks(t, esc)}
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
  if (!icons[n]) { icons[n] = new Image(); icons[n].onload = () => { sprites = new Map(); }; icons[n].src = n.includes('/') ? `img/${n}.png` : `img/mc/${n}.png`; }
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
  const { flip, rot, alpha, size, ...pose } = o;
  if (flip) pose.lx = -(pose.lx ?? 1); // the light stays where it is when the body turns round
  const c = sprite(name, pose);
  g.save(); g.translate(Math.round(x), Math.round(y)); if (alpha != null) g.globalAlpha = alpha;
  if (rot) { g.translate(0, -16); g.rotate(rot); g.translate(0, 16); }
  if (size) g.scale(size, size);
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

// The vaults' guards and bosses wear skins made up here: two colours of noise, and eyes.
function madeSkin(dark, light, eyes) {
  const [c, g] = mkCanvas(64, 64);
  for (let y = 0; y < 32; y++) for (let x = 0; x < (y < 16 ? 32 : 56); x++) {
    g.fillStyle = rnd(x * 3.1, y) > .8 ? light : dark; g.fillRect(x, y, 1, 1);
    g.fillStyle = `rgba(0,0,0,${(rnd(x, y * 2.3) * .35).toFixed(2)})`; g.fillRect(x, y, 1, 1);
  }
  g.fillStyle = eyes; for (const [x, y, w] of [[9, 12, 2], [13, 12, 2], [5, 12, 2], [17, 12, 2], [20, 22, 1], [23, 25, 2]]) g.fillRect(x, y, w, 1);
  return c;
}
const VAULTS = [['fortune', '#ffc83a'], ['echo', '#2fe0e8'], ['magma', '#ff7a1a']];
Object.assign(skinImg, {
  Aurum: madeSkin('#b8801c', '#ffe27a', '#fff8d0'), GuardGold: madeSkin('#4a3a1c', '#d8a030', '#ffe27a'),
  Hollowmaw: madeSkin('#07222c', '#1fb8c4', '#b8fbff'), GuardDeep: madeSkin('#0c2a34', '#2a7f8a', '#8ff6ff'),
  Pyrrhos: madeSkin('#2a0e0a', '#ff7a1a', '#fff0a0'), GuardEmber: madeSkin('#3a1410', '#c2400c', '#ffc04a'),
});
// a gem, from its animated strip
const gem = (g, k, x, y, s, t, a = 1) => {
  const im = icon(`gems/${k}`); if (!im) return;
  const w = im.naturalWidth, n = im.naturalHeight / w;
  g.save(); g.globalAlpha *= a; g.drawImage(im, 0, (Math.floor(t * 9) % n) * w, w, w, Math.round(x - s / 2), Math.round(y - s / 2), s, s); g.restore();
};
const pillar = (g, x, y0, y1, w, c, a) => {
  g.save(); g.globalCompositeOperation = 'lighter';
  const f = g.createLinearGradient(x - w, 0, x + w, 0); f.addColorStop(0, rgba(c, 0)); f.addColorStop(.5, rgba(c, clamp(a))); f.addColorStop(1, rgba(c, 0));
  g.fillStyle = f; g.fillRect(x - w, y0, w * 2, y1 - y0); g.restore();
  box(g, x - 1, y0, 2, y1 - y0, `rgba(255,255,255,${(.6 * clamp(a)).toFixed(2)})`);
};
const head = (g, n, x, y, s, a = 1) => {
  const im = skinImg[n]; g.save(); g.globalAlpha = a; box(g, x - 1, y - 1, s + 2, s + 2, 'rgba(0,0,0,.6)');
  if (im) { g.drawImage(im, 8, 8, 8, 8, x, y, s, s); g.drawImage(im, 40, 8, 8, 8, x, y, s, s); } else box(g, x, y, s, s, COLOR[n] || '#667');
  g.restore();
};
const creeper = (g, x, y, a, white) => {
  const c = white ? '#f2f6f0' : '#3f8a3c', d = white ? '#d8dcd6' : '#2c662b', k = white ? '#9aa09a' : '#0c140c';
  x = Math.round(x); g.save(); g.globalAlpha = a;
  box(g, x - 4, y - 26, 8, 8, c); box(g, x - 3, y - 24, 2, 2, k); box(g, x + 1, y - 24, 2, 2, k); box(g, x - 1, y - 22, 2, 3, k);
  box(g, x - 2, y - 18, 4, 12, d); box(g, x - 5, y - 6, 4, 6, c); box(g, x + 1, y - 6, 4, 6, c); g.restore();
};
// a totem of undying going off; q 0..1
const burst = (g, x, y, q) => {
  glow(g, x, y, 56, '#ffe06a', .8 * (1 - q));
  for (let i = 0; i < 34; i++) { const a = rnd(i) * TAU, r = Math.sqrt(q) * (24 + rnd(i, 2) * 52); if (rnd(i, 7) > q * .8) box(g, x + Math.cos(a) * r, y + Math.sin(a) * r * .8 + q * q * 26, 2, 2, i % 3 ? (i % 2 ? '#ffe46a' : '#7de04a') : '#fff6c0'); }
  const im = q < .4 && icon('totem_of_undying'), s = 18 + q * 40;
  if (im) { g.save(); g.globalAlpha = 1 - q / .4; g.drawImage(im, x - s / 2, y - 14 - s / 2, s, s); g.restore(); }
};
// a vault from the inside: blocks, and pillars with a light on each
const hall = (g, S, o) => g.drawImage(S.keep('hall', (k, w, h) => {
  for (let y = 0; y < h; y += 8) for (let x = 0; x < w; x += 8) { const v = .45 + rnd(x + y * 5.7) * .55; box(k, x, y, 8, 8, `rgb(${o.wall.map(c => Math.round(c * v)).join(',')})`); }
  for (let x = S.fx % 56 - 28; x < w + 56; x += 56) {
    box(k, x - 9, 0, 18, S.gy, o.pillar); box(k, x - 9, 0, 1, S.gy, o.edge); box(k, x + 8, 0, 1, S.gy, o.edge);
    box(k, x - 12, S.gy - 6, 24, 6, o.pillar); box(k, x - 12, S.gy - 6, 24, 1, o.edge); box(k, x - 3, S.gy - 72, 6, 6, o.spot); glow(k, x, S.gy - 69, 34, o.spot, .5);
  }
}), 0, 0);

// day three: a spruce at spawn with its lights, snow, a nether portal, blazes, a big dripleaf, a price in netherite
const snow = (g, W, H, t, n = 80) => { for (let i = 0; i < n; i++) {
  const s = rnd(i, 4) > .8 ? 2 : 1, y = (rnd(i, 2) * H + t * (5 + rnd(i, 3) * 9)) % H, x = (rnd(i) * W + Math.sin(t * .7 + i) * 6 + W) % W;
  box(g, x, y, s, s, `rgba(235,240,255,${(.3 + .5 * rnd(i, 5)).toFixed(2)})`);
} };
const tree = (g, x, y0, y1, t) => {
  const h = y1 - y0, tiers = 5;
  glow(g, x, y0 + h * .55, h * .75, '#ffcf7a', .16);
  box(g, x - 3, y1 - h * .08, 6, h * .08 + 1, '#3a2414');
  for (let r = 0; r < h * .92; r += 2) {
    const f = r / (h * .92), tf = (f * tiers) % 1, w = h * .36 * (.1 + .5 * Math.floor(f * tiers) / tiers + .4 * tf);
    box(g, x - w, y0 + r, w * 2, 2, tf > .88 ? '#c8d4e6' : r % 4 ? '#0e2a1c' : '#153824');
  }
  for (let i = 0; i < 34; i++) {
    const f = .1 + rnd(i, 5) * .84, tf = (f * tiers) % 1, w = h * .36 * (.1 + .5 * Math.floor(f * tiers) / tiers + .4 * tf) * .85;
    const lx = x + (rnd(i, 6) * 2 - 1) * w, ly = y0 + f * h * .92, c = ['#ff4a4a', '#ffd04a', '#4ab4ff', '#7aff8a', '#ff8ad8'][i % 5], on = .5 + .5 * Math.sin(t * 2.2 + i * 1.7);
    glow(g, lx, ly, 7, c, .5 * on); box(g, lx, ly, 2, 2, on > .3 ? c : '#2a2a2a');
  }
  glow(g, x, y0 - 2, 22, '#ffe48a', .7 + .2 * Math.sin(t * 3)); box(g, x - 1, y0 - 7, 3, 9, '#fff0a0'); box(g, x - 4, y0 - 4, 9, 3, '#fff0a0');
};
const portal = (g, x, y, t, s = 11) => {
  const w = 4 * s, h = 5 * s, x0 = Math.round(x - w / 2), y0 = y - h;
  glow(g, x, y - h / 2, h * 1.1, '#9a4aff', .4);
  box(g, x0, y0, w, h, '#100a1c'); box(g, x0, y0, w, 1, '#3c2c5c'); box(g, x0, y0, 1, h, '#3c2c5c');
  for (let r = 0; r < h - 2 * s; r += 2) for (let c = 0; c < w - 2 * s; c += 2) {
    const v = Math.sin(c * .35 + Math.sin(r * .2 + t * 2) * 2 + t * 3) * .5 + .5;
    box(g, x0 + s + c, y0 + s + r, 2, 2, v > .75 ? '#c88aff' : v > .4 ? '#7a2ad0' : '#4a1490');
  }
};
const blaze = (g, x, y, t) => {
  glow(g, x, y + 4, 26, '#ffb030', .45);
  for (let i = 0; i < 8; i++) { const a = t * 2.4 + i / 8 * TAU, r = 7 + (i % 2) * 3; box(g, x + Math.cos(a) * r - 1, y + 6 + (i % 2) * 5 + Math.sin(a) * 2, 2, 6, Math.sin(a) > 0 ? '#ffc040' : '#b8701a'); }
  box(g, x - 4, y - 4, 8, 8, '#e8b030'); box(g, x - 4, y - 4, 8, 2, '#fff0a0'); box(g, x - 3, y - 1, 2, 1, '#2a1000'); box(g, x + 1, y - 1, 2, 1, '#2a1000');
};
const dripleaf = (g, x, y, t) => {
  const sway = Math.round(Math.sin(t * 1.3) * 1);
  box(g, x - 1, y - 30, 2, 30, '#3c7a28'); box(g, x, y - 30, 1, 30, '#5a9a3a');
  for (let i = 0; i < 9; i++) box(g, x - 13 + i * 3 + sway, y - 33 + Math.abs(i - 4) * .4, 3, 3, i % 2 ? '#6ab83a' : '#5aa830');
  box(g, x - 13 + sway, y - 34, 27, 1, '#9ad86a');
};
// a price in netherite, over somebody's head
const price = (g, x, y, n, a, big) => {
  if (a <= 0) return; const im = icon('netherite_ingot'), s = big ? 16 : 12;
  g.save(); g.globalAlpha = a; box(g, x - s - 6, y - s / 2 - 3, s * 2 + 16, s + 6, 'rgba(10,8,14,.75)');
  if (im) g.drawImage(im, x - s - 3, y - s / 2, s, s);
  g.font = `700 ${big ? 15 : 11}px monospace`; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = big ? '#ffd04a' : '#fff'; g.fillText(n, x + 2, y + 1); g.restore();
};
const say = (g, x, y, s, a = 1, c = '#fff') => { if (a <= 0) return; g.save(); g.globalAlpha = a; g.font = '700 12px monospace'; g.textAlign = 'center'; g.fillStyle = 'rgba(0,0,0,.6)'; g.fillText(s, x + 1, y + 1); g.fillStyle = c; g.fillText(s, x, y); g.restore(); };

// day four: honey and bees, a skeleton, a bounty in diamonds, a stone wall, a big top, the anvil, two shapes in the dark
const anvil = (g, x, y, s = 2, hot = 0) => {
  const c = '#3a3a44', l = '#70707e', d = '#25252c';
  box(g, x - 8 * s, y - 3 * s, 16 * s, 3 * s, c); box(g, x - 8 * s, y - 3 * s, 16 * s, 1, l);
  box(g, x - 4 * s, y - 8 * s, 8 * s, 5 * s, d);
  box(g, x - 11 * s, y - 13 * s, 22 * s, 5 * s, c); box(g, x - 11 * s, y - 13 * s, 22 * s, 1, l); box(g, x + 11 * s, y - 12 * s, 3 * s, 2 * s, c);
  if (hot > 0) { glow(g, x, y - 14 * s, 18 * s, '#ff8a2a', .7 * hot); box(g, x - 5 * s, y - 15 * s, 10 * s, 2 * s, rgba('#ffb040', hot)); box(g, x - 5 * s, y - 15 * s, 10 * s, 1, rgba('#fff0b0', hot)); }
};
// sparks off a blow, q 0..1 since it landed
const strike = (g, x, y, q, n = 22) => { if (q >= 1) return; for (let i = 0; i < n; i++) {
  const a = -Math.PI / 2 + (rnd(i, 8) - .5) * 2.6, r = q * (14 + rnd(i, 9) * 46);
  box(g, x + Math.cos(a) * r, y + Math.sin(a) * r + q * q * 30, 2, 2, rgba(i % 3 ? '#ffb040' : '#fff0a0', (1 - q).toFixed(2)));
} };
const honeyBlock = (g, x, y, s = 10, a = 1) => { if (a <= 0) return; g.save(); g.globalAlpha = a; box(g, x, y, s, s, '#e8941a'); box(g, x + 2, y + 2, s - 4, s - 4, '#f8b43a'); box(g, x, y, s, 1, '#ffd870'); g.restore(); };
const hive = (g, x, y) => { box(g, x, y, 16, 16, '#c8963c'); box(g, x, y, 16, 3, '#e8c060'); box(g, x, y + 8, 16, 1, '#8a6024'); box(g, x + 5, y + 9, 6, 4, '#2a1a0a'); box(g, x + 6, y + 13, 4, 2, '#f8b43a'); };
const bee = (g, x, y, t, i) => { box(g, x, y, 3, 2, '#f0c020'); box(g, x + 1, y, 1, 2, '#1a1408'); box(g, x, y - 1 - (Math.sin(t * 30 + i) > 0 ? 1 : 0), 2, 1, 'rgba(230,240,255,.8)'); };
const skeleton = (g, x, y, a = 1) => {
  const c = '#cfcfc6', d = '#8a8a84'; g.save(); g.globalAlpha = a; x = Math.round(x);
  box(g, x - 4, y - 32, 8, 8, c); box(g, x - 3, y - 29, 2, 2, '#1a1a1a'); box(g, x + 1, y - 29, 2, 2, '#1a1a1a'); box(g, x - 2, y - 26, 4, 1, '#4a4a4a');
  box(g, x - 1, y - 24, 2, 12, d); for (let i = 0; i < 3; i++) box(g, x - 3, y - 22 + i * 3, 6, 1, c);
  box(g, x - 2, y - 12, 1, 12, c); box(g, x + 1, y - 12, 1, 12, c); box(g, x - 9, y - 21, 7, 1, c);
  g.strokeStyle = '#8a5a2a'; g.lineWidth = 1; g.beginPath(); g.arc(x - 6, y - 21, 6, Math.PI * .55, Math.PI * 1.45); g.stroke(); g.restore();
};
// a tag over somebody's head: an item and a word
const tag = (g, x, y, item, s, a, c = '#fff') => {
  if (a <= 0) return; const im = icon(item); g.save(); g.globalAlpha = a; g.font = '700 11px monospace';
  const w = g.measureText(s).width + 22; box(g, x - w / 2, y - 9, w, 18, 'rgba(10,8,14,.78)');
  if (im) g.drawImage(im, x - w / 2 + 3, y - 6, 12, 12);
  g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(s, x - w / 2 + 18, y + 1); g.restore();
};
const tent = (g, x, y, w, h, t) => {
  glow(g, x, y - h * .5, w * .9, '#ffcf7a', .25);
  for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#e8e2d6' : '#c8302a'; g.beginPath(); g.moveTo(x, y - h); g.lineTo(x - w / 2 + i * w / 8, y); g.lineTo(x - w / 2 + (i + 1) * w / 8, y); g.closePath(); g.fill(); }
  box(g, x - 1, y - h - 10, 2, 10, '#8a8a8a'); box(g, x + 1, y - h - 10, 8, 5, '#ffd04a');
  for (let i = 0; i < 9; i++) { const lx = x - w / 2 + 4 + i * (w - 8) / 8, on = .5 + .5 * Math.sin(t * 3 + i); glow(g, lx, y - 2, 6, '#ffe08a', .6 * on); box(g, lx, y - 3, 2, 2, '#fff0b0'); }
  box(g, x - 7, y - 16, 14, 16, '#1a0a0a');
};
Object.assign(skinImg, { Shape1: madeSkin('#0c0c12', '#24242e', '#ff4a3a'), Shape2: madeSkin('#0e0c10', '#2a2430', '#ff4a3a') });

// day five: four legendary gems, a beacon, magma cubes, cogs, a well, and the guards and bosses of the vaults and the Time Rift
const LEGEND = [['tempest', '#7fb8ff'], ['umbral', '#8a5aff'], ['rime', '#9ff0ff'], ['lumen', '#ffe27a']];
const cog = (g, x, y, r, a, c, l) => {
  for (let i = 0; i < 10; i++) { const u = a + i / 10 * TAU; box(g, x + Math.cos(u) * (r + 2) - 2, y + Math.sin(u) * (r + 2) - 2, 5, 5, c); }
  g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.strokeStyle = l; g.lineWidth = 1; g.beginPath(); g.arc(x, y, r - 3, 0, TAU); g.stroke(); box(g, x - 3, y - 3, 6, 6, '#1a1208');
};
Object.assign(skinImg, {
  Sovereign: madeSkin('#1a0828', '#8a2ad0', '#ff8aff'), Storm: madeSkin('#141c34', '#4a6aa8', '#bfe0ff'), Kaelos: madeSkin('#0c1430', '#5a8ae0', '#e0f4ff'),
  Sable: madeSkin('#08060e', '#3a2a5a', '#b48aff'), Chronarch: madeSkin('#2a1c08', '#c8963a', '#fff0a0'),
  Frost: madeSkin('#2a3a4a', '#9ad0f0', '#ffffff'), Isolde: madeSkin('#6a8aa8', '#e0f4ff', '#3a8aff'),
  Sky: madeSkin('#a88a3a', '#fff0b0', '#ffffff'), Auriel: madeSkin('#c8a040', '#fff8d8', '#ffe27a'),
});

// day six: a red rift, a web, a zombie, a warden, falling water, a meteor
const redPortal = (g, x, y, t, s = 11) => {
  const w = 4 * s, h = 5 * s, x0 = Math.round(x - w / 2), y0 = y - h;
  glow(g, x, y - h / 2, h * 1.1, '#ff2a3a', .45);
  box(g, x0, y0, w, h, '#1c0608'); box(g, x0, y0, w, 1, '#5c2a2c'); box(g, x0, y0, 1, h, '#5c2a2c');
  for (let r = 0; r < h - 2 * s; r += 2) for (let c = 0; c < w - 2 * s; c += 2) {
    const v = Math.sin(c * .35 + Math.sin(r * .2 + t * 2) * 2 + t * 3) * .5 + .5;
    box(g, x0 + s + c, y0 + s + r, 2, 2, v > .75 ? '#ff9a8a' : v > .4 ? '#d0202e' : '#7a0a16');
  }
};
const web = (g, x, y, r, a = 1) => {
  if (a <= 0) return; g.save(); g.globalAlpha = a * .8; g.strokeStyle = '#e8e8f0'; g.lineWidth = 1;
  for (let i = 0; i < 8; i++) { const u = i / 8 * TAU; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(u) * r, y + Math.sin(u) * r); g.stroke(); }
  for (let k = 1; k <= 3; k++) { const q = r * k / 3.4; g.beginPath(); for (let i = 0; i <= 8; i++) { const u = i / 8 * TAU; i ? g.lineTo(x + Math.cos(u) * q, y + Math.sin(u) * q) : g.moveTo(x + Math.cos(u) * q, y + Math.sin(u) * q); } g.stroke(); }
  g.restore();
};
const zombie = (g, x, y, a = 1, c = '#4a8a3a', shirt = '#2a8a9a') => {
  if (a <= 0) return; g.save(); g.globalAlpha = a; x = Math.round(x);
  box(g, x - 4, y - 32, 8, 8, c); box(g, x - 3, y - 29, 2, 2, '#0c1a0c'); box(g, x + 1, y - 29, 2, 2, '#0c1a0c');
  box(g, x - 3, y - 24, 6, 12, shirt); box(g, x - 11, y - 23, 9, 3, c); box(g, x - 3, y - 12, 3, 12, '#3a3a8a'); box(g, x, y - 12, 3, 12, '#2e2e7a'); g.restore();
};
const enderman = (g, x, y, a = 1) => {
  if (a <= 0) return; g.save(); g.globalAlpha = a; x = Math.round(x);
  box(g, x - 4, y - 46, 8, 8, '#0c0a10'); box(g, x - 3, y - 42, 2, 1, '#e080ff'); box(g, x + 1, y - 42, 2, 1, '#e080ff');
  box(g, x - 3, y - 38, 6, 12, '#0c0a10'); box(g, x - 6, y - 37, 2, 24, '#0c0a10'); box(g, x + 4, y - 37, 2, 24, '#0c0a10');
  box(g, x - 3, y - 26, 2, 26, '#0c0a10'); box(g, x + 1, y - 26, 2, 26, '#0c0a10'); g.restore();
};
const warden = (g, x, y, a = 1, t = 0) => {
  if (a <= 0) return; g.save(); g.globalAlpha = a; x = Math.round(x);
  box(g, x - 9, y - 44, 18, 14, '#0c2a30'); box(g, x - 13, y - 50, 4, 8, '#0e3a40'); box(g, x + 9, y - 50, 4, 8, '#0e3a40');
  box(g, x - 10, y - 30, 20, 18, '#0a2228'); box(g, x - 3, y - 24, 6, 4, '#5af0f0');
  box(g, x - 8, y - 12, 6, 12, '#0a1c22'); box(g, x + 2, y - 12, 6, 12, '#0a1c22'); g.restore();
  glow(g, x, y - 22, 10, '#3ae0e0', a * (.4 + .3 * Math.sin(t * 4)));
};
const skulls = (g, x, y, n, a = 1) => { g.save(); g.globalAlpha = a; for (let i = 0; i < n; i++) { const sx = x - n * 6 + i * 12; box(g, sx, y, 9, 9, '#e8e4d8'); box(g, sx + 2, y + 3, 2, 2, '#1a1a1a'); box(g, sx + 5, y + 3, 2, 2, '#1a1a1a'); box(g, sx + 2, y + 9, 5, 2, '#c8c4b8'); } g.restore(); };
const ground = (S, id, top, fill, seed = 1) => S.keep(id, k => { for (let x = -8; x < S.W + 8; x += 8) { const y = S.gy + Math.round(Math.sin(x * .05 + seed) * 1.4) * 2; box(k, x, y, 8, S.H, fill); box(k, x, y, 8, 2, top); } });
Object.assign(skinImg, { Crimson: madeSkin('#2a0608', '#d02a2a', '#ffb0a0') });

// days eight and nine: the Underworld and its bots, a vault grown over, a villager, the deep dark
Object.assign(skinImg, {
  Neutrax: madeSkin('#0e0618', '#5a1ab0', '#ff6aff'), Morwen: madeSkin('#14200e', '#4a7a2a', '#d8ff6a'),
  Thorn: madeSkin('#1a2410', '#6a8a3a', '#c8ff8a'), Bot: madeSkin('#16161c', '#4a4a58', '#ff3a3a'),
});
// the Underworld: dark stone, a red haze, bedrock underfoot, embers going up
const underworld = (g, S, t) => {
  const { W, H } = S;
  grad(g, W, H, [[0, '#0a0608'], [.55, '#24100e'], [1, '#3a1610']]);
  g.drawImage(ridge(S, 'uwr', { y: H * .62, amp: 18, c: '#120a0a', top: '#3a1a16', seed: 31 }), 0, 0);
  g.drawImage(S.keep('uwg', k => { for (let x = -8; x < S.W + 8; x += 8) {
    const y = S.gy + Math.round(Math.sin(x * .07 + 2) * 1.2) * 2;
    box(k, x, y, 8, S.H, '#1c1a1e'); box(k, x, y, 8, 2, '#4a4650'); if (rnd(x, 3) > .6) box(k, x + 2, y + 4, 3, 3, '#0a0a0c');
  } }), 0, 0);
  sparksUp(g, W, H, t, 16, ['#ff5a2a', '#c02a1a', '#ffa060']);
};
// a vault grown over: leaves on the walls, thorns along the floor
const leafWall = S => S.keep('leaf', (k, w, h) => {
  for (let y = 0; y < h; y += 6) for (let x = 0; x < w; x += 6) { const v = rnd(x * 1.3 + y * 7.1, 4); box(k, x, y, 6, 6, v > .7 ? '#24401a' : v > .35 ? '#1a3012' : '#10200c'); }
  for (let x = -8; x < w + 8; x += 8) { box(k, x, S.gy, 8, h, '#1a140c'); box(k, x, S.gy, 8, 2, '#3a5a22'); }
});
const thorns = (g, x0, x1, y, t) => { for (let x = x0; x < x1; x += 5) {
  const h = 3 + Math.round(rnd(x, 6) * 6 + Math.sin(t * 1.5 + x * .2)); box(g, x, y - h, 2, h, '#2a4a1a'); box(g, x + 2, y - h + 2, 2, 1, '#8aaa4a');
} };
// the deep dark: sculk underfoot, its veins pulsing
const sculk = (g, S, t) => {
  const { W, H } = S;
  grad(g, W, H, [[0, '#020407'], [1, '#06121a']]);
  g.drawImage(S.keep('sk', k => { for (let x = -8; x < S.W + 8; x += 8) { box(k, x, S.gy, 8, S.H, '#061a22'); box(k, x, S.gy, 8, 2, '#0e3040'); } }), 0, 0);
  for (let i = 0; i < 14; i++) { const x = rnd(i, 8) * W, on = .5 + .5 * Math.sin(t * 2 + i * 1.3); box(g, x, S.gy + 2 + rnd(i, 9) * 8, 3, 1, rgba('#3ae0f0', (.3 + .6 * on).toFixed(2))); glow(g, x, S.gy + 4, 10, '#2ad0e0', .25 * on); }
};
const villager = (g, x, y, a = 1) => {
  if (a <= 0) return; g.save(); g.globalAlpha = a; x = Math.round(x);
  box(g, x - 4, y - 32, 8, 9, '#b88a6a'); box(g, x - 1, y - 27, 2, 4, '#a0785a'); box(g, x - 3, y - 29, 2, 1, '#2a4a2a'); box(g, x + 1, y - 29, 2, 1, '#2a4a2a');
  box(g, x - 4, y - 23, 8, 23, '#6a4a2a'); box(g, x - 5, y - 20, 10, 4, '#5a3a20'); g.restore();
};
const sunny = (g, S, t, id, seed) => {
  const { W, H, gy } = S;
  grad(g, W, H, [[0, '#4a80c0'], [.6, '#9ac4e8'], [gy / H, '#d8ecf6'], [1, '#d8ecf6']]);
  drift(g, clouds(S, 'c' + id, { n: 7, seed, y: H * .08, h: H * .22, c: 'rgba(255,255,255,.7)', top: 'rgba(255,255,255,.95)' }), W, t * 2);
};

// S: W, H the canvas; wide: text beside the scene, not over it; fx, gy: where the scene's middle and ground are; b: which beat, with fractions
const SCENES = {
  // ── Day nine ──
  cover9(g, S, t) {
    const { W, H, wide, fx } = S, gy = Math.round(H * .8), lx = fx + (wide ? 40 : 0);
    grad(g, W, H, [[0, '#060305'], [.55, '#1c0a0c'], [.85, '#3a1210'], [1, '#4a1810']]);
    g.drawImage(ridge(S, 'far9', { y: H * .7, amp: 22, c: '#140808', top: '#3a1616', seed: 41 }), 0, 0);
    g.drawImage(ground(S, 'g9c', '#4a4650', '#1c1a1e', 9), 0, 0);
    glow(g, lx, gy - 30, 80, '#c0101a', .35 + .1 * Math.sin(t * 3));
    put(g, 'LuckyFirstGold', lx + 12 + Math.sin(t * 1.1) * 4, gy + 1, { a1: -20, a2: 8, dark: .95, rim: '#ff2a3a', alpha: .45, size: 1.4 });
    put(g, 'LuckyFirstGold', lx, gy + 1, { a1: -80, a2: 8, item: 'riftborn_sword', ia: -80, dark: .55, rim: '#ff4a4a' });
    skulls(g, lx, Math.round(H * .1), 7);
    say(g, lx, gy - 52, '=)', .7 + .3 * Math.sin(t * 2), '#ff6a6a');
    sparksUp(g, W, H, t, 26, ['#ff4a2a', '#c0101a', '#ffa060']);
  },
  nothing(g, S, t) {
    const { W, H, fx, gy, b } = S;
    if (b >= 3) { // the Underworld: a bot, and keibongo after it
      underworld(g, S, t);
      const q = clamp((b - 3.3) * 2);
      put(g, 'Bot', fx + 30, gy + 1, { flip: 1, a1: -80, a2: 8, item: 'netherite_ingot', dark: .5, rim: '#ff3a3a', lx: -1, alpha: 1 - clamp((q - .7) * 4) });
      if (q < .4) put(g, 'MikyTiratore', fx - 10, gy + 1, { rot: q * 4, dark: .5, rim: '#ff6a6a', alpha: 1 - q * 2 });
      if (q > .4) { put(g, 'keibongo', fx - 30 + q * 30, gy + 1, { a1: -100 + Math.round(Math.sin(t * 9)) * 30, a2: 8, item: 'starsteel_sword', ia: -80, dark: .45, rim: '#9fffc0' }); tag(g, fx, Math.round(H * .14), 'starsteel_sword', '30', clamp((q - .6) * 4), '#5fe08d'); }
      return;
    }
    sunny(g, S, t, '9n', 3);
    g.drawImage(ground(S, 'g9n', '#5fa040', '#5a3e28', 6), 0, 0);
    const mx = fx - 20;
    if (b < 1) { const q = (t * .5) % 1; if (q < .4) put(g, 'MikyTiratore', mx, gy + 1, { a1: -14, a2: 8, dark: .3, rim: '#c0ffe0' }); else burst(g, mx, gy - 26, (q - .4) / .6); box(g, mx + 20, gy - 8, 8, 8, '#d02a2a'); box(g, mx + 20, gy - 8, 8, 2, '#f0f0f0'); say(g, fx, Math.round(H * .14), 'The wells taste of iron.', clamp((b - .5) * 4), '#ff9a8a'); return; }
    put(g, 'MikyTiratore', mx, gy + 1, { a1: -60, a2: 8, dark: .3, rim: '#c0ffe0' });
    put(g, 'keibongo', fx + 40, gy + 1, { flip: 1, a1: -14, a2: 8, dark: .3, rim: '#c0ffe0', lx: -1 });
    if (b < 2) { // a crafting table, and nothing on it
      box(g, mx + 14, gy - 12, 12, 12, '#8a5a2a'); box(g, mx + 14, gy - 12, 12, 2, '#b07a3a');
      head(g, 'MikyTiratore', mx + 30, gy - 44, 8, clamp((b - 1.2) * 4)); head(g, 'MikyTiratore', mx + 40, gy - 44, 8, clamp((b - 1.4) * 4));
      say(g, fx, Math.round(H * .14), 'il nulla', clamp((b - 1.5) * 4), '#6ad0a0');
    } else for (let i = 0; i < 3; i++) say(g, mx, gy - 46 - i * 12, '!' + 't'.repeat(i), clamp((b - 2 - i * .2) * 4), '#6ad0a0');
  },
  peace(g, S, t) {
    const { W, H, fx, gy, b } = S, rim = '#fff0c0';
    sunny(g, S, t, '9p', 12);
    g.drawImage(ground(S, 'g9p', '#8a9a8a', '#3a3a44', 7), 0, 0);
    const bx = fx + 20;
    if (b < 1) { const q = (t * .6) % 1; put(g, 'BQWN', bx, gy + 1 - (1 - q) * 80, { a1: -160, a2: -150, dark: .3, rim, alpha: 1 - q * .6 }); put(g, 'Aresbello10', fx - 60, gy + 1, { a1: -14, a2: 8, dark: .3, rim }); say(g, fx - 60, gy - 46, 'peasant', clamp((b - .5) * 4), '#7db4ff'); return; }
    if (b < 2) { put(g, 'fragganox', fx - 50, gy + 1, { a1: -60, a2: 8, dark: .3, rim }); put(g, 'keibongo', fx + 40, gy + 1, { flip: 1, a1: -150, a2: 8, dark: .3, rim, lx: -1 }); gem(g, 'rime', fx + 40, gy - 72, 14, t); say(g, fx - 50, gy - 46, 'who has a gem', clamp((b - 1.1) * 4), '#9cf29c'); return; }
    if (b < 3) { // every animal looks the same way
      g.save(); g.globalAlpha = .35; box(g, 0, 0, W, H, '#1a0a14'); g.restore();
      for (let i = 0; i < 5; i++) { const x = 30 + i * (W - 60) / 4; box(g, x - 7, gy - 10, 14, 8, i % 2 ? '#f0f0f0' : '#8a5a3a'); box(g, x + 5, gy - 14, 6, 6, i % 2 ? '#e0e0e0' : '#7a4a2a'); box(g, x + 9, gy - 12, 1, 1, '#ff2a2a'); }
      say(g, fx, Math.round(H * .14), 'every animal looked the same way', clamp((b - 2) * 4), '#ff9a8a');
      put(g, 'BQWN', fx - 40, gy + 1, { a1: -14, a2: 8, dark: .4, rim }); put(g, 'Aresbello10', fx + 30, gy + 1, { flip: 1, a1: -150, a2: -150, dark: .4, rim: '#ff9a8a', lx: -1 });
      say(g, fx + 30, gy - 46, 'I am death', clamp((b - 2.5) * 4), '#7db4ff');
      return;
    }
    const k = (t * .5) % 1;
    put(g, 'GoofyIsHere_', fx - 30, gy + 1, { a1: -100 + Math.round(Math.sin(t * 9)) * 30, a2: 8, item: 'starsteel_sword', ia: -80, dark: .3, rim });
    if (k < .6) put(g, 'BQWN', fx + 20, gy + 1, { flip: 1, a1: -14, a2: 8, dark: .3, rim, lx: -1 }); else burst(g, fx + 20, gy - 26, (k - .6) / .4);
    say(g, fx + 20, gy - 46, 'GET OUT', clamp((b - 3) * 4) * (1 - clamp((b - 3.5) * 4)), '#d8c08a');
    say(g, fx + 20, gy - 46, 'WHY R U AT SPAWN', clamp((b - 3.5) * 4), '#d8c08a');
  },
  fifty(g, S, t) {
    const { W, H, fx, gy, b } = S;
    if (b >= 1 && b < 2) { // up top
      sunny(g, S, t, '9f', 21); g.drawImage(ground(S, 'g9f', '#5fa040', '#5a3e28', 8), 0, 0);
      put(g, 'fragganox', fx, gy + 1, { a1: -14, a2: 8, dark: .3, rim: '#fff0c0' });
      say(g, fx, gy - 46, 'y so many bots', clamp((b - 1.2) * 4), '#9cf29c');
      return;
    }
    underworld(g, S, t);
    const n = b < 1 ? 6 : 4;
    for (let i = 0; i < n; i++) { const x = fx + 30 + i * 22, q = (t * .7 + i / n) % 1; if (q < .7) put(g, 'Bot', x, gy + 1, { flip: 1, a1: -80, a2: 8, dark: .5, rim: '#ff3a3a', lx: -1 }); else burst(g, x, gy - 26, (q - .7) / .3); }
    put(g, 'keibongo', fx - 20, gy + 1, { a1: -100 + Math.round(Math.sin(t * 9)) * 30, a2: 8, item: 'starsteel_sword', ia: -80, dark: .45, rim: '#9fffc0' });
    if (b >= 2) { gem(g, 'rime', fx - 20, gy - 74, 16, t); tag(g, fx, Math.round(H * .14), 'starsteel_sword', b < 3 ? '50' : '58', clamp((b - 2.1) * 4), '#5fe08d'); }
    if (b >= 3) say(g, fx, Math.round(H * .24), 'Somewhere below, something turned over in its sleep.', clamp((b - 3) * 4), '#ff9a8a');
  },
  kelp(g, S, t) {
    const { W, H, fx, gy, b } = S, rim = '#fff0c0';
    sunny(g, S, t, '9k', 30);
    g.drawImage(ground(S, 'g9k', '#8a9a8a', '#3a3a44', 4), 0, 0);
    if (b < 2) {
      put(g, 'MikyTiratore', fx - 40, gy + 1, { a1: -60, a2: 8, item: 'ender_pearl', dark: .3, rim });
      put(g, 'fragganox', fx + 30, gy + 1, { flip: 1, a1: -60, a2: 8, dark: .3, rim, lx: -1 });
      for (let i = 0; i < 4; i++) box(g, fx - 6 + i * 4, gy - 30 - Math.sin(t * 3 + i) * 2, 2, 8, '#2a8a3a');
      say(g, fx, Math.round(H * .14), b < 1 ? '1 pearl for 16' : 'just take', clamp((b % 1 - .2) * 4), '#9cf29c');
      return;
    }
    const run = (t * 30) % 60;
    if (b < 3) {
      put(g, 'MikyTiratore', fx + 20 + run, gy + 1, { a1: 40 * Math.sin(t * 12), a2: -40 * Math.sin(t * 12), l1: 30 * Math.sin(t * 12), l2: -30 * Math.sin(t * 12), dark: .3, rim });
      put(g, 'fragganox', fx - 40 + run, gy + 1, { a1: -80, a2: 8, l1: 30 * Math.sin(t * 12 + 1), l2: -30 * Math.sin(t * 12 + 1), dark: .3, rim });
      say(g, fx, Math.round(H * .14), 'stop following please', clamp((b - 2.4) * 4), '#6ad0a0');
      return;
    }
    put(g, 'fragganox', fx - 20, gy + 1, { a1: -14, a2: 8, dark: .3, rim });
    const q = clamp((b - 3) * 2); glow(g, fx + 40, gy - 30, 30, '#c88aff', .6 * (1 - q)); put(g, 'MikyTiratore', fx + 40, gy + 1, { flip: 1, dark: .3, rim: '#c88aff', alpha: 1 - q });
    say(g, fx - 20, gy - 46, 'ill find u one day', clamp((b - 3.4) * 4), '#9cf29c');
  },
  prisoners(g, S, t) {
    const { W, H, fx, gy, b } = S;
    underworld(g, S, t);
    if (b < 1) {
      box(g, fx + 40, gy - 30, 12, 30, '#2a2a30'); box(g, fx + 40, gy - 30, 12, 2, '#5a5a66'); // where the lever was
      g.save(); g.globalAlpha = .6 + .4 * Math.sin(t * 4); box(g, fx + 44, gy - 22, 4, 6, '#ff3a3a'); g.restore();
      put(g, 'keibongo', fx - 10, gy + 1, { a1: -80, a2: 8, dark: .45, rim: '#9fffc0' }); put(g, 'Aresbello10', fx - 50, gy + 1, { a1: -14, a2: 8, dark: .5, rim: '#ffb0a0' });
      say(g, fx - 30, Math.round(H * .14), 'prisoners in this forsaken world', clamp((b - .4) * 4), '#7db4ff');
      return;
    }
    put(g, 'LuckyFirstGold', fx, gy + 1, { a1: -14, a2: 8, dark: .5, rim: '#ffe08a' });
    if (b >= 2 && b < 3) { burst(g, fx, gy - 26, (t * .8) % 1); }
    if (b >= 2) { // something that used to own all of this
      const a = clamp((b - 2.2) * 2), lag = Math.sin(t * 1.3) * 4;
      put(g, 'LuckyFirstGold', fx + 50 + lag, gy + 1, { flip: 1, a1: -20, a2: 8, dark: .95, rim: '#ff2a3a', lx: -1, alpha: .5 * a, size: 1.6 });
      glow(g, fx + 50, gy - 40, 50, '#8a0010', .35 * a);
      say(g, fx + 50, Math.round(H * .14), b < 3 ? 'Hate' : 'Somewhere below...', clamp((b - 2.4) * 4), '#ff6a6a');
    } else say(g, fx, gy - 46, 'This has happened before', clamp((b - 1.2) * 4), '#ffe08a');
  },
  mutation(g, S, t) {
    const { W, H, fx, gy, b } = S, rim = '#fff0c0';
    if (b < 2) {
      sunny(g, S, t, '9m', 8); g.drawImage(ground(S, 'g9m', '#8a9a8a', '#3a3a44', 5), 0, 0);
      put(g, 'fragganox', fx - 30, gy + 1, { a1: -90, a2: 8, item: 'starsteel_sword', ia: -80, dark: .3, rim });
      put(g, 'Aresbello10', fx + 30, gy + 1, { flip: 1, a1: b < 1 ? -14 : -60, a2: 8, item: b < 1 ? null : 'totem_of_undying', dark: .3, rim, lx: -1 });
      say(g, fx - 30, gy - 46, b < 1 ? 'or u die' : 'looking for a fight', clamp((b % 1 - .2) * 4), '#9cf29c');
      return;
    }
    // the light goes red, and LuckyFirstGold is not alone in there
    grad(g, W, H, [[0, '#1a0608'], [.6, '#3a1214'], [gy / H, '#6a2a24'], [1, '#6a2a24']]);
    g.drawImage(ground(S, 'g9r', '#5a4a4a', '#2a1e1e', 5), 0, 0);
    const lx = fx + 40, lag = Math.sin(t * 1.3) * 3;
    put(g, 'LuckyFirstGold', lx + 8 + lag, gy + 1, { flip: 1, a1: -20, a2: 8, dark: .95, rim: '#ff2a3a', lx: -1, alpha: .4, size: 1.3 });
    glow(g, lx, gy - 28, 40, '#c0101a', .3);
    if (b < 3) {
      put(g, 'LuckyFirstGold', lx, gy + 1, { flip: 1, a1: -14, a2: 8, dark: .5, rim: '#ff6a6a', lx: -1 });
      put(g, 'fragganox', fx - 30, gy + 1, { a1: -14, a2: 8, dark: .4, rim });
      say(g, fx - 30, gy - 46, 'why the mutatuon', clamp((b - 2.1) * 4) * (1 - clamp((b - 2.6) * 4)), '#9cf29c');
      say(g, lx, gy - 52, 'uhhhhh', clamp((b - 2.6) * 4), '#ffe08a');
      return;
    }
    // fragganox, again and again
    const deaths = b < 4 ? 1 : b < 5 ? 2 : 7, q = (t * .7) % 1;
    put(g, 'LuckyFirstGold', lx, gy + 1, { flip: 1, a1: -100 + Math.round(Math.sin(t * 9)) * 30, a2: 8, item: 'riftborn_sword', ia: -80, dark: .5, rim: '#ff6a6a', lx: -1 });
    if (b >= 5 && q > .5) zombie(g, fx - 60, gy + 1, 1);
    if (q < .55) put(g, 'fragganox', fx - 20, gy + 1, { a1: -14, a2: 8, dark: .3, rim, alpha: q < .1 ? q * 10 : 1 }); else burst(g, fx - 20, gy - 26, (q - .55) / .45);
    skulls(g, fx - 20, Math.round(H * .1), deaths);
    say(g, lx, gy - 52, b < 4 ? 'Wrath' : '=)', clamp((b - 3.1) * 4), '#ff6a6a');
    if (b >= 5) say(g, fx, Math.round(H * .24), 'Hate chill out', clamp((b - 5.4) * 4), '#ffe08a');
  },
  finalform(g, S, t) {
    const { W, H, fx, gy, b } = S, rim = '#fff0c0';
    if (b >= 1 && b < 2) { // the forge, and ItsSt4rdust at it
      grad(g, W, H, [[0, '#1a1010'], [.6, '#3a2018'], [1, '#5a2a18']]);
      g.drawImage(ground(S, 'g9a', '#5a4a40', '#2a1e18', 3), 0, 0);
      const q = (t * 2) % 1; anvil(g, fx + 10, gy, 2, 1);
      put(g, 'ItsSt4rdust', fx - 30, gy + 1, { a1: -130 + q * 90, a2: 8, item: 'mace', ia: -60, dark: .4, rim: '#ffb060' });
      strike(g, fx + 10, gy - 28, q);
      tag(g, fx + 10, Math.round(H * .14), 'netherite_chestplate', 'Flawless ×' + Math.min(7, 1 + Math.floor((b - 1) * 8)), clamp((b - 1.05) * 4), '#ffd04a');
      return;
    }
    grad(g, W, H, [[0, '#2a1a3a'], [.55, '#6a3a5a'], [gy / H, '#c87a5a'], [1, '#c87a5a']]);
    g.drawImage(ground(S, 'g9z', '#6a6a7a', '#2a2a34', 9), 0, 0);
    const lx = fx + 40;
    glow(g, lx, gy - 28, 46, '#c0101a', .25 + .1 * Math.sin(t * 4));
    put(g, 'LuckyFirstGold', lx + 8 + Math.sin(t) * 3, gy + 1, { flip: 1, a1: -20, a2: 8, dark: .95, rim: '#ff2a3a', lx: -1, alpha: .35, size: 1.3 });
    if (b < 1) {
      put(g, 'LuckyFirstGold', lx, gy + 1, { flip: 1, a1: -14, a2: 8, dark: .45, rim: '#ffe08a', lx: -1 });
      put(g, 'nantag', fx - 30, gy + 1, { a1: -90, a2: 8, item: 'alba', ia: -80, dark: .4, rim });
      if (b > .5) burst(g, lx, gy - 30, (t * .8) % 1);
      say(g, lx, gy - 52, '2 hearts', clamp((b - .2) * 4), '#ffe08a');
      return;
    }
    if (b < 3) {
      put(g, 'LuckyFirstGold', lx, gy + 1, { flip: 1, a1: -14, a2: 8, dark: .45, rim: '#ffe08a', lx: -1 });
      put(g, 'Waffles_and_Dogs', fx - 40, gy + 1, { a1: -80, a2: 8, dark: .35, rim: '#ffd8a0' });
      say(g, fx - 40, gy - 46, 'LUCKY I SEE U', clamp((b - 2.1) * 4) * (1 - clamp((b - 2.5) * 4)), '#e8b46a');
      say(g, fx - 40, gy - 46, 'hes unlucky', clamp((b - 2.5) * 4), '#e8b46a');
      return;
    }
    if (b < 4) { // the same second, twice
      const q = clamp((b - 3.1) * 2);
      put(g, 'ItsSt4rdust', fx - 70, gy + 1, { a1: -100, a2: 8, item: 'diamond_sword', ia: -80, dark: .35, rim: '#c9a6ff' });
      put(g, 'LuckyFirstGold', lx, gy + 1, { flip: 1, a1: -100, a2: 8, item: 'riftborn_sword', ia: -80, dark: .45, rim: '#ff6a6a', lx: -1 });
      if (q < .5) { put(g, 'GoofyIsHere_', fx - 40, gy + 1, { flip: 1, dark: .3, rim, lx: -1 }); put(g, 'Waffles_and_Dogs', fx + 10, gy + 1, { dark: .3, rim }); }
      else { burst(g, fx - 40, gy - 26, (q - .5) * 2); burst(g, fx + 10, gy - 26, (q - .5) * 2); }
      say(g, fx - 70, gy - 46, 'why no drops?', clamp((b - 3.6) * 4), '#c9a6ff');
      return;
    }
    // LuckyFirstGold against ItsSt4rdust: totems going, and then the end of it
    const q = (t * .6) % 1, end = b >= 5;
    put(g, 'ItsSt4rdust', fx - 30, gy + 1, { a1: -100 + Math.round(Math.sin(t * 9)) * 30, a2: 8, item: 'diamond_sword', ia: -80, dark: .35, rim: '#c9a6ff', alpha: end ? 1 - clamp((b - 5.2) * 3) : 1 });
    put(g, 'LuckyFirstGold', lx, gy + 1, { flip: 1, a1: -100 + Math.round(Math.sin(t * 9 + 1)) * 30, a2: 8, dark: .45, rim: '#ff6a6a', lx: -1 });
    if (!end) { burst(g, lx, gy - 30, q); skulls(g, lx, Math.round(H * .1), 0); tag(g, lx, Math.round(H * .12), 'totem_of_undying', '×' + (1 + Math.floor(clamp((b - 4) * 3, 0, .99) * 3)), clamp((b - 4.1) * 4), '#ffe06a'); }
    else { burst(g, fx - 30, gy - 26, clamp((b - 5) * 2)); say(g, lx, gy - 52, 'This was my final form', clamp((b - 5.4) * 4), '#ffe08a'); tag(g, fx, Math.round(H * .12), 'riftborn_sword', '15', clamp((b - 5.2) * 4), '#ff6a6a'); }
  },
  trident(g, S, t) {
    const { W, H, fx, gy, b } = S, rim = '#ffd8a0';
    grad(g, W, H, [[0, '#1a1438'], [.55, '#6a3a5a'], [gy / H, '#d88a5a'], [1, '#d88a5a']]);
    g.drawImage(ground(S, 'g9t', '#5a7a40', '#4a3a28', 13), 0, 0);
    const wx = fx + 30, gx = fx - 40;
    put(g, 'Waffles_and_Dogs', wx, gy + 1, { flip: 1, a1: b >= 1 && b < 2 ? -150 + Math.round(Math.sin(t * 10)) * 20 : -14, a2: b >= 1 && b < 2 ? -150 : 8, dark: .35, rim, lx: -1 });
    if (b < 1) { put(g, 'GoofyIsHere_', gx, gy + 1, { a1: -60, a2: 8, item: 'diamond_chestplate', dark: .35, rim }); say(g, wx, gy - 46, 'I DIED', clamp((b - .6) * 4), '#e8b46a'); return; }
    if (b < 2) { for (let i = 0; i < Math.min(17, Math.floor((b - 1) * 20) + 1); i++) say(g, 20 + rnd(i, 3) * (W - 40), 20 + rnd(i, 4) * (gy - 70), i % 3 ? '?!' : 'WHO HAS MY TRIDENT', .85, '#e8b46a'); return; }
    if (b < 3) { put(g, 'ItsSt4rdust', gx, gy + 1, { a1: -60, a2: 8, dark: .35, rim: '#c9a6ff' }); say(g, gx, gy - 46, 'I was avenging u', clamp((b - 2.4) * 4), '#c9a6ff'); return; }
    put(g, 'GoofyIsHere_', gx, gy + 1, { a1: -60, a2: 8, dark: .35, rim });
    const q = clamp((b - 3.1) * 2);
    gem(g, 'fortune', wx - 30 + (1 - q) * 0 - q * 0, gy - 40 - q * 10, 14, t, 1 - clamp((b - 3.5) * 3));
    const im = icon('diamond_chestplate'); if (im) { g.save(); g.globalAlpha = q; g.drawImage(im, gx + 14 + (1 - q) * 40, gy - 50, 16, 16); g.restore(); }
    say(g, wx, gy - 46, 'good business', clamp((b - 3.5) * 4), '#e8b46a');
  },
  onlyheads(g, S, t) {
    const { W, H, fx, gy, b } = S, rim = '#c8d0ff';
    grad(g, W, H, [[0, '#04050e'], [.6, '#101838'], [1, '#1c2448']]); stars(g, W, gy * .7, t, 90);
    g.drawImage(ground(S, 'g9h', '#6a6a7a', '#2a2a34', 15), 0, 0);
    if (b < 2) {
      put(g, 'keibongo', fx - 30, gy + 1, { a1: -60, a2: 8, item: 'totem_of_undying', dark: .45, rim });
      if (b < 1) { put(g, 'TofuuqMC', fx + 30, gy + 1, { flip: 1, a1: -14, a2: 8, dark: .45, rim, lx: -1 }); say(g, fx + 30, gy - 46, 'i love lagging', clamp((b - .5) * 4), '#f1e6cf'); return; }
      const q = clamp((b - 1.1) * 2);
      if (q < .5) put(g, 'GoofyIsHere_', fx + 30, gy + 1, { flip: 1, a1: -100, a2: 8, dark: .45, rim, lx: -1 }); else put(g, 'MikyTiratore', fx + 30, gy + 1, { flip: 1, rot: clamp((q - .6) * 4) * 1.5, dark: .45, rim: '#ff6a6a', lx: -1 });
      if (q < .5) burst(g, fx + 30, gy - 30, (t * .8) % 1); else for (let i = 0; i < 4; i++) box(g, fx + 20 + i * 6, gy - 6 - (i % 2) * 6, 4, 6 + (i % 2) * 6, '#7a6a5a');
      return;
    }
    if (b < 4) { // trading heads
      put(g, 'TofuuqMC', fx - 30, gy + 1, { a1: -60, a2: 8, dark: .45, rim });
      put(g, 'ItsSt4rdust', fx + 40, gy + 1, { flip: 1, a1: -14, a2: 8, dark: .45, rim, lx: -1 });
      const names = b < 3 ? ['MikyTiratore', 'MikyTiratore', 'MikyTiratore'] : ['Waffles_and_Dogs', 'Wyzz111', 'keibongo'];
      names.forEach((n, i) => head(g, n, fx - 46 + i * 14, gy - 62 - Math.round(Math.sin(t * 2 + i) * 2), 10, clamp((b % 1 - i * .15) * 4)));
      if (b >= 3) say(g, fx + 40, gy - 46, 'no sorry', clamp((b - 3.6) * 4), '#c9a6ff');
      return;
    }
    put(g, 'DaveTheGex', fx, gy + 1, { a1: -60, a2: 8, dark: .45, rim });
    gem(g, 'fortune', fx + 40, gy - 50, 14, t, 1 - clamp((b - 4.4) * 3));
    say(g, fx, Math.round(H * .14), 'MEGAN', clamp((b - 4.5) * 4), '#d9a873');
  },
  shriek(g, S, t) {
    const { W, H, fx, gy, b } = S, rim = '#9ad0f0';
    if (b < 3) {
      grad(g, W, H, [[0, '#04050e'], [.6, '#101838'], [1, '#1c2448']]); stars(g, W, gy * .7, t, 90);
      g.drawImage(ground(S, 'g9w', '#3a2a24', '#0a0808', 17), 0, 0);
      if (b < 1) { glow(g, fx, gy + 6, 90, '#ff4a1a', .3 + .1 * Math.sin(t * 3)); say(g, fx, Math.round(H * .14), 'The ground is warm this morning.', clamp(b * 4), '#ff9a8a'); box(g, W * .8 - 8, H * .12 - 8, 16, 16, '#e8e8f0'); return; }
      put(g, 'TofuuqMC', fx - 30, gy + 1, { a1: b < 2 ? -150 : -14, a2: 8, dark: .45, rim });
      put(g, 'ItsSt4rdust', fx + 30, gy + 1, { flip: 1, a1: -14, a2: 8, dark: .45, rim, lx: -1 });
      if (b < 2) { burst(g, fx - 30, gy - 30, (t * .7) % 1); say(g, fx - 30, gy - 46, 'i clutched', clamp((b - 1.3) * 4), '#f1e6cf'); }
      else { const im = [icon('alba'), icon('tramonto')]; im.forEach((m, i) => { if (m) { g.save(); g.globalAlpha = clamp((b - 2.2 - i * .2) * 4); g.drawImage(m, fx + 14 + i * 20, gy - 72, 16, 16); g.restore(); } }); say(g, fx + 30, gy - 80, 'eclissi', clamp((b - 2.6) * 4), '#c9a6ff'); }
      return;
    }
    sculk(g, S, t);
    warden(g, fx + 50, gy + 1, 1, t);
    const q = (t * .5) % 1;
    for (let i = 0; i < 4; i++) { const r = ((q + i / 4) % 1) * 90; g.save(); g.globalAlpha = (1 - r / 90) * .7; g.strokeStyle = '#5af0f0'; g.lineWidth = 2; g.beginPath(); g.arc(fx + 50, gy - 22, r, Math.PI * .7, Math.PI * 1.3); g.stroke(); g.restore(); }
    if (q < .5) put(g, 'TofuuqMC', fx - 20, gy + 1, { a1: -14, a2: 8, dark: .7, rim: '#3ae0f0' }); else burst(g, fx - 20, gy - 26, (q - .5) * 2);
    for (let i = 0; i < 6; i++) box(g, fx - 90 + i * 8, gy - i * 8, 8, 8 + i * 8, '#2a3a40'); // a staircase, dug
    put(g, 'ItsSt4rdust', fx - 86 + Math.min(5, Math.floor((b - 3) * 6)) * 8, gy + 1 - Math.min(5, Math.floor((b - 3) * 6)) * 8, { a1: -100, a2: 8, item: 'diamond_pickaxe', ia: -80, dark: .6, rim: '#3ae0f0' });
  },
  // ── Day eight ──
  cover8(g, S, t) {
    const { W, H, wide, fx } = S, gy = Math.round(H * .8), px = fx + (wide ? 30 : 0);
    grad(g, W, H, [[0, '#060a10'], [.5, '#1a2a30'], [.82, '#3a4a2a'], [1, '#4a5a24']]);
    stars(g, W, H * .6, t);
    g.drawImage(ridge(S, 'far8', { y: H * .72, amp: 20, c: '#0c140c', top: '#2a4020', seed: 33 }), 0, 0);
    pillar(g, px, 0, gy - 8, 14, '#7aff5a', .55 + .2 * Math.sin(t * 2));
    glow(g, px, gy - 10, 80, '#5aff3a', .35);
    g.drawImage(ground(S, 'g8c', '#2a4a1a', '#120c08', 19), 0, 0);
    box(g, px - 24, gy - 4, 48, 8, '#0a0806'); // the breach
    thorns(g, px - 70, px + 70, gy, t);
    gem(g, 'briar', px, H * .34 + Math.sin(t * 1.4) * 3, 22, t);
    sparksUp(g, W, H, t, 26, ['#9aff6a', '#4ad02a', '#e0ffa0']);
  },
  early(g, S, t) {
    const { W, H, fx, gy, b } = S, rim = '#fff0c0';
    sunny(g, S, t, '8e', 4);
    g.drawImage(ground(S, 'g8e', '#5fa040', '#5a3e28', 2), 0, 0);
    if (b < 1) {
      put(g, 'Aresbello10', fx, gy + 1, { a1: -14, a2: 8, dark: .25, rim });
      say(g, fx, gy - 46, 'ogni cosa ha il suo tempo', clamp((b - .4) * 4), '#7db4ff');
      return;
    }
    if (b < 2) {
      glow(g, fx, gy + 4, 120, '#ff6a1a', .25 * clamp((b - 1.3) * 3));
      put(g, 'MikyTiratore', fx - 30, gy + 1, { a1: -60, a2: 8, dark: .25, rim }); put(g, 'Aresbello10', fx + 30, gy + 1, { flip: 1, a1: -60, a2: 8, item: 'bundle', dark: .25, rim, lx: -1 });
      say(g, fx, Math.round(H * .14), 'The ground is warm this morning.', clamp((b - 1.4) * 4), '#ff9a8a');
      return;
    }
    if (b < 3) {
      for (let i = 0; i < 3; i++) villager(g, fx - 20 + i * 24, gy + 1);
      put(g, 'Aresbello10', fx - 60, gy + 1, { a1: -80, a2: 8, item: 'emerald', dark: .25, rim });
      tag(g, fx + 4, Math.round(H * .14), 'writable_book', 'Fortune ✗', clamp((b - 2.3) * 4), '#ff8a8a');
      return;
    }
    // a horse at spawn, and MikyTiratore going
    const hx = fx + 30; box(g, hx - 14, gy - 16, 28, 10, '#8a5a32'); box(g, hx + 10, gy - 24, 8, 12, '#8a5a32'); box(g, hx + 14, gy - 26, 6, 4, '#6a4024'); for (const d of [-12, -6, 4, 10]) box(g, hx + d, gy - 6, 3, 6, '#6a4024');
    put(g, 'Aresbello10', hx - 4, gy - 10, { a1: -30, a2: 8, l1: -60, l2: 60, dark: .25, rim });
    put(g, 'MikyTiratore', fx - 40, gy + 1, { a1: -150, a2: 8, dark: .25, rim, alpha: 1 - clamp((b - 3.5) * 3) });
    say(g, fx - 40, gy - 46, 'devo andareeee', clamp((b - 3.3) * 4), '#6ad0a0');
  },
  gimme(g, S, t) {
    const { W, H, fx, gy, b } = S, rim = '#fff0c0', tx = fx + 30, wx = fx - 40;
    sunny(g, S, t, '8g', 14);
    g.drawImage(ground(S, 'g8g', '#8a9a8a', '#3a3a44', 3), 0, 0);
    if (b < 1) { const q = clamp(b * 2); if (q < .5) put(g, 'TofuuqMC', tx, gy + 1, { flip: 1, dark: .3, rim, lx: -1 }); else burst(g, tx, gy - 26, (q - .5) * 2); say(g, tx, gy - 46, 'my stuff are gone', clamp((b - .6) * 4), '#f1e6cf'); return; }
    put(g, 'Waffles_and_Dogs', wx, gy + 1, { a1: b < 2 ? -100 + Math.round(Math.sin(t * 9)) * 30 : -60, a2: 8, item: b < 2 ? 'diamond_sword' : null, ia: -80, dark: .3, rim: '#ffd8a0' });
    if (b < 2) { const q = clamp((b - 1.3) * 2); if (q < .5) put(g, 'TofuuqMC', tx, gy + 1, { flip: 1, a1: -14, a2: 8, dark: .3, rim, lx: -1 }); else burst(g, tx, gy - 26, (q - .5) * 2); say(g, tx, gy - 46, 'YOUR SO STUPID', clamp((b - 1.7) * 4), '#f1e6cf'); return; }
    put(g, 'TofuuqMC', tx, gy + 1, { flip: 1, a1: -14, a2: 8, dark: .3, rim, lx: -1 });
    if (b < 3) { head(g, 'TofuuqMC', wx - 6, gy - 66, 12, .5 + .5 * Math.sin(t * 3)); say(g, wx, gy - 46, 'GIMME UR HEAD', clamp((b - 2.1) * 4), '#e8b46a'); return; }
    // a prison, for somebody who used to be in the team
    const px = fx - 110; for (let i = 0; i < 5; i++) box(g, px + i * 6, gy - 40, 2, 40, '#5a5a66'); box(g, px - 2, gy - 42, 30, 3, '#5a5a66');
    head(g, 'Wyzz111', px + 9, gy - 30, 10, clamp((b - 3.2) * 4));
    say(g, tx, gy - 46, 'we lowk abandoned him', clamp((b - 3.5) * 4), '#f1e6cf');
  },
  coal(g, S, t) {
    const { W, H, fx, gy, b } = S, rim = '#fff0c0';
    sunny(g, S, t, '8k', 23);
    g.drawImage(ground(S, 'g8k', '#5fa040', '#5a3e28', 9), 0, 0);
    put(g, 'Aresbello10', fx - 20, gy + 1, { a1: b >= 1 && b < 2 ? -150 : -14, a2: 8, dark: .25, rim });
    if (b < 1) { put(g, 'TofuuqMC', fx + 40, gy + 1, { flip: 1, a1: -60, a2: 8, item: 'writable_book', dark: .25, rim, lx: -1 }); say(g, fx - 20, gy - 46, 'a coalition', clamp((b - .5) * 4), '#7db4ff'); return; }
    if (b < 2) { for (let i = 0; i < 9; i++) { const q = ((t * .6 + i / 9) % 1); box(g, fx - 24 + Math.sin(i * 2.1) * 30 * q, gy - 70 + q * 70 - Math.sin(q * Math.PI) * 30, 6, 6, '#1a1a1e'); } say(g, fx - 20, gy - 52, 'you will all get coal', clamp((b - 1.3) * 4), '#7db4ff'); return; }
    const a = 1 - clamp((b - 2) * 2); g.save(); g.globalAlpha = a; box(g, fx + 20, gy - 10, 10, 10, '#e8d03a'); box(g, fx + 20, gy - 10, 10, 2, '#fff07a'); g.restore();
    say(g, fx - 20, gy - 46, 'NOOOO', clamp((b - 2.2) * 4) * (1 - clamp((b - 2.6) * 4)), '#7db4ff');
    say(g, fx, Math.round(H * .14), 'The stars were one short tonight.', clamp((b - 2.6) * 4), '#ff9a8a');
  },
  nobody(g, S, t) {
    const { W, H, fx, gy, b } = S, rim = '#fff0c0';
    if (b >= 3 && b < 4) { // Bob, and nobody ever beats him
      grad(g, W, H, [[0, '#8ad0ff'], [.6, '#c8ecff'], [gy / H, '#f0fff0'], [1, '#f0fff0']]);
      g.drawImage(ground(S, 'g8b', '#7ae070', '#a08060', 2), 0, 0);
      const bx = fx + 50 + Math.sin(t * 2) * 6, hop = Math.abs(Math.sin(t * 5)) * 4;
      put(g, 'Bob', bx, gy + 1 - hop, { flip: 1, a1: -150 + Math.round(Math.sin(t * 8)) * 20, a2: 8, dark: .1, rim: '#ffffff', lx: -1 });
      ['keibongo', 'TofuuqMC', 'GoofyIsHere_'].forEach((n, i) => { const gone = (t * .6 + i / 3) % 1 > .8; put(g, n, fx - 70 + i * 30, gy + 1, { a1: gone ? -170 : -14, a2: 8, dark: .2, rim, alpha: gone ? .3 : 1 }); if (gone) burst(g, fx - 70 + i * 30, gy - 30, ((t * .6 + i / 3) % 1 - .8) * 5); });
      tag(g, fx, Math.round(H * .14), 'clock', '1:26', clamp((b - 3.3) * 4), '#ff9ad2');
      return;
    }
    if (b < 1 || b >= 4) {
      const nether = b >= 4;
      grad(g, W, H, nether ? [[0, '#2a0808'], [1, '#5a1a10']] : [[0, '#4a80c0'], [.6, '#9ac4e8'], [gy / H, '#d8ecf6'], [1, '#d8ecf6']]);
      g.drawImage(nether ? ground(S, 'g8n', '#7a2a2a', '#3a0a0a', 4) : ground(S, 'g8s', '#8a9a8a', '#3a3a44', 6), 0, 0);
      const [k, v] = nether ? ['GoofyIsHere_', 'Waffles_and_Dogs'] : ['TofuuqMC', 'GoofyIsHere_'], q = (t * .5) % 1;
      put(g, k, fx - 30, gy + 1, { a1: -100 + Math.round(Math.sin(t * 9)) * 30, a2: 8, item: nether ? 'starsteel_sword' : 'diamond_sword', ia: -80, dark: nether ? .45 : .3, rim });
      if (q < .6) put(g, v, fx + 30, gy + 1, { flip: 1, a1: -14, a2: 8, dark: .3, rim, lx: -1 }); else burst(g, fx + 30, gy - 26, (q - .6) / .4);
      if (nether) say(g, fx - 30, gy - 46, 'L', clamp((b - 4.4) * 4), '#ff9ad2');
      return;
    }
    // a tear over spawn, and a god waiting in it
    grad(g, W, H, [[0, '#0a0614'], [.6, '#24123a'], [1, '#3a2048']]); stars(g, W, gy * .7, t, 70);
    g.drawImage(ground(S, 'g8t', '#6a6a7a', '#2a2a34', 6), 0, 0);
    const tx = fx, ty = H * .3, open = b < 2 ? 1 - clamp((b - 1.85) * 6) : 1;
    glow(g, tx, ty, 110 * open, '#b04aff', .5 * open);
    for (let i = 0; i < 18; i++) { const w = (2 + (9 - Math.abs(i - 9)) * 1.6) * open; box(g, tx - w / 2 + Math.sin(i * 1.3 + t * 4) * 3, ty - 54 + i * 6, w, 6, i % 2 ? '#e0b0ff' : '#ff6aff'); }
    if (b < 2) {
      put(g, 'Neutrax', tx, ty + 40, { view: 'front', a1: b > 1.5 ? 20 : -150, a2: b > 1.5 ? -20 : 150, dark: .2, rim: '#ff6aff', size: 1.5, alpha: open });
      say(g, tx, Math.round(H * .08), b < 1.5 ? '...Nobody?' : 'Fine. FINE.', clamp((b - 1.1) * 4), '#ff9aff');
      return;
    }
    const q = clamp((b - 2.2) * 2);
    put(g, 'keibongo', fx - 40 + q * 30, gy + 1 - q * 20, { a1: -100 + Math.round(Math.sin(t * 9)) * 30, a2: 8, item: 'tramonto', ia: -80, dark: .4, rim: '#d8a0ff' });
    if (q < .8) put(g, 'Neutrax', tx + 20, gy - 10, { flip: 1, view: 'side', a1: -90, a2: 8, dark: .2, rim: '#ff6aff', lx: -1, size: 1.4, rot: q > .5 ? (q - .5) * 4 : 0 });
    else burst(g, tx + 20, gy - 40, (q - .8) * 5);
    tag(g, fx, Math.round(H * .08), 'clock', '0:05', clamp((b - 2.6) * 4), '#ff9aff');
  },
  vote(g, S, t) {
    const { W, H, fx, gy, b } = S, rim = '#fff0c0';
    if (b < 1) {
      grad(g, W, H, [[0, '#1a1438'], [.55, '#4a3a6a'], [gy / H, '#8a7aa8'], [1, '#8a7aa8']]);
      g.drawImage(ground(S, 'g8v', '#5fa040', '#5a3e28', 10), 0, 0);
      const q = clamp((b - .2) * 2);
      put(g, 'Pape_2244', fx - 20, gy + 1, { a1: -14, a2: 8, dark: .35, rim, rot: q > .7 ? (q - .7) * 5 : 0 });
      enderman(g, fx + 30, gy + 1, clamp(b * 3));
      return;
    }
    underworld(g, S, t);
    if (b < 2) { // a hole in the bedrock, and two gems going down it
      box(g, fx - 16, gy, 32, S.H, '#000000');
      const q = (t * .4) % 1;
      put(g, 'nantag', fx, gy + 1 + q * 80, { a1: -160, a2: -150, dark: .5, rim: '#ff9a4a', alpha: 1 - q });
      gem(g, 'tempest', fx - 10, gy - 10 + q * 70, 12, t, 1 - q); gem(g, 'lumen', fx + 10, gy - 4 + q * 70, 12, t, 1 - q);
      say(g, fx, Math.round(H * .14), 'GUYS VOTE', clamp((b - 1.3) * 4), '#ff9a4a');
      return;
    }
    if (b < 3) {
      const v = [['LuckyFirstGold', 'yes'], ['GoofyIsHere_', 'yes'], ['MikyTiratore', 'yea'], ['Pape_2244', 'idk']];
      v.forEach(([n, s], i) => { const x = fx - 90 + i * 50; put(g, n, x, gy + 1, { a1: -150, a2: 8, dark: .5, rim: '#ffb0a0' }); say(g, x, gy - 46, s, clamp((b - 2 - i * .15) * 4), s === 'idk' ? '#40c8ff' : '#fff'); });
      return;
    }
    for (let i = 0; i < 4; i++) { const x = fx + 20 + i * 24; put(g, 'Bot', x, gy + 1, { flip: 1, a1: -80, a2: 8, dark: .5, rim: '#ff3a3a', lx: -1 }); }
    put(g, 'keibongo', fx - 20, gy + 1, { a1: -100 + Math.round(Math.sin(t * 9)) * 30, a2: 8, item: 'tramonto', ia: -80, dark: .45, rim: '#9fffc0' });
    put(g, 'nantag', fx - 60, gy + 1, { a1: -100 + Math.round(Math.sin(t * 9 + 2)) * 30, a2: 8, item: 'alba', ia: -80, dark: .45, rim: '#ffc08a' });
    say(g, fx, Math.round(H * .14), 'danno fastidio', clamp((b - 3.4) * 4), '#6ad0a0');
  },
  overgrowth(g, S, t) {
    const { W, H, fx, gy, b } = S;
    if (b < 1) { // a key attuning, its light in the sky
      grad(g, W, H, [[0, '#0a0c18'], [.6, '#2a2a3a'], [1, '#4a3a2a']]); stars(g, W, gy * .7, t, 80);
      g.drawImage(ground(S, 'g8o', '#3a5a2a', '#1a140c', 7), 0, 0);
      const q = clamp(b * 1.5);
      pillar(g, fx, 0, gy, 8 + q * 8, '#7aff5a', .3 + .5 * q);
      gem(g, 'briar', fx, gy - 30 - Math.sin(t * 2) * 3, 16, t, q);
      if (b > .7) say(g, fx, Math.round(H * .14), 'Somewhere below, something turned over in its sleep.', clamp((b - .75) * 5), '#ff9a8a');
      return;
    }
    g.drawImage(leafWall(S), 0, 0);
    glow(g, fx, gy - 60, 120, '#4aff2a', .18);
    thorns(g, 0, W, gy, t);
    const kx = fx - 40, nx = fx - 80, rim = '#c8ff8a';
    const k = Math.floor(b), q = b % 1;
    if (k === 1) {
      ['Thorn', 'Thorn', 'Thorn', 'Thorn'].forEach((n, i) => { const x = fx + 10 + i * 22, dead = q > .3 + i * .15; if (!dead) put(g, n, x, gy + 1, { flip: 1, a1: -80, a2: 8, dark: .4, rim: '#c8ff8a', lx: -1 }); else if (q < .45 + i * .15) burst(g, x, gy - 26, (q - .3 - i * .15) / .15); });
    } else if (k <= 4) {
      const fall = k === 4 ? clamp((q - .3) * 3) : 0;
      put(g, 'Morwen', fx + 50, gy + 1, { flip: 1, a1: -100 + Math.round(Math.sin(t * 6)) * 30, a2: 8, item: 'iron_sword', ia: -80, dark: .3, rim: '#d8ff6a', lx: -1, size: 1.6, rot: fall * 1.5, alpha: 1 - clamp((q - .7) * 3) * (k === 4 ? 1 : 0) });
      glow(g, fx + 50, gy - 50, 60, '#9aff4a', .25);
      if (k === 2) { burst(g, nx, gy - 30, (t * .7) % 1); burst(g, kx, gy - 30, (t * .7 + .5) % 1); }
      if (k === 4 && q > .6) gem(g, 'briar', nx, gy - 74 - Math.sin(t * 2) * 3, 18, t, clamp((q - .6) * 4));
    }
    put(g, 'keibongo', kx, gy + 1, { a1: -100 + Math.round(Math.sin(t * 9)) * 30, a2: 8, item: 'starsteel_sword', ia: -80, dark: .4, rim });
    put(g, 'nantag', nx, gy + 1, { a1: -100 + Math.round(Math.sin(t * 9 + 2)) * 30, a2: 8, item: 'alba', ia: -80, dark: .4, rim });
    if (k === 3) { put(g, 'MMysticat', fx + 4, gy + 1, { flip: 1, a1: -150, a2: -150, dark: .3, rim: '#ffe0f0', lx: -1 }); say(g, fx + 4, gy - 46, 'aaaaaa', clamp((q - .5) * 4), '#e87ae8'); }
  },
  asleep(g, S, t) {
    const { W, H, fx, gy, b } = S;
    if (b < 1) {
      grad(g, W, H, [[0, '#1a1438'], [.55, '#6a3a5a'], [gy / H, '#d88a5a'], [1, '#d88a5a']]);
      g.drawImage(ground(S, 'g8a', '#5fa040', '#5a3e28', 5), 0, 0);
      const q = (t * .5) % 1;
      put(g, 'LuckyFirstGold', fx - 30, gy + 1, { a1: -90, a2: 8, item: 'golden_apple', dark: .35, rim: '#ffe08a' });
      if (q < .6) put(g, 'MMysticat', fx + 30, gy + 1, { flip: 1, a1: -14, a2: 8, dark: .3, rim: '#ffe0f0', lx: -1 }); else burst(g, fx + 30, gy - 26, (q - .6) / .4);
      return;
    }
    if (b >= 2 && b < 3) { // the overworld: two creepers
      grad(g, W, H, [[0, '#04050e'], [.6, '#101838'], [1, '#1c2448']]); stars(g, W, gy * .7, t, 90);
      g.drawImage(ground(S, 'g8b', '#2a4a2a', '#1a1410', 12), 0, 0);
      const q = clamp((b - 2) * 2), w = q < .5 ? 0 : 1;
      creeper(g, fx + 20, gy + 1, 1, (t * 6) % 1 < .4); put(g, 'Aresbello10', fx - 20, gy + 1, { a1: -14, a2: 8, dark: .5, rim: '#c8d0ff' });
      if ((t * .8) % 1 > .7) glow(g, fx, gy - 20, 70, '#fff0c0', .6);
      skulls(g, fx, Math.round(H * .1), 1 + w);
      return;
    }
    underworld(g, S, t);
    const lx = fx - 10;
    if (b < 2) { // HATE, and five at once
      const q = (t * .5) % 1;
      put(g, 'LuckyFirstGold', lx, gy + 1, { a1: -130 + q * 120, a2: 8, item: 'riftborn_sword', ia: -80, dark: .45, rim: '#ff6a6a' });
      glow(g, lx, gy - 30, 50, '#c0101a', .4);
      for (let i = 0; i < 5; i++) { const x = lx + 30 + i * 18; if (q < .5) put(g, 'Bot', x, gy + 1, { flip: 1, a1: -80, a2: 8, dark: .5, rim: '#ff3a3a', lx: -1 }); else burst(g, x, gy - 26, (q - .5) * 2); }
      tag(g, lx, Math.round(H * .14), 'riftborn_sword', 'HATE', clamp((b - 1.1) * 4), '#ff6a6a');
      return;
    }
    // armour going, and Hate asleep
    put(g, 'LuckyFirstGold', lx, gy + 1, { a1: -14, a2: 8, dark: .5, rim: '#ffe08a' });
    put(g, 'keibongo', fx + 40, gy + 1, { flip: 1, a1: -60, a2: 8, item: 'trial_key', dark: .45, rim: '#9fffc0', lx: -1 });
    for (let i = 0; i < 3; i++) say(g, lx + 16 + i * 7, gy - 50 - i * 9 - (t * 6 % 9), 'z', .55, '#ff8a8a');
    say(g, lx, Math.round(H * .14), 'We are cooked', clamp((b - 3.1) * 4) * (1 - clamp((b - 3.6) * 4)), '#ffe08a');
    say(g, fx + 40, Math.round(H * .14), 'a keeper key', clamp((b - 3.6) * 4), '#5fe08d');
  },
  promise(g, S, t) {
    const { W, H, fx, gy, b } = S;
    if (b >= 1 && b < 2) {
      underworld(g, S, t);
      put(g, 'keibongo', fx + 20, gy + 1, { a1: -100 + Math.round(Math.sin(t * 9)) * 30, a2: 8, item: 'starsteel_sword', ia: -80, dark: .45, rim: '#9fffc0' });
      const q = (t * .5) % 1;
      if (q < .6) put(g, 'Pape_2244', fx + 60, gy + 1, { flip: 1, a1: -14, a2: 8, dark: .5, rim: '#9ad8ff', lx: -1 }); else burst(g, fx + 60, gy - 26, (q - .6) / .4);
      put(g, 'Bot', fx - 40, gy + 1, { a1: -80, a2: 8, item: 'netherite_ingot', dark: .5, rim: '#ff3a3a' });
      tag(g, fx, Math.round(H * .14), 'starsteel_sword', '20', clamp((b - 1.1) * 4), '#5fe08d');
      return;
    }
    grad(g, W, H, [[0, '#04050e'], [.6, '#101838'], [1, '#1c2448']]); stars(g, W, gy * .7, t, 90);
    g.drawImage(ground(S, 'g8p', '#2a4a2a', '#1a1410', 8), 0, 0);
    if (b < 1) { // a vault, and two going in
      box(g, fx + 10, gy - 34, 30, 34, '#3a3a44'); box(g, fx + 10, gy - 34, 30, 2, '#6a6a7a'); box(g, fx + 18, gy - 24, 14, 24, '#0a0a10');
      glow(g, fx + 25, gy - 12, 30, '#2fe0e8', .4);
      put(g, 'Pape_2244', fx - 30, gy + 1, { a1: -60, a2: 8, item: 'ominous_trial_key', dark: .5, rim: '#9ad8ff' }); put(g, 'MikyTiratore', fx - 60, gy + 1, { a1: -14, a2: 8, dark: .5, rim: '#c0ffe0' });
      say(g, fx, Math.round(H * .14), 'The wells taste of iron.', clamp((b - .5) * 4), '#ff9a8a');
      return;
    }
    if (b < 3) { // the forge
      glow(g, fx + 10, gy - 20, 70, '#ff8a2a', .35);
      const q = (t * 2) % 1; anvil(g, fx + 10, gy, 2, 1);
      put(g, 'Pape_2244', fx - 30, gy + 1, { a1: -130 + q * 90, a2: 8, item: 'mace', ia: -60, dark: .45, rim: '#ffb060' });
      put(g, 'Aresbello10', fx + 60, gy + 1, { flip: 1, a1: -14, a2: 8, dark: .45, rim: '#ffb060', lx: -1 });
      strike(g, fx + 10, gy - 28, q);
      tag(g, fx + 10, Math.round(H * .14), 'netherite_chestplate', 'Flawless ×8', clamp((b - 2.1) * 4), '#ffd04a');
      say(g, fx + 60, gy - 46, '-2146', clamp((b - 2.5) * 4), '#6ad0a0');
      return;
    }
    if (b < 4) { // thrown out of a rift
      const q = clamp((b - 3) * 2);
      portal(g, fx + 30, gy, t, 9);
      put(g, 'Aresbello10', fx + 30 - q * 70, gy + 1 - Math.sin(q * Math.PI) * 30, { a1: -160, a2: -150, dark: .45, rim: '#c88aff', rot: -q });
      say(g, fx - 40, gy - 60, 'i was doing good', clamp((b - 3.5) * 4), '#7db4ff');
      return;
    }
    // the promise, from the first day
    put(g, 'Aresbello10', fx, gy + 1, { a1: -90, a2: 8, item: 'iron_sword', ia: -80, dark: .5, rim: '#7db4ff' });
    glow(g, fx, gy - 30, 50, '#7db4ff', .25 + .1 * Math.sin(t * 2));
    say(g, fx, Math.round(H * .14), 'soon I will strike', clamp((b - 4.2) * 4), '#7db4ff');
    say(g, fx, Math.round(H * .24), 'where it hurts more', clamp((b - 4.5) * 4), '#7db4ff');
  },
  // ── Day seven ──
  cover7(g, S, t) {
    const { W, H, wide, fx } = S, gy = Math.round(H * .8);
    grad(g, W, H, [[0, '#07060f'], [.5, '#1a1030'], [.82, '#40182a'], [1, '#5a2018']]);
    stars(g, W, H * .6, t);
    const tx = fx + (wide ? 130 : 44), ty = H * .24; // a tear in the sky
    glow(g, tx, ty, 70, '#b04aff', .35 + .1 * Math.sin(t * 2));
    for (let i = 0; i < 15; i++) { const w = 2 + (7 - Math.abs(i - 7)) * .9 + Math.sin(i * .9 + t * 2) * 1.5; box(g, tx - w / 2 + Math.sin(i * 1.7) * 3, ty - 45 + i * 6, w, 6, i % 2 ? '#c88aff' : '#ff9ad2'); }
    g.drawImage(ridge(S, 'far7', { y: H * .72, amp: 20, c: '#140c1a', top: '#3a2032', seed: 27 }), 0, 0);
    g.drawImage(ground(S, 'g7c', '#3a2a24', '#0a0808', 11), 0, 0);
    const cx = fx - (wide ? 70 : 12); // the crater
    for (let x = -44; x <= 44; x += 4) { const d = Math.round((1 - (x / 44) ** 2) * 12); box(g, cx + x, gy - 1, 4, d + 3, '#120a08'); if (rnd(x, 7) > .55) box(g, cx + x, gy + d, 4, 1, '#ff6a1a'); }
    glow(g, cx, gy + 4, 64, '#ff4a1a', .25 + .1 * Math.sin(t * 3));
    sparksUp(g, W, H, t, 22, ['#ff6a2a', '#ffb060', '#c88aff']);
  },
  sleep(g, S, t) {
    const { W, H, fx, gy, b } = S, rim = '#c8d0ff';
    if (b >= 1 && b < 2) { // the fortress
      g.drawImage(S.keep('fort7', (k, w, h) => {
        for (let y = 0; y < h; y += 8) for (let x = 0; x < w; x += 8) { const v = .35 + rnd(x + y * 5.1, 9) * .4; box(k, x, y, 8, 8, `rgb(${Math.round(70 * v)},${Math.round(18 * v)},${Math.round(22 * v)})`); }
        for (let x = -8; x < w + 8; x += 8) { box(k, x, S.gy, 8, h, '#1a0608'); box(k, x, S.gy, 8, 1, '#5a1a1a'); }
        for (let i = 0; i < 5; i++) { const x = 40 + i * (w - 80) / 4; box(k, x - 6, S.gy - 60, 12, 60, '#2a0a10'); box(k, x - 6, S.gy - 60, 12, 2, '#4a1a20'); }
      }), 0, 0);
      glow(g, fx, gy - 30, 90, '#ff4a1a', .3);
      put(g, 'fragganox', fx - 10, gy + 1, { a1: -30 + Math.round(Math.sin(t * 6)) * 10, a2: 8, dark: .4, rim: '#ffb070' });
      blaze(g, fx + 54, gy - 44, t);
      tag(g, fx - 40, Math.round(H * .12), 'blaze_rod', 'Hot Stuff', clamp((b - 1.1) * 4), '#ffb070');
      tag(g, fx + 30, Math.round(H * .12) + 22, 'netherrack', 'A Terrible Fortress', clamp((b - 1.4) * 4), '#ff8a6a');
      return;
    }
    grad(g, W, H, [[0, '#04050e'], [.6, '#101838'], [1, '#1c2448']]); stars(g, W, gy * .7, t, 90);
    box(g, W * .8 - 8, H * .12 - 8, 16, 16, '#e8e8f0'); box(g, W * .8 - 8, H * .12 - 8, 16, 2, '#ffffff');
    g.drawImage(ground(S, 'g7n', '#2a4a2a', '#1a1410', 3), 0, 0);
    const bed = x => { box(g, x - 12, gy - 6, 24, 6, '#c02a2a'); box(g, x - 12, gy - 6, 8, 6, '#e8e8e8'); box(g, x - 12, gy, 2, 1, '#6a4a2a'); box(g, x + 10, gy, 2, 1, '#6a4a2a'); };
    if (b < 1) {
      put(g, 'fragganox', fx - 30, gy + 1, { a1: -60, a2: 8, dark: .5, rim });
      put(g, 'Excavity', fx + 30, gy + 1, { flip: 1, a1: -14, a2: 8, dark: .5, rim, lx: -1 });
      bed(fx - 72);
      say(g, fx - 30, gy - 46, 'please sleep', clamp(b * 5) * (1 - clamp((b - .5) * 4)), '#9cf29c');
      say(g, fx + 30, gy - 46, 'cant', clamp((b - .45) * 5), '#9fb2cc');
      return;
    }
    bed(fx); // nobody in it, nobody around
    for (let i = 0; i < 3; i++) say(g, fx + 14 + i * 7, gy - 30 - i * 9 - (t * 6 % 9), 'z', .55, '#8a9ab0');
  },
  oldsmp(g, S, t) {
    const { W, H, fx, gy, b } = S, mx = fx - 6, rim = '#ffe0f0', k = Math.min(3, Math.floor(b));
    const nether = k === 1 && b > 1.4, eve = k >= 3;
    grad(g, W, H, nether ? [[0, '#2a0808'], [1, '#5a1a10']] : eve ? [[0, '#1a1438'], [.55, '#6a3a5a'], [gy / H, '#d88a5a'], [1, '#d88a5a']] : [[0, '#5a8ac8'], [.6, '#a8cce8'], [gy / H, '#e0eef6'], [1, '#e0eef6']]);
    if (!nether) drift(g, clouds(S, 'c7m', { n: 7, seed: 9, y: H * .08, h: H * .22, c: 'rgba(255,255,255,.6)', top: 'rgba(255,255,255,.9)' }), W, t * 2);
    g.drawImage(nether ? ground(S, 'g7ne', '#7a2a2a', '#3a0a0a', 4) : ground(S, 'g7m', '#5fa040', '#5a3e28', 6), 0, 0);
    skulls(g, mx, Math.round(H * .08), [0, 3, 5, 6][k]);
    if (k === 0) { // a picture of somewhere else, fading
      const a = clamp(b * 3) * (1 - clamp((b - .8) * 5));
      g.save(); g.globalAlpha = a * .85; box(g, mx + 30, gy - 82, 72, 48, '#2a2030'); box(g, mx + 32, gy - 80, 68, 44, '#6a8ab0');
      for (let i = 0; i < 5; i++) { const h = 14 + rnd(i, 3) * 18; box(g, mx + 36 + i * 12, gy - 36 - h, 10, h, '#8a6a4a'); box(g, mx + 36 + i * 12, gy - 36 - h, 10, 2, '#a83a2a'); }
      g.restore();
      put(g, 'MMysticat', mx, gy + 1, { a1: -14, a2: 8, dark: .3, rim });
      return;
    }
    const flash = (b % 1) < .15;
    put(g, 'MMysticat', mx, gy + 1, { a1: -14, a2: 8, dark: nether ? .45 : .3, rim: flash ? '#ff3a3a' : rim });
    if (k === 1) { if (b < 1.4) { const q = (t * .8) % 1; put(g, 'MMysticat', mx + 50, gy - 90 + q * 90, { a1: -160, a2: -140, dark: .3, rim, alpha: .5 }); } else skeleton(g, mx + 40, gy + 1); }
    if (k === 2) { creeper(g, mx + 36, gy + 1, 1, (t * 6) % 1 < .4); skeleton(g, mx + 72, gy + 1, .9); }
    if (k === 3) {
      zombie(g, mx + 42, gy + 1);
      const a = clamp((b - 3.1) * 4); g.save(); g.globalAlpha = a; for (let i = 0; i < 3; i++) { const x = mx - 30 + i * 6, y = gy - 64; box(g, x, y, 3, 10, '#ff8a1a'); box(g, x, y - 3, 3, 3, '#4aa02a'); } g.restore();
    }
  },
  stickup(g, S, t) {
    const { W, H, fx, gy, b } = S, rim = '#fff0c0';
    grad(g, W, H, [[0, '#4a80c0'], [.6, '#9ac4e8'], [gy / H, '#d8ecf6'], [1, '#d8ecf6']]);
    drift(g, clouds(S, 'c7s', { n: 8, seed: 18, y: H * .08, h: H * .24, c: 'rgba(255,255,255,.7)', top: 'rgba(255,255,255,.95)' }), W, t * 2);
    g.drawImage(ground(S, 'g7s', '#8a9a8a', '#3a3a44', 6), 0, 0);
    const come = clamp(b * 1.4), ex = fx - 34, fxp = fx + 80 - come * 50;
    const up = b > 1;
    put(g, 'Excavity', ex, gy + 1, { a1: up ? -90 : -14, a2: 8, item: up ? 'diamond_sword' : null, ia: -80, dark: .3, rim });
    put(g, 'fragganox', fxp, gy + 1, { flip: 1, a1: up ? -170 : -14, a2: up ? -170 : 8, view: up ? 'front' : 'side', dark: .3, rim, lx: -1 });
    if (b < 1) say(g, fxp, gy - 46, '5 mins', clamp((b - .3) * 4) * (1 - clamp((b - .8) * 5)), '#9cf29c');
    if (up && b < 2) say(g, fx, Math.round(H * .14), 'this is a stick up', clamp((b - 1.05) * 4), '#9fb2cc');
    if (b >= 2) { // an ender chest, burnt
      const cx = fxp + 30, a = clamp((b - 2) * 3);
      g.save(); g.globalAlpha = a; box(g, cx - 8, gy - 14, 16, 14, '#1a2a2a'); box(g, cx - 8, gy - 14, 16, 3, '#2a4a4a'); box(g, cx - 2, gy - 10, 4, 4, '#4ae0c0'); g.restore();
      for (let i = 0; i < 6; i++) { const q = ((t * 1.5 + i / 6) % 1); box(g, cx - 6 + rnd(i, 2) * 12, gy - 16 - q * 30, 2, 2, rgba('#ff8a3a', (1 - q).toFixed(2))); }
      say(g, fxp, gy - 46, 'byeee', clamp((b - 2.6) * 4), '#9cf29c');
    }
  },
  crater(g, S, t) {
    const { W, H, fx, gy, b } = S;
    if (b < 1) { // the fortress, the first time
      g.drawImage(S.keep('fort7b', (k, w, h) => {
        for (let y = 0; y < h; y += 8) for (let x = 0; x < w; x += 8) { const v = .35 + rnd(x + y * 4.7, 2) * .4; box(k, x, y, 8, 8, `rgb(${Math.round(64 * v)},${Math.round(16 * v)},${Math.round(20 * v)})`); }
        for (let x = -8; x < w + 8; x += 8) { box(k, x, S.gy, 8, h, '#1a0608'); box(k, x, S.gy, 8, 1, '#5a1a1a'); }
      }), 0, 0);
      glow(g, fx, gy - 30, 90, '#ff4a1a', .3);
      put(g, 'LuckyFirstGold', fx, gy + 1, { a1: -30, a2: 8, dark: .4, rim: '#ffe08a' });
      say(g, fx, gy - 46, 'yeah', clamp((b - .3) * 4), '#ffe08a');
      return;
    }
    grad(g, W, H, [[0, '#5a7aa8'], [.6, '#a8b8c8'], [gy / H, '#c8c0b0'], [1, '#c8c0b0']]);
    g.drawImage(ground(S, 'g7k', '#5a7a40', '#4a3a28', 8), 0, 0);
    const cx = fx + 20, burn = clamp((b - 1) * 2);
    for (let x = -70; x <= 70; x += 4) { const d = Math.round((1 - (x / 70) ** 2) * 18 * burn); box(g, cx + x, gy - 1, 4, d + 3, '#1a100c'); if (rnd(x, 5) > .6) box(g, cx + x, gy + d, 4, 1, '#ff6a1a'); }
    for (let i = 0; i < 8; i++) { const q = (t * .4 + i / 8) % 1; box(g, cx - 60 + rnd(i, 4) * 120, gy - q * 40, 3, 3, rgba('#3a3a3a', (.5 * (1 - q)).toFixed(2))); }
    if (b < 3) {
      put(g, 'Waffles_and_Dogs', cx - 90, gy + 1, { a1: b > 1.4 ? -80 : -14, a2: 8, dark: .3, rim: '#ffd8a0' });
      say(g, cx - 90, gy - 46, 'crater', clamp((b - 1.1) * 4) * (1 - clamp((b - 1.6) * 4)), '#e8b46a');
      say(g, fx, Math.round(H * .14), 'A big, scary monster lives there', clamp((b - 1.6) * 4) * (1 - clamp((b - 2.4) * 4)), '#ffe08a');
      if (b > 2.2) { glow(g, cx, gy - 10, 80, '#c0101a', .25 * clamp((b - 2.2) * 3)); say(g, cx - 90, gy - 46, 'tf', clamp((b - 2.4) * 4), '#e8b46a'); }
      return;
    }
    // spawn, a trap, and nobody who did it
    put(g, 'Excavity', fx - 40, gy + 1, { a1: -60, a2: 8, dark: .3, rim: '#fff0c0' });
    put(g, 'LuckyFirstGold', fx + 30, gy + 1, { flip: 1, a1: -14, a2: 8, dark: .35, rim: '#ff6a6a', lx: -1 });
    glow(g, fx + 30, gy - 26, 30, '#c0101a', .25 + .1 * Math.sin(t * 4));
    for (let i = 0; i < 6; i++) box(g, fx - 90 + i * 9, gy - 4 - (i % 2) * 4, 8, 4 + (i % 2) * 4, i % 2 ? '#6a6a6a' : '#4a4a4a');
    say(g, fx + 30, gy - 46, 'I can\'t control it sometimes', clamp((b - 3.4) * 4), '#ffe08a');
  },
  parasite(g, S, t) {
    const { W, H, fx, gy, b } = S, lx = fx + 26, wx = fx - 30;
    const dark = clamp((b - 1.6) * .6);
    grad(g, W, H, [[0, '#1a1438'], [.55, '#4a2a4a'], [gy / H, '#8a4a4a'], [1, '#8a4a4a']]);
    if (dark > 0) { g.save(); g.globalAlpha = dark * .7; box(g, 0, 0, W, H, '#05030a'); g.restore(); }
    g.drawImage(ground(S, 'g7p', '#4a6a3a', '#2a1e18', 12), 0, 0);
    put(g, 'Waffles_and_Dogs', wx, gy + 1, { a1: -14, a2: 8, dark: .4, rim: '#ffd8a0' });
    // whatever is inside LuckyFirstGold: a second shape, a little behind and out of step
    const o = clamp((b - .8) * 1.2), lag = Math.sin(t * 1.3) * 3;
    if (o > 0) { put(g, 'LuckyFirstGold', lx + 6 + lag, gy + 1, { flip: 1, a1: -20, a2: 8, dark: .95, rim: '#c0101a', lx: -1, alpha: .35 * o }); glow(g, lx, gy - 28, 34, '#8a0010', .3 * o); }
    put(g, 'LuckyFirstGold', lx, gy + 1, { flip: 1, a1: -14, a2: 8, dark: .45, rim: '#ffe08a', lx: -1 });
    if (b < 1) say(g, lx, gy - 46, 'Shido', clamp((b - .5) * 4), '#ffe08a');
    else if (b < 2) say(g, lx, gy - 46, 'hallucinations', clamp((b - 1.3) * 4), '#ffe08a');
    else if (b < 3) { say(g, fx, Math.round(H * .14), 'The wells taste of iron.', clamp((b - 2) * 4), '#ff9a8a'); }
    else { say(g, wx, gy - 46, 'demon?', clamp((b - 3.1) * 4) * (1 - clamp((b - 3.5) * 4)), '#e8b46a'); say(g, lx, gy - 46, 'a parasite', clamp((b - 3.5) * 4), '#ffe08a'); }
  },
  friendship(g, S, t) {
    const { W, H, fx, gy, b } = S, rim = '#ffd8f0';
    if (b < 2) { // the sky over spawn
      grad(g, W, H, [[0, '#0a0614'], [.6, '#24123a'], [1, '#3a2048']]); stars(g, W, gy * .7, t, 80 - Math.round(clamp(b) * 40));
      g.drawImage(ground(S, 'g7f', '#6a6a7a', '#2a2a34', 6), 0, 0);
      const open = clamp((b - 1) * 2) * (1 - clamp((b - 1.8) * 5)), tx = fx, ty = H * .3;
      if (open > 0) { glow(g, tx, ty, 120 * open, '#b04aff', .5 * open); for (let i = 0; i < 18; i++) { const w = (2 + (9 - Math.abs(i - 9)) * 1.6) * open; box(g, tx - w / 2 + Math.sin(i * 1.3 + t * 4) * 3, ty - 54 + i * 6, w, 6, i % 2 ? '#e0b0ff' : '#ff9ad2'); } }
      if (b < 1) say(g, fx, Math.round(H * .14), 'Somewhere, a universe just went out.', clamp(b * 4) * (1 - clamp((b - .5) * 4)), '#ff9a8a');
      if (b < 1) say(g, fx, Math.round(H * .24), 'The stars have stopped moving.', clamp((b - .5) * 4), '#ff9a8a');
      if (b >= 1) ['LuckyFirstGold', 'CrafterRa'].forEach((n, i) => put(g, n, fx - 30 + i * 60, gy + 1 - clamp((b - 1.4) * 3) * 40, { flip: i, a1: -150, a2: 8, dark: .4, rim: '#d8a0ff', lx: i ? -1 : 1, alpha: 1 - clamp((b - 1.6) * 4) }));
      return;
    }
    // somewhere sunny, a tutorial, and him
    grad(g, W, H, [[0, '#8ad0ff'], [.6, '#c8ecff'], [gy / H, '#f0fff0'], [1, '#f0fff0']]);
    drift(g, clouds(S, 'c7f', { n: 6, seed: 5, y: H * .08, h: H * .2, c: 'rgba(255,255,255,.8)', top: 'rgba(255,255,255,1)' }), W, t * 3);
    g.drawImage(ground(S, 'g7t', '#7ae070', '#a08060', 2), 0, 0);
    for (let i = 0; i < 4; i++) { const x = 30 + i * (W - 60) / 3, y = gy - 4; box(g, x - 6, y - 8, 12, 8, '#f4f4f4'); box(g, x + 5, y - 10, 4, 4, '#e0e0e0'); }
    const bx = fx + 50 + Math.sin(t * 2) * 6, hop = Math.abs(Math.sin(t * 5)) * 4;
    put(g, 'Bob', bx, gy + 1 - hop, { flip: 1, a1: -150 + Math.round(Math.sin(t * 8)) * 20, a2: 8, dark: .1, rim: '#ffffff', lx: -1 });
    glow(g, bx, gy - 30, 40, '#ffe0f8', .5);
    // a smile over him, too wide
    g.save(); g.fillStyle = '#ffe04a'; g.beginPath(); g.arc(bx, gy - 58 - hop, 8, 0, TAU); g.fill(); g.fillStyle = '#2a1a08'; g.fillRect(bx - 4, gy - 61 - hop, 2, 2); g.fillRect(bx + 2, gy - 61 - hop, 2, 2); g.fillRect(bx - 5, gy - 56 - hop, 10, 1); g.fillRect(bx - 6, gy - 57 - hop, 1, 1); g.fillRect(bx + 5, gy - 57 - hop, 1, 1); g.restore();
    const names = ['LuckyFirstGold', 'Waffles_and_Dogs', 'CrafterRa'], k = Math.floor(b);
    if (k === 2) names.forEach((n, i) => { const gone = (t * .6 + i / 3) % 1 > .8; put(g, n, fx - 70 + i * 30, gy + 1, { a1: gone ? -170 : -14, a2: 8, dark: .2, rim, alpha: gone ? .3 : 1 }); if (gone) burst(g, fx - 70 + i * 30, gy - 30, ((t * .6 + i / 3) % 1 - .8) * 5); });
    if (k === 3) { skulls(g, fx - 40, Math.round(H * .1), 3); say(g, fx - 40, Math.round(H * .24), 'friendship is deadly', clamp((b - 3.2) * 4), rim); }
    if (k >= 4) { // back home: LuckyFirstGold, CrafterRa, and somebody laughing
      g.save(); g.globalAlpha = .8; box(g, 0, 0, W, H, '#2a1a3a'); g.restore();
      put(g, 'CrafterRa', fx + 30, gy + 1, { flip: 1, rot: clamp((b - 4.2) * 3) * 1.5, dark: .4, rim: '#ff6a6a', lx: -1 });
      put(g, 'LuckyFirstGold', fx - 20, gy + 1, { a1: -100 + Math.round(Math.sin(t * 9)) * 30, a2: 8, dark: .4, rim: '#ff2a3a' });
      glow(g, fx - 20, gy - 28, 36, '#c0101a', .35);
      put(g, 'Waffles_and_Dogs', fx - 80, gy + 1, { a1: -14, a2: 8, dark: .35, rim: '#ffd8a0' });
      say(g, fx - 80, gy - 46 - Math.abs(Math.sin(t * 10)) * 3, 'HAHAHAHA', clamp((b - 4.4) * 4), '#e8b46a');
    }
  },
  gone(g, S, t) {
    const { W, H, fx, gy, b } = S, rim = '#ffd8a0';
    grad(g, W, H, [[0, '#1a1438'], [.55, '#6a3a5a'], [gy / H, '#d88a5a'], [1, '#d88a5a']]);
    g.drawImage(ground(S, 'g7g', '#8a9a8a', '#3a3a44', 4), 0, 0);
    if (b >= 2) { // the stars, one short
      grad(g, W, H, [[0, '#02030a'], [.7, '#0a1024'], [1, '#141c34']]); stars(g, W, gy, t, 140);
      g.drawImage(ridge(S, 'n7', { y: gy, amp: 10, c: '#05060c', top: '#1a2234', seed: 23 }), 0, 0);
      say(g, fx, Math.round(H * .14), 'The stars were one short tonight.', clamp((b - 2.1) * 4), '#ff9a8a');
      return;
    }
    // where the portal was: an empty frame, broken
    const px = fx + 40; for (let i = 0; i < 6; i++) if (rnd(i, 6) > .35) box(g, px - 22 + (i % 2) * 36, gy - 8 - Math.floor(i / 2) * 18, 8, 8, '#1a1228');
    box(g, px - 22, gy - 8, 44, 8, '#1a1228');
    if (b < 1) {
      put(g, 'GoofyIsHere_', fx - 40, gy + 1, { a1: -60, a2: 8, dark: .35, rim });
      put(g, 'LuckyFirstGold', fx - 4, gy + 1, { flip: 1, a1: -14, a2: 8, dark: .35, rim, lx: -1 });
      say(g, fx - 40, gy - 46, 'no portal?', clamp((b - .1) * 4) * (1 - clamp((b - .5) * 4)), '#ff9ad2');
      say(g, fx - 4, gy - 46, 'Kei broke it', clamp((b - .5) * 4), '#ffe08a');
      return;
    }
    put(g, 'Waffles_and_Dogs', fx - 40, gy + 1, { a1: -70, a2: 8, dark: .35, rim });
    put(g, 'LuckyFirstGold', fx + 10, gy + 1, { flip: 1, a1: -14, a2: 8, dark: .35, rim, lx: -1 });
    const n = Math.min(5, Math.floor((b - 1) * 10)); for (let i = 0; i < n; i++) say(g, fx - 40, gy - 50 - i * 13, '1v1?', .9, '#e8b46a');
    if (b > 1.7) say(g, fx + 10, gy - 46, 'no', clamp((b - 1.7) * 5), '#ffe08a');
  },
  refused(g, S, t) {
    const { W, H, fx, gy, b } = S;
    if (b < 2) { // the Nether, scaffolding, and down
      grad(g, W, H, [[0, '#2a0808'], [1, '#5a1a10']]);
      g.drawImage(ground(S, 'g7r', '#7a2a2a', '#3a0a0a', 7), 0, 0);
      const sx = fx + 30; for (let y = gy - 120; y < gy - 20; y += 10) { box(g, sx - 6, y, 12, 2, '#d8b060'); box(g, sx - 6, y, 2, 10, '#c09040'); box(g, sx + 4, y, 2, 10, '#c09040'); }
      if (b < 1) { const q = Math.min(1, ((t * .5) % 1) * 1.6); put(g, 'TofuuqMC', sx - 20, gy - 120 + q * 120 + 1, { a1: -160, a2: -140, dark: .4, rim: '#ffb070' }); if (q >= 1) burst(g, sx - 20, gy - 10, ((t * .5) % 1 - .62) * 3); say(g, fx, Math.round(H * .14), 'it refused', clamp((b - .5) * 4), '#f1e6cf'); return; }
      put(g, 'TofuuqMC', sx - 40, gy + 1, { a1: -60, a2: 8, dark: .4, rim: '#ffb070' });
      ['obsidian', 'ender_pearl'].forEach((k, i) => tag(g, fx - 56 + i * 112, Math.round(H * .12) + i * 22, k, ['OBSIDIAN', 'perals'][i], clamp((b - 1.1 - i * .2) * 4), '#f1e6cf'));
      say(g, fx, Math.round(H * .26), 'Are we cooked?', clamp((b - 1.6) * 4), '#ffe08a');
      return;
    }
    grad(g, W, H, [[0, '#06081a'], [.6, '#1a2240'], [1, '#2a3050']]); stars(g, W, gy * .7, t, 60);
    g.drawImage(ground(S, 'g7r2', '#3a5a3a', '#2a1e18', 9), 0, 0);
    if (b < 3) { // a teammate
      const hit = clamp((b - 2.2) * 3);
      put(g, 'LuckyFirstGold', fx - 20, gy + 1, { a1: -100 + Math.round(Math.sin(t * 9)) * 30, a2: 8, item: 'diamond_sword', ia: -30, dark: .5, rim: '#ff2a3a' });
      glow(g, fx - 20, gy - 28, 40, '#c0101a', .4);
      put(g, 'TofuuqMC', fx + 24, gy + 1, { flip: 1, rot: hit * 1.5, dark: .4, rim: '#ffb070', lx: -1, alpha: 1 - clamp((b - 2.6) * 4) });
      say(g, fx, Math.round(H * .14), 'We are so unlucky', clamp((b - 2.1) * 4), '#ffe08a');
      return;
    }
    // things look up
    put(g, 'LuckyFirstGold', fx - 22, gy + 1, { a1: -150, a2: 8, dark: .4, rim: '#ffe08a' });
    put(g, 'TofuuqMC', fx + 22, gy + 1, { flip: 1, a1: -14, a2: 8, dark: .4, rim: '#f1e6cf', lx: -1 });
    tag(g, fx, Math.round(H * .12), 'diamond', 'rich now', clamp((b - 3.3) * 4), '#9ad8ff');
    const rp = clamp((b - 3.6) * 3); if (rp > 0) { g.save(); g.globalAlpha = rp; portal(g, fx + 90, gy, t, 7); g.restore(); }
  },
  finaly(g, S, t) {
    const { W, H, fx, gy, b } = S, rim = '#c8d0ff';
    grad(g, W, H, [[0, '#04050e'], [.6, '#101838'], [1, '#1c2448']]); stars(g, W, gy * .7, t, 90);
    g.drawImage(ground(S, 'g7z', '#2a4a2a', '#1a1410', 5), 0, 0);
    put(g, 'MikyTiratore', fx - 40, gy + 1, { a1: b < 1 ? -150 : -14, a2: b < 1 ? -150 : 8, view: b < 1 ? 'front' : 'side', dark: .4, rim });
    put(g, 'GoofyIsHere_', fx + 20, gy + 1, { flip: 1, a1: -60, a2: 8, dark: .4, rim, lx: -1 });
    if (b < 1) { say(g, fx - 40, gy - 46, 'FINALY', clamp(b * 5), '#6ad0a0'); say(g, fx + 20, gy - 58, 'im coming after u', clamp((b - .4) * 4), '#ff9ad2'); return; }
    put(g, 'TofuuqMC', fx + 60, gy + 1, { flip: 1, a1: -14, a2: 8, dark: .4, rim, lx: -1 });
    if (b < 2) { ['starsteel_shard', 'netherite_ingot'].forEach((k, i) => tag(g, fx - 20 + i * 60, Math.round(H * .12), k, 'nope', clamp((b - 1.1 - i * .3) * 4), '#6ad0a0')); say(g, fx + 60, gy - 46, 'or i wont', clamp((b - 1.6) * 4), '#f1e6cf'); return; }
    say(g, fx, Math.round(H * .14), 'Somewhere below, something turned over in its sleep.', clamp((b - 2.1) * 4), '#ff9a8a');
    const q = clamp((b - 2.3) * 2); if (q > 0) { g.save(); g.globalAlpha = .3 * q * (0.6 + 0.4 * Math.sin(t * 2)); box(g, 0, gy + 6, W, H - gy - 6, '#c0101a'); g.restore(); }
  },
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

  // ── day two ──
  cover2(g, S, t) {
    const { W, H, wide, fx } = S, base = H * .94, gap = wide ? 52 : 46, mid = fx + (wide ? 20 : 0), gs = wide ? 34 : 28;
    grad(g, W, H, [[0, '#04050d'], [.4, '#0c1226'], [.75, '#24304c'], [1, '#4a4a5a']]);
    stars(g, W, H * .6, t);
    g.drawImage(ridge(S, 'far', { y: H * .76, amp: 24, c: '#0d1120', top: '#2b3a58', seed: 2 }), 0, 0);
    VAULTS.forEach(([k, c], i) => {
      const x = mid + (i - 1) * gap, y = H * (wide ? .26 : .17) + (i === 1 ? -14 : 8) + Math.sin(t * 1.3 + i * 2) * 3;
      pillar(g, x, y, base, 10, c, .8 + .2 * Math.sin(t * 2 + i)); glow(g, x, y, 62, c, .6); gem(g, k, x, y, gs, t + i * .3);
    });
    g.drawImage(ridge(S, 'near', { y: H * .88, amp: 10, c: '#07080f', top: '#3a4460', seed: 5 }), 0, 0);
    box(g, 0, base - 1, W, H, '#040409');
    const all = DAY.players.map(p => p[0]), step = wide ? 24 : 23, n = all.length;
    for (let i = 0; i < n; i++) {
      const px = fx + (i - (n - 1) / 2) * step, near = px < mid - gap / 2 ? 0 : px > mid + gap / 2 ? 2 : 1;
      if (px > -10 && px < W + 10) put(g, all[i], px, base + (i % 3) * 3 - 2, { view: 'back', dark: .68, rim: VAULTS[near][1], lx: px < fx ? 1 : -1 });
    }
    sparksUp(g, W, H, t, 50, VAULTS.map(v => v[1]));
  },
  late(g, S, t) {
    const { W, H, fx, gy, b } = S, up = clamp((b - 1.25) * 1.6);
    grad(g, W, H, [[0, '#101434'], [.35, '#3b2a58'], [.6, '#a3535c'], [gy / H, '#ffb066'], [1, '#ffb066']]);
    stars(g, W, H * .3, t, 50);
    glow(g, fx - 70, gy - 12, 120 + b * 12, '#ffd08a', .75, 1.5);
    drift(g, clouds(S, 'dawn', { n: 9, seed: 4, y: H * .16, h: H * .2, c: 'rgba(90,50,84,.55)', top: 'rgba(255,170,130,.55)' }), W, t * 2);
    g.drawImage(ridge(S, 'far', { y: gy - 26, amp: 16, c: '#5a3050', top: '#c8706a', seed: 3 }), 0, 0);
    if (up > 0) VAULTS.forEach(([k, c], i) => {
      const x = fx + (i - 1) * 46, h = (gy - 30 - H * .08) * clamp(up * 1.6 - i * .25);
      if (h < 1) return;
      pillar(g, x, gy - 24 - h, gy - 20, 6, c, .9);
      if (up > .75) gem(g, k, x, gy - 24 - h, 22, t + i, clamp((up - .75) * 4));
    });
    g.drawImage(ridge(S, 'mid', { y: gy - 6, amp: 9, c: '#2e1c36', top: '#7a4252', seed: 8 }), 0, 0);
    g.drawImage(S.keep('hill', k => { for (let x = -8; x < W + 8; x += 8) {
      const y = gy + Math.round(((x - fx) / 60) ** 2 / 2) * 2;
      box(k, x, y, 8, H, '#140d1a'); box(k, x, y, 8, 2, '#5a3846'); if (rnd(x) > .6) box(k, x + 3, y - 3, 1, 3, '#3a2432');
    } }), 0, 0);
    put(g, 'B_WordSpamming', fx + 6, gy + 1, { view: 'back', a1: 4, a2: -4, dark: .5, rim: '#ffc890', lx: -1 });
    const n = clamp((b - .45) * 3);
    if (n > 0) put(g, 'nantag', fx + 34 + (1 - n) * 30, gy + 2, { flip: 1, a1: up > 0 ? -10 : -70, a2: 8, dark: .5, rim: '#ffc890', lx: -1, alpha: n });
    for (let i = 0; i < 24; i++) box(g, (rnd(i) * W + t * 5 * rnd(i, 4)) % W, gy - rnd(i, 2) * 70 + Math.sin(t + i) * 4, 1, 1, 'rgba(255,220,170,.4)');
  },
  hoard(g, S, t) {
    const { W, H, fx, gy, b } = S, gold = '#ffc83a';
    hall(g, S, { wall: [38, 28, 14], pillar: '#1c140a', edge: '#c08a24', spot: '#ffcf4a' });
    glow(g, fx, gy - 30, W * .5, gold, .34, 1.4);
    g.drawImage(S.keep('gold', k => {
      for (const [ox, w, h] of [[-128, 74, 30], [66, 92, 38], [150, 60, 24], [-200, 60, 20]]) for (let y = 0; y < h; y += 4) {
        const ww = w * (1 - y / h) ** .7;
        for (let x = -ww / 2; x < ww / 2; x += 4) box(k, fx + ox + x, gy - y - 4, 4, 4, ['#a8741a', '#d89c28', '#ffd35a', '#8a5c12'][Math.floor(rnd(x + ox, y) * 4)]);
      }
      box(k, 0, gy, W, H, '#151008'); box(k, 0, gy, W, 1, '#c08a24'); for (let x = 0; x < W; x += 12) box(k, x, gy + 3, 11, 3, '#1f170c');
    }), 0, 0);
    for (let i = 0; i < 16; i++) if (Math.sin(t * 2.4 + i * 1.9) > .6) box(g, fx - 150 + rnd(i) * 320, gy - 2 - rnd(i, 2) * 28, 2, 1, '#fff4c0');
    const boss = clamp((b - 1.5) * 3), dead = clamp((b - 2.55) * 4), won = clamp((b - 2.8) * 5), hit = (t * 1.8) % 1, fight = b > .5 && b < 2.6;
    if (b < .6) { pillar(g, fx + 62, 0, gy, 22, gold, (1 - b) * .7); box(g, fx + 54, gy - 44, 16, 44, 'rgba(255,236,170,.75)'); }
    for (let i = 0; i < 4; i++) {
      const on = clamp((b - .35) * 4) * (1 - clamp((b - .85 - i * .14) * 9));
      if (on > 0) put(g, 'GuardGold', fx + 44 + i * 19 + (1 - on) * 12, gy + (i % 2) * 3, { flip: 1, a1: -60 - Math.round(Math.sin(t * 4 + i) * 3) * 8, a2: 10, l1: -12, l2: 12, item: 'iron_sword', dark: .45, rim: gold, lx: 1, alpha: on });
    }
    if (boss > 0 && dead < 1) {
      put(g, 'Aurum', fx + 62, gy + 2 + (1 - boss) * 20, { flip: 1, size: 1.9, a1: -95 - Math.round(Math.sin(t * 3) * 4) * 7, a2: -60, l1: -14, l2: 14, rot: dead * 1.3, dark: .3, rim: '#fff0a0', lx: 1, alpha: boss * (1 - dead) });
      for (let i = 0; i < 14; i++) { const q = (t * .9 + i / 14) % 1; box(g, fx + 46 - q * 110, gy - 46 + i * 2 - Math.sin(q * Math.PI) * 22 + q * 20, 3, 3, '#ffd35a'); }
    }
    put(g, 'keibongo', fx + (fight ? 12 : -8) + boss * (1 - dead) * 8, gy + 1, { a1: fight ? (hit < .25 ? -115 : -45) : -14, a2: 12, l1: fight ? -16 : -4, l2: fight ? 16 : 4, item: 'starsteel_sword', dark: .42, rim: gold });
    put(g, 'nantag', fx - 32, gy + 1, { a1: won ? -150 : fight ? (hit > .5 && hit < .75 ? -115 : -50) : -8, a2: 10, l1: fight ? -14 : -4, l2: fight ? 14 : 4, item: won ? null : 'starsteel_sword', dark: .42, rim: b > 1.05 && b < 1.5 ? '#ff4a3a' : gold });
    if (won) { glow(g, fx - 26, gy - 48, 70, gold, .8 * won); gem(g, 'fortune', fx - 26, gy - 50 + Math.sin(t * 2) * 2, 30, t, won); }
    sparksUp(g, W, H, t, 26, ['#ffd35a', '#fff0b0'], { v: .6 });
  },
  deep(g, S, t) {
    const { W, H, fx, gy, b } = S, cy = '#2fe0e8';
    hall(g, S, { wall: [10, 22, 30], pillar: '#050d13', edge: '#135a66', spot: '#2fe0e8' });
    g.drawImage(S.keep('sculk', k => { box(k, 0, gy, W, H, '#040c12'); for (let x = 0; x < W; x += 6) {
      box(k, x, gy - Math.floor(rnd(x) * 3) * 2, 6, 8, '#07202a'); if (rnd(x, 3) > .6) box(k, x + 2, gy + 2 + rnd(x, 4) * 20, 2, 2, '#1aa7b4');
    } }), 0, 0);
    // what it hears: rings running along the floor
    for (let i = 0; i < 4; i++) { const q = (t * .35 + i / 4) % 1; g.strokeStyle = rgba(cy, ((1 - q) * .5).toFixed(2)); g.lineWidth = 1; g.beginPath(); g.ellipse(fx + 54, gy + 4, 8 + q * 170, 2 + q * 26, 0, 0, TAU); g.stroke(); }
    const boss = clamp((b - 1.45) * 3), dead = clamp((b - 4.35) * 5), won = clamp((b - 4.65) * 5), hit = (t * 1.8) % 1, down = b > 1.75 && b < 2.75, fight = b > .4 && b < 4.4;
    if (boss > 0 && dead < 1) { glow(g, fx + 64, gy - 40, 90, cy, .4 * boss); put(g, 'Hollowmaw', fx + 64, gy + 2, { flip: 1, size: 2.2, a1: -70 - Math.round(Math.sin(t * 2.2) * 4) * 8, a2: -50, l1: -10, l2: 12, lean: -4, rot: dead * 1.2, dark: .25, rim: cy, lx: 1, alpha: boss * (1 - dead) }); }
    for (let i = 0; i < 4; i++) {
      const on = clamp((b - .3) * 4) * (1 - clamp((b - .8 - i * .15) * 9));
      if (on > 0) put(g, 'GuardDeep', fx + 34 + i * 21, gy + (i % 2) * 3, { flip: 1, a1: -65 - Math.round(Math.sin(t * 4 + i) * 3) * 8, a2: 10, l1: -12, l2: 12, item: 'iron_sword', dark: .4, rim: cy, lx: 1, alpha: on });
    }
    put(g, 'Shido93', fx + (fight ? 6 : -10), gy + 1, { a1: fight ? (hit < .25 ? -120 : -45) : -10, a2: 12, l1: fight ? -16 : -4, l2: fight ? 16 : 4, item: 'starsteel_sword', dark: .4, rim: '#8ff6ff' });
    if (down) { g.save(); g.translate(fx - 30, gy - 3); g.rotate(-Math.PI / 2); put(g, 'ItsSt4rdust', 0, 0, { view: 'front', a1: 30, a2: -30, dark: .6, rim: '#ff4a5a' }); g.restore(); }
    else put(g, 'ItsSt4rdust', fx - 44, gy + 1, { a1: won ? -150 : fight ? -88 : -8, a2: won ? 10 : fight ? -70 : 8, l1: fight ? -10 : -4, l2: fight ? 12 : 4, item: won ? null : 'bow', dark: .4, rim: '#8ff6ff' });
    if (b > 3.6 && b < 4.5) { const q = (t * 1.1) % 1; if (q < .5) { const x = fx - 34 + q * 180; box(g, x, gy - 24 - q * 12, 10, 1, '#fff'); box(g, x - 8, gy - 24 - q * 12, 8, 1, 'rgba(255,255,255,.3)'); } }
    if (won) { glow(g, fx - 38, gy - 48, 70, cy, .8 * won); gem(g, 'echo', fx - 38, gy - 50 + Math.sin(t * 2) * 2, 30, t, won); }
    for (let i = 0; i < 40; i++) box(g, rnd(i) * W + Math.sin(t * .4 + i) * 8, (((rnd(i, 2) * gy - t * 4 * rnd(i, 3)) % gy) + gy) % gy, 1, 1, rgba(cy, (.2 + .4 * Math.sin(t * 2 + i) ** 2).toFixed(2)));
    if (b > 2.7 && b < 3.45) { // the restart: the picture breaks, then there is nothing
      const k = clamp((b - 2.7) * 5) * (1 - clamp((b - 3.3) * 7)), q = Math.floor(t * 12);
      for (let i = 0; i < 12; i++) { const y = Math.floor(rnd(i, q) * H), h = 2 + Math.floor(rnd(i, q + 1) * 14), dx = Math.round((rnd(i, q + 2) - .5) * 70 * k); g.drawImage(g.canvas, 0, y, W, h, dx, y, W, h); }
      box(g, 0, 0, W, H, `rgba(2,3,5,${(k * .9).toFixed(2)})`);
      if (k > .6) for (let i = 0; i < 10; i++) box(g, fx - 39 + i * 8, gy - 44, 5, 5, Math.floor(t * 4) % 10 >= i ? '#b9d4da' : '#1c2a30');
    }
  },
  heads(g, S, t) {
    const { W, H, fx, gy, b } = S, air = clamp((b - .4) * 2.4), beat = (t * .55) % 1;
    grad(g, W, H, [[0, '#121a3a'], [.4, '#45345e'], [.7, '#c25a4a'], [gy / H, '#ffa04e'], [1, '#ffa04e']]);
    glow(g, fx + 90, gy - 6, 130, '#ffd28a', .7, 1.4);
    drift(g, clouds(S, 'c1', { n: 10, seed: 6, y: H * .1, h: H * .26, c: 'rgba(70,40,76,.6)', top: 'rgba(255,160,120,.6)' }), W, t * 3);
    g.drawImage(ridge(S, 'far', { y: gy - 22, amp: 14, c: '#4a2846', top: '#b8605a', seed: 6 }), 0, 0);
    // the core over spawn, small and far
    box(g, fx + 108, gy - 88, 10, 42, '#150c18'); box(g, fx + 112, gy - 46, 2, 30, 'rgba(255,190,90,.8)'); glow(g, fx + 113, gy - 50, 30, '#ff8a2a', .6);
    g.drawImage(S.keep('field', k => { for (let x = -8; x < W + 8; x += 8) { const y = gy + Math.round(Math.sin(x * .04) * 1.4) * 2; box(k, x, y, 8, H, '#160e1a'); box(k, x, y, 8, 2, '#6a3c46'); } }), 0, 0);
    // somebody is under the mace every time it lands
    const first = b < 1.5, crowd = first ? ['BestPabloYT', 'skubimurfi'] : ['LuckyFirstGold', 'TofuuqMC'], right = !first && Math.floor(t * .55) % 2, sx = fx + (right ? 18 : -14), land = air > .9 && beat >= .5 && beat < .72;
    crowd.forEach((n, i) => {
      const q = land && i === (right ? 1 : 0) ? (beat - .5) / .22 : 0, away = i ? 1 : -1;
      put(g, n, fx + (i ? 18 : -14) + away * q * 16, gy + 2 - Math.sin(q * Math.PI) * 10, { view: air > .3 ? 'front' : 'side', flip: i && air <= .3 ? 1 : 0, a1: air > .3 ? 140 : -12, a2: air > .3 ? -140 : 10, rot: away * q * 1.4, dark: .42, rim: q ? '#ff3a3a' : '#ffc08a', lx: 1 });
    });
    if (air > 0) {
      const top = H * .1, low = gy - 24, down = beat < .5 ? (beat / .5) ** 2 : 1, rise = beat >= .72 ? (beat - .72) / .28 : 0, y = air < .9 ? top : rise ? low + (top - low) * rise : top + (low - top) * down, dive = down < .95 && !rise;
      put(g, 'Shido93', sx - 12, y, { a1: dive ? -165 : -50, a2: 30, l1: -30, l2: 24, lean: 12, item: 'mace', ia: dive ? -140 : 40, dark: .4, rim: '#ffd9a0', lx: 1, alpha: air });
      if (dive && air >= .9) for (let i = 0; i < 6; i++) box(g, sx - 22 + i * 4, y - 60 - rnd(i, 2) * 24, 1, 14, 'rgba(255,240,220,.35)');
      if (land) {
        const q = (beat - .5) / .22; glow(g, sx, gy, 60, '#fff0d0', .8 * (1 - q), 1.6);
        for (let i = 0; i < 18; i++) box(g, sx + (rnd(i) - .5) * 100 * q, gy - rnd(i, 2) * 26 * Math.sin(q * Math.PI), 2, 2, '#8a5a4a');
        g.strokeStyle = `rgba(255,255,255,${(.7 * (1 - q)).toFixed(2)})`; g.beginPath(); g.ellipse(sx, gy + 1, 60 * q + 4, 9 * q + 1, 0, 0, TAU); g.stroke();
      }
    }
    // what it was for
    ['BestPabloYT', 'LuckyFirstGold', 'TofuuqMC', 'LuckyFirstGold'].forEach((n, i) => { const on = clamp((b - (i ? 1.45 + i * .14 : 1)) * 6); if (on > 0) head(g, n, fx - 46 + i * 25, Math.round(H * .05 + (1 - on) * 14), 17, on); });
  },
  ember(g, S, t) {
    const { W, H, fx, gy, b } = S, inn = clamp((b - 1.45) * 4), or = '#ff7a1a';
    if (inn < 1) { // outside at night, with the creepers
      grad(g, W, H, [[0, '#04060e'], [.6, '#101a2c'], [1, '#1a2638']]); stars(g, W, gy * .8, t, 90);
      g.drawImage(ridge(S, 'n1', { y: gy - 18, amp: 16, c: '#0a1120', top: '#22324c', seed: 9 }), 0, 0);
      g.drawImage(S.keep('night', k => { for (let x = -8; x < W + 8; x += 8) { const y = gy + Math.round(Math.sin(x * .05 + 1) * 1.4) * 2; box(k, x, y, 8, H, '#080c14'); box(k, x, y, 8, 2, '#2c3e50'); } }), 0, 0);
      glow(g, fx - 8, gy - 4, 60, '#ff9a3a', .5 + .06 * Math.sin(t * 9)); box(g, fx - 12, gy - 3, 9, 3, '#5a3418');
      for (let i = 0; i < 5; i++) box(g, fx - 11 + i * 1.6, gy - 6 - rnd(i, Math.floor(t * 9)) * 7, 2, 4, i % 2 ? '#ffb04a' : '#ff7a1a');
      const c = clamp((b - .4) * 3), boom = (t * .5) % 1, bang = c > .8 && boom > .72, q = bang ? (boom - .72) / .28 : 0, x = fx + 24, side = Math.floor(t * .5) % 2 ? -1 : 1;
      if (b < .9) put(g, 'ItsSt4rdust', fx - 42, gy + 1, { a1: -20, a2: 8, dark: .5, rim: '#ffb35a', alpha: 1 - clamp((b - .5) * 4) });
      put(g, 'shigan00', x - side * q * 20, gy + 1 - Math.sin(q * Math.PI) * 20, { flip: 1, a1: bang ? -140 : -8, a2: bang ? 130 : 6, rot: -side * q * 1.4, dark: .48, rim: bang ? '#ff4a3a' : '#ffb35a', lx: -1 });
      if (c > 0 && !bang) creeper(g, x + side * (74 - Math.min(boom / .6, 1) * 54), gy + 1, c, boom > .5 && Math.floor(t * 12) % 2);
      if (bang) { glow(g, x + side * 14, gy - 12, 90 * (.4 + q), '#ffe9c0', 1 - q); for (let i = 0; i < 26; i++) { const a = rnd(i) * TAU, r = q * (30 + rnd(i, 2) * 50); box(g, x + side * 14 + Math.cos(a) * r, gy - 12 + Math.sin(a) * r * .7, 4, 4, `rgba(220,220,225,${(1 - q).toFixed(2)})`); } }
    }
    if (inn > 0) { // the forge fades in as one picture
      const [o, k] = S.scratch();
      hall(k, S, { wall: [34, 14, 10], pillar: '#160606', edge: '#8a2a0c', spot: '#ff8a2a' });
      glow(k, fx, gy + 10, W * .6, '#ff4a10', .55, 1.4);
      for (const [x, w] of [[fx - 116, 10], [fx + 112, 14]]) { box(k, x, 0, w, gy, '#c2400c'); box(k, x + 2, 0, w - 4, gy, '#ffa030'); for (let i = 0; i < 9; i++) box(k, x + 2 + rnd(i) * (w - 6), (rnd(i, 2) * gy + t * 46) % gy, 3, 9, 'rgba(255,240,170,.6)'); }
      box(k, 0, gy, W, H, '#140605'); box(k, 0, gy, W, 1, '#ff7a1a');
      for (let x = 0; x < W; x += 16) box(k, x, gy + 5, 15, 3, rnd(x) > .55 ? `rgba(255,110,30,${(.4 + .3 * Math.sin(t * 2 + x)).toFixed(2)})` : '#220a08');
      const boss = clamp((b - 2.5) * 3), dead = clamp((b - 3.45) * 5), won = clamp((b - 3.7) * 4), hit = (t * 1.8) % 1, fight = b < 3.5, spear = b > 2.5 && fight, jab = spear && hit < .3 ? 12 : 0;
      for (let i = 0; i < 4; i++) { const on = 1 - clamp((b - 1.95 - i * .15) * 9); if (on > 0) put(k, 'GuardEmber', fx + 34 + i * 20, gy + (i % 2) * 3, { flip: 1, a1: -65 - Math.round(Math.sin(t * 4 + i) * 3) * 8, a2: 10, l1: -12, l2: 12, item: 'iron_sword', dark: .35, rim: or, lx: 1, alpha: on }); }
      if (boss > 0 && dead < 1) { glow(k, fx + 66, gy - 40, 80, or, .6 * boss); put(k, 'Pyrrhos', fx + 66, gy + 2, { flip: 1, size: 2.1, a1: -100 - Math.round(Math.sin(t * 2.6) * 4) * 8, a2: -40, l1: -12, l2: 12, rot: dead * 1.2, dark: .2, rim: '#ffd08a', lx: 1, alpha: boss * (1 - dead) }); }
      put(k, 'ItsSt4rdust', fx + (won ? -30 : 4) + jab, gy + 1, { a1: fight ? (spear ? -88 : hit < .25 ? -120 : -45) : -6, a2: 12, l1: fight ? -16 : -3, l2: fight ? 16 : 3, item: fight && !spear ? 'starsteel_sword' : null, dark: .38, rim: '#ffb35a' });
      if (spear) { const x = fx + 2 + jab; box(k, x, gy - 23, 40, 1, '#8a5a2b'); box(k, x, gy - 22, 40, 1, '#5a3a1a'); box(k, x + 40, gy - 24, 6, 4, '#7df0ea'); box(k, x + 46, gy - 23, 3, 2, '#d8fffb'); }
      put(k, 'shigan00', fx + (won ? 10 : -44), gy + 1, { a1: won ? -150 : -30, a2: 10, l1: -6, l2: 6, item: won ? null : 'iron_sword', dark: .38, rim: '#ffb35a' });
      if (won) { glow(k, fx + 16, gy - 48, 72, or, .85 * won); gem(k, 'magma', fx + 16, gy - 50 + Math.sin(t * 2) * 2, 30, t, won); }
      sparksUp(k, W, H, t, 50, ['#ff7a1a', '#ffb04a', '#ff4a1a']);
      g.globalAlpha = inn; g.drawImage(o, 0, 0); g.globalAlpha = 1;
    }
  },
  fight(g, S, t) {
    const { W, H, fx, gy, b } = S, under = clamp((b - 1.5) * 4) * (1 - clamp((b - 5.4) * 5)), hit = (t * 1.6) % 1;
    grad(g, W, H, [[0, '#05040c'], [.5, '#1c1028'], [gy / H, '#5a2634'], [1, '#5a2634']]); stars(g, W, gy * .8, t, 90);
    glow(g, fx - 60, gy, 130, '#ff5a3a', .35, 1.6);
    g.drawImage(ridge(S, 'far', { y: gy - 20, amp: 18, c: '#140b1c', top: '#4a2436', seed: 11 }), 0, 0);
    g.drawImage(S.keep('field', k => { for (let x = -8; x < W + 8; x += 8) { const y = gy + Math.round(Math.sin(x * .04 + 2) * 1.4) * 2; box(k, x, y, 8, H, '#0c0710'); box(k, x, y, 8, 2, '#5a2c38'); } }), 0, 0);
    if (under > 0) {
      g.globalAlpha = under;
      g.drawImage(S.keep('cave', (k, w, h) => {
        for (let y = 0; y < h; y += 8) for (let x = 0; x < w; x += 8) { const v = 20 + rnd(x + y * 7.3) * 14; box(k, x, y, 8, 8, `rgb(${v},${v},${v + 7})`); if (rnd(x, y) > .7) box(k, x + 2, y + 3, 4, 2, 'rgba(0,0,0,.35)'); }
        const cw = Math.min(230, w * .96), x0 = fx - cw / 2;
        for (let i = 0; i < 24; i++) { const a = i / 23, hh = 74 + Math.sin(a * Math.PI) * 24 + (i % 3) * 5; box(k, x0 + a * (cw - 11), gy - hh, 12, hh, '#0c0c14'); }
        for (let x = 0; x < w; x += 8) { box(k, x, gy, 8, h, '#15151c'); box(k, x, gy, 8, 1, '#4a4a5a'); }
        for (const [x, y] of [[-126, -30], [122, -44], [130, -16]]) { box(k, fx + x, gy + y, 10, 10, '#23232e'); box(k, fx + x + 2, gy + y + 2, 3, 2, '#ff4a4a'); box(k, fx + x + 6, gy + y + 6, 2, 2, '#ff4a4a'); }
      }), 0, 0);
      g.globalAlpha = 1; glow(g, fx - 72, gy - 40, 76, '#ff9a3a', .5 * under); box(g, fx - 73, gy - 40, 2, 8, '#8a5a2b'); box(g, fx - 73, gy - 43, 2, 3, '#ffe9a8');
    }
    const rim = under > .5 ? '#ffb35a' : '#ff9a7a', dead = clamp((b - 3.6) * 4), pop = b > .6 && b < 3.45, kx = fx + 22;
    const prize = 1 - clamp((b - .4) * 5); // what it's about
    if (prize > 0) { glow(g, fx, gy - 48, 46, '#ffc83a', .6 * prize); gem(g, 'fortune', fx, gy - 48 + Math.sin(t * 2) * 2, 22, t, prize); }
    if (b < .62) put(g, 'ItsSt4rdust', fx - 24, gy + 1, { a1: -50, a2: 8, dark: .48, rim, alpha: 1 - clamp((b - .45) * 6) });
    if (b > .45 && b < 5.5) put(g, 'Shido93', fx - 24 + (hit < .25 && !dead ? 8 : 0), gy + 1, { a1: dead ? -12 : hit < .25 ? -125 : -50, a2: 14, l1: dead ? -4 : -18, l2: dead ? 4 : 18, item: 'starsteel_sword', dark: .42, rim, alpha: clamp((b - .45) * 6) * (1 - clamp((b - 5.25) * 4)) });
    if (dead < 1) put(g, 'keibongo', kx + (pop && hit < .25 ? 5 : 0), gy + 1, { flip: 1, a1: b < .5 ? -8 : hit > .5 && hit < .75 ? -115 : -60, a2: 12, l1: b < .5 ? -4 : -14, l2: b < .5 ? 4 : 14, item: b < .5 ? null : 'diamond_sword', rot: dead * 1.5, dark: .42, rim: pop && hit < .25 ? '#ff3a3a' : rim, lx: 1, alpha: 1 - dead });
    if (dead > 0 && dead < 1) for (let i = 0; i < 16; i++) box(g, kx + (rnd(i) - .5) * 40 * dead, gy - 16 - rnd(i, 2) * 30 * dead, 4, 4, `rgba(230,230,235,${(1 - dead).toFixed(2)})`);
    if (b > 3.75 && b < 4.7) { g.save(); g.font = '700 13px monospace'; g.textAlign = 'center'; g.fillStyle = '#fff'; g.globalAlpha = clamp((b - 3.75) * 6) * (1 - clamp((b - 4.5) * 6)); g.fillText('???', fx - 24, gy - 40); g.restore(); }
    const took = clamp((b - 3.65) * 6) * (1 - clamp((b - 5.2) * 5)); // the gem changes hands
    if (took > 0) { const q = clamp((b - 3.72) * 4), x = kx + (fx - 24 - kx) * q, y = gy - 28 - 38 * q - Math.sin(q * Math.PI) * 12 + Math.sin(t * 2) * 2; glow(g, x, y, 46, '#ffc83a', .65 * took); gem(g, 'fortune', x, y, 22, t, took); }
    if (b > 4.5 && b < 5.6) put(g, 'TofuuqMC', fx + 40, gy + 1, { flip: 1, a1: -80, a2: 10, dark: .46, rim, lx: 1, alpha: clamp((b - 4.5) * 5) * (1 - clamp((b - 5.35) * 5)) });
    if (pop) burst(g, kx, gy - 18, (t * .9) % 1);
    if (b > 5.5) { // the mace, and the totem that answers it
      const beat = (t * .5) % 1, low = gy - 26, top = H * .06, y = beat < .45 ? top + (low - top) * (beat / .45) ** 2 : low + (top - low) * Math.min(1, (beat - .45) / .4), on = clamp((b - 5.5) * 4);
      put(g, 'nantag', fx, gy + 1, { view: 'front', a1: 150, a2: -20, dark: .4, rim: '#ffe08a', lx: -1, alpha: on });
      put(g, 'Shido93', fx - 12, y, { a1: beat < .42 ? -165 : -50, a2: 30, l1: -30, l2: 24, lean: 12, item: 'mace', ia: beat < .42 ? -140 : 40, dark: .42, rim: '#ffb07a', alpha: on });
      if (beat > .45 && beat < .85) burst(g, fx, gy - 18, (beat - .45) / .4);
    }
    // keibongo's totems, going out one by one
    const left = b < .75 ? 4 : b < 1.7 ? 3 : b < 2 ? 2 : b < 2.75 ? 1 : 0, a = clamp((b - .35) * 5) * (1 - clamp((b - 4.4) * 4)), im = icon('totem_of_undying');
    if (a > 0 && im) for (let i = 0; i < 4; i++) {
      const on = i < left, x = fx - 50 + i * 26, y = Math.round(H * .07);
      if (on) glow(g, x + 11, y + 11, 22, '#ffe06a', .5 * a);
      g.globalAlpha = a * (on ? 1 : .2); g.drawImage(im, x, y, 22, 22); g.globalAlpha = 1;
      if (!on) box(g, x + 2, y + 10, 18, 1, `rgba(255,70,60,${(a * .9).toFixed(2)})`);
    }
    sparksUp(g, W, H, t, 22, ['#ff7a4a', '#ffb04a'], { v: .8 });
  },
  // ── day three ──
  cover3(g, S, t) {
    const { W, H, wide, fx } = S, base = H * .94, tx = fx + (wide ? 20 : 0);
    grad(g, W, H, [[0, '#03050c'], [.5, '#0b1630'], [.85, '#1c2a44'], [1, '#2a3650']]);
    stars(g, W, H * .6, t);
    g.drawImage(ridge(S, 'far', { y: H * .78, amp: 22, c: '#0c1426', top: '#c8d4ea', seed: 7 }), 0, 0);
    tree(g, tx, H * (wide ? .2 : .14), base - 4, t);
    g.drawImage(ridge(S, 'near', { y: H * .9, amp: 8, c: '#0a0f1c', top: '#e8eef8', seed: 4 }), 0, 0);
    box(g, 0, base - 1, W, H, '#070a12');
    const all = DAY.players.map(p => p[0]), step = wide ? 24 : 23, n = all.length;
    for (let i = 0; i < n; i++) {
      const px = fx + (i - (n - 1) / 2) * step;
      if (px > -10 && px < W + 10) put(g, all[i], px, base + (i % 3) * 3 - 2, { view: 'back', dark: .68, rim: '#ffd9a0', lx: px < tx ? 1 : -1 });
    }
    snow(g, W, H, t, 110);
  },
  friends(g, S, t) {
    const { W, H, fx, gy, b } = S;
    if (b < 1.55) { // the portal, at night by spawn
      const px = fx + 44;
      grad(g, W, H, [[0, '#04060e'], [.6, '#0e1830'], [1, '#1a2640']]); stars(g, W, gy * .8, t, 90);
      g.drawImage(ridge(S, 'n', { y: gy - 16, amp: 14, c: '#0a1120', top: '#24344e', seed: 12 }), 0, 0);
      g.drawImage(S.keep('grass', k => { for (let x = -8; x < W + 8; x += 8) { const y = gy + Math.round(Math.sin(x * .05 + 3) * 1.4) * 2; box(k, x, y, 8, H, '#0a0e16'); box(k, x, y, 8, 2, '#2a4a3a'); } }), 0, 0);
      portal(g, px, gy + 1, t);
      for (const dx of [-32, 32]) { box(g, px + dx - 2, gy - 8, 5, 8, '#2a2a30'); box(g, px + dx - 1, gy - 7, 3, 5, '#ffb84a'); glow(g, px + dx, gy - 4, 18, '#ffb84a', .5); }
      for (let i = 0; i < 7; i++) box(g, px - 26 + i * 9, gy - 3, 2, 2, ['#ff6a8a', '#ffd04a', '#8ab4ff'][i % 3]);
      const beam = clamp(1 - Math.abs(b - .25) * 2.2);
      if (beam > 0) { pillar(g, fx - 34, 0, gy, 10, '#ffe04a', beam * (.75 + .25 * Math.sin(t * 9))); glow(g, fx - 34, gy - 16, 50, '#ffe04a', .5 * beam); }
      put(g, 'ItsSt4rdust', fx - 34, gy + 1, { a1: b > .8 ? -40 : -14, a2: 8, dark: .5, rim: '#c890ff' });
      put(g, 'skubimurfi', fx + 4, gy + 1, { flip: 1, a1: b < .6 ? -10 : -30, a2: 8, dark: .5, rim: '#c890ff', lx: -1 });
      if (b > 1.3) box(g, 0, 0, W, H, `rgba(150,70,255,${((b - 1.3) * 3.6).toFixed(2)})`);
      return;
    }
    grad(g, W, H, [[0, '#160303'], [.5, '#3a0a08'], [gy / H, '#6a1a0c'], [1, '#6a1a0c']]);
    g.drawImage(S.keep('roof', (k, w) => { for (let x = 0; x < w; x += 8) { const h = 12 + Math.abs(Math.sin(x * .03)) * 20 + rnd(x) * 14; box(k, x, 0, 8, h, '#120305'); box(k, x, h - 1, 8, 1, '#5a1810'); } }), 0, 0);
    g.drawImage(S.keep('rack', k => { for (let x = -8; x < W + 8; x += 8) { const y = gy + Math.round(Math.sin(x * .05) * 1.4) * 2; box(k, x, y, 8, H, '#3a0c0c'); box(k, x, y, 8, 2, '#8a2a1a'); if (rnd(x) > .5) box(k, x + 2, y + 6 + rnd(x, 2) * 20, 3, 2, '#5a1414'); } }), 0, 0);
    for (let i = 0; i < 5; i++) blaze(g, fx + 40 + i * 30 + Math.sin(t * .8 + i) * 6, gy - 52 - (i % 2) * 22 + Math.sin(t * 1.6 + i * 2) * 4, t + i);
    const gone = b > 2.6 && b < 3.55, back = clamp((b - 3.5) * 4), sx = fx - 6;
    if (b > 2.15 && b < 2.62) { const q = (b - 2.15) / .47, x = fx + 70 + (sx - fx - 70) * q, y = gy - 74 + (58) * q; glow(g, x, y, 22, '#ff8a2a', .8); box(g, x - 3, y - 3, 6, 6, '#ffb040'); box(g, x - 1, y - 1, 2, 2, '#fff0a0'); }
    if (!gone && b < 3.5) put(g, 'skubimurfi', sx, gy + 1, { a1: b > 2.4 ? -100 : -30, a2: 10, l1: -8, l2: 8, dark: .45, rim: b > 2.45 ? '#ff3a2a' : '#ff8a3a' });
    if (gone) { const q = clamp((b - 2.6) * 2); for (let i = 0; i < 22; i++) box(g, sx + (rnd(i) - .5) * 70 * q, gy - 10 - rnd(i, 2) * 50 * Math.sin(q * Math.PI) + q * 20, 2, 2, rgba(i % 3 ? '#8aff4a' : '#e8ff7a', (1 - q * .7).toFixed(2))); }
    if (back > 0) {
      put(g, 'ItsSt4rdust', fx - 44, gy + 1, { a1: -60, a2: 8, dark: .45, rim: '#ff8a3a', alpha: back });
      put(g, 'skubimurfi', sx, gy + 1, { flip: 1, a1: -14, a2: 8, dark: .45, rim: '#ff8a3a', lx: -1, alpha: back });
      ['golden_apple', 'blaze_rod', 'combat_potion'].forEach((k, i) => { const q = (t * .45 + i / 3) % 1, im = icon(k); if (im) { g.save(); g.globalAlpha = back * Math.sin(q * Math.PI); g.drawImage(im, fx - 40 + q * 32, gy - 44 - Math.sin(q * Math.PI) * 14, 12, 12); g.restore(); } });
    }
    sparksUp(g, W, H, t, 40, ['#ff7a1a', '#ffb04a'], { v: 1 });
  },
  team(g, S, t) {
    const { W, H, fx, gy, b } = S, rim = '#fff2c8';
    grad(g, W, H, [[0, '#3a6ab0'], [.6, '#8ab8e0'], [gy / H, '#cfe2f0'], [1, '#cfe2f0']]);
    glow(g, fx + 120, H * .12, 60, '#fff4c0', .6);
    drift(g, clouds(S, 'day', { n: 9, seed: 3, y: H * .08, h: H * .25, c: 'rgba(255,255,255,.7)', top: 'rgba(255,255,255,.95)' }), W, t * 2);
    g.drawImage(ridge(S, 'far', { y: gy - 26, amp: 16, c: '#6a96a4', top: '#a8cad0', seed: 4 }), 0, 0);
    g.drawImage(ridge(S, 'mid', { y: gy - 8, amp: 8, c: '#3f6e44', top: '#6ea860', seed: 9 }), 0, 0);
    g.drawImage(S.keep('grass', k => { for (let x = -8; x < W + 8; x += 8) { const y = gy + Math.round(Math.sin(x * .04) * 1.4) * 2; box(k, x, y, 8, H, '#5a3e28'); box(k, x, y, 8, 3, '#5fa040'); if (rnd(x) > .6) box(k, x + 3, y - 3, 1, 3, '#4a8a34'); } }), 0, 0);
    const bx = fx - 28, ex = fx + 28;
    put(g, 'B_WordSpamming', bx, gy + 1, { a1: b < .5 ? -40 : -14, a2: 8, dark: .28, rim });
    put(g, 'Excavity', ex, gy + 1, { flip: 1, a1: -14, a2: 8, dark: .28, rim, lx: -1 });
    say(g, ex, gy - 42, '?', clamp((b - .2) * 5) * (1 - clamp((b - .8) * 5)));
    const gear = clamp((b - .6) * 4) * (1 - clamp((b - 1.25) * 5));
    if (gear > 0) ['diamond_chestplate', 'golden_apple'].forEach((k, i) => { const im = icon(k); if (im) { g.save(); g.globalAlpha = gear; for (const x of [bx, ex]) g.drawImage(im, x - 14 + i * 16, gy - 54 + Math.sin(t * 2 + i + x) * 2, 12, 12); g.restore(); } });
    const pals = clamp((b - 1.15) * 5) * (1 - clamp((b - 1.85) * 5));
    if (pals > 0) { head(g, 'ItsSt4rdust', bx - 18, gy - 58, 14, pals); head(g, 'Shido93', bx + 4, gy - 58, 14, pals);
      if (b > 1.45) { g.save(); g.globalAlpha = pals; g.strokeStyle = '#ff3a3a'; g.lineWidth = 2; g.beginPath(); g.moveTo(bx - 20, gy - 60); g.lineTo(bx + 20, gy - 42); g.moveTo(bx + 20, gy - 60); g.lineTo(bx - 20, gy - 42); g.stroke(); g.restore(); } }
    const call = clamp((b - 1.6) * 4);
    if (call > 0) {
      say(g, bx, gy - 44, '200ms', call * (1 - clamp((b - 1.95) * 4)), '#ffd04a');
      if (b > 1.9) for (let i = 0; i < 3; i++) { const q = (t * .7 + i / 3) % 1; g.strokeStyle = rgba('#5fe08d', ((1 - q) * .7).toFixed(2)); g.lineWidth = 1; g.beginPath(); g.arc(fx, gy - 24, 6 + q * 26, 0, TAU); g.stroke(); }
    }
  },
  dripleaf(g, S, t) {
    const { W, H, fx, gy, b } = S, rim = '#ffd2a0';
    grad(g, W, H, [[0, '#2c4a86'], [.5, '#8a8ab8'], [gy / H, '#f0b884'], [1, '#f0b884']]);
    glow(g, fx - 120, gy - 30, 110, '#ffd08a', .55, 1.4);
    drift(g, clouds(S, 'aft', { n: 8, seed: 9, y: H * .1, h: H * .22, c: 'rgba(255,220,200,.55)', top: 'rgba(255,240,220,.8)' }), W, t * 2);
    g.drawImage(ridge(S, 'far', { y: gy - 22, amp: 14, c: '#6a6a94', top: '#c8a8b8', seed: 2 }), 0, 0);
    g.drawImage(S.keep('moss', k => { for (let x = -8; x < W + 8; x += 8) { const y = gy + Math.round(Math.sin(x * .05 + 1) * 1.4) * 2; box(k, x, y, 8, H, '#3a2a22'); box(k, x, y, 8, 3, '#5a8a30'); } }), 0, 0);
    const wz = clamp((b - .25) * 4) * (1 - clamp((b - 1.75) * 4)), bq = 1 - clamp((b - .7) * 5), wx = fx + 46;
    dripleaf(g, wx + 24, gy + 1, t);
    if (bq > 0) put(g, 'BQWN', fx - 72, gy + 1, { a1: -150 + Math.round(Math.sin(t * 6)) * 20, a2: 8, dark: .35, rim, alpha: bq });
    put(g, 'ItsSt4rdust', fx - 30, gy + 1, { a1: b > 1.6 && b < 2.6 ? -150 + Math.round(Math.sin(t * 8)) * 16 : -20, a2: b > 1.6 && b < 2.6 ? -130 : 8, dark: .35, rim });
    if (wz > 0) put(g, 'Wyzz111', wx, gy + 1, { flip: 1, a1: -14, a2: 8, dark: .35, rim, lx: -1, alpha: wz });
    price(g, wx, gy - 48, '64', clamp((b - .85) * 5) * wz);
    price(g, fx - 30, gy - 48, b < 1.7 ? '4' : '8', clamp((b - 1) * 5) * (1 - clamp((b - 2.7) * 4)), b >= 1.7);
    if (b > 2.6) say(g, wx, gy - 30 - Math.sin(t * 2) * 2, 'XD', clamp((b - 2.6) * 4), '#ff7fa8');
  },
  prison(g, S, t) {
    const { W, H, fx, gy, b } = S, cx = fx + 30, hit = (t * 1.3) % 1;
    g.drawImage(S.keep('deep', (k, w, h) => {
      for (let y = 0; y < h; y += 8) for (let x = 0; x < w; x += 8) { const v = 22 + rnd(x + y * 5.3) * 14; box(k, x, y, 8, 8, `rgb(${v},${v},${v + 8})`); if (rnd(x, y) > .75) box(k, x + 2, y + 3, 4, 1, 'rgba(0,0,0,.4)'); }
      for (let x = 0; x < w; x += 8) { box(k, x, gy, 8, h, '#17171e'); box(k, x, gy, 8, 1, '#4a4a5a'); }
      box(k, cx - 26, gy - 58, 52, 58, '#0b0b10'); // inside the cell
    }), 0, 0);
    glow(g, fx - 70, gy - 40, 80, '#ffa040', .45); box(g, fx - 71, gy - 40, 2, 8, '#8a5a2b'); box(g, fx - 71, gy - 43, 2, 3, '#ffe9a8');
    const kill = (b < .45) || (b > 1.85 && b < 2.6) || (b > 4.9 && b < 5.5), struck = kill && hit < .22;
    put(g, 'Wyzz111', cx + 4 + (struck ? 4 : 0), gy + 1, { flip: 1, a1: struck ? -60 : 30, a2: 30, dark: .5, rim: struck ? '#ff3a3a' : '#ffb35a', lx: -1, alpha: b > 5.5 && b < 6 ? 1 - clamp((b - 5.5) * 6) : 1 });
    for (let x = cx - 24; x <= cx + 24; x += 6) box(g, x, gy - 56, 2, 56, '#8a8a96'); box(g, cx - 26, gy - 58, 52, 2, '#6a6a76'); box(g, cx - 26, gy - 30, 52, 1, '#6a6a76');
    const sd = clamp((b - 2.7) * 4), gd = clamp((b - 3.05) * 4) * (1 - clamp((b - 5.8) * 4)), tf = clamp((b - 4.6) * 4);
    if (gd < 1) put(g, 'GoofyIsHere_', cx - 42 + (kill && hit < .22 ? 6 : 0), gy + 1, { a1: kill && hit < .22 ? -120 : -50, a2: 12, l1: -12, l2: 12, item: 'diamond_sword', rot: gd * 1.4, dark: .45, rim: b > 2.9 && b < 3.3 && hit < .3 ? '#ff3a3a' : '#ffb35a', alpha: 1 - gd });
    if (b > 5.8) put(g, 'GoofyIsHere_', cx - 64, gy + 1, { a1: -14, a2: 8, dark: .45, rim: '#ffb35a', alpha: clamp((b - 5.8) * 4) });
    if (sd > 0 && b < 4.4) put(g, 'ItsSt4rdust', cx - 78 + sd * 14, gy + 1, { a1: b > 2.9 && b < 3.3 && hit < .3 ? -120 : -50, a2: 12, l1: -12, l2: 12, item: 'starsteel_sword', dark: .45, rim: '#ffb35a', alpha: sd * (1 - clamp((b - 4) * 3)) });
    if (tf > 0) put(g, 'TofuuqMC', cx - 40 + (b > 4.9 && b < 5.5 && hit < .22 ? 6 : 0), gy + 1, { a1: b > 4.9 && b < 5.5 && hit < .22 ? -120 : -40, a2: 12, l1: -12, l2: 12, item: 'diamond_sword', dark: .45, rim: '#ffb35a', alpha: tf });
    // Wyzz111's deaths so far
    const n = b < .3 ? 0 : b < 1.95 ? 1 : b < 2.2 ? 2 : b < 2.45 ? 3 : b < 4.55 ? 4 : b < 5 ? 5 : b < 5.25 ? 6 : 7, a = clamp((b + .2) * 3);
    for (let i = 0; i < 7; i++) { const x = fx - 70 + i * 22, y = Math.round(H * .07); head(g, 'Wyzz111', x, y, 16, a * (i < n ? 1 : .2)); if (i < n) box(g, x - 2, y + 7, 20, 2, rgba('#ff4a3a', (a * .9).toFixed(2))); }
  },
  first(g, S, t) {
    const { W, H, fx, gy, b } = S, fg = fx + 6, rim = '#ffd9a0';
    grad(g, W, H, [[0, '#04060e'], [.6, '#0e1830'], [1, '#1a2640']]); stars(g, W, gy * .8, t, 90);
    tree(g, fx + (S.wide ? 78 : -110), gy - (S.wide ? 96 : 120), gy + 1, t);
    g.drawImage(S.keep('snowfield', k => { for (let x = -8; x < W + 8; x += 8) { const y = gy + Math.round(Math.sin(x * .045 + 2) * 1.4) * 2; box(k, x, y, 8, H, '#0c111c'); box(k, x, y, 8, 2, '#dfe8f6'); } }), 0, 0);
    const wall = b < .45, boom = clamp((b - 2.15) * 4), down = b > 2.25 && b < 2.75, mace = clamp((b - 2.7) * 4) * (1 - clamp((b - 3.75) * 4)), hut = clamp((b - 3.7) * 3);
    if (hut > 0) { // something to laugh at
      g.save(); g.globalAlpha = hut; const hx = fg + 30;
      for (let r = 0; r < 4; r++) for (let c = 0; c < 4 - (r === 3 ? 1 : 0); c++) box(g, hx + c * 8 + (r % 2) * 2, gy - 8 - r * 8, 8, 8, ['#6a4a2a', '#7a5434', '#5a3e22'][(r + c) % 3]);
      box(g, hx + 10, gy - 14, 5, 13, '#3a2414'); box(g, hx + 4, gy - 26, 3, 3, '#fff'); box(g, hx + 20, gy - 26, 3, 3, '#fff'); box(g, hx + 6, gy - 20, 14, 2, '#fff'); box(g, hx + 4, gy - 22, 2, 2, '#fff'); box(g, hx + 20, gy - 22, 2, 2, '#fff');
      g.restore();
    }
    if (!down) put(g, 'fragganox', fg, gy + 1, { view: mace > .3 ? 'back' : 'side', flip: mace > .3 ? 0 : 1, a1: wall ? -150 + Math.round(Math.sin(t * 10)) * 20 : -14, a2: 8, dark: .5, rim: wall && Math.sin(t * 12) > 0 ? '#ff3a3a' : rim, lx: -1, alpha: b > 2.75 ? clamp((b - 2.75) * 5) : 1 });
    if (wall) for (let i = 0; i < 2; i++) box(g, fg - 8, gy - 34 - i * 0, 16, 16, i ? '#6a6a72' : '#7a7a84');
    const st = clamp((b - .3) * 4) * (1 - clamp((b - 2) * 4));
    if (st > 0) put(g, 'ItsSt4rdust', fx - 40, gy + 1, { a1: b < 1 ? -60 : -30, a2: 8, item: b > .55 && b < 1 ? 'starsteel_sword' : null, dark: .5, rim, alpha: st });
    if (b > 1 && b < 2) ['diamond_chestplate', 'iron_sword', 'golden_apple'].forEach((k, i) => { const q = (t * .45 + i / 3) % 1, im = icon(k); if (im) { g.save(); g.globalAlpha = Math.sin(q * Math.PI) * clamp((b - 1) * 4) * (1 - clamp((b - 1.75) * 4)); g.drawImage(im, fx - 36 + q * 38, gy - 44 - Math.sin(q * Math.PI) * 14, 12, 12); g.restore(); } });
    if (boom < 1 && b > 1.6) { const q = clamp((b - 1.6) * 2); creeper(g, fg + 60 - q * 46, gy + 1, q, b > 2 && Math.sin(t * 18) > 0); }
    if (boom > 0 && boom < 1) { glow(g, fg + 14, gy - 14, 70, '#fff0c0', .9 * (1 - boom)); for (let i = 0; i < 24; i++) box(g, fg + 14 + (rnd(i) - .5) * 110 * boom, gy - 10 - rnd(i, 2) * 50 * Math.sin(boom * Math.PI), 3, 3, i % 2 ? '#3a3a3a' : '#6a4a2a'); }
    if (mace > 0) { const im = icon('mace'); glow(g, fg + 40, H * .16, 46, '#ff3a3a', .6 * mace); if (im) { g.save(); g.globalAlpha = mace; g.translate(fg + 40, H * .16 + Math.sin(t * 2) * 2); g.rotate(Math.sin(t) * .15); g.drawImage(im, -14, -14, 28, 28); g.restore(); } }
    snow(g, W, H, t, 70);
  },
  // ── day four ──
  cover4(g, S, t) {
    const { W, H, wide, fx } = S, base = H * .94, ax = fx + (wide ? 20 : 0), q = (t * .8) % 1, hit = q < .1 ? 1 - q / .1 : 0;
    grad(g, W, H, [[0, '#05040a'], [.55, '#170c14'], [.85, '#3a1810'], [1, '#5a2610']]);
    stars(g, W, H * .55, t);
    g.drawImage(ridge(S, 'far', { y: H * .78, amp: 22, c: '#140c12', top: '#d8ccd0', seed: 11 }), 0, 0);
    glow(g, ax, base - 40, wide ? 170 : 130, '#ff7a1a', .35 + .3 * hit, 1.3);
    anvil(g, ax, base - 6, wide ? 3 : 2.5, .8 + .2 * hit);
    strike(g, ax, base - 6 - (wide ? 45 : 38), q * 1.4, 30);
    g.drawImage(ridge(S, 'near', { y: H * .9, amp: 8, c: '#0c080c', top: '#e8e0e8', seed: 5 }), 0, 0);
    box(g, 0, base - 1, W, H, '#08060a');
    const all = DAY.players.map(p => p[0]), step = wide ? 24 : 23, n = all.length;
    for (let i = 0; i < n; i++) {
      const px = fx + (i - (n - 1) / 2) * step;
      if (px > -10 && px < W + 10 && Math.abs(px - ax) > 30) put(g, all[i], px, base + (i % 3) * 3 - 2, { view: 'back', dark: .68, rim: '#ffb070', lx: px < ax ? 1 : -1 });
    }
    snow(g, W, H, t, 90);
  },
  honey(g, S, t) {
    const { W, H, fx, gy, b } = S;
    if (b < 2.55) { // night: the hives, the bees, the wait
      grad(g, W, H, [[0, '#04060e'], [.6, '#0e1830'], [1, '#1a2640']]); stars(g, W, gy * .8, t, 90);
      g.drawImage(ridge(S, 'n', { y: gy - 16, amp: 14, c: '#0a1120', top: '#24344e', seed: 21 }), 0, 0);
      g.drawImage(S.keep('grass', k => { for (let x = -8; x < W + 8; x += 8) { const y = gy + Math.round(Math.sin(x * .05 + 1) * 1.4) * 2; box(k, x, y, 8, H, '#0a0e16'); box(k, x, y, 8, 2, '#2a4a3a'); } }), 0, 0);
      const hx = fx + 50, walk = clamp((b - 2) * 2.5);
      for (const [dx, dy] of [[0, 0], [16, 0], [8, -16]]) hive(g, hx + dx, gy - 16 + dy);
      glow(g, hx + 16, gy - 20, 40, '#ffc040', .2);
      for (let i = 0; i < 7; i++) bee(g, hx + 16 + Math.sin(t * (.6 + rnd(i) * .4) + i * 2) * (22 + rnd(i, 2) * 26), gy - 30 + Math.sin(t * (.9 + rnd(i, 3)) + i) * 14, t, i);
      const ex = hx - 14 - walk * (hx - 14 - (fx - 10));
      put(g, 'Excavity', ex, gy + 1, { flip: walk > 0 ? 1 : 0, a1: walk > 0 ? -14 : -60 + Math.round(Math.sin(t * 5)) * 12, a2: 8, dark: .5, rim: '#ffc060', lx: walk > 0 ? -1 : 1 });
      const lx = fx - 58; box(g, lx - 2, gy - 18, 5, 18, '#2a2a30'); box(g, lx - 1, gy - 22, 3, 4, '#ffd070'); glow(g, lx, gy - 20, 26, '#ffc060', .5);
      put(g, 'ItsSt4rdust', fx - 40, gy + 1, { a1: b > .9 && b < 1.4 ? -40 + Math.round(Math.sin(t * 4)) * 10 : -14, a2: 8, dark: .5, rim: '#ffc060' });
      const n = b < 1 ? 4 + Math.floor(clamp(b) * 10) : b < 2 ? 14 + (b > 1.6 ? 1 : 0) : 16;
      for (let i = 0; i < Math.min(n, 16); i++) honeyBlock(g, fx - 26 + (i % 8) * 7, H * .1 + Math.floor(i / 8) * 7, 6);
      say(g, fx + 40, H * .1 + 10, `${n}/16`, 1, n >= 16 ? '#ffd870' : '#fff');
      if (b > 2.1) say(g, fx - 25, gy - 46, 'gn', clamp((b - 2.1) * 4), '#c9a6ff');
      return;
    }
    // noon: a base nobody gets to see
    grad(g, W, H, [[0, '#3a6ab0'], [.6, '#8ab8e0'], [gy / H, '#cfe2f0'], [1, '#cfe2f0']]);
    drift(g, clouds(S, 'day', { n: 9, seed: 5, y: H * .08, h: H * .25, c: 'rgba(255,255,255,.7)', top: 'rgba(255,255,255,.95)' }), W, t * 2);
    g.drawImage(ridge(S, 'mid', { y: gy - 8, amp: 8, c: '#3f6e44', top: '#6ea860', seed: 6 }), 0, 0);
    g.drawImage(S.keep('dirt', k => { for (let x = -8; x < W + 8; x += 8) { const y = gy + Math.round(Math.sin(x * .04) * 1.4) * 2; box(k, x, y, 8, H, '#5a3e28'); box(k, x, y, 8, 3, '#5fa040'); } }), 0, 0);
    const shake = Math.round(Math.sin(t * 9)) * (b < 3.3 ? 1 : 0);
    put(g, 'B_WordSpamming', fx - 30, gy + 1, { a1: -40, a2: 8, dark: .28, rim: '#fff2c8' });
    put(g, 'Excavity', fx + 26 + shake, gy + 1, { flip: 1, a1: -14, a2: 8, dark: .28, rim: '#fff2c8', lx: -1 });
    say(g, fx + 26, gy - 42, 'no', clamp((b - 2.7) * 4) * (1 - clamp((b - 3.3) * 4)), '#ff7a6a');
    const sl = clamp((b - 3.3) * 4);
    if (sl > 0) { g.save(); g.globalAlpha = sl; box(g, fx - 6, H * .14, 14, 14, '#6ac050'); box(g, fx - 3, H * .14 + 3, 8, 8, '#8ae070'); g.strokeStyle = '#ff3a3a'; g.lineWidth = 2; g.beginPath(); g.moveTo(fx - 9, H * .14 - 3); g.lineTo(fx + 11, H * .14 + 17); g.stroke(); g.restore(); }
  },
  warm(g, S, t) {
    const { W, H, fx, gy, b } = S, heat = .3 + .2 * Math.sin(t * 1.4);
    grad(g, W, H, [[0, '#05060c'], [.6, '#141228'], [gy / H, '#2a1814'], [1, '#2a1814']]);
    stars(g, W, gy * .8, t, 90);
    const fire = clamp((b - 2.6) * 4) * (1 - clamp((b - 3.7) * 4));
    if (fire > 0) glow(g, fx + 60, gy - 6, 160, '#ff6a1a', .45 * fire, 2);
    g.drawImage(ridge(S, 'far', { y: gy - 18, amp: 12, c: '#120c14', top: '#3a2420', seed: 17 }), 0, 0);
    g.drawImage(S.keep('earth', k => { for (let x = -8; x < W + 8; x += 8) { const y = gy + Math.round(Math.sin(x * .05 + 5) * 1.4) * 2; box(k, x, y, 8, H, '#1a1210'); box(k, x, y, 8, 2, '#3a5a2a'); } }), 0, 0);
    for (let i = 0; i < 9; i++) { const x = rnd(i, 21) * W, y = gy + 8 + rnd(i, 22) * (H - gy - 12); glow(g, x, y, 16, '#ff7a2a', heat * .6); box(g, x - 4, y, 8 + rnd(i, 23) * 8, 1, rgba('#ffb060', heat)); }
    const star = clamp((b - 1.6) * 4) * (1 - clamp((b - 2.7) * 4)), sx = fx + 40, sy = Math.round(H * .16);
    if (star > 0) { g.save(); g.globalAlpha = star; g.strokeStyle = 'rgba(200,210,255,.5)'; g.setLineDash([2, 2]); g.beginPath(); g.arc(sx, sy, 6, 0, TAU); g.stroke(); g.restore(); }
    const pigs = clamp((b - 3) * 4) * (1 - clamp((b - 3.8) * 4));
    if (pigs > 0) for (let i = 0; i < 4; i++) { const x = fx - 70 + i * 34, y = gy + 1; g.save(); g.globalAlpha = pigs; box(g, x - 7, y - 8, 12, 6, '#d88a8a'); box(g, x + 5, y - 10, 6, 6, '#e8a0a0'); box(g, x + 10, y - 8, 2, 2, '#a85a5a'); box(g, x - 6, y - 2, 2, 2, '#b87070'); box(g, x + 2, y - 2, 2, 2, '#b87070'); g.restore(); }
    const ppl = clamp((b - .6) * 4) * (1 - clamp((b - 2.9) * 4));
    [['LuckyFirstGold', -40], ['ItsSt4rdust', 0], ['Excavity', 40]].forEach(([n, dx], i) => { if (ppl > 0) put(g, n, fx + dx, gy + 1, { flip: i === 2 ? 1 : 0, a1: -14, a2: 8, lean: b < 1.6 ? 6 : 0, dark: .55, rim: '#ff9a5a', lx: i === 2 ? -1 : 1, alpha: ppl }); });
  },
  waffles(g, S, t) {
    const { W, H, fx, gy, b } = S, wx = fx - 6;
    grad(g, W, H, [[0, '#1c1a3a'], [.45, '#6a4a6a'], [gy / H, '#e88a5a'], [1, '#e88a5a']]);
    glow(g, fx - 140, gy - 10, 120, '#ffb070', .5, 1.6);
    g.drawImage(ridge(S, 'far', { y: gy - 24, amp: 16, c: '#3a2a4a', top: '#8a6a8a', seed: 8 }), 0, 0);
    g.drawImage(S.keep('grass', k => { for (let x = -8; x < W + 8; x += 8) { const y = gy + Math.round(Math.sin(x * .05 + 2) * 1.4) * 2; box(k, x, y, 8, H, '#2a1e1a'); box(k, x, y, 8, 3, '#4a7a34'); } }), 0, 0);
    const shot = clamp((b - 1.75) * 3), down = b > 2.05, find = clamp((b - 2.6) * 4);
    if (b < .9) { const a = clamp(b * 4) * (1 - clamp((b - .7) * 5)); say(g, wx + 70, gy - 60, '800 →', a, '#ffd04a'); }
    if (!down) put(g, 'Waffles_and_Dogs', wx, gy + 1, { a1: b < .5 ? -150 + Math.round(Math.sin(t * 6)) * 20 : -14, a2: 8, dark: .45, rim: shot > .8 ? '#ff3a3a' : '#ffb070' });
    else if (b < 2.6) put(g, 'Waffles_and_Dogs', wx, gy + 1, { rot: clamp((b - 2.05) * 6) * 1.5, dark: .55, rim: '#ff3a3a', alpha: 1 - clamp((b - 2.3) * 4) });
    const hunger = clamp((b - .7) * 4) * (1 - clamp((b - 1.8) * 4));
    if (hunger > 0) for (let i = 0; i < 10; i++) { const x = wx - 45 + i * 9, y = Math.round(H * .1), full = i < 1, sh = Math.round(Math.sin(t * 20 + i) * (i < 2 ? 1 : 0));
      g.save(); g.globalAlpha = hunger; box(g, x, y + sh, 7, 6, full ? '#c87a3a' : '#3a2a22'); box(g, x + 5, y + 5 + sh, 3, 3, full ? '#f0e0c0' : '#4a3a32'); g.restore(); }
    const sk = clamp((b - 1.3) * 4) * (1 - clamp((b - 2.5) * 4));
    if (sk > 0) skeleton(g, wx + 90, gy + 1, sk);
    if (b > 1.75 && b < 2.05) { const q = clamp((b - 1.75) / .3), x = wx + 80 - q * 76; box(g, x - 4, gy - 21, 8, 1, '#d8d0c0'); box(g, x - 4, gy - 22, 2, 3, '#ffffff'); }
    if (b > 2.15 && b < 2.6) say(g, wx, gy - 40, 'brb', clamp((b - 2.15) * 5) * (1 - clamp((b - 2.45) * 6)), '#e8b46a');
    if (find > 0) {
      head(g, 'Waffles_and_Dogs', wx - 4, gy - 8, 8, find);
      put(g, 'GoofyIsHere_', wx + 34, gy + 1, { flip: 1, a1: -60 + Math.round(Math.sin(t * 7)) * 20, a2: 8, dark: .45, rim: '#ffb070', lx: -1, alpha: find });
      say(g, wx + 34, gy - 44, '!?', find, '#ff9ad2');
    }
  },
  bounty(g, S, t) {
    const { W, H, fx, gy, b } = S, sx = fx - (S.wide ? 24 : 0), rim = '#ffd9a0';
    grad(g, W, H, [[0, '#04060e'], [.6, '#0e1830'], [1, '#1a2640']]); stars(g, W, gy * .8, t, 90);
    const tx = fx + (S.wide ? 52 : -90);
    tree(g, tx, gy - (S.wide ? 110 : 130), gy + 1, t);
    g.drawImage(S.keep('snowfield', k => { for (let x = -8; x < W + 8; x += 8) { const y = gy + Math.round(Math.sin(x * .045 + 4) * 1.4) * 2; box(k, x, y, 8, H, '#0c111c'); box(k, x, y, 8, 2, '#dfe8f6'); } }), 0, 0);
    const wz = 1 - clamp((b - .6) * 4);
    if (wz > 0) { // a glimpse of the prison, and Wyzz111 in it
      const cx = fx - 60; g.save(); g.globalAlpha = wz; box(g, cx - 18, gy - 40, 36, 40, '#121218');
      put(g, 'Wyzz111', cx, gy + 1, { a1: -150 + Math.round(Math.sin(t * 6)) * 20, a2: 8, dark: .5, rim: '#ff9a9a' });
      for (let x = cx - 16; x <= cx + 16; x += 6) box(g, x, gy - 40, 2, 40, '#8a8a96'); box(g, cx - 18, gy - 42, 36, 2, '#6a6a76'); g.restore();
    }
    const gone = b > 3.45, back = clamp((b - .4) * 4);
    if (!gone) put(g, 'ItsSt4rdust', sx, gy + 1, { view: b > 3.05 ? 'back' : 'side', a1: b > 3.05 ? -20 : -14, a2: 8, dark: .5, rim, alpha: back });
    else { const q = clamp((b - 3.45) * 3); for (let i = 0; i < 14; i++) box(g, sx + (rnd(i) - .5) * 20, gy - 4 - rnd(i, 2) * 30 - q * 20, 1, 1, rgba('#c9a6ff', (1 - q).toFixed(2))); }
    tag(g, sx, gy - 54 + Math.sin(t * 2) * 2, 'diamond', b < 1.5 ? '×25 stacks' : '×25 stacks?', clamp((b - .85) * 4) * (gone ? .5 : 1), '#8ff0ff');
    if (b > 1.25) { const a = clamp((b - 1.25) * 4) * (gone ? .5 : 1); g.save(); g.globalAlpha = a; g.strokeStyle = '#ff5a52'; g.lineWidth = 2; g.beginPath(); g.moveTo(sx - 4, gy - 54); g.lineTo(sx + 40, gy - 54); g.stroke(); g.restore(); }
    if (b > 1.6 && b < 2.6) { const a = clamp((b - 1.7) * 4) * (1 - clamp((b - 2.4) * 5)); put(g, 'GoofyIsHere_', sx - 40, gy + 1, { a1: -50 + Math.round(Math.sin(t * 8)) * 16, a2: 8, dark: .5, rim, alpha: a }); say(g, sx - 40, gy - 44, 'lol', a, '#ff9ad2'); }
    const spy = clamp((b - 2.6) * 4);
    if (spy > 0) { // up the tree
      const y0 = gy - (S.wide ? 92 : 112);
      for (const [n, dx] of [['TofuuqMC', -8], ['GoofyIsHere_', 10]]) put(g, n, tx + dx, y0, { flip: tx > sx ? 1 : 0, a1: -80, a2: 8, item: 'spyglass', dark: .55, rim, lx: tx > sx ? -1 : 1, alpha: spy });
      glow(g, tx + (tx > sx ? -14 : 14), y0 - 24, 10, '#c8f0ff', .7 * spy * (.5 + .5 * Math.sin(t * 5)));
      if (b > 3.05 && !gone) say(g, sx, gy - 34, '?', 1, '#c9a6ff');
    }
  },
  wall(g, S, t) {
    const { W, H, fx, gy, b } = S, mx = fx - 10;
    grad(g, W, H, [[0, '#04060e'], [.6, '#0e1830'], [1, '#1a2640']]); stars(g, W, gy * .8, t, 90);
    g.drawImage(ridge(S, 'n', { y: gy - 20, amp: 14, c: '#0a1120', top: '#dfe8f6', seed: 15 }), 0, 0);
    g.drawImage(S.keep('snowfield', k => { for (let x = -8; x < W + 8; x += 8) { const y = gy + Math.round(Math.sin(x * .045 + 1) * 1.4) * 2; box(k, x, y, 8, H, '#0c111c'); box(k, x, y, 8, 2, '#dfe8f6'); } }), 0, 0);
    const stuck = b < .45, pop = clamp((b - .45) * 5);
    if (stuck) {
      g.drawImage(S.keep('rock', k => { for (let r = 0; r < 6; r++) for (let c = 0; c < 4; c++) { const v = 70 + rnd(r * 4 + c, 3) * 40; box(k, mx - 16 + c * 8, gy - 48 + r * 8, 8, 8, `rgb(${v},${v},${v + 6})`); } }), 0, 0);
      put(g, 'MikyTiratore', mx, gy + 1, { a1: -150 + Math.round(Math.sin(t * 10)) * 20, a2: 8, dark: .5, rim: Math.sin(t * 12) > 0 ? '#ff3a3a' : '#ffd9a0', alpha: .55 });
      say(g, mx, gy - 56, '13 s', 1, '#ff7a6a');
    } else {
      if (pop < 1) for (let i = 0; i < 18; i++) box(g, mx + (rnd(i) - .5) * 60 * pop, gy - 24 - rnd(i, 2) * 30 * Math.sin(pop * Math.PI), 3, 3, i % 2 ? '#6a6a72' : '#8a8a94');
      put(g, 'MikyTiratore', mx, gy + 1, { flip: b > 1.4 ? 0 : 1, a1: b > 1 && b < 1.6 ? -60 + Math.round(Math.sin(t * 6)) * 14 : -14, a2: 8, dark: .5, rim: '#ffd9a0', lx: b > 1.4 ? 1 : -1, alpha: pop });
    }
    const it = clamp((b - .8) * 4);
    if (it > 0) { const x = mx - 18, y = Math.round(H * .1); g.save(); g.globalAlpha = it; box(g, x, y, 12, 18, '#1f9a4a'); box(g, x + 12, y, 12, 18, '#f2f2ee'); box(g, x + 24, y, 12, 18, '#d8342c'); g.restore(); }
    const uk = clamp((b - .9) * 4) * (1 - clamp((b - 1.7) * 4));
    if (uk > 0) put(g, 'ukingl_isback', mx - 46, gy + 1, { a1: -40, a2: 8, dark: .5, rim: '#ffd9a0', alpha: uk });
    const kb = clamp((b - 1.6) * 4);
    if (kb > 0) {
      put(g, 'keibongo', mx + 44, gy + 1, { flip: 1, a1: -60, a2: 8, dark: .5, rim: '#ffd9a0', lx: -1, alpha: kb });
      for (let i = 0; i < 3; i++) { const q = (t * .7 + i / 3) % 1; g.strokeStyle = rgba('#5fe08d', ((1 - q) * .7 * kb).toFixed(2)); g.lineWidth = 1; g.beginPath(); g.arc(mx + 44, gy - 24, 6 + q * 26, 0, TAU); g.stroke(); }
    }
  },
  gauntlet(g, S, t) {
    const { W, H, fx, gy, b } = S, rim = '#ffd9a0', cx = fx + 10;
    grad(g, W, H, [[0, '#06040e'], [.6, '#1a1030'], [1, '#2a1a3a']]); stars(g, W, gy * .7, t, 80);
    for (let i = 0; i < 4; i++) { const a = Math.sin(t * .7 + i * 1.6) * .5; g.save(); g.globalCompositeOperation = 'lighter'; g.translate(cx - 60 + i * 40, gy); g.rotate(a); const f = g.createLinearGradient(0, 0, 0, -gy); f.addColorStop(0, 'rgba(255,230,160,.22)'); f.addColorStop(1, 'rgba(255,230,160,0)'); g.fillStyle = f; g.fillRect(-6, -gy, 12, gy); g.restore(); }
    g.drawImage(S.keep('ground', k => { for (let x = -8; x < W + 8; x += 8) { box(k, x, gy, 8, H, '#1a1208'); box(k, x, gy, 8, 2, '#8a6a3a'); } }), 0, 0);
    tent(g, cx, gy, S.wide ? 120 : 100, S.wide ? 70 : 60, t);
    const names = ['ukingl_isback', 'GoofyIsHere_', 'Excavity', 'ItsSt4rdust', 'TofuuqMC', 'keibongo', 'MikyTiratore'], won = b > 2.6, cr = clamp((b - 3.6) * 4);
    names.forEach((n, i) => {
      const x = cx + (i - 3) * 19 + (i > 2 ? 4 : -4), goofy = n === 'GoofyIsHere_' && b > 1.6 && b < 2.6;
      if (won && (n === 'Excavity' || n === 'ukingl_isback')) return;
      put(g, n, x, gy + 10, { view: 'front', a1: won ? -150 + Math.round(Math.sin(t * 6 + i)) * 20 : 0, dark: .5, rim, alpha: goofy ? (Math.sin(t * 9) > .2 ? 1 : .15) : 1, size: .85 });
    });
    if (won) { // the podium
      glow(g, cx, gy - 44, 40, '#ffe06a', .5);
      for (const [n, dx, h, c, pts, k] of [['nantag', -24, 13, '#b8bcc8', '145', '2'], ['ukingl_isback', 24, 8, '#c8844a', '133', '3'], ['Excavity', 0, 20, '#c8a040', '151', '1']]) {
        const px = cx + dx, py = gy - h; box(g, px - 12, py, 24, h, c); box(g, px - 12, py, 24, 1, '#fff2c0'); say(g, px, py + Math.min(14, h - 2), k, 1, '#2a1a08');
        put(g, n, px, py + 1, { view: 'front', a1: k === '1' ? -170 : -20, a2: k === '1' ? 170 : 20, dark: .35, rim: '#ffe08a' });
        say(g, px, py - 40, pts, 1, k === '1' ? '#ffe08a' : '#fff');
      }
    }
    if (b > .8 && b < 2.2) { // outside, asking
      const a = clamp((b - .8) * 4) * (1 - clamp((b - 1.9) * 4)), sx = cx + (S.wide ? 72 : 64);
      put(g, 'Shido93', sx, gy + 1, { flip: sx > cx ? 1 : 0, a1: -150 + Math.round(Math.sin(t * 8)) * 20, a2: 8, dark: .5, rim, lx: sx > cx ? -1 : 1, alpha: a });
      for (let i = 0; i < 4; i++) { const q = (t * .35 + i / 4) % 1; say(g, sx + (i % 2 ? 10 : -10), gy - 40 - q * 50, i % 2 ? 'pls' : 'tp', a * Math.sin(q * Math.PI), '#ff5a52'); }
    }
    if (cr > 0) [['starsteel_sword', -36], ['starsteel_ingot', 0], ['ender_eye', 36]].forEach(([k, dx], i) => {
      const x = cx + dx, y = Math.round(H * .12); g.save(); g.globalAlpha = cr; glow(g, x, y + 6, 18, '#c9a6ff', .6);
      const im = icon('chest'); if (im) g.drawImage(im, x - 8, y + 8, 16, 16);
      const it = icon(k); if (it) g.drawImage(it, x - 7, y - 10 + Math.sin(t * 2 + i) * 2, 14, 14); g.restore();
    });
  },
  forge(g, S, t) {
    const { W, H, fx, gy, b } = S, ax = fx + 4, rim = '#ffb070';
    g.drawImage(S.keep('smithy', (k, w, h) => {
      for (let y = 0; y < h; y += 8) for (let x = 0; x < w; x += 8) { const v = .35 + rnd(x + y * 3.3, 6) * .4; box(k, x, y, 8, 8, `rgb(${Math.round(60 * v)},${Math.round(40 * v)},${Math.round(34 * v)})`); }
      for (let x = -8; x < w + 8; x += 8) { box(k, x, gy, 8, h, '#140c0a'); box(k, x, gy, 8, 1, '#5a3424'); }
    }), 0, 0);
    const q = (t * .9) % 1, side = Math.floor(t * .9) % 2, hit = q < .12 ? 1 - q / .12 : 0, exc = 1 - clamp((b - 2.55) * 4);
    glow(g, ax, gy - 30, 120, '#ff7a1a', .35 + .3 * hit, 1.3);
    anvil(g, ax, gy + 1, 2, .7 + .3 * hit);
    const swing = s => (s === side ? (q < .12 ? -40 : q < .6 ? -40 - (q - .12) * 250 : -160) : -30);
    put(g, 'ItsSt4rdust', ax - 34, gy + 1, { a1: swing(0), a2: 8, item: 'diamond_pickaxe', ia: 0, dark: .45, rim });
    if (exc > 0) put(g, 'Excavity', ax + 34, gy + 1, { flip: 1, a1: swing(1), a2: 8, item: 'diamond_pickaxe', ia: 0, dark: .45, rim, lx: -1, alpha: exc });
    if (exc > 0 || side === 0) strike(g, ax, gy - 30, q * 1.3);
    const fr = clamp((b - 1.6) * 4) * (1 - clamp((b - 2.5) * 4));
    if (fr > 0) { put(g, 'fragganox', ax - 80, gy + 1, { a1: -14, a2: 8, dark: .5, rim, alpha: fr }); say(g, ax - 80, gy - 44, '?', fr, '#9cf29c'); }
    const n = b < .9 ? (b < .3 ? 1 : 2) : b < 2.6 ? 13 : 13 + Math.min(6, Math.floor((b - 2.6) * 8));
    tag(g, ax, Math.round(H * .1) + 6, 'anvil', `Flawless ×${n}`, 1, '#ffd04a');
    sparksUp(g, W, H, t, 26, ['#ff7a1a', '#ffb04a'], { v: .9 });
  },
  bots(g, S, t) {
    const { W, H, fx, gy, b } = S, rim = '#9ab4ff', fgx = fx;
    grad(g, W, H, [[0, '#020308'], [.6, '#080e1c'], [1, '#101828']]); stars(g, W, gy * .8, t, 70);
    g.drawImage(ridge(S, 'n', { y: gy - 14, amp: 12, c: '#060a14', top: '#c8d4e6', seed: 31 }), 0, 0);
    g.drawImage(S.keep('snowfield', k => { for (let x = -8; x < W + 8; x += 8) { const y = gy + Math.round(Math.sin(x * .045 + 3) * 1.4) * 2; box(k, x, y, 8, H, '#0a0e18'); box(k, x, y, 8, 2, '#c8d4e6'); } }), 0, 0);
    const st = 1 - clamp((b - .55) * 4) + clamp((b - 1.4) * 4), come = clamp((b - .6) * 3), dead = b > 1.15 && b < 1.5, left = clamp((b - 2.6) * 4);
    if (st > 0) put(g, 'ItsSt4rdust', fgx - (b < 1 ? 36 : 30), gy + 1, { a1: b < .5 ? -40 : -14, a2: 8, dark: .55, rim, alpha: clamp(st) * (1 - clamp((b - 3.2) * 3)) });
    if (b < .55) tag(g, fgx - 36, gy - 54, 'netherite_ingot', '?', clamp(b * 4) * (1 - clamp((b - .4) * 6)), '#fff');
    if (come > 0 && b < 2.6) for (const [n, d] of [['Shape1', 1], ['Shape2', -1]]) {
      const x = fgx + d * (90 - 70 * come), hitting = b > .95 && b < 1.15 && (t * 4 + d) % 1 < .3;
      put(g, n, x, gy + 1, { flip: d > 0 ? 1 : 0, a1: hitting ? -120 : -50, a2: 12, l1: -10, l2: 10, item: 'diamond_sword', dark: .2, lx: d > 0 ? -1 : 1, alpha: come * (1 - clamp((b - 1.5) * 4)) });
    }
    if (!dead && left < 1) put(g, 'fragganox', fgx, gy + 1, { a1: b > 1.5 && b < 2.6 ? -60 + Math.round(Math.sin(t * 7)) * 14 : -14, a2: 8, dark: .5, rim: b > .95 && b < 1.15 ? '#ff3a3a' : rim, alpha: 1 - left });
    if (dead) { const q = clamp((b - 1.15) * 3); for (let i = 0; i < 18; i++) box(g, fgx + (rnd(i) - .5) * 40 * q, gy - 10 - rnd(i, 2) * 30 * Math.sin(q * Math.PI), 2, 2, rgba('#9cf29c', (1 - q).toFixed(2))); }
    if (b > 1.6 && b < 2.6) say(g, fgx, gy - 44, 'AI?', clamp((b - 1.7) * 4) * (1 - clamp((b - 2.4) * 5)), '#9cf29c');
    if (b > 2.9) { const a = clamp((b - 2.9) * 3), x = W - 30; glow(g, x, gy - 20, 70, '#ff7a1a', .5 * a); }
  },
  // ── day five ──
  cover5(g, S, t) {
    const { W, H, wide, fx } = S, base = H * .94, gx = fx + (wide ? 20 : 0), step = wide ? 46 : 34;
    grad(g, W, H, [[0, '#03040a'], [.55, '#0c0e1e'], [.85, '#1c1830'], [1, '#2a2038']]);
    stars(g, W, H * .6, t);
    g.drawImage(ridge(S, 'far', { y: H * .78, amp: 22, c: '#0c0c18', top: '#3a3450', seed: 13 }), 0, 0);
    LEGEND.forEach(([k, c], i) => {
      const x = gx + (i - 1.5) * step, y = H * (wide ? .3 : .34) + (i % 2 ? -10 : 0) + Math.sin(t * 1.2 + i * 1.7) * 2;
      pillar(g, x, y, base, 5, c, .55 + .2 * Math.sin(t * 2 + i)); glow(g, x, y, 34, c, .6); gem(g, k, x, y, wide ? 22 : 18, t + i * .4);
    });
    g.drawImage(ridge(S, 'near', { y: H * .9, amp: 8, c: '#07070e', top: '#2a2440', seed: 7 }), 0, 0);
    box(g, 0, base - 1, W, H, '#05050a');
    const all = DAY.players.map(p => p[0]), sp = wide ? 24 : 23, n = all.length;
    for (let i = 0; i < n; i++) { const px = fx + (i - (n - 1) / 2) * sp; if (px > -10 && px < W + 10) put(g, all[i], px, base + (i % 3) * 3 - 2, { view: 'back', dark: .7, rim: '#b8b0ff', lx: px < gx ? 1 : -1 }); }
  },
  trip(g, S, t) {
    const { W, H, fx, gy, b } = S, rim = '#b8c8ff';
    if (b < 2.6) { // spawn at night
      grad(g, W, H, [[0, '#03050c'], [.6, '#0c1428'], [1, '#18223a']]); stars(g, W, gy * .8, t, 90);
      g.drawImage(ridge(S, 'n', { y: gy - 16, amp: 14, c: '#0a1020', top: '#dfe8f6', seed: 41 }), 0, 0);
      g.drawImage(S.keep('snow', k => { for (let x = -8; x < W + 8; x += 8) { const y = gy + Math.round(Math.sin(x * .05 + 2) * 1.4) * 2; box(k, x, y, 8, H, '#0c111c'); box(k, x, y, 8, 2, '#dfe8f6'); } }), 0, 0);
      const bx = fx - 70, beam = clamp((b - 1.6) * 3);
      if (beam > 0) { // the beacon
        g.save(); g.globalCompositeOperation = 'lighter'; const f = g.createLinearGradient(bx - 4, 0, bx + 4, 0); f.addColorStop(0, 'rgba(180,230,255,0)'); f.addColorStop(.5, `rgba(200,240,255,${(.8 * beam).toFixed(2)})`); f.addColorStop(1, 'rgba(180,230,255,0)'); g.fillStyle = f; g.fillRect(bx - 4, 0, 8, gy - 8); g.restore();
        for (let r = 0; r < 3; r++) box(g, bx - 4 - r * 6, gy - 8 + r * 3, 9 + r * 12, 3, r ? '#5ad8e0' : '#8ff6ff'); glow(g, bx, gy - 10, 26, '#8ff6ff', .6 * beam);
      }
      put(g, 'ItsSt4rdust', fx - 34, gy + 1, { a1: b < .4 ? -60 + Math.round(Math.sin(t * 6)) * 12 : -14, a2: 8, dark: .5, rim });
      const gf = 1 - clamp((b - 1.5) * 4);
      if (gf > 0) {
        put(g, 'GoofyIsHere_', fx + 30, gy + 1, { flip: 1, a1: -14, a2: 8, dark: .5, rim, lx: -1, alpha: gf });
        tag(g, fx + 30, gy - 54 + Math.sin(t * 2) * 2, 'diamond', 'bounty', clamp(b * 4) * gf, '#8ff0ff');
        if (b > .8) { g.save(); g.globalAlpha = clamp((b - .8) * 4) * gf; g.strokeStyle = '#ff5a52'; g.lineWidth = 2; g.beginPath(); g.moveTo(fx + 6, gy - 54); g.lineTo(fx + 54, gy - 54); g.stroke(); g.restore(); }
        say(g, fx + 30, gy - 72, 'bruh', clamp((b - .2) * 4) * (1 - clamp((b - .8) * 4)), '#ff9ad2');
      }
      return;
    }
    // a lava cave, and somebody hunting
    g.drawImage(S.keep('cave', (k, w, h) => { for (let y = 0; y < h; y += 8) for (let x = 0; x < w; x += 8) { const v = .3 + rnd(x + y * 7.1, 9) * .35; box(k, x, y, 8, 8, `rgb(${Math.round(70 * v)},${Math.round(56 * v)},${Math.round(60 * v)})`); } }), 0, 0);
    const lx = fx + 40, lw = S.wide ? 150 : 110;
    glow(g, lx, gy + 4, lw, '#ff6a1a', .45, 1.6);
    for (let x = 0; x < lw; x += 4) { const v = Math.sin(x * .3 + t * 2) * .5 + .5; box(g, lx - lw / 2 + x, gy + 2, 4, H - gy, v > .6 ? '#ffb030' : '#e0601a'); }
    box(g, lx - lw / 2, gy + 2, lw, 1, '#ffe08a');
    for (let i = 0; i < 3; i++) { const hop = Math.abs(Math.sin(t * 2.4 + i * 2)) * 14, x = lx - 30 + i * 30; box(g, x - 5, gy - 8 - hop, 10, 10, '#3a1208'); box(g, x - 5, gy - 5 - hop, 10, 2, '#ff8a1a'); box(g, x - 3, gy - 6 - hop, 2, 1, '#ffe040'); box(g, x + 1, gy - 6 - hop, 2, 1, '#ffe040'); }
    put(g, 'GoofyIsHere_', fx - 50, gy + 1, { a1: -40 + Math.round(Math.sin(t * 5)) * 20, a2: 8, item: 'iron_sword', ia: -30, dark: .4, rim: '#ffa060' });
    say(g, fx - 50, gy - 44, '?', clamp((b - 2.8) * 4) * (1 - clamp((b - 3.3) * 4)), '#ff9ad2');
    if (b > 3.3) say(g, fx, H * .12, 'gn', clamp((b - 3.3) * 4), '#c9a6ff');
  },
  video(g, S, t) {
    const { W, H, fx, gy, b } = S, ax = fx + 4, rim = '#ffb070';
    g.drawImage(S.keep('smithy', (k, w, h) => {
      for (let y = 0; y < h; y += 8) for (let x = 0; x < w; x += 8) { const v = .35 + rnd(x + y * 3.3, 6) * .4; box(k, x, y, 8, 8, `rgb(${Math.round(60 * v)},${Math.round(40 * v)},${Math.round(34 * v)})`); }
      for (let x = -8; x < w + 8; x += 8) { box(k, x, gy, 8, h, '#140c0a'); box(k, x, gy, 8, 1, '#5a3424'); }
    }), 0, 0);
    const rift = clamp((b - 1.6) * 4) * (1 - clamp((b - 2.6) * 4));
    if (rift > 0) { // the end of a rift, and what was in it
      g.save(); g.globalAlpha = rift; box(g, 0, 0, W, H, 'rgba(20,6,30,.85)'); g.restore();
      glow(g, ax, gy - 40, 90, '#b04aff', .5 * rift);
      put(g, 'Sovereign', ax + 30, gy + 1, { flip: 1, rot: clamp((b - 1.9) * 3) * 1.5, dark: .2, lx: -1, alpha: rift * (1 - clamp((b - 2.3) * 4)) });
      put(g, 'LuckyFirstGold', ax - 30, gy + 1, { a1: -120, a2: 8, item: 'starsteel_sword', ia: -40, dark: .4, rim: '#d8a0ff', alpha: rift });
      [['diamond', '27'], ['netherite_scrap', '3'], ['golden_apple', '24']].forEach(([k, n], i) => tag(g, ax - 40 + i * 40, Math.round(H * .12), k, n, rift * clamp((b - 2.1) * 4)));
      return;
    }
    const q = (t * .9) % 1, hit = q < .12 ? 1 - q / .12 : 0, late = b > 2.6;
    glow(g, ax, gy - 30, 120, '#ff7a1a', .35 + .3 * hit, 1.3);
    anvil(g, ax, gy + 1, 2, .7 + .3 * hit);
    const swing = q < .12 ? -40 : q < .6 ? -40 - (q - .12) * 250 : -160, smith = late ? 'GoofyIsHere_' : 'Excavity';
    if (b < .9) {
      put(g, 'Excavity', ax - 34, gy + 1, { a1: -60 + Math.round(Math.sin(t * 6)) * 14, a2: 8, dark: .45, rim });
      put(g, 'LuckyFirstGold', ax + 34, gy + 1, { flip: 1, a1: -14, a2: 8, dark: .45, rim, lx: -1 });
      say(g, ax - 34, gy - 44, 'o/', clamp(b * 4), '#9fb2cc'); say(g, ax + 34, gy - 44, 'Hiiii', clamp((b - .3) * 4), '#ffe08a');
      return;
    }
    put(g, smith, ax - 34, gy + 1, { a1: swing, a2: 8, item: 'diamond_pickaxe', ia: 0, dark: .45, rim });
    if (late) put(g, 'LuckyFirstGold', ax + 34, gy + 1, { flip: 1, a1: -14, a2: 8, dark: .45, rim, lx: -1 });
    strike(g, ax, gy - 30, q * 1.3);
    const n = late ? Math.min(3, Math.floor((b - 2.6) * 4)) : Math.min(3, 1 + Math.floor((b - 1) * 4));
    tag(g, ax, Math.round(H * .1) + 6, 'anvil', `${smith} ×${Math.max(1, n)}`, 1, '#ffd04a');
    if (late) tag(g, ax, Math.round(H * .1) + 26, 'anvil', 'LuckyFirstGold ×1', clamp((b - 2.9) * 4), '#ffe08a');
    sparksUp(g, W, H, t, 22, ['#ff7a1a', '#ffb04a'], { v: .9 });
  },
  mystic(g, S, t) {
    const { W, H, fx, gy, b } = S, mx = fx - 6, rim = '#ffe0c0';
    grad(g, W, H, [[0, '#3a6ab0'], [.6, '#8ab8e0'], [gy / H, '#cfe2f0'], [1, '#cfe2f0']]);
    drift(g, clouds(S, 'day', { n: 8, seed: 9, y: H * .08, h: H * .25, c: 'rgba(255,255,255,.7)', top: 'rgba(255,255,255,.95)' }), W, t * 2);
    g.drawImage(ridge(S, 'mid', { y: gy - 8, amp: 8, c: '#3f6e44', top: '#6ea860', seed: 12 }), 0, 0);
    g.drawImage(S.keep('dirt', k => { for (let x = -8; x < W + 8; x += 8) { const y = gy + Math.round(Math.sin(x * .04 + 3) * 1.4) * 2; box(k, x, y, 8, H, '#5a3e28'); box(k, x, y, 8, 3, '#5fa040'); } }), 0, 0);
    if (b > 3.6) { const n = clamp((b - 3.6) * 3); box(g, 0, 0, W, H, `rgba(4,6,16,${(.72 * n).toFixed(2)})`); g.save(); g.globalAlpha = n; stars(g, W, gy * .6, t, 60); g.restore(); }
    const deaths = b < 1 ? 0 : b < 2 ? 1 : b < 3 ? 2 : b < 4 ? 3 : 4, flash = [1, 2, 3, 4].some(k => b > k - .05 && b < k + .25);
    put(g, 'MMysticat', mx, gy + 1, { a1: b < .5 ? -150 + Math.round(Math.sin(t * 6)) * 20 : -14, a2: 8, dark: .3, rim: flash ? '#ff3a3a' : rim });
    say(g, mx, gy - 44, 'hello?', clamp(b * 5) * (1 - clamp((b - .6) * 4)), '#e87ae8');
    for (let i = 0; i < deaths; i++) { const x = mx - 22 + i * 12, y = Math.round(H * .1); box(g, x, y, 9, 9, '#e8e4d8'); box(g, x + 2, y + 3, 2, 2, '#1a1a1a'); box(g, x + 5, y + 3, 2, 2, '#1a1a1a'); box(g, x + 2, y + 9, 5, 2, '#c8c4b8'); }
    const sk = Math.max(clamp((b - .6) * 4) * (1 - clamp((b - 1.6) * 4)), clamp((b - 2.6) * 4) * (1 - clamp((b - 3.6) * 4)));
    if (sk > 0) skeleton(g, mx + 70, gy + 1, sk);
    const sp = clamp((b - 1.6) * 4) * (1 - clamp((b - 2.6) * 4));
    if (sp > 0) { const x = mx + 40; g.save(); g.globalAlpha = sp; box(g, x - 8, gy - 6, 16, 5, '#0c3a40'); box(g, x - 6, gy - 7, 4, 3, '#0e4a50'); for (let i = 0; i < 4; i++) { box(g, x - 12 + i * 2, gy - 3 + (i % 2), 3, 1, '#0a2a2e'); box(g, x + 9 - i * 2, gy - 3 + (i % 2), 3, 1, '#0a2a2e'); } box(g, x - 5, gy - 5, 1, 1, '#ff2a2a'); box(g, x - 3, gy - 5, 1, 1, '#ff2a2a'); g.restore();
      for (let i = 0; i < 6; i++) { const q = (t * .9 + i / 6) % 1; say(g, mx + (i % 2 ? 26 : -26), gy - 40 - q * 40, '/back', sp * Math.sin(q * Math.PI) * .9, '#e87ae8'); } }
    const kb = clamp((b - 2.8) * 4) * (1 - clamp((b - 3.7) * 4));
    if (kb > 0) { put(g, 'keibongo', mx - 50, gy + 1, { a1: -40, a2: 8, dark: .3, rim, alpha: kb }); say(g, mx - 50, gy - 44, '?', kb, '#5fe08d'); }
    if (b > 3.6) { const st = clamp((b - 3.6) * 4); g.save(); g.globalAlpha = st; for (let i = 0; i < 3; i++) { const x = mx + 30 + i * 14, h = 18 - i * 5; for (let r = 0; r < h; r += 3) box(g, x - (h - r) / 6, gy - h + r, (h - r) / 3 + 2, 3, r % 6 ? '#8a6a56' : '#a8866e'); } g.restore(); }
    if (b > 4.2) say(g, mx, gy - 44, 'goodnight yall', clamp((b - 4.2) * 4), '#e87ae8');
  },
  spire(g, S, t) {
    const { W, H, fx, gy, b } = S, rim = '#b8d8ff';
    if (b < 4.5) { // the Tempest Spire
      grad(g, W, H, [[0, '#06081a'], [.6, '#141e3a'], [1, '#22304e']]);
      const fl = (t * .6) % 1 < .04 ? 1 : 0;
      if (fl) box(g, 0, 0, W, H, 'rgba(200,220,255,.25)');
      drift(g, clouds(S, 'storm', { n: 10, seed: 3, y: H * .04, h: H * .2, c: 'rgba(40,50,80,.9)', top: 'rgba(120,140,190,.9)' }), W, t * 6);
      const tx = fx + (S.wide ? 70 : 60);
      g.drawImage(S.keep('tower', k => { box(k, tx - 12, gy - 120, 24, 120, '#1a2034'); box(k, tx - 12, gy - 120, 1, 120, '#4a5a80'); for (let y = gy - 116; y < gy; y += 10) box(k, tx - 3, y, 6, 4, '#0c1020'); box(k, tx - 16, gy - 126, 32, 6, '#2a3250'); }), 0, 0);
      if (b < .9) { // spawn fills up
        g.drawImage(ridge(S, 'g', { y: gy, amp: 2, c: '#0e1424', top: '#3a5a4a', seed: 2 }), 0, 0);
        ['DaveTheGex', 'MMysticat', 'GoofyIsHere_', 'LuckyFirstGold', 'TofuuqMC'].forEach((n, i) => put(g, n, fx - 80 + i * 26, gy + 1, { view: 'front', dark: .5, rim, alpha: clamp(b * 6 - i * .6), size: .85 }));
        return;
      }
      g.drawImage(ridge(S, 'g', { y: gy, amp: 2, c: '#0e1424', top: '#3a5a4a', seed: 2 }), 0, 0);
      pillar(g, tx, 0, gy - 126, 6, '#7fb8ff', .5 * clamp((b - .9) * 4));
      const kael = clamp((b - 1.8) * 4) * (1 - clamp((b - 3.5) * 6)), hitting = b > 2.8 && b < 3.5;
      put(g, 'nantag', fx - 40, gy + 1, { a1: hitting ? -120 + Math.round(Math.sin(t * 9)) * 30 : -40, a2: 8, item: 'alba', ia: -30, dark: .45, rim });
      put(g, 'keibongo', fx - 64, gy + 1, { a1: hitting ? -100 : -40, a2: 8, item: 'tramonto', ia: -30, dark: .45, rim });
      if (b < 1.8) for (let i = 0; i < 4; i++) { const dead = b > 1 + i * .2; if (!dead) put(g, 'Storm', fx + 10 + i * 18, gy + 1, { flip: 1, a1: -50, dark: .25, lx: -1, size: .8 }); }
      if (kael > 0) { put(g, 'Kaelos', fx + 20, gy + 1, { flip: 1, a1: -150 + Math.round(Math.sin(t * 7)) * 20, dark: .2, lx: -1, alpha: kael, size: 1.2 }); if (fl) box(g, fx + 30, 0, 2, gy - 60, '#e0f0ff'); }
      if (b > 2.9 && b < 3.4) { burst(g, fx - 64, gy - 30, clamp((b - 2.9) * 3)); burst(g, fx - 40, gy - 30, clamp((b - 3) * 3)); }
      if (b > 3.5) { const q = clamp((b - 3.6) * 2), x = fx + 10 - q * 74, y = gy - 70 + Math.sin(q * Math.PI) * -20; glow(g, x, y, 30, '#7fb8ff', .7); gem(g, 'tempest', x, y, 18, t); }
      return;
    }
    if (b < 6.5) { // a line nobody wrote
      grad(g, W, H, [[0, '#04060e'], [.6, '#0e1830'], [1, '#1a2640']]); stars(g, W, gy * .8, t, 90);
      g.drawImage(ridge(S, 'n', { y: gy - 16, amp: 14, c: '#0a1020', top: '#24344e', seed: 19 }), 0, 0);
      g.drawImage(S.keep('grass', k => { for (let x = -8; x < W + 8; x += 8) { const y = gy + Math.round(Math.sin(x * .05 + 1) * 1.4) * 2; box(k, x, y, 8, H, '#0a0e16'); box(k, x, y, 8, 2, '#2a4a3a'); } }), 0, 0);
      const wx = fx + 50; box(g, wx - 12, gy - 12, 24, 12, '#4a4a52'); box(g, wx - 9, gy - 12, 18, 3, '#3a2a2a'); box(g, wx - 12, gy - 12, 24, 1, '#7a7a84'); box(g, wx - 13, gy - 30, 2, 18, '#5a3a22'); box(g, wx + 11, gy - 30, 2, 18, '#5a3a22'); box(g, wx - 14, gy - 32, 28, 3, '#6a4a2a');
      glow(g, wx, gy - 10, 26, '#ff3a2a', .3 + .15 * Math.sin(t * 2));
      say(g, fx, Math.round(H * .14), 'The wells taste of iron.', clamp((b - 4.5) * 3) * (1 - clamp((b - 5.4) * 4)), '#ff9a8a');
      [['DaveTheGex', -60], ['Aresbello10', -30], ['GoofyIsHere_', 0]].forEach(([n, dx], i) => put(g, n, fx + dx - 10, gy + 1, { a1: b > 5.5 && i === 1 ? -60 + Math.round(Math.sin(t * 5)) * 14 : -14, a2: 8, dark: .5, rim }));
      if (b > 5.5) say(g, fx - 40, Math.round(H * .14), '- Sun Tzu', clamp((b - 5.5) * 4), '#7db4ff');
      return;
    }
    // the Hollow Between
    hall(g, S, { wall: [40, 26, 60], pillar: '#1a1028', edge: '#5a3a8a', spot: '#a07aff' });
    const sable = clamp((b - 6.8) * 4) * (1 - clamp((b - 7.6) * 4)), won = b > 7.6;
    put(g, 'Shido93', fx - 40, gy + 1, { a1: won ? -150 : -50, a2: 8, item: 'mace', ia: -30, dark: .45, rim: '#c8a8ff' });
    put(g, 'ItsSt4rdust', fx - 14, gy + 1, { a1: sable > .5 ? -120 + Math.round(Math.sin(t * 9)) * 30 : -50, a2: 8, item: 'starsteel_sword', ia: -30, dark: .45, rim: '#c8a8ff' });
    if (sable > 0) put(g, 'Sable', fx + 30, gy + 1, { flip: 1, a1: -60, dark: .2, lx: -1, alpha: sable, size: 1.15 });
    if (won) { const q = clamp((b - 7.7) * 2), x = fx + 10 - q * 24, y = gy - 60 - q * 6; glow(g, x, y, 30, '#8a5aff', .7); gem(g, 'umbral', x, y, 18, t); }
  },
  aura(g, S, t) {
    const { W, H, fx, gy, b } = S, rim = '#fff2c8';
    grad(g, W, H, [[0, '#2a1a40'], [.55, '#6a3a6a'], [gy / H, '#e8a06a'], [1, '#e8a06a']]);
    g.drawImage(ridge(S, 'far', { y: gy - 20, amp: 14, c: '#3a2440', top: '#8a5a7a', seed: 23 }), 0, 0);
    g.drawImage(S.keep('ground', k => { for (let x = -8; x < W + 8; x += 8) { const y = gy + Math.round(Math.sin(x * .05 + 6) * 1.4) * 2; box(k, x, y, 8, H, '#2a1a18'); box(k, x, y, 8, 3, '#5a8a3a'); } }), 0, 0);
    const row = ['LuckyFirstGold', 'Shido93', 'TofuuqMC', 'ItsSt4rdust', 'GoofyIsHere_', 'Aresbello10'], sp = S.wide ? 30 : 26, tf = fx - 6;
    row.forEach((n, i) => {
      const x = tf + (i - 2) * sp, me = n === 'TofuuqMC', shido = n === 'Shido93' && b > 1.8 && b < 3;
      put(g, n, x, gy + 1, { view: 'front', a1: shido ? -170 : me && b < 1 ? -150 + Math.round(Math.sin(t * 8)) * 20 : -14, a2: shido ? 0 : 14, item: shido ? 'mace' : undefined, dark: .4, rim });
      const k = Math.floor(t * 1.1) % row.length;
      if (b > .8 && b < 2.9 && (k === i || shido)) say(g, x, gy - 46 - (i % 2) * 10, shido ? 'mace' : n === 'GoofyIsHere_' ? '[ ]' : 'AURA', 1, COLOR[n]);
    });
    const gx = tf, gyy = gy - 62 + Math.sin(t * 2) * 3;
    glow(g, gx, gyy, 36, '#ffd04a', .6); gem(g, 'supreme', gx, gyy, 18, t);
    if (b > 2.9) { // the full name
      const s = 'Extreme Ultra Mega Hyper Super Duper Omega Absolute Ultimate Transcendent Celestial Divine Primordial Eternal Infinite Omnipotent Legendary Mythic Chromatic Godly Supreme Gem';
      g.save(); g.font = '700 11px monospace'; const w = g.measureText(s).width, x = W - ((t * 40) % (w + W)); g.restore();
      say(g, x + w / 2, Math.round(H * .12), s, clamp((b - 2.9) * 4), '#f1e6cf');
      if (b > 3.3) say(g, fx + sp * 2, gy - 44, 'ts', clamp((b - 3.3) * 4), '#ff9ad2');
    }
  },
  clock(g, S, t) {
    const { W, H, fx, gy, b } = S, rim = '#ffd9a0', cx = fx + 10;
    g.drawImage(S.keep('brass', (k, w, h) => { for (let y = 0; y < h; y += 8) for (let x = 0; x < w; x += 8) { const v = .3 + rnd(x + y * 2.7, 11) * .3; box(k, x, y, 8, 8, `rgb(${Math.round(90 * v)},${Math.round(64 * v)},${Math.round(30 * v)})`); } for (let x = -8; x < w + 8; x += 8) { box(k, x, gy, 8, h, '#1a1208'); box(k, x, gy, 8, 1, '#8a6a2a'); } }), 0, 0);
    for (const [x, y, r, d] of [[cx - 70, gy - 70, 26, 1], [cx + 60, gy - 90, 34, -1], [cx + 10, gy - 120, 18, 1]]) cog(g, x, y, r, t * .5 * d, '#6a4a1a', '#b08a3a');
    if (b < 1.9) { // the call
      for (let i = 0; i < 8; i++) { const q = (t * .4 + i / 8) % 1; say(g, rnd(i, 3) * W, gy - q * gy * .8, '/rift timerift', Math.sin(q * Math.PI) * clamp(b * 3) * .9, i % 2 ? '#f1e6cf' : '#c9a6ff'); }
      return;
    }
    if (b < 2.9) { // six go, and are swallowed
      const q = clamp((b - 2.1) * 2); glow(g, cx, gy - 30, 70, '#c9a6ff', .5 * (1 - q));
      ['keibongo', 'Aresbello10', 'Shido93', 'GoofyIsHere_', 'LuckyFirstGold', 'TofuuqMC'].forEach((n, i) => put(g, n, cx + (i - 2.5) * 22 + Math.sin(i + q * 9) * q * 10, gy + 1 - q * 20, { view: 'front', dark: .5, rim, alpha: 1 - q, rot: q * (i % 2 ? 1 : -1) }));
      if (q > .7) say(g, cx, gy - 40, 'bugs', clamp((q - .7) * 4), '#c9a6ff');
      return;
    }
    const chr = clamp((b - 3.7) * 4), won = b > 4.4, core = clamp((b - 4.7) * 4);
    ['keibongo', 'Aresbello10', 'Shido93', 'ItsSt4rdust'].forEach((n, i) => {
      const star = n === 'ItsSt4rdust';
      put(g, n, cx - 70 + i * 22, gy + 1, { a1: chr > 0 && !won ? -110 + Math.round(Math.sin(t * 8 + i)) * 30 : star && won ? -150 : -40, a2: 8, item: star ? 'starsteel_sword' : undefined, ia: -30, dark: .45, rim, alpha: clamp((b - 2.9) * 4 - i * .3) });
    });
    if (chr > 0 && !won) put(g, 'Chronarch', cx + 40, gy + 1, { flip: 1, a1: -150, dark: .2, lx: -1, alpha: chr, size: 1.25 });
    if (won) { const q = clamp((b - 4.4) * 2), x = cx + 40 - q * 64, y = gy - 70; glow(g, x, y, 28, '#ffd04a', .7); const im = icon('clock'); if (im) g.drawImage(im, x - 8, y - 8, 16, 16); }
    if (core > 0) { const x = cx - 26, y = gy - 64, im = icon('rift_core'); g.save(); g.globalAlpha = Math.max(0, 1 - core * 1.2); if (im) g.drawImage(im, x - 8, y - 8 - core * 10, 16, 16); g.restore(); if (core > .6) say(g, x, y, '?', 1, '#ff5a52'); }
  },
  sanctum(g, S, t) {
    const { W, H, fx, gy, b } = S, sky = b > 1.9;
    if (!sky) { // the Frozen Cathedral
      hall(g, S, { wall: [120, 150, 180], pillar: '#9ab8d8', edge: '#e8f6ff', spot: '#9ff0ff' });
      snow(g, W, H, t, 60);
      const is = clamp((b - .6) * 4) * (1 - clamp((b - 1.2) * 6));
      put(g, 'keibongo', fx - 50, gy + 1, { a1: is > 0 ? -120 + Math.round(Math.sin(t * 9)) * 30 : -40, a2: 8, item: 'tramonto', ia: -30, dark: .35, rim: '#e8f6ff' });
      put(g, 'nantag', fx - 24, gy + 1, { a1: is > 0 ? -100 : -40, a2: 8, item: 'alba', ia: -30, dark: .35, rim: '#e8f6ff' });
      if (b < .6) for (let i = 0; i < 4; i++) if (b < .1 + i * .12) put(g, 'Frost', fx + 10 + i * 18, gy + 1, { flip: 1, a1: -50, dark: .25, lx: -1, size: .8 });
      if (is > 0) put(g, 'Isolde', fx + 26, gy + 1, { flip: 1, a1: -150, dark: .2, lx: -1, alpha: is, size: 1.2 });
      if (b > .8 && b < 1.1) burst(g, fx - 50, gy - 30, clamp((b - .8) * 3));
      if (b > 1.2) { // the swap
        const q = clamp((b - 1.3) * 2), y = gy - 64;
        glow(g, fx - 37, y, 30, '#9ff0ff', .5);
        gem(g, 'rime', fx - 24 - q * 26, y + Math.sin(q * Math.PI) * -12, 16, t); gem(g, 'tempest', fx - 50 + q * 26, y - Math.sin(q * Math.PI) * -12, 16, t);
      }
      return;
    }
    // the Sky Sanctum
    grad(g, W, H, [[0, '#4a7ac8'], [.6, '#a8d0f0'], [1, '#fff2c8']]);
    drift(g, clouds(S, 'sky', { n: 12, seed: 31, y: H * .1, h: H * .7, c: 'rgba(255,255,255,.75)', top: 'rgba(255,250,220,1)' }), W, t * 4);
    g.drawImage(S.keep('deck', k => { for (let x = -8; x < W + 8; x += 8) { box(k, x, gy, 8, 10, '#e8d8a8'); box(k, x, gy, 8, 1, '#fff8e0'); box(k, x, gy + 10, 8, 3, '#b8a070'); } }), 0, 0);
    const au = clamp((b - 2.6) * 4) * (1 - clamp((b - 3.3) * 6)), won = b > 3.3;
    put(g, 'nantag', fx - 40, gy + 1, { a1: b < 2.6 ? -120 + Math.round(Math.sin(t * 9)) * 30 : -40, a2: 8, item: 'alba', ia: -30, dark: .2, rim: '#fff2c8' });
    put(g, 'keibongo', fx - 64, gy + 1, { a1: au > 0 ? -120 + Math.round(Math.sin(t * 9)) * 30 : -40, a2: 8, item: 'starsteel_sword', ia: -30, dark: .2, rim: '#fff2c8' });
    if (b < 2.6) for (let i = 0; i < 4; i++) if (b < 2 + i * .15) put(g, 'Sky', fx + 10 + i * 18, gy + 1, { flip: 1, a1: -50, dark: .2, lx: -1, size: .8 });
    if (au > 0) put(g, 'Auriel', fx + 24, gy + 1, { flip: 1, a1: -150, a2: 150, dark: .15, lx: -1, alpha: au, size: 1.2 });
    if (b > 2 && b < 3.1) { const a = clamp((b - 2) * 4) * (1 - clamp((b - 2.9) * 5)); say(g, S.wide ? W * .12 : 30, Math.round(H * .12), 'where is da lumen gem', a, '#f1e6cf'); }
    if (won) { const q = clamp((b - 3.4) * 2), x = fx + 10 - q * 50, y = gy - 64; glow(g, x, y, 34, '#ffe27a', .8); gem(g, 'lumen', x, y, 18, t); }
  },
  poor(g, S, t) {
    const { W, H, fx, gy, b } = S, rim = '#ffd9a0', ax = fx - 6;
    grad(g, W, H, [[0, '#04060e'], [.6, '#0e1830'], [1, '#1a2640']]); stars(g, W, gy * .8, t, 90);
    g.drawImage(ridge(S, 'n', { y: gy - 16, amp: 14, c: '#0a1020', top: '#dfe8f6', seed: 29 }), 0, 0);
    g.drawImage(S.keep('snow', k => { for (let x = -8; x < W + 8; x += 8) { const y = gy + Math.round(Math.sin(x * .045 + 5) * 1.4) * 2; box(k, x, y, 8, H, '#0c111c'); box(k, x, y, 8, 2, '#dfe8f6'); } }), 0, 0);
    const others = 1 - clamp((b - 1.6) * 4), sh = b > 2.9;
    [['keibongo', -70], ['TofuuqMC', 64]].forEach(([n, dx]) => { if (others > 0) { put(g, n, ax + dx, gy + 1, { flip: dx > 0 ? 1 : 0, a1: -14, a2: 8, dark: .5, rim, lx: dx > 0 ? -1 : 1, alpha: others }); tag(g, ax + dx, gy - 54, 'diamond', 'bounty', others * clamp(b * 4), '#8ff0ff'); } });
    if (others > 0 || sh) {
      const a = sh ? 1 : others, x = ax + 34;
      put(g, 'Shido93', x, gy + 1, { flip: 1, a1: sh ? -150 + Math.round(Math.sin(t * 8)) * 20 : -14, a2: sh ? 150 : 8, dark: .5, rim, lx: -1, alpha: a });
      tag(g, x, gy - 54 - (sh ? Math.abs(Math.sin(t * 3)) * 4 : 0), 'diamond', sh ? 'WTF' : 'bounty', a * clamp(b * 4), sh ? '#ff5a52' : '#8ff0ff');
    }
    const wall = b > 2.9, fade = clamp((b - 3.1) * 3);
    if (!wall) {
      put(g, 'Aresbello10', ax - 20, gy + 1, { a1: b > .9 && b < 1.6 ? -60 + Math.round(Math.sin(t * 6)) * 14 : -14, a2: 8, lean: b > 1.9 ? 8 : 0, dark: .5, rim });
      say(g, ax - 20, gy - 44, 'kill eachother', clamp((b - .9) * 4) * (1 - clamp((b - 1.6) * 4)), '#7db4ff');
      say(g, ax - 20, gy - 44, b < 2.4 ? 'poor' : 'and friendless', clamp((b - 1.9) * 4), '#7db4ff');
    } else {
      g.drawImage(S.keep('rock', k => { for (let r = 0; r < 6; r++) for (let c = 0; c < 4; c++) { const v = 70 + rnd(r * 4 + c, 5) * 40; box(k, ax - 36 + c * 8, gy - 48 + r * 8, 8, 8, `rgb(${v},${v},${v + 6})`); } }), 0, 0);
      put(g, 'Aresbello10', ax - 20, gy + 1, { a1: -150 + Math.round(Math.sin(t * 10)) * 20, a2: 8, dark: .5, rim: '#ff3a3a', alpha: .55 * (1 - fade) });
    }
  },
  helmet(g, S, t) {
    const { W, H, fx, gy, b } = S, rim = '#ffd9a0', cx = fx;
    grad(g, W, H, [[0, '#04060e'], [.6, '#101430'], [1, '#22203a']]); stars(g, W, gy * .8, t, 90);
    g.drawImage(ridge(S, 'n', { y: gy - 16, amp: 12, c: '#0a0c1a', top: '#dfe8f6', seed: 37 }), 0, 0);
    g.drawImage(S.keep('snow', k => { for (let x = -8; x < W + 8; x += 8) { const y = gy + Math.round(Math.sin(x * .045 + 7) * 1.4) * 2; box(k, x, y, 8, H, '#0c111c'); box(k, x, y, 8, 2, '#dfe8f6'); } }), 0, 0);
    const hl = clamp((b - .8) * 4);
    if (b < 3.9) { // the helmet, and the dare
      put(g, 'Shido93', cx - 10, gy + 1, { a1: b > 1.9 && b < 3 ? -150 + Math.round(Math.sin(t * 6)) * 20 : -14, a2: 8, item: 'mace', ia: -20, dark: .45, rim });
      put(g, 'ItsSt4rdust', cx - 36, gy + 1, { a1: -14, a2: 8, dark: .45, rim: hl > 0 ? '#c8a0ff' : rim });
      if (hl > 0) { const y = gy - 66 + Math.sin(t * 2) * 2; glow(g, cx - 36, y, 30, '#b04aff', .6 * hl); const im = icon('riftborn_helmet'); if (im) { g.save(); g.globalAlpha = hl; g.drawImage(im, cx - 44, y - 8, 16, 16); g.restore(); } }
      say(g, cx - 10, gy - 44, 'come and get it', clamp((b - 1.9) * 4) * (1 - clamp((b - 2.7) * 4)), '#ff5a52');
      const come = clamp((b - 2.2) * 3);
      if (come > 0) [['nantag', 40], ['keibongo', 62], ['Excavity', 84]].forEach(([n, dx], i) => put(g, n, cx + dx + (1 - come) * 60, gy + 1, { flip: 1, a1: -14, a2: 8, dark: .45, rim, lx: -1, alpha: come }));
      return;
    }
    // the fights
    const one = b < 4.9, kx = cx + 20;
    if (one) { // keibongo against ItsSt4rdust
      const f = clamp((b - 4.3) * 3);
      put(g, 'keibongo', kx, gy + 1, { flip: 1, a1: -110 + Math.round(Math.sin(t * 9)) * 30, a2: 8, item: 'tramonto', ia: -30, dark: .45, rim, lx: -1 });
      if (f < 1) put(g, 'ItsSt4rdust', kx - 30, gy + 1, { a1: -110 + Math.round(Math.sin(t * 9 + 1)) * 30, a2: 8, item: 'starsteel_sword', ia: -30, dark: .45, rim: f > 0 ? '#ff3a3a' : rim, rot: f * 1.5, alpha: 1 - f });
      if (f > .5) tag(g, kx, gy - 54, 'diamond', 'bounty', clamp((f - .5) * 2), '#5fe08d');
      return;
    }
    // three against two, then the second round, then ggs
    const r2 = b > 6.9, ggs = b > 7.9, sDead = b > 6.2, xDead = b > 7.4;
    if (ggs) {
      ['nantag', 'keibongo', 'Excavity', 'ItsSt4rdust', 'Shido93', 'TofuuqMC'].forEach((n, i) => put(g, n, cx + (i - 2.5) * 24, gy + 1, { view: 'front', a1: -150 + Math.round(Math.sin(t * 5 + i)) * 20, a2: 14, dark: .4, rim }));
      say(g, cx, gy - 50, 'ggs', 1, '#5fe08d');
      return;
    }
    const sx = cx - 50, nx = cx - 22;
    put(g, 'nantag', nx, gy + 1, { flip: 1, a1: -110 + Math.round(Math.sin(t * 9)) * 30, a2: 8, item: 'alba', ia: -30, dark: .45, rim, lx: -1 });
    if (!sDead) {
      const pops = b < 5.6 ? 0 : b < 6.2 ? Math.min(4, 3 + Math.floor((b - 5.9) * 4)) : 4;
      put(g, 'Shido93', sx, gy + 1, { a1: -120 + Math.round(Math.sin(t * 9 + 2)) * 30, a2: 8, item: 'mace', ia: -30, dark: .45, rim });
      for (let i = 0; i < 4; i++) { const im = icon('totem_of_undying'); if (im) { g.save(); g.globalAlpha = i < pops ? .2 : 1; g.drawImage(im, sx - 22 + i * 11, Math.round(H * .1), 10, 10); g.restore(); } }
      if (b > 5.4 && b < 5.6) burst(g, sx, gy - 30, clamp((b - 5.4) * 5));
      if (b > 5.95 && b < 6.2) burst(g, sx, gy - 30, clamp((b - 5.95) * 4));
      if (b > 5.6) put(g, 'keibongo', sx - 26, gy + 1, { a1: -110 + Math.round(Math.sin(t * 9 + 3)) * 30, a2: 8, item: 'tramonto', ia: -30, dark: .45, rim, alpha: clamp((b - 5.6) * 4) });
    } else if (b < 6.9) {
      const q = clamp((b - 6.2) * 2); box(g, sx - 10, gy, 20, H - gy, '#04060c');
      put(g, 'Shido93', sx, gy + 1 + q * 30, { dark: .6, rim: '#ff3a3a', alpha: 1 - q });
      tag(g, nx, gy - 54, 'diamond', 'bounty', clamp((b - 6.4) * 4), '#ff9a4a');
    }
    const ex = cx + 34;
    if (!r2) { // ItsSt4rdust against keibongo and Excavity, then Excavity alone
      put(g, 'ItsSt4rdust', ex, gy + 1, { a1: -110 + Math.round(Math.sin(t * 9 + 4)) * 30, a2: 8, item: 'starsteel_sword', ia: -30, dark: .45, rim });
      put(g, 'Excavity', ex + 28, gy + 1, { flip: 1, a1: -90, a2: 8, dark: .45, rim, lx: -1 });
      if (b < 5.6) put(g, 'keibongo', ex + 52, gy + 1, { flip: 1, a1: -110 + Math.round(Math.sin(t * 9 + 5)) * 30, a2: 8, item: 'tramonto', ia: -30, dark: .45, rim, lx: -1 });
      return;
    }
    const f = clamp((b - 7.2) * 3);
    if (!xDead) put(g, 'ItsSt4rdust', ex, gy + 1, { a1: -110 + Math.round(Math.sin(t * 9 + 4)) * 30, a2: 8, item: 'starsteel_sword', ia: -30, dark: .45, rim: f > 0 ? '#ff3a3a' : rim });
    put(g, 'keibongo', ex - 26, gy + 1, { a1: -110 + Math.round(Math.sin(t * 9 + 5)) * 30, a2: 8, item: 'tramonto', ia: -30, dark: .45, rim });
    put(g, 'Excavity', ex + 40, gy + 1, { flip: 1, a1: -90, a2: 8, dark: .45, rim, lx: -1 });
    if (b > 6.9 && b < 7.15) { const q = clamp((b - 6.9) * 4), mx = ex + 34 - q * 30; box(g, mx - 8, gy - 9, 16, 7, '#5a5a64'); box(g, mx - 8, gy - 9, 16, 1, '#9a9aa4'); box(g, mx - 6, gy - 15, 12, 6, '#d8342c'); box(g, mx - 6, gy - 13, 12, 2, '#f2f2ee'); box(g, mx - 6, gy - 2, 3, 3, '#2a2a30'); box(g, mx + 3, gy - 2, 3, 3, '#2a2a30'); }
    if (b > 7.1 && b < 7.6) { const q = clamp((b - 7.1) * 3); glow(g, ex, gy - 26, 40 * q + 6, '#ffb040', .8 * (1 - q)); for (let i = 0; i < 16; i++) { const a = rnd(i) * TAU; box(g, ex + Math.cos(a) * q * 30, gy - 26 + Math.sin(a) * q * 30, 2, 2, i % 2 ? '#ff5a52' : '#ffe08a'); } }
  },
  cover6(g, S, t) {
    const { W, H, wide, fx } = S, gy = Math.round(H * .8), px = fx + (wide ? 10 : 0);
    grad(g, W, H, [[0, '#050309'], [.55, '#140a14'], [.85, '#2a1018'], [1, '#3a1418']]);
    stars(g, W, H * .6, t);
    const q = (t * .2) % 1;
    if (q < .25) { const x = W * .1 + q * W * 2.4, y = H * .06 + q * H * .9; for (let i = 0; i < 16; i++) box(g, x - i * 3, y - i * 1.5, 2, 2, rgba('#ffd0a0', ((1 - i / 16) * (1 - q / .25)).toFixed(2))); }
    g.drawImage(ridge(S, 'far', { y: H * .72, amp: 22, c: '#120a12', top: '#3a2030', seed: 21 }), 0, 0);
    redPortal(g, px, gy, t, wide ? 12 : 10);
    g.drawImage(ridge(S, 'near', { y: gy, amp: 3, c: '#07050a', top: '#4a2430', seed: 5 }), 0, 0);
    sparksUp(g, W, H, t, 30, ['#ff4a4a', '#ff9a6a']);
  },
  redrift(g, S, t) {
    const { W, H, fx, gy, b } = S, rim = '#ff9a8a';
    if (b >= 1.6 && b < 3.6) { // inside: the Crimson Sovereign in a wall, and the chests
      g.drawImage(S.keep('rin', (k, w, h) => { for (let y = 0; y < h; y += 8) for (let x = 0; x < w; x += 8) { const v = .3 + rnd(x + y * 4.3, 5) * .4; box(k, x, y, 8, 8, `rgb(${Math.round(80 * v)},${Math.round(20 * v)},${Math.round(30 * v)})`); } for (let x = -8; x < w + 8; x += 8) { box(k, x, S.gy, 8, h, '#1a0608'); box(k, x, S.gy, 8, 1, '#7a2a2a'); } }), 0, 0);
      glow(g, fx, gy - 40, 100, '#ff2a3a', .35);
      const wx = fx + 34, sink = clamp((b - 1.8) * 2), gone = clamp((b - 2.5) * 4);
      put(g, 'Crimson', wx, gy + 1, { flip: 1, a1: -150 + Math.round(Math.sin(t * 8)) * 20 * (1 - sink), dark: .2, lx: -1, size: 1.2, alpha: 1 - gone });
      for (let r = 0; r < 7; r++) for (let c = 0; c < 3; c++) if (c * .34 < sink) box(g, wx - 12 + c * 8, gy - 56 + r * 8, 8, 8, (r + c) % 2 ? '#4a3a3e' : '#5a4a4e');
      put(g, 'Excavity', fx - 40, gy + 1, { a1: b < 2.4 ? -120 + Math.round(Math.sin(t * 9)) * 30 : -30, a2: 8, item: 'diamond_sword', ia: -30, dark: .4, rim });
      const loot = clamp((b - 2.6) * 4);
      if (loot > 0) for (let i = 0; i < 5; i++) { const cx = fx - 70 + i * 24; g.save(); g.globalAlpha = loot; box(g, cx, gy - 10, 14, 10, '#7a4a1c'); box(g, cx, gy - 10, 14, 3, '#a86a2a'); box(g, cx + 6, gy - 7, 2, 3, '#e8c060'); g.restore(); }
      [['diamond', '159'], ['golden_apple', '181'], ['netherite_ingot', '5'], ['nether_star', '2']].forEach(([k, n], i) => tag(g, fx - 54 + i * 36, Math.round(H * .1) + (i % 2) * 20, k, n, clamp((b - 2.6 - i * .1) * 5)));
      return;
    }
    if (b >= 4.5) { // the evening: an ordinary rift, LuckyFirstGold
      g.drawImage(S.keep('rin2', (k, w, h) => { for (let y = 0; y < h; y += 8) for (let x = 0; x < w; x += 8) { const v = .3 + rnd(x + y * 2.9, 7) * .4; box(k, x, y, 8, 8, `rgb(${Math.round(46 * v)},${Math.round(24 * v)},${Math.round(70 * v)})`); } for (let x = -8; x < w + 8; x += 8) { box(k, x, S.gy, 8, h, '#120a1c'); box(k, x, S.gy, 8, 1, '#5a3a8a'); } }), 0, 0);
      glow(g, fx, gy - 40, 90, '#b04aff', .4);
      const fall = clamp((b - 4.8) * 3);
      put(g, 'Sovereign', fx + 30, gy + 1, { flip: 1, rot: fall * 1.5, dark: .2, lx: -1, alpha: 1 - clamp((b - 5.2) * 4) });
      put(g, 'LuckyFirstGold', fx - 30, gy + 1, { a1: fall < 1 ? -120 + Math.round(Math.sin(t * 9)) * 30 : -30, a2: 8, item: 'starsteel_sword', ia: -40, dark: .4, rim: '#d8a0ff' });
      return;
    }
    // outside, at night
    grad(g, W, H, [[0, '#05030a'], [.6, '#160a18'], [1, '#2a1020']]); stars(g, W, gy * .7, t, 80);
    g.drawImage(ridge(S, 'rr', { y: gy - 14, amp: 12, c: '#0e0810', top: '#3a2430', seed: 31 }), 0, 0);
    g.drawImage(ground(S, 'rg', '#3a4a3a', '#0c0a10'), 0, 0);
    if (b < 3.6) {
      const px = fx + 40, open = clamp((b - .6) * 3), pull = clamp((b - 1.1) * 2.5);
      if (open > 0) { g.save(); g.globalAlpha = open; redPortal(g, px, gy, t, 10); g.restore(); }
      put(g, 'Excavity', fx - 40 + pull * 76, gy + 1, { a1: -30 - pull * 80, a2: 8, dark: .5, rim, lean: pull * 18, alpha: 1 - clamp((b - 1.4) * 5) });
      say(g, fx - 40, gy - 44, 'damn', clamp(b * 5) * (1 - clamp((b - .6) * 4)), '#9fb2cc');
      return;
    }
    // alone until morning
    put(g, 'Excavity', fx - 20, gy + 1, { a1: -14, a2: 8, dark: .55, rim: '#b8c8ff' });
    const tq = (b - 3.7) * 2; if (tq > 0 && tq < 1) burst(g, fx - 20, gy - 30, tq);
    say(g, fx, Math.round(H * .14), 'Somewhere below, something turned over in its sleep.', clamp((b - 3.9) * 4), '#ff9a8a');
  },
  carts(g, S, t) {
    const { W, H, fx, gy, b } = S, rim = '#fff0c0';
    grad(g, W, H, [[0, '#4a80c0'], [.6, '#9ac4e8'], [gy / H, '#d8ecf6'], [1, '#d8ecf6']]);
    drift(g, clouds(S, 'day6', { n: 8, seed: 14, y: H * .08, h: H * .25, c: 'rgba(255,255,255,.7)', top: 'rgba(255,255,255,.95)' }), W, t * 2);
    g.drawImage(ridge(S, 'mid', { y: gy - 8, amp: 8, c: '#3f6e44', top: '#6ea860', seed: 4 }), 0, 0);
    g.drawImage(ground(S, 'grass', '#5fa040', '#5a3e28', 2), 0, 0);
    if (b < 1.6) { // gunpowder and magma
      for (let i = 0; i < 2; i++) creeper(g, fx + 40 + i * 26 + Math.sin(t * 1.4 + i) * 4, gy + 1, 1);
      put(g, 'Excavity', fx - 30, gy + 1, { a1: -100 + Math.round(Math.sin(t * 7)) * 30, a2: 8, item: 'diamond_sword', ia: -30, dark: .3, rim });
      tag(g, fx - 30, Math.round(H * .12), 'gunpowder', '+', clamp(b * 4), '#c8c8c8');
      tag(g, fx - 30, Math.round(H * .12) + 20, 'tnt', 'carts: 0', clamp((b - .4) * 4), '#ff8a6a');
      if (b > .9) { const a = clamp((b - .9) * 4); put(g, 'TofuuqMC', fx - 70, gy + 1, { a1: -60 + Math.round(Math.sin(t * 6)) * 30, a2: 8, item: 'diamond_pickaxe', dark: .3, rim, alpha: a }); tag(g, fx - 70, Math.round(H * .12) + 40, 'magma_block', '?', a, '#ffa060'); }
      return;
    }
    if (b < 2.6) { // cats
      put(g, 'MMysticat', fx - 20, gy + 1, { a1: -14, a2: 8, dark: .3, rim });
      put(g, 'TofuuqMC', fx + 24, gy + 1, { flip: 1, a1: -14, a2: 8, dark: .3, rim, lx: -1 });
      const cx = fx + 70 + Math.sin(t) * 6; box(g, cx - 6, gy - 6, 12, 6, '#e8a050'); box(g, cx + 4, gy - 10, 6, 5, '#e8a050'); box(g, cx - 9, gy - 8, 4, 2, '#e8a050'); box(g, cx + 5, gy - 8, 1, 1, '#2a4a1a');
      say(g, fx + 70, gy - 20, '?', clamp((b - 1.9) * 4), '#e87ae8');
      return;
    }
    // a team nobody answers, and a sign
    put(g, 'Aresbello10', fx - 10, gy + 1, { a1: b > 3.4 ? -60 : -14, a2: 8, dark: .3, rim });
    if (b < 3.4) for (let i = 0; i < 3; i++) say(g, fx + 30 + i * 18, gy - 50 - i * 8, '...', clamp((b - 2.8) * 3 - i * .3), '#7db4ff');
    if (b > 3.4) { const a = clamp((b - 3.4) * 3), sx = fx + 30; g.save(); g.globalAlpha = a; box(g, sx - 1, gy - 14, 2, 14, '#6a4a2a'); box(g, sx - 14, gy - 30, 28, 16, '#b8864a'); box(g, sx - 14, gy - 30, 28, 1, '#d8a86a'); for (let r = 0; r < 3; r++) box(g, sx - 10, gy - 26 + r * 4, 20, 1, '#3a2a1a'); g.restore();
      say(g, fx, Math.round(H * .14), 'record this Journal', a, '#7db4ff'); }
  },
  warden(g, S, t) {
    const { W, H, fx, gy, b } = S, rim = '#7af0f0';
    if (b >= 2.8) { // spawn, a present
      grad(g, W, H, [[0, '#2a3a6a'], [.6, '#6a7aa8'], [1, '#a8b4cc']]);
      g.drawImage(ground(S, 'sp', '#8a9a8a', '#3a3a44', 6), 0, 0);
      put(g, 'Aresbello10', fx - 24, gy + 1, { a1: -70, a2: 8, dark: .35, rim: '#fff0d0', alpha: 1 - clamp((b - 3.5) * 3) });
      put(g, 'LuckyFirstGold', fx + 24, gy + 1, { flip: 1, a1: -14, a2: 8, dark: .35, rim: '#fff0d0', lx: -1 });
      const q = clamp((b - 2.9) * 2), x = fx - 10 + q * 24, y = gy - 30 - Math.sin(q * Math.PI) * 18; box(g, x - 3, y - 3, 6, 6, '#e8e8e8'); box(g, x - 3, y - 3, 6, 1, '#ffffff');
      if (b > 3.5) say(g, fx, Math.round(H * .14), 'found my ball', clamp((b - 3.5) * 4), '#7db4ff');
      return;
    }
    // the ancient city, falling water, the creeper
    g.drawImage(S.keep('deep', (k, w, h) => { for (let y = 0; y < h; y += 8) for (let x = 0; x < w; x += 8) { const v = .3 + rnd(x + y * 6.1, 3) * .35; box(k, x, y, 8, 8, `rgb(${Math.round(40 * v)},${Math.round(44 * v)},${Math.round(54 * v)})`); } for (let x = -8; x < w + 8; x += 8) { box(k, x, S.gy, 8, h, '#0c1418'); box(k, x, S.gy, 8, 1, rnd(x, 2) > .6 ? '#1a6a6a' : '#2a3a44'); } for (let i = 0; i < 4; i++) { const x = rnd(i, 8) * w; box(k, x - 8, S.gy - 40, 16, 40, '#1a2228'); box(k, x - 8, S.gy - 40, 16, 1, '#3a4a54'); } }), 0, 0);
    const wx = fx + 6; for (let y = 0; y < gy; y += 4) box(g, wx - 6 + Math.round(Math.sin(y * .3 + t * 12)), y, 12, 4, (y / 4 + Math.floor(t * 8)) % 3 ? '#2a5ad0' : '#4a8af0');
    glow(g, wx, gy - 20, 40, '#4a8af0', .3);
    const boom = b < 1 ? clamp(b * 2) : 1;
    if (boom < 1) { creeper(g, wx + 16, gy - 50, 1 - boom, boom > .6 && (t * 8) % 1 < .5); put(g, 'Aresbello10', wx, gy - 50, { a1: -40, a2: 8, dark: .4, rim, alpha: 1 - boom }); }
    if (b > .45 && b < 1) { const q = clamp((b - .45) * 4); glow(g, wx + 8, gy - 52, 60 * q, '#ffe0a0', 1 - q); }
    say(g, fx - 40, Math.round(H * .14), 'frick', clamp((b - .5) * 4) * (1 - clamp((b - 1) * 4)), '#7db4ff');
    if (b > 1) { // stuff everywhere, and wardens
      for (let i = 0; i < 9; i++) { const x = fx - 90 + rnd(i, 4) * 180, im = ['diamond_sword', 'diamond_pickaxe', 'golden_apple', 'ender_pearl', 'totem_of_undying'][i % 5]; tag(g, x, gy - 6 - Math.abs(Math.sin(t * 2 + i)) * 4, im, '', clamp((b - 1 - i * .05) * 3)); }
      const n = Math.min(6, Math.floor((b - 1.6) * 8)); for (let i = 0; i < n; i++) warden(g, fx - 80 + i * 32, gy + 1, .9, t + i);
    }
  },
  seven(g, S, t) {
    const { W, H, fx, gy, b } = S, mx = fx - 6, rim = '#ffe0c0', k = Math.round(b);
    const night = b > 3.5;
    grad(g, W, H, night ? [[0, '#06081a'], [.6, '#1a2240'], [1, '#2a3050']] : [[0, '#3a6ab0'], [.6, '#8ab8e0'], [gy / H, '#cfe2f0'], [1, '#cfe2f0']]);
    if (night) stars(g, W, gy * .7, t, 70); else drift(g, clouds(S, 'd7', { n: 7, seed: 22, y: H * .08, h: H * .2, c: 'rgba(255,255,255,.7)', top: 'rgba(255,255,255,.95)' }), W, t * 2);
    g.drawImage(ground(S, 'gr7', '#5fa040', '#5a3e28', 9), 0, 0);
    const deaths = [1, 2, 3, 4, 5, 7][Math.min(5, Math.floor(b + .15))];
    skulls(g, mx, Math.round(H * .08), deaths);
    const flash = Math.abs(b - Math.round(b)) < .15 && b > .7;
    put(g, 'MMysticat', mx, gy + 1, { a1: -14, a2: 8, dark: night ? .5 : .3, rim: flash ? '#ff3a3a' : rim });
    if (k === 0) enderman(g, mx + 40, gy + 1, clamp(b * 4 + .3));
    if (k === 1) { web(g, mx, gy - 20, 22); put(g, 'LuckyFirstGold', mx + 44, gy + 1, { flip: 1, a1: -14, a2: 8, dark: .3, rim, lx: -1 }); say(g, mx + 44, gy - 46, 'not me', clamp((b - .9) * 4), '#ffe08a'); }
    if (k === 2) { put(g, 'MikyTiratore', mx + 40, gy + 1, { flip: 1, a1: -60, a2: 8, dark: .3, rim, lx: -1 }); say(g, mx + 40, gy - 46, 'wopsi', clamp((b - 1.9) * 4), '#6ad0a0'); }
    if (k === 3) { zombie(g, mx + 40, gy + 1); tag(g, mx, gy - 56, 'ender_pearl', '-50%', 1, '#e87ae8'); }
    if (k === 4) { creeper(g, mx + 36, gy + 1, 1); const q = (t * .5) % 1; if (q < .5) { const x = W * .9 - q * W * .9, y = H * .05 + q * gy * 1.2; for (let i = 0; i < 12; i++) box(g, x + i * 3, y - i * 2, 3, 3, rgba('#ffb060', (1 - i / 12).toFixed(2))); glow(g, x, y, 14, '#ff8a2a', .8); } }
    if (k >= 5) { const q = (t * .7) % 1, y = gy - 140 + Math.min(1, q * 2) * 140; put(g, 'Shido93', mx + 30, y + 1, { flip: 1, a1: -170, a2: -150, item: 'mace', ia: 20, dark: .3, rim, lx: -1 }); if (q > .5 && q < .62) burst(g, mx + 20, gy - 10, (q - .5) * 8); say(g, mx + 30, Math.round(H * .2), 'come get your loot', clamp((b - 5) * 3), '#ff5a52'); }
  },
  second(g, S, t) {
    const { W, H, fx, gy, b } = S, lx = fx - 10;
    grad(g, W, H, [[0, '#030205'], [.6, '#0e070c'], [1, '#1c0a10']]); stars(g, W, gy * .6, t, 50);
    g.drawImage(ridge(S, 'sr', { y: gy - 10, amp: 10, c: '#0a0508', top: '#2a1018', seed: 41 }), 0, 0);
    g.drawImage(ground(S, 'sg', '#2a2a24', '#0c0a0c', 7), 0, 0);
    const fast = b > .8 && b < 2.6, quiet = b >= 2.6;
    if (b > .7 && b < 1.4) { const q = clamp((b - .7) * 2); glow(g, lx, gy - 30, 30 + 40 * q, '#c0101a', .5 * q); for (let i = 0; i < 14; i++) { const a = i / 14 * TAU + t, r = 14 + q * 18; box(g, lx + Math.cos(a) * r, gy - 30 + Math.sin(a) * r * .6, 2, 2, '#1a0006'); } }
    if (fast) {
      const x = lx + Math.sin(t * 3.1) * W * .32, y = gy - Math.abs(Math.sin(t * 2.3)) * 40;
      for (let k = 6; k >= 1; k--) put(g, 'LuckyFirstGold', x - Math.cos(t * 3.1) * k * 9, y + 1, { a1: -90, a2: 30, lean: 25, dark: .7, rim: '#ff2a3a', alpha: .12 * (7 - k) / 6 });
      put(g, 'LuckyFirstGold', x, y + 1, { a1: -90, a2: 30, lean: 25, dark: .6, rim: '#ff2a3a' });
      glow(g, x, y - 26, 40, '#ff1a2a', .45);
      for (let i = 0; i < 20; i++) box(g, (rnd(i, 3) * W + t * 140 * (1 + rnd(i))) % W, rnd(i, 4) * gy, 6 + rnd(i, 5) * 10, 1, 'rgba(255,40,60,.35)');
    } else put(g, 'LuckyFirstGold', lx, gy + 1, { a1: quiet ? -10 : -14, a2: 8, dark: .65, rim: quiet ? '#6a3a44' : '#a03040' });
    if (quiet) {
      for (let i = 0; i < 3; i++) say(g, lx + 14 + i * 7, gy - 46 - i * 9 - (t * 6 % 9), 'z', clamp((b - 2.7) * 3) * .6, '#8a5a66');
      if (b > 3.5) web(g, lx + 44, gy - 18, 18, clamp((b - 3.5) * 3) * .8);
    }
  },
  caduto(g, S, t) {
    const { W, H, fx, gy, b } = S, mx = fx - 10, rim = '#ffe0c0';
    const water = b >= 1.8 && b < 2.6, lava = b >= 2.6 && b < 2.9;
    grad(g, W, H, water ? [[0, '#0a2a4a'], [1, '#04101e']] : [[0, '#06081a'], [.6, '#1a2240'], [1, '#2a3050']]);
    if (!water) stars(g, W, gy * .7, t, 60);
    g.drawImage(ground(S, 'g8', '#3a5a3a', '#2a1e18', 3), 0, 0);
    if (water) { g.save(); g.globalAlpha = .35; box(g, 0, 0, W, H, '#1a5ad0'); g.restore(); for (let i = 0; i < 8; i++) { const y = (H - ((t * 20 + i * 30) % H)); box(g, (rnd(i, 3) * W) | 0, y | 0, 2, 2, 'rgba(200,230,255,.6)'); } }
    const n = [1, 6, 10, 10][Math.min(3, Math.floor(b + .2))];
    skulls(g, mx, Math.round(H * .08), Math.min(n, 10), 1);
    put(g, 'MikyTiratore', mx, gy + 1, { a1: -14, a2: 8, dark: .4, rim: b % 1 < .2 && b > .5 ? '#ff3a3a' : rim });
    if (b < .8) creeper(g, mx + 36, gy + 1, 1);
    else if (b < 1.8) { zombie(g, mx + 34, gy + 1); zombie(g, mx + 56, gy + 1, .8); if (b > 1.4) { const x = mx - 50; box(g, x - 7, gy - 38, 14, 12, '#c8c0b0'); box(g, x - 9, gy - 26, 18, 16, '#b8b0a0'); box(g, x - 6, gy - 10, 5, 10, '#a8a090'); box(g, x + 1, gy - 10, 5, 10, '#a8a090'); box(g, x - 3, gy - 34, 2, 2, '#c02020'); } }
    else if (water) { zombie(g, mx + 34, gy + 1, 1, '#3a8a8a', '#2a5a6a'); zombie(g, mx + 56, gy + 1, .8, '#3a8a8a', '#2a5a6a'); }
    else if (lava) { for (let x = 0; x < W; x += 4) { const v = Math.sin(x * .3 + t * 2) * .5 + .5; box(g, x, gy + 2, 4, H - gy, v > .6 ? '#ffb030' : '#e0601a'); } glow(g, mx, gy, 80, '#ff6a1a', .4); }
    if (b > 2.8) { say(g, mx, gy - 50, 'guys', clamp((b - 2.8) * 5), '#6ad0a0'); say(g, mx, gy - 64, 'caduto', clamp((b - 2.9) * 5), '#6ad0a0'); }
  },
  back(g, S, t) {
    const { W, H, fx, gy, b } = S, rim = '#ffd8a0';
    grad(g, W, H, [[0, '#1a1438'], [.55, '#6a3a5a'], [gy / H, '#d88a5a'], [1, '#d88a5a']]);
    drift(g, clouds(S, 'dusk', { n: 6, seed: 31, y: H * .1, h: H * .2, c: 'rgba(90,50,80,.8)', top: 'rgba(255,170,120,.8)' }), W, t * 2);
    g.drawImage(ground(S, 'g9', '#6a8a4a', '#3a2a22', 5), 0, 0);
    if (b < 1.6) {
      put(g, 'fragganox', fx - 40, gy + 1, { a1: -40, a2: 8, dark: .35, rim });
      put(g, 'GoofyIsHere_', fx, gy + 1, { flip: 1, a1: -14, a2: 8, dark: .35, rim, lx: -1 });
      say(g, fx, gy - 46, 'homeless', clamp((b - .4) * 4) * (1 - clamp((b - .9) * 4)), '#ff9ad2');
      if (b > .9) { put(g, 'Waffles_and_Dogs', fx + 40, gy + 1, { flip: 1, a1: -60, a2: 8, dark: .35, rim, lx: -1, alpha: clamp((b - .9) * 4) }); say(g, fx + 40, gy - 46, 'gear?', clamp((b - 1.1) * 4), '#e8b46a'); }
      return;
    }
    if (b < 2.6) { // the duel
      web(g, fx - 10, gy - 14, 14, 1 - clamp((b - 2) * 4));
      const sw = Math.round(Math.sin(t * 9)) * 30;
      put(g, 'Shido93', fx - 34, gy + 1, { a1: -120 + sw, a2: 8, item: 'mace', ia: -20, dark: .35, rim });
      put(g, 'fragganox', fx + 24, gy + 1, { flip: 1, a1: -100 - sw, a2: 8, item: 'diamond_sword', ia: -30, dark: .35, rim, lx: -1 });
      const c = Math.floor((b - 1.6) * 8); say(g, fx, Math.round(H * .14), c < 3 ? String(3 - c) : 'GO', clamp((b - 1.6) * 6) * (1 - clamp((b - 2.2) * 4)), '#ff5a52');
      if (b > 2.2) { const q = clamp((b - 2.2) * 2); if (q < 1) burst(g, fx + 24, gy - 30, q); }
      return;
    }
    if (b < 4.6) { // four of them, a screenshot
      ['Waffles_and_Dogs', 'fragganox', 'ItsSt4rdust', 'Shido93'].forEach((n, i) => put(g, n, fx - 54 + i * 36, gy + 1, { view: 'front', dark: .3, rim, a1: i === 0 ? -150 : 0, item: i === 0 && b < 3.5 ? 'netherite_chestplate' : null }));
      if (b < 3.5) ['totem_of_undying', 'netherite_chestplate', 'golden_apple'].forEach((k, i) => tag(g, fx - 40 + i * 40, Math.round(H * .1), k, ['Postmortal', 'Debris', 'Sky'][i], clamp((b - 2.7 - i * .2) * 5), '#ffe08a'));
      else { const f = (t * 1.3) % 1 < .08; if (f) box(g, 0, 0, W, H, 'rgba(255,255,255,.6)'); g.save(); g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 1; g.strokeRect(fx - 80, gy - 70, 160, 78); g.restore(); }
      return;
    }
    // starsteel, and a staring contest
    put(g, 'Waffles_and_Dogs', fx - 22, gy + 1, { a1: -14, a2: 8, dark: .35, rim });
    put(g, 'GoofyIsHere_', fx + 22, gy + 1, { flip: 1, a1: -14, a2: 8, dark: .35, rim, lx: -1 });
    tag(g, fx - 22, Math.round(H * .12), 'starsteel_chestplate', 'grinded', clamp((b - 5.6) * 4), '#9ad8ff');
    if (b > 6) say(g, fx, Math.round(H * .24), 'i alr won', clamp((b - 6.2) * 4), '#ff9ad2');
  },
  flawless(g, S, t) {
    const { W, H, fx, gy, b } = S, ax = fx + 4, rim = '#ffb070';
    if (b >= 1.6) { // the stars, one short
      grad(g, W, H, [[0, '#02030a'], [.7, '#0a1024'], [1, '#141c34']]); stars(g, W, gy, t, 140);
      const hole = clamp((b - 1.7) * 3); g.save(); g.globalAlpha = hole; box(g, fx - 3, Math.round(H * .25) - 3, 6, 6, '#02030a'); g.strokeStyle = 'rgba(255,120,120,.5)'; g.strokeRect(fx - 8, Math.round(H * .25) - 8, 16, 16); g.restore();
      g.drawImage(ridge(S, 'n9', { y: gy, amp: 10, c: '#05060c', top: '#1a2234', seed: 17 }), 0, 0);
      say(g, fx, Math.round(H * .14), 'The stars were one short tonight.', clamp((b - 1.8) * 4), '#ff9a8a');
      return;
    }
    g.drawImage(S.keep('smithy6', (k, w, h) => {
      for (let y = 0; y < h; y += 8) for (let x = 0; x < w; x += 8) { const v = .35 + rnd(x + y * 3.3, 6) * .4; box(k, x, y, 8, 8, `rgb(${Math.round(60 * v)},${Math.round(40 * v)},${Math.round(34 * v)})`); }
      for (let x = -8; x < w + 8; x += 8) { box(k, x, S.gy, 8, h, '#140c0a'); box(k, x, S.gy, 8, 1, '#5a3424'); }
    }), 0, 0);
    if (b < .8) {
      const q = (t * .9) % 1, hit = q < .12 ? 1 - q / .12 : 0;
      glow(g, ax, gy - 30, 120, '#ff7a1a', .35 + .3 * hit, 1.3); anvil(g, ax, gy + 1, 2, .7 + .3 * hit);
      put(g, 'ItsSt4rdust', ax - 34, gy + 1, { a1: q < .12 ? -40 : q < .6 ? -40 - (q - .12) * 250 : -160, a2: 8, item: 'diamond_pickaxe', dark: .45, rim });
      strike(g, ax, gy - 30, q * 1.3);
      tag(g, ax, Math.round(H * .1) + 6, 'anvil', `Flawless ×${Math.min(10, 1 + Math.floor(b * 12))}`, 1, '#ffd04a');
      sparksUp(g, W, H, t, 22, ['#ff7a1a', '#ffb04a'], { v: .9 });
      return;
    }
    // trying things out
    glow(g, fx, gy - 30, 90, '#c9a6ff', .25);
    const sw = Math.round(Math.sin(t * 8)) * 30;
    put(g, 'Excavity', fx - 30, gy + 1, { a1: -110 + sw, a2: 8, item: 'diamond_sword', ia: -30, dark: .45, rim: '#c0d0ff' });
    put(g, 'ItsSt4rdust', fx + 30 + clamp((b - 1.2) * 3) * 60, gy + 1, { flip: 1, a1: -40, a2: 8, dark: .45, rim: '#c0d0ff', lx: -1, lean: clamp((b - 1.2) * 3) * -15 });
    say(g, fx - 30, gy - 46, 'hearts?', clamp((b - .8) * 5) * (1 - clamp((b - 1.1) * 4)), '#9fb2cc');
    say(g, fx + 30, gy - 46, '7', clamp((b - .95) * 5) * (1 - clamp((b - 1.2) * 4)), '#c9a6ff');
  },
};

// ── Running it ───────────────────────────────────────────────────────────────
export function mountJournal(root, { loadSkin, reduceMotion }) {
  seen();
  if (/^#\/journal\/\d/.test(location.hash)) scrollTo(0, 0);
  const chs = [...root.querySelectorAll('.jr-ch')].map(el => ({ el, cv: el.querySelector('canvas'), draw: SCENES[el.dataset.scene], beats: [...el.querySelectorAll('.jr-beat')], clock: el.querySelector('.jr-clock') }));
  const rail = root.querySelector('.jr-rail'), dots = [...rail.children];
  let live = true, last = 0, dirty = true;
  const size = ch => {
    const bg = ch.cv.parentNode, w = bg.clientWidth, h = bg.clientHeight, px = w >= 1800 ? 5 : w >= 1200 ? 4 : w < 700 ? 2.6 : 3, W = Math.ceil(w / px), H = Math.ceil(h / px);
    if (ch.S && ch.S.W === W && ch.S.H === H) return;
    ch.cv.width = W; ch.cv.height = H;
    const wide = w >= 900, kept = {};
    ch.S = { W, H, wide, fx: Math.round(W * (wide ? .69 : .5)), gy: Math.round(H * (wide ? .74 : .56)), b: 0,
      keep: (id, fn) => kept[id] ??= (() => { const [c, g] = mkCanvas(W, H); fn(g, W, H); return c; })(),
      scratch: () => { const p = kept._s ??= mkCanvas(W, H); p[1].clearRect(0, 0, W, H); return p; } };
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
  ['mace', 'golden_apple', 'diamond_sword', 'iron_sword', 'starsteel_sword', 'diamond_pickaxe', 'totem_of_undying', 'netherite_ingot', 'blaze_rod', 'combat_potion', 'diamond_chestplate', 'anvil', 'diamond_block', 'spyglass', 'chest', 'starsteel_ingot', 'ender_eye', 'netherite_ingot', 'netherite_scrap', 'riftborn_helmet', 'clock', 'rift_core', 'alba', 'tramonto', 'gems/supreme', ...VAULTS.map(v => `gems/${v[0]}`), ...LEGEND.map(v => `gems/${v[0]}`)].forEach(icon);
  [...DAY.players, ...(DAY.cast || []).map(n => [n])].forEach(async ([n]) => {
    const skin = await loadSkin(n);
    if (!skin || !live) return;
    const head = root.querySelector(`[data-head="${n}"]`), h = skin.legacy ? 24 : 56;
    if (head) head.style.cssText = `background-image:url("${skin.url}"),url("${skin.url}");background-size:800% ${skin.legacy ? 400 : 800}%;background-position:${4000 / 56}% ${800 / h}%,${800 / 56}% ${800 / h}%`;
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
const seen = () => { try { localStorage.setItem(KEY, LATEST.id); } catch { /* storage blocked */ } };
let askEl = null;
export function closeAsk() { if (askEl) { const el = askEl; askEl = null; el.classList.remove('in'); setTimeout(() => el.remove(), 350); } }
export function askJournal(t, esc) {
  let had = 0; try { had = +localStorage.getItem(KEY) || 0; } catch { return; /* it would ask on every visit */ }
  if (had >= LATEST.id || askEl) return;
  // after the welcome, and not over the phone's menu
  if (document.querySelector('.fx-overlay') || document.body.classList.contains('menu-open')) { setTimeout(() => { if (!/^#\/journal/.test(location.hash)) askJournal(t, esc); }, 1500); return; }
  const el = askEl = document.createElement('aside');
  el.className = 'jr-ask'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-labelledby', 'jr-ask-t');
  el.innerHTML = `<canvas width="140" height="62" aria-hidden="true"></canvas><div>
    <h2 id="jr-ask-t">${esc(t(W_.ask))}</h2><p>${esc(t(LATEST.askSub))}</p>
    <div class="jr-ask-b"><a class="btn btn-primary btn-sm" href="#/journal">${esc(t(W_.yes))}</a><button type="button" class="btn btn-ghost btn-sm">${esc(t(W_.no))}</button></div></div>`;
  document.body.appendChild(el);
  // its picture: the three gems of day two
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
  const { W, H, fx } = S;
  grad(g, W, H, [[0, '#04050d'], [.6, '#101a30'], [1, '#2c3a56']]); stars(g, W, 40, t, 34);
  VAULTS.forEach(([k, c], i) => { const x = fx + (i - 1) * 36, y = (i === 1 ? 13 : 19) + Math.sin(t * 1.3 + i * 2); pillar(g, x, y, 56, 6, c, .8 + .2 * Math.sin(t * 2 + i)); glow(g, x, y, 24, c, .6); gem(g, k, x, y, 16, t + i * .3); });
  g.drawImage(ridge(S, 'r', { y: 51, amp: 5, b: 4, c: '#06070d', top: '#33405c', seed: 3 }), 0, 0);
  for (let i = 0; i < 9; i++) { const x = 16 + i * 13.5; box(g, x, 47 + i % 2, 3, 3, '#040409'); box(g, x - 1, 50 + i % 2, 5, 6, '#040409'); box(g, x - 1, 50 + i % 2, 5, 1, VAULTS[Math.floor(i / 3)][1]); }
  sparksUp(g, W, H, t, 14, VAULTS.map(v => v[1]));
}
