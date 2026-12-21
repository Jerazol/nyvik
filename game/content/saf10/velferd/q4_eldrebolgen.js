// Oppdrag 4: Eldrebølgen (velferdsstatens utfordringer)
// Tallene for Nyvik er tenkte, men følger samme utvikling som SSB venter for Norge: flere eldre,
// og færre i arbeidsfør alder for hver person over 80 år.
export default {
  title: 'Eldrebølgen',
  intro: [['forteller', 'Guro sender deg en melding: «Kom innom helsehuset etter skolen. Jeg vil vise deg noe.»']],
  guro1: [
    ['guro', 'Hei! Vi hadde møte på jobben i dag om framtida. Se her.'],
    ['guro', 'Dette er alle som bor i Nyvik, delt i aldersgrupper. Trykk «Spill av» og se hva som skjer fram mot 2060.'],
  ],
  pyramid: {
    title: 'Befolkningen i Nyvik (tenkte tall)',
    from: 2025, to: 2060,
    groups: [
      { name: '0–19 år', a: 1100, b: 980 },
      { name: '20–66 år', a: 2900, b: 2750, work: true },
      { name: '67–79 år', a: 600, b: 780 },
      { name: '80 år og eldre', a: 230, b: 540, old: true },
    ],
    ratio: { label: 'Personer i arbeidsfør alder (20–66) for hver person over 80' },
    note: 'Tallene for Nyvik er tenkte, men utviklingen er den samme som Statistisk sentralbyrå (SSB) venter for hele Norge.',
  },
  guro2: [
    ['guro', 'Ser du? Mange flere over 80 – og litt færre som er i arbeidsfør alder. Det er det vi kaller eldrebølgen.'],
    ['guro', 'Allerede i dag er vi for få på jobb. Jeg har tid til ett besøk før lunsj.'],
  ],
  besok: {
    text: 'Guro har bare tid til ett hjemmebesøk før lunsj. Hvem skal hun prioritere? Her finnes det ikke noe fasitsvar.',
    options: ['Herr Nilsen (91), som har falt og ligger alene hjemme', 'Fru Dahl (84), som trenger hjelp med medisinene sine', 'Oldemor Gudrun, som vil ha selskap til en kaffekopp'],
    react: [
      [['guro', 'Det ville jeg også valgt. Men da får fru Dahl medisinene sine to timer for sent.']],
      [['guro', 'Medisinene er viktige. Men herr Nilsen må ligge på gulvet til ettermiddagsvakta kommer. Det er det verste med denne jobben.']],
      [['guro', 'Gudrun blir glad. Men herr Nilsen ligger fortsatt på gulvet. Ensomhet er farlig – men et fall kan være livsfarlig.']],
    ],
  },
  q_eldre: {
    by: 'guro', q: 'Hvorfor blir det vanskeligere å betale for velferdsstaten når det blir flere eldre?',
    options: ['Fordi det blir færre i arbeid som betaler skatt, for hver person som trenger pensjon og pleie', 'Fordi eldre betaler mer skatt enn unge', 'Fordi sykehjemmene blir billigere', 'Fordi eldre ikke vil ha hjelp'],
    correct: 0, explain: 'Pensjon, sykehjem og hjemmesykepleie betales i hovedsak av skatt fra dem som jobber. Når det blir flere eldre og ikke flere i arbeid, må hver arbeidstaker bære mer.',
  },
  guroEnd: ['guro', 'Snakk med klassen om dette. Ánde og Kaja sto og diskuterte vindkraftverket ved skolen.'],
  // Ved skolen
  klassen1: [
    ['kaja', 'Har du høyrt det? Ordføraren seier at vindkraftverket på Storfjellet kan gje kommunen fleire millionar i året.'],
    ['ande', 'Og du har vært hos Guro? Da vet du at helsehuset trenger penger. Men det finnes flere utfordringer enn de eldre.'],
  ],
  sort_utfordringer: {
    by: 'forteller', prompt: 'Velferdsstatens utfordringer. Sorter.',
    categories: ['Flere eldre', 'Pengene', 'Rettferdighet og juks', 'Arbeidskraft og innvandring'],
    items: [['Folk lever lenger, og flere trenger pleie', 0], ['Det blir født færre barn', 0],
      ['Inntektene fra olje og gass vil bli mindre over tid', 1], ['Utgiftene til pensjoner øker', 1],
      ['Noen jukser med trygd eller jobber svart', 2], ['Svart arbeid gir mindre skatt til fellesskapet', 2],
      ['Helsehuset trenger flere ansatte, også fra andre land', 3], ['Det er viktig at de som flytter hit, kommer i jobb', 3]],
    explain: 'Velferdsstaten bygger på at mange jobber og betaler skatt, og at folk stoler på at alle andre bidrar. Alle utfordringene handler om dette.',
  },
  q_kontrakt: {
    by: 'ande', q: 'Mamma sier at velferdsstaten er en slags avtale mellom alle oss. Hva går avtalen ut på?',
    options: ['Alle som kan, jobber og betaler skatt – og alle får hjelp når de trenger det', 'Staten betaler for alt, uten at noen trenger å bidra', 'Bare de som har jobbet mye, får hjelp', 'Alle må klare seg selv'],
    correct: 0, explain: 'Denne usynlige avtalen kalles ofte samfunnskontrakten. Den fungerer bare hvis de fleste bidrar så godt de kan, og stoler på at andre gjør det samme.',
  },
  hook: [
    ['kaja', 'Så vindkraftverket er svaret, då? Meir pengar til sjukeheimen.'],
    ['ande', 'Kanskje. Men Storfjellet er der reinen vår beiter. Hvem betaler for det?'],
    ['forteller', 'Velferd koster penger. Men kanskje finnes det ting som ikke kan kjøpes for penger. Det spørsmålet kommer til å følge deg.'],
  ],
  obj: { guro: 'Gå til Guro på Nyvik helsehus', klassen: 'Snakk med Ánde ved skolen' },
};
