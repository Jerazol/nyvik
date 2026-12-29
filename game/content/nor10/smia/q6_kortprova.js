// Oppdrag 6: Kortprøva (uke 42). Tre stasjonar i Smia før prøva: Olav (substantiv), Tiril (adjektiv) og Even
// (verb), to spørsmål kvar. Har eleven nynorsk som hovudmål, får eleven bokmålsstasjonane (stationsNb) i staden.
// Til slutt eit «Bøyingskort» i Skrivemappa med det eleven fekk til på første forsøk, eit tips om «Øv til prøven»
// og tilbodet om å laste ned Skrivemappa. «drill» er ekstra oppgåver som berre blir brukte i «Øv til prøven».
// Olav, Tiril og Solveig skriv nynorsk; Even og forteljaren skriv bokmål.
export default {
  title: 'Kortprøva',
  intro: [
    ['forteller', 'Kortprøven er i morgen. Olav har ryddet arbeidsbenken og satt opp tre stasjoner i Smia.'],
    ['olav', 'Tre stasjonar, to spørsmål på kvar. Gå til den du vil først.'],
  ],
  stations: {
    olav: { area: 'Substantiv', lines: [['olav', 'Her smir vi substantiv. Tenk kjønn først, så endinga.']], asks: [
      { by: 'olav', q: 'Ei elv – elva – elver – … ?', options: ['elvene', 'elvane', 'elvar', 'elva'], correct: 0, explain: 'Elv er hokjønn: ei elv – elva – elver – elvene.',
        why: [null, 'Endinga -ane høyrer til hankjønnsord, som hestane. Elv er hokjønn: ei elv.', '-ar er ubunden fleirtal av hankjønnsord. Her manglar bunden fleirtal av eit hokjønnsord.', '«Elva» er bunden form eintal. Rekkja går vidare til bunden form fleirtal.'] },
      { by: 'olav', q: 'Kva er rett ubunden fleirtal av «ein hest»?', options: ['hestar', 'hester', 'hestane', 'hest'], correct: 0, explain: 'Hest er hankjønn: ein hest – hesten – hestar – hestane.',
        why: [null, '«Hester» er bokmål. På nynorsk får hankjønnsorda -ar i ubunden fleirtal.', '«Hestane» er bunden form fleirtal. Spørsmålet gjeld ubunden form: fleire hestar.', '«Hest» er eintal. I fleirtal treng ordet ei ending.'] },
    ] },
    tiril: { area: 'Adjektiv', lines: [['tiril', 'Adjektiv! Sjå på kjønn og tal, og sjå etter «den», «det» eller «dei».']], asks: [
      { by: 'tiril', q: 'Kva passar? «Eit … tak» (grøn)', options: ['grønt', 'grøn', 'grøne'], correct: 0, explain: 'Tak er inkjekjønn: eit grønt tak.',
        why: [null, 'Utan ending passar adjektivet til hankjønn og hokjønn. Tak er inkjekjønn: eit tak.', '-e brukar vi i fleirtal og etter den, det og dei. Her står det «eit» framfor.'] },
      { by: 'tiril', q: 'Kva passar? «Den … byen» (liten)', options: ['vesle', 'liten', 'lita'], correct: 0, explain: 'I bunden form blir «liten» til «vesle» (eller «litle»): den vesle byen.',
        why: [null, '«Liten» er ubunden form: ein liten by. Etter «den» står adjektivet i bunden form.', '«Lita» er hokjønn ubunden form: ei lita bygd. By er hankjønn, og «den» krev bunden form.'] },
    ] },
    even: { area: 'Verb', lines: [['even', 'Verbstasjonen. Jeg har laget spørsmålene selv – Olav har sjekket dem.']], asks: [
      { by: 'even', q: 'Hvilken form er riktig nynorsk preteritum av «kjøpe»?', options: ['kjøpte', 'kjøpa', 'kjøpde', 'kjøpet'], correct: 0, explain: 'Kjøpe er et e-verb: kjøper – kjøpte – har kjøpt.',
        why: [null, '-a i fortid hører til a-verb, som kasta. Kjøpe er et e-verb: kjøper.', '-de bruker mange e-verb, som høyrde. Men etter p blir det -te.', '«Kjøpet» er et substantiv: kjøpet av en bil. Spørsmålet gjelder verbet.'] },
      { by: 'even', q: 'Hva er perfektum av j-verbet «telje» på nynorsk?', options: ['har talt', 'har telt', 'har tald', 'har telja'], correct: 0, explain: 'Telje er et j-verb som skifter vokal: tel – talde – har talt.',
        why: [null, '«Har telt» finnes på bokmål. På nynorsk skifter telje vokal i fortid, slik velje blir valt.', 'Med -d skrives preteritum: talde. Perfektum av j-verb ender på -t.', '«Telja» er en infinitivsform. Etter «har» skal verbet stå i perfektum partisipp.'] },
    ] },
  },
  stationsNb: {
    olav: { area: 'Substantiv', lines: [['olav', 'Du har nynorsk som hovudmål. Då øver vi på bokmål her – sidemålet ditt.']], asks: [
      { by: 'olav', q: 'Kva er bunden fleirtal av «en kniv» på bokmål?', options: ['knivene', 'knivane', 'knivan'], correct: 0, explain: 'På bokmål får hankjønnsorda -er og -ene: kniver – knivene.',
        why: [null, '«Knivane» er nynorsk. Bokmål har ei anna ending i bunden fleirtal.', '«Knivan» er dialekt i mange område, men ikkje skriftleg bokmål.'] },
      { by: 'olav', q: 'Kva er «øksa» på bokmål?', options: ['øksa eller øksen – begge går', 'berre øksen', 'berre øksa'], correct: 0, explain: 'På bokmål kan hokjønnsorda bøyast som hokjønn (øksa) eller som hankjønn (øksen).',
        why: [null, 'Bokmål tillèt òg hokjønnsforma, så «øksa» er like rett.', 'Bokmål tillèt òg hankjønnsforma, så «øksen» er like rett.'] },
    ] },
    tiril: { area: 'Adjektiv og småord', lines: [['tiril', 'Småord og adjektiv på bokmål.']], asks: [
      { nolint: true, by: 'tiril', q: 'Kva heiter «korleis» på bokmål?', options: ['hvordan', 'korleis', 'hvorleis'], correct: 0, explain: '«Korleis» er nynorsk, «hvordan» er bokmål.',
        why: [null, '«Korleis» er nynorsk. Spørsmålet er kva ordet heiter på bokmål.', '«Hvorleis» er ei blanding av dei to målformene og finst ikkje i rettskrivinga.'] },
      { by: 'tiril', q: 'Kva passar på bokmål? «Et … hus» (gammal)', options: ['gammelt', 'gammalt', 'gamle'], correct: 0, explain: 'På bokmål heiter det gammel – gammelt: et gammelt hus.',
        why: [null, '«Gammal» er nynorsk. På bokmål heiter adjektivet gammel, og då blir inkjekjønnsforma ei anna.', '«Gamle» brukar vi i fleirtal og etter den, det og dei. Her står det «et» framfor.'] },
    ] },
    even: { area: 'Verb', lines: [['even', 'Verb på bokmål – nå er det jeg som er eksperten.']], asks: [
      { by: 'even', q: 'Hva er preteritum av «kaste» på bokmål?', options: ['kastet eller kasta – begge går', 'bare kastet', 'kastar'], correct: 0, explain: 'På bokmål kan du skrive både kastet og kasta.',
        why: [null, '«Kastet» er riktig, men bokmål godtar også a-endingen. Begge formene er lov.', '«Kastar» er presens på nynorsk. På bokmål er presens kaster, og spørsmålet gjelder preteritum.'] },
      { by: 'even', q: 'Hva er preteritum av «selge» på bokmål?', options: ['solgte', 'selde', 'selgte'], correct: 0, explain: 'Selge – selger – solgte – har solgt.',
        why: [null, '«Selde» er nynorsk preteritum av selje. På bokmål skifter verbet vokal.', 'Selge skifter vokal i fortid på bokmål. «Selgte» finnes ikke.'] },
    ] },
  },
  waitStation: ['olav', 'Du har vore på den stasjonen. Prøv ein av dei andre.'],
  allDone: [
    ['olav', 'Alle tre stasjonane er unnagjorde. Her er bøyingskortet ditt – ta det med deg.'],
    ['olav', 'Det du bomma på, kan du øve meir på i «Øv til prøven» frå startsida.'],
  ],
  cardTitle: 'Bøyingskort',
  cardOk: '✓ {area}: riktig på første forsøk',
  cardWork: '↻ {area}: øv litt mer – se begrepsboka og «Øv til prøven»',
  cardRules: [
    'Hankjønn: ein kniv – kniven – knivar – knivane',
    'Hokjønn: ei øks – øksa – økser – øksene',
    'Inkjekjønn: eit armband – armbandet – armband – armbanda',
    'Adjektiv: stor – stort – store · den store kniven',
    'Verb: kastar–kasta · kjøper–kjøpte · sel–selde · bur–budde',
  ],
  outro: [
    ['tiril', 'Lykke til i morgon! Og takk for hjelpa med skilta.'],
    ['forteller', 'Over døra henger det nye skiltet. Alt i butikken står på nynorsk nå – og du har smidd en god del av det selv.'],
  ],
  mappa: { speaker: 'forteller', text: 'Vil du laste ned Skrivemappa med oversettelsen og bøyingskortet?', options: ['Ja, last ned Skrivemappa', 'Ikke nå'] },
  choiceText: 'Du øvde til kortprøven på tre stasjoner i Smia og fikk et bøyingskort med deg.',
  obj: { step_stasjonar: 'Gå til de tre stasjonene i Smia: Olav, Tiril og Even.', step_inn: 'Gå inn i Smia.' },
  // Ekstra oppgåver for «Øv til prøven» (index.html?ove=nor10_smia). Alle følgjer 2012-norma.
  drill: [
    { by: 'olav', q: 'Ein bil – bilen – bilar – … ?', options: ['bilane', 'bilene', 'bilarne', 'bilan'], correct: 0, explain: 'Bil er hankjønn: bilane.',
        why: [null, '«Bilene» er bokmål. På nynorsk får hankjønnsorda -ane i bunden fleirtal.', '-arne er ei gammal ending som ikkje er med i dagens nynorsk.', '«Bilan» er dialekt mange stader, men ikkje skriftleg nynorsk.'] },
    { by: 'olav', q: 'Kva kjønn er «bygd» på nynorsk?', options: ['hokjønn: ei bygd – bygda', 'hankjønn: ein bygd – bygden', 'inkjekjønn: eit bygd – bygdet'], correct: 0, explain: 'Ei bygd – bygda – bygder – bygdene.',
        why: [null, '«Bygden» er bokmål med hankjønnsending. På nynorsk seier vi ei bygd – prøv med «ei» framfor.', 'Bygd er ikkje inkjekjønn. «Eit bygd» høyrest feil ut på alle dialektar.'] },
    { by: 'olav', q: 'Eit hus – huset – hus – … ?', options: ['husa', 'husene', 'husar', 'huse'], correct: 0, explain: 'Inkjekjønn får -a i bunden fleirtal: husa.',
        why: [null, '«Husene» er bokmål. Nynorsk har ei anna ending for inkjekjønn i bunden fleirtal.', '-ar får hankjønnsord. Hus er inkjekjønn: eit hus.', '«Huse» er inga rett form. Inkjekjønnsorda får -a i bunden fleirtal.'] },
    { by: 'olav', q: 'Kva er ubunden fleirtal av «ei vise»?', options: ['viser', 'visar', 'vise', 'visene'], correct: 0, explain: 'Hokjønn: ei vise – visa – viser – visene.',
        why: [null, '-ar får hankjønnsord. Vise er hokjønn: ei vise.', '«Vise» er eintal. I fleirtal treng ordet ei ending.', '«Visene» er bunden form. Spørsmålet gjeld ubunden fleirtal: fleire viser.'] },
    { by: 'tiril', q: 'Kva passar? «Ei … jente» (glad)', options: ['glad', 'gladt', 'glade'], correct: 0, explain: 'Hokjønn eintal: ingen ending – ei glad jente.',
        why: [null, '-t får adjektivet berre i inkjekjønn. Her står det «ei» framfor, og jente er hokjønn.', '-e brukar vi i fleirtal og i bunden form. Her står det «ei» framfor.'] },
    { by: 'tiril', q: 'Kva passar? «Dei … husa» (raud)', options: ['raude', 'raud', 'raudt'], correct: 0, explain: 'Bunden form fleirtal: dei raude husa.',
        why: [null, 'Etter «dei» står adjektivet i bunden form, og då får det ei ending.', '-t brukar vi i inkjekjønn eintal: eit raudt hus. Her står det «dei» framfor.'] },
    { by: 'tiril', q: 'Kva passar? «Eit … år» (ny)', options: ['nytt', 'ny', 'nye'], correct: 0, explain: 'Inkjekjønn: eit nytt år.',
        why: [null, 'År er inkjekjønn: eit år. Då må adjektivet ha ei ending.', '-e brukar vi i fleirtal og etter den, det og dei. Her står det «eit» framfor.'] },
    { by: 'olav', q: 'Kva klasse høyrer «snakke» til? (snakkar – snakka)', options: ['a-verb', 'e-verb', 'j-verb', 'kortverb'], correct: 0, explain: 'Snakke – snakkar – snakka – har snakka: a-verb.',
        why: [null, 'E-verb endar på -er i notid. Det heiter ikkje «snakker» på nynorsk.', 'J-verb har inga ending i notid, som sel og vel. Notida her er snakkar.', 'Kortverb er eitt kort ord som endar på vokal, som bu og tru. Snakke har to stavingar.'] },
    { by: 'olav', q: 'Kva klasse høyrer «tru» til? (trur – trudde)', options: ['kortverb', 'a-verb', 'e-verb', 'j-verb'], correct: 0, explain: 'Tru er éi staving og endar på vokal: kortverb.',
        why: [null, 'A-verb får -ar i notid. Notida av tru er trur, ikkje «truar».', 'E-verb har to stavingar og endar på -er i notid, som kjøper. Tru er berre éi staving.', 'J-verb har inga ending i notid, som sel. Tru får -r: trur.'] },
    { by: 'olav', q: 'Eg høyrer – eg … – eg har … ?', options: ['høyrde – høyrt', 'høyra – høyra', 'høyrte – høyrd', 'høyret – høyret'], correct: 0, explain: 'Høyre er eit e-verb med -de: høyrer – høyrde – har høyrt.',
        why: [null, '-a i fortid høyrer til a-verb. Høyre er eit e-verb: høyrer.', 'Her er endingane bytte om. Preteritum har -de, perfektum har -t.', '-et er ei bokmålsending. Nynorsk e-verb får -de eller -te i fortid.'] },
    { by: 'olav', q: 'Skrive er eit sterkt verb. Kva er preteritum?', options: ['skreiv', 'skrivde', 'skriva', 'skrev'], correct: 0, explain: 'Skrive – skriv – skreiv – har skrive.',
        why: [null, 'Sterke verb får inga ending i fortid. Dei skiftar vokal i staden.', '«Skriva» er ei a-infinitivsform, ikkje fortid.', '«Skrev» er bokmål. Nynorsk har diftongen ei i fortid av skrive.'] },
    { by: 'olav', q: 'Kva er rett nynorsk?', options: ['frå', 'fra', 'ifra', 'fraa'], correct: 0, explain: '«Frå» er nynorsk, «fra» er bokmål.',
        why: [null, '«Fra» er bokmål. Nynorsk har ein annan vokal i dette ordet.', '«Ifra» blir brukt i bokmål og talemål. Nynorsk har eit kortare ord.', '«Aa» er gammal skrivemåte for «å». I dag skriv vi ikkje aa.'] },
    { nolint: true, by: 'olav', q: 'Kva er rett nynorsk?', options: ['mykje', 'mye', 'myket', 'mykke'], correct: 0, explain: '«Mykje» er nynorsk, «mye» er bokmål.',
        why: [null, '«Mye» er bokmål. Nynorsk har med kj-lyden i ordet.', '«Myket» er inga rett form på nokon av målformene.', 'Kj-lyden skriv vi med kj på nynorsk, ikkje med dobbel k.'] },
    { nolint: true, by: 'olav', q: 'Kva er rett nynorsk for «hvorfor»?', options: ['kvifor', 'korfor', 'hvifor', 'kvorfor'], correct: 0, explain: '«Kvifor» er nynorsk.',
        why: [null, '«Korfor» høyrer du i mange dialektar, men den skriftlege forma byrjar på kv-.', '«Hvi-» er ei bokmålsskrivemåte. Nynorske spørjeord har kv- eller k-: kva, kven.', 'Denne forma finst ikkje. Nynorsk har ein annan vokal etter kv- i dette ordet.'] },
  ],
};
