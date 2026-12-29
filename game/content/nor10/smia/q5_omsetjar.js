// Oppdrag 5: Omsetjaren (uke 41). Ordførar Solveig Lie treng kommunens kunngjering om julemarknaden på nynorsk til
// nettsida. Eleven omset teksten i Skriveverkstedet (standard nn), med Tiril og Olav som lesarar. Har eleven nynorsk
// som hovudmål, går omsetjinga motsett veg (til bokmål). Teksten: content/nor/tekster/nor10_smia_kunngjering.js.
// Solveig, Tiril og Olav skriv nynorsk; forteljaren bokmål.
export default {
  title: 'Omsetjaren',
  solveig: [
    ['solveig', 'Hei, Olav! Og hei, du – eg høyrer at du har blitt nynorskeksperten i Smia.'],
    ['solveig', 'Kommunen skal ha julemarknad på torget. Kunngjeringa er skriven på bokmål, men på nettsida skal ho stå på begge målformene.'],
    ['solveig', 'Kan du omsetje ho til nynorsk? Ho er ikkje lang.'],
  ],
  solveigNn: [
    ['solveig', 'Hei, Olav! Og hei, du – eg høyrer at du skriv nynorsk sjølv.'],
    ['solveig', 'Kommunen skal ha julemarknad på torget. Den nynorske kunngjeringa er klar, men nettsida treng ho på bokmål òg.'],
    ['solveig', 'Kan du omsetje ho til bokmål? Då får du øve deg på sidemålet ditt.'],
  ],
  verksted: {
    prompt: 'Oversett kunngjøringen til nynorsk. Ta med alt som står der, og skriv ordene på nynorsk.',
    brief: 'Kunngjøringen på bokmål:\n\nLørdagen før jul blir det julemarked på torget i Nyvik fra klokka 12 til 16. Her kan du kjøpe mat, håndverk og julegaver fra lokale produsenter. Barna kan lage sin egen julepynt i Smia. Vi håper at hele bygda kommer. Har du spørsmål, kan du ringe servicekontoret.\n\nTips: Se etter substantiv i flertall (-ar eller -er?), verb i presens (-ar eller -er?) og småordene (fra, hele, egen).',
    standard: 'nn', sentences: [4, 8], words: [40, 90], capitals: true,
    ticks: ['Jeg har fått med tid og sted', 'Jeg har fått med hva man kan gjøre på markedet', 'Jeg har sjekket flertallsendingene'],
    peers: [
      { by: 'tiril', name: 'Tiril', stars: { standard: 'Eg finn ingen bokmålsord. Det er reint og fint!', capitals: 'Setningane er ryddige.', sentences: 'Du har fått med alle delane.' },
        wish: { standard: 'Det er nokre bokmålsord att. Sjå på dei som er merkte.', words: 'Har du fått med heile kunngjeringa?' },
        wishDefault: 'Sjekk fleirtalsendingane ein gong til: produsentar, julegåver.', starDefault: 'Det høyrest ut som ei ekte kunngjering.' },
      { by: 'olav', name: 'Olav', stars: { standard: 'Dette kunne stått i avisa.', words: 'Passe lengd, ikkje eit ord for mykje.', capitals: 'Fint smidd.' },
        wish: { standard: 'Eit par ord er framleis på bokmål. Smi dei om.', sentences: 'Kanskje du kan dele opp ei lang setning?' },
        wishDefault: 'Hugs at «barna» blir «borna» på nynorsk – eller «barna», begge går.', starDefault: 'Godt handverk.' },
    ],
  },
  verkstedNb: {
    prompt: 'Oversett kunngjøringen til bokmål. Ta med alt som står der, og skriv ordene på bokmål.',
    brief: 'Kunngjøringen på nynorsk:\n\nLaurdagen før jul blir det julemarknad på torget i Nyvik frå klokka 12 til 16. Her kan du kjøpe mat, handverk og julegåver frå lokale produsentar. Borna kan lage sin eigen julepynt i Smia. Vi håpar at heile bygda kjem. Har du spørsmål, kan du ringje servicekontoret.',
    standard: 'nb', sentences: [4, 8], words: [40, 90], capitals: true,
    ticks: ['Jeg har fått med tid og sted', 'Jeg har fått med hva man kan gjøre på markedet', 'Jeg har sjekket flertallsendingene'],
  },
  extraHint: 'Sjekk også disse ordene: {list}. De er bokmålsformer – sammenlign med Tirils versjon.',
  extraHintNb: 'Sjekk også disse ordene: {list}. De er nynorskformer.',
  extraOk: 'Den utvidede ordlista finner ingen flere bokmålsformer. Bra!',
  modelIntro: ['tiril', 'Her er korleis eg skreiv ho. Samanlikn med din – det finst fleire rette måtar.'],
  q_flertal: {
    by: 'solveig', q: 'Kva er rett nynorsk? «Lokale …»',
    options: ['produsentar', 'produsenter', 'produsentene'],
    correct: 0,
    explain: 'Produsent er hankjønn, så fleirtal får -ar: produsentar.',
    why: [null,
      '«Produsenter» er bokmål. På nynorsk får hankjønnsorda ei anna ending i ubunden fleirtal, som i knivar.',
      'Det er bokmål og bunden form. Etter «lokale» skal ordet stå i ubunden form fleirtal.'],
  },
  outro: [
    ['solveig', 'Takk! Denne legg eg ut på nettsida i kveld. Med namnet ditt som omsetjar, viss du vil.'],
    ['olav', 'Kortprøva er neste veke. Kom innom, så har vi stasjonar klare.'],
  ],
  choiceText: 'Du oversatte kommunens kunngjøring om julemarkedet til nettsida.',
  obj: { step_solveig: 'Snakk med ordfører Solveig Lie ved disken.' },
};
