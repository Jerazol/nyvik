// Oppdrag 2: Erteforsøket (uke 42). I drivhuset til oldemor Gudrun: krysning av gule og grønne erter,
// så avkommet med hverandre – og telling av ertene (omtrent 3 : 1). Så Tirils kaniner: spå et kull før
// ungene kommer. Forenklet modell, og det blir sagt.
// Gudrun, Sander og fortelleren skriver bokmål; Tiril og Kaja skriver nynorsk.
const ERT = { GG: ['Gul', '#e8c840'], Gg: ['Gul', '#e8c840'], gg: ['Grønn', '#6aa040'] };
const ERT_NN = { GG: ['Gul', '#e8c840', 'Gule'], Gg: ['Gul', '#e8c840', 'Gule'], gg: ['Grøn', '#6aa040', 'Grøne'] };
const KANIN = { BB: ['Brun', '#8a6040', 'Brune'], Bb: ['Brun', '#8a6040', 'Brune'], bb: ['Kvit', '#f4f2ec', 'Kvite'] };

export default {
  title: 'Erteforsøket',
  call: [
    ['ingvild', 'Gudrun ventar på deg ved drivhuset sitt, vest for huset hennar. Kaja er der allereie.'],
  ],
  greet: [
    ['gudrun', 'Der er du jo! Kom inn i varmen. Kaja har talt erter i en halvtime allerede.'],
  ],
  enterFade: 'Dere går inn i drivhuset. Det lukter jord og tomatplanter …',
  intro: [
    ['gudrun', 'Jeg har dyrket erter i over femti år. Noen gir gule erter, andre grønne.'],
    ['gudrun', 'I fjor krysset jeg en gul plante med en grønn: Jeg flyttet pollen fra den ene blomsten til den andre med en pensel.'],
    ['kaja', 'Og så vart alle ertene gule! Ikkje éi grøn. Kvar vart det av det grøne?'],
    ['gudrun', 'Det samme lurte en munk på for over 150 år siden. Han het Gregor Mendel. Kom til plantebordet, så skal du se.'],
  ],
  kryss1: {
    by: 'gudrun', kind: 'ert', alleles: ['G', 'g'],
    prompt: 'Gul ert × grønn ert. G er genet for gul (dominant), g for grønn (recessiv). Fyll ut krysningsskjemaet.',
    mother: { name: 'den gule planten', geno: ['G', 'G'] }, father: { name: 'den grønne planten', geno: ['g', 'g'] },
    pheno: ERT,
    wrongFill: 'Noen ruter stemmer ikke. Ta én bokstav fra toppen og én fra siden.',
    predict: {
      prompt: 'Hvordan blir ertene i den første generasjonen?',
      options: ['Alle blir gule', 'Alle blir grønne', 'Halvparten gule, halvparten grønne', 'De blir gulgrønne'],
      correct: 0,
      wrong: 'Se på rutene: Alle får én G. Og G er dominant.',
      right: 'Alle er Gg – og gule. Det grønne er ikke borte. Det gjemmer seg.',
    },
  },
  between: [
    ['gudrun', 'Så sådde jeg de gule ertene fra krysningen, og lot dem pollinere seg selv. Her er belgene fra i år.'],
    ['kaja', 'Begge foreldra er Gg no. Kva trur du skjer?'],
  ],
  kryss2: {
    by: 'kaja', kind: 'ert', alleles: ['G', 'g'],
    prompt: 'Gg × Gg: To gule plantar som begge ber på genet for grøn. Fyll ut krysningsskjemaet.',
    mother: { name: 'gul plante (Gg)', geno: ['G', 'g'] }, father: { name: 'gul plante (Gg)', geno: ['G', 'g'] },
    pheno: ERT_NN,
    wrongFill: 'Nokre ruter stemmer ikkje. Ta éin bokstav frå toppen og éin frå sida.',
    filled: 'Rett! Kvar rute er éin mogleg ert – med like stor sjanse.',
    predict: {
      prompt: 'Kor stor del av ertene blir grøne?',
      options: ['Om lag 1 av 4', 'Ingen', 'Om lag halvparten', 'Om lag 3 av 4'],
      correct: 0,
      wrong: 'Tel rutene: Kor mange har gg?',
      right: 'Rett: 1 av 4 ruter er gg. Då ventar vi om lag tre gule for kvar grøne.',
    },
    count: { button: 'Opne belgane og tel ertene', n: 60, seed: 11, label: 'Talt', hideGeno: true, after: 'Om lag tre gule for kvar grøne – nesten som skjemaet spådde. Med fleire erter kjem ein endå nærare 3 : 1.' },
    note: 'Krysningsskjemaet viser sjansar, ikkje fasit. Mendel talde over 8000 erter og fekk nesten nøyaktig 3 : 1.',
  },
  q_genotype: {
    by: 'kaja', q: 'Kva er skilnaden på genotype og fenotype?',
    options: [
      'Genotypen er kva gen erta har (til dømes Gg), fenotypen er det vi ser (gul)',
      'Genotypen er fargen, fenotypen er forma',
      'Dei betyr det same',
      'Fenotypen er gena, genotypen er det vi ser',
    ],
    correct: 0,
    explain: 'GG og Gg gir den same fenotypen – gul. Difor kan du ikkje alltid sjå genotypen.',
    why: [null,
      'Både farge og form er eigenskapar vi kan sjå. Skilnaden handlar om gena bak eigenskapen og det som syner utanpå.',
      'Dei betyr ikkje det same: Ei gul ert kan vere både GG og Gg. Dei ser like ut, men gena er ulike.',
      'Det er bytt om. «Geno» heng saman med gen, medan «feno» handlar om det som syner seg.'],
  },
  outro: [
    ['gudrun', 'Akkurat som Mendel. Men han hadde ikke krysningsskjema. Han hadde bare tålmodighet.'],
    ['kaja', 'Tiril har to kaninar. Ho lurer på korleis ungane blir. Kanskje vi kan spå det?'],
    ['gudrun', 'Ta med deg ertene, du. Og hils Tiril fra meg.'],
  ],
  exitFade: 'Dere går ut av drivhuset. Lufta er kald etter varmen der inne.',
  // Tiril's rabbits
  tiril1: [
    ['tiril', 'Hei! Dette er Mokka og Pepper. Mokka skal få ungar om ei veke.'],
    ['tiril', 'Begge to er brune. Men mora til Mokka var kvit! Kan nokre av ungane bli kvite?'],
    ['du', 'Brun er dominant, kvit er recessiv. Hvis Mokka hadde en hvit mor, må hun ha fått én b fra henne.'],
    ['tiril', 'Så Mokka er Bb. Men Pepper veit eg ikkje noko om. Foreldra hans var brune begge to.'],
    ['du', 'Da tester vi: Hva om Pepper også er bærer?'],
  ],
  kryss3: {
    by: 'tiril', kind: 'kanin', alleles: ['B', 'b'],
    prompt: 'Mokka (Bb) × Pepper – om han òg er berar (Bb). Fyll ut krysningsskjemaet.',
    mother: { name: 'Mokka', geno: ['B', 'b'] }, father: { name: 'Pepper', geno: ['B', 'b'] },
    pheno: KANIN,
    wrongFill: 'Nokre ruter stemmer ikkje. Ta éin bokstav frå toppen og éin frå sida.',
    filled: 'Rett! Kvar rute er éin mogleg unge.',
    predict: {
      prompt: 'Om Pepper er berar: Kva er sjansen for at ein unge blir kvit?',
      options: ['1 av 4 (25 %)', 'Ingen sjanse', '1 av 2 (50 %)', 'Alle blir kvite'],
      correct: 0,
      wrong: 'Tel rutene med bb.',
      right: 'Rett. Kvar unge har 1 av 4 sjanse – men det er ein sjanse kvar gong, ikkje ein fasit for kullet.',
    },
  },
  waitFade: 'Ei uke senere …',
  kullIntro: [['tiril', 'Dei er komne! Seks stykke. Sjå!']],
  kull: {
    by: 'tiril', kind: 'kanin', alleles: ['B', 'b'],
    prompt: 'Kullet til Mokka og Pepper.', countOnly: true,
    mother: { name: 'Mokka', geno: ['B', 'b'] }, father: { name: 'Pepper', geno: ['B', 'b'], show: 'B?' },
    pheno: KANIN,
    count: { button: 'Sjå på ungane', fixed: ['Bb', 'BB', 'Bb', 'bb', 'Bb', 'BB'], label: 'Kullet', hideGeno: true, after: 'Fem brune og éin kvit! Då må Pepper òg vere berar – elles kunne ingen unge blitt bb.' },
    note: 'Forenkla modell: Pelsfargen til ekte kaninar blir styrt av fleire gen. Her lèt vi som om eitt gen avgjer om pelsen blir brun eller kvit.',
  },
  q_brune: {
    by: 'tiril', q: 'Kan to brune kaninar få ein kvit unge? Kvifor?',
    options: [
      'Ja, om begge er berarar (Bb) og ungen får b frå begge',
      'Nei, brune foreldre får alltid brune ungar',
      'Ja, om ungen fryser mykje',
      'Nei, kvit pels kan berre kome frå ein kvit forelder',
    ],
    correct: 0,
    explain: 'Ein recessiv eigenskap kan gøyme seg hos foreldre som er heterozygote. Ungen treng éin b frå kvar.',
    why: [null,
      'Ein brun kanin kan bere på ein skjult b. Har begge foreldra det, kan ungen få b frå begge.',
      'Pelsfargen er bestemt av gena ungen arvar, ikkje av kor kaldt det er. Tenk på kva Mokka og Pepper ber på.',
      'Ein kvit forelder er ikkje naudsynt. To brune som begge ber på b, kan gje ungen bb.'],
  },
  tirilBye: [
    ['tiril', 'Eg skal kalle den kvite for Snø. Ho liknar på bestemor si.'],
  ],
  choiceText: 'I drivhuset krysset du gule og grønne erter og fant omtrent 3 : 1{peas}. Tirils kaninkull – fem brune og én hvit – viste at begge foreldrene var bærere.',
  obj: {
    step_drivhus: 'Gå til drivhuset til oldemor Gudrun (vest for huset hennes).',
    step_bord: 'Gå til plantebordet midt i drivhuset.',
    step_ute: 'Gå inn i drivhuset igjen.',
    step_tiril: 'Gå til Tiril ved kaninburet (ved sykkelverkstedet).',
  },
};
