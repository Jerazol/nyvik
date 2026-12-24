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
      { by: 'olav', q: 'Ei elv – elva – elver – … ?', options: ['elvene', 'elvane', 'elvar', 'elva'], correct: 0, explain: 'Elv er hokjønn: ei elv – elva – elver – elvene.' },
      { by: 'olav', q: 'Kva er rett ubunden fleirtal av «ein hest»?', options: ['hestar', 'hester', 'hestane', 'hest'], correct: 0, explain: 'Hest er hankjønn: ein hest – hesten – hestar – hestane.' },
    ] },
    tiril: { area: 'Adjektiv', lines: [['tiril', 'Adjektiv! Sjå på kjønn og tal, og sjå etter «den», «det» eller «dei».']], asks: [
      { by: 'tiril', q: 'Kva passar? «Eit … tak» (grøn)', options: ['grønt', 'grøn', 'grøne'], correct: 0, explain: 'Tak er inkjekjønn: eit grønt tak.' },
      { by: 'tiril', q: 'Kva passar? «Den … byen» (liten)', options: ['vesle', 'liten', 'lita'], correct: 0, explain: 'I bunden form blir «liten» til «vesle» (eller «litle»): den vesle byen.' },
    ] },
    even: { area: 'Verb', lines: [['even', 'Verbstasjonen. Jeg har laget spørsmålene selv – Olav har sjekket dem.']], asks: [
      { by: 'even', q: 'Hvilken form er riktig nynorsk preteritum av «kjøpe»?', options: ['kjøpte', 'kjøpa', 'kjøpde', 'kjøpet'], correct: 0, explain: 'Kjøpe er et e-verb: kjøper – kjøpte – har kjøpt.' },
      { by: 'even', q: 'Hva er perfektum av j-verbet «telje» på nynorsk?', options: ['har talt', 'har telt', 'har tald', 'har telja'], correct: 0, explain: 'Telje er et j-verb som skifter vokal: tel – talde – har talt.' },
    ] },
  },
  stationsNb: {
    olav: { area: 'Substantiv', lines: [['olav', 'Du har nynorsk som hovudmål. Då øver vi på bokmål her – sidemålet ditt.']], asks: [
      { by: 'olav', q: 'Kva er bunden fleirtal av «en kniv» på bokmål?', options: ['knivene', 'knivane', 'knivan'], correct: 0, explain: 'På bokmål får hankjønnsorda -er og -ene: kniver – knivene.' },
      { by: 'olav', q: 'Kva er «øksa» på bokmål?', options: ['øksa eller øksen – begge går', 'berre øksen', 'berre øksa'], correct: 0, explain: 'På bokmål kan hokjønnsorda bøyast som hokjønn (øksa) eller som hankjønn (øksen).' },
    ] },
    tiril: { area: 'Adjektiv og småord', lines: [['tiril', 'Småord og adjektiv på bokmål.']], asks: [
      { nolint: true, by: 'tiril', q: 'Kva heiter «korleis» på bokmål?', options: ['hvordan', 'korleis', 'hvorleis'], correct: 0, explain: '«Korleis» er nynorsk, «hvordan» er bokmål.' },
      { by: 'tiril', q: 'Kva passar på bokmål? «Et … hus» (gammal)', options: ['gammelt', 'gammalt', 'gamle'], correct: 0, explain: 'På bokmål heiter det gammel – gammelt: et gammelt hus.' },
    ] },
    even: { area: 'Verb', lines: [['even', 'Verb på bokmål – nå er det jeg som er eksperten.']], asks: [
      { by: 'even', q: 'Hva er preteritum av «kaste» på bokmål?', options: ['kastet eller kasta – begge går', 'bare kastet', 'kastar'], correct: 0, explain: 'På bokmål kan du skrive både kastet og kasta.' },
      { by: 'even', q: 'Hva er preteritum av «selge» på bokmål?', options: ['solgte', 'selde', 'selgte'], correct: 0, explain: 'Selge – selger – solgte – har solgt.' },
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
    { by: 'olav', q: 'Ein bil – bilen – bilar – … ?', options: ['bilane', 'bilene', 'bilarne', 'bilan'], correct: 0, explain: 'Bil er hankjønn: bilane.' },
    { by: 'olav', q: 'Kva kjønn er «bygd» på nynorsk?', options: ['hokjønn: ei bygd – bygda', 'hankjønn: ein bygd – bygden', 'inkjekjønn: eit bygd – bygdet'], correct: 0, explain: 'Ei bygd – bygda – bygder – bygdene.' },
    { by: 'olav', q: 'Eit hus – huset – hus – … ?', options: ['husa', 'husene', 'husar', 'huse'], correct: 0, explain: 'Inkjekjønn får -a i bunden fleirtal: husa.' },
    { by: 'olav', q: 'Kva er ubunden fleirtal av «ei vise»?', options: ['viser', 'visar', 'vise', 'visene'], correct: 0, explain: 'Hokjønn: ei vise – visa – viser – visene.' },
    { by: 'tiril', q: 'Kva passar? «Ei … jente» (glad)', options: ['glad', 'gladt', 'glade'], correct: 0, explain: 'Hokjønn eintal: ingen ending – ei glad jente.' },
    { by: 'tiril', q: 'Kva passar? «Dei … husa» (raud)', options: ['raude', 'raud', 'raudt'], correct: 0, explain: 'Bunden form fleirtal: dei raude husa.' },
    { by: 'tiril', q: 'Kva passar? «Eit … år» (ny)', options: ['nytt', 'ny', 'nye'], correct: 0, explain: 'Inkjekjønn: eit nytt år.' },
    { by: 'olav', q: 'Kva klasse høyrer «snakke» til? (snakkar – snakka)', options: ['a-verb', 'e-verb', 'j-verb', 'kortverb'], correct: 0, explain: 'Snakke – snakkar – snakka – har snakka: a-verb.' },
    { by: 'olav', q: 'Kva klasse høyrer «tru» til? (trur – trudde)', options: ['kortverb', 'a-verb', 'e-verb', 'j-verb'], correct: 0, explain: 'Tru er éi staving og endar på vokal: kortverb.' },
    { by: 'olav', q: 'Eg høyrer – eg … – eg har … ?', options: ['høyrde – høyrt', 'høyra – høyra', 'høyrte – høyrd', 'høyret – høyret'], correct: 0, explain: 'Høyre er eit e-verb med -de: høyrer – høyrde – har høyrt.' },
    { by: 'olav', q: 'Skrive er eit sterkt verb. Kva er preteritum?', options: ['skreiv', 'skrivde', 'skriva', 'skrev'], correct: 0, explain: 'Skrive – skriv – skreiv – har skrive.' },
    { by: 'olav', q: 'Kva er rett nynorsk?', options: ['frå', 'fra', 'ifra', 'fraa'], correct: 0, explain: '«Frå» er nynorsk, «fra» er bokmål.' },
    { nolint: true, by: 'olav', q: 'Kva er rett nynorsk?', options: ['mykje', 'mye', 'myket', 'mykke'], correct: 0, explain: '«Mykje» er nynorsk, «mye» er bokmål.' },
    { nolint: true, by: 'olav', q: 'Kva er rett nynorsk for «hvorfor»?', options: ['kvifor', 'korfor', 'hvifor', 'kvorfor'], correct: 0, explain: '«Kvifor» er nynorsk.' },
  ],
};
