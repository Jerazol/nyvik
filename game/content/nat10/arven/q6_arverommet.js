// Oppdrag 6: Arverommet (uke 46). Repetisjon før prøven i utstillingsrommet på biblioteket: tre
// stasjoner (krysning, arveskjema, begreper) – så skriver eleven teksten til montren om arv, med minst
// tre fagord, og montren lyser opp. Oppsummeringen viser arveskjemaet og teksten.
// Ingvild, Kaja og Tiril skriver nynorsk; Sander og fortelleren skriver bokmål.
export default {
  title: 'Arverommet',
  call: [
    ['ingvild', 'Utstillinga opnar på fredag! Vi møtest på biblioteket. Montren om arv står i det andre rommet.'],
  ],
  enterFade: 'Dere går inn i utstillingsrommet på biblioteket …',
  intro: [
    ['forteller', 'Utstillingsrommet lukter av nytt treverk og gamle bøker. På nordveggen står spørsmålet som klassen skal svare på. Montren under er tom.'],
    ['ingvild', 'Før vi fyller montren, repeterer vi. Kaja, Tiril og Sander har kvar sin stasjon. Ta dei i den rekkjefølgja du vil.'],
  ],
  stationNames: { kryss: 'Krysning', skjema: 'Arveskjema', ord: 'Begreper' },
  stationDone: '✔ Stasjonen «{name}» er ferdig',
  // station 1: Kaja – a test cross
  kryssIntro: ['kaja', 'Ei gul ert – men er ho GG eller Gg? Eit triks: Kryss henne med ei grøn (gg). Det heiter ei testkrysning.'],
  kryss: {
    by: 'kaja', kind: 'ert', alleles: ['G', 'g'],
    prompt: 'Testkrysning: gul ert (Gg) × grøn ert (gg). Fyll ut skjemaet.',
    mother: { name: 'gul ert (Gg)', geno: ['G', 'g'] }, father: { name: 'grøn ert (gg)', geno: ['g', 'g'] },
    pheno: { GG: ['Gul', '#e8c840'], Gg: ['Gul', '#e8c840'], gg: ['Grøn', '#6aa040'] },
    wrongFill: 'Nokre ruter stemmer ikkje. Ta éin bokstav frå toppen og éin frå sida.',
    filled: 'Rett!',
    predict: {
      prompt: 'Om den gule erta er Gg: Korleis blir avkommet?',
      options: ['Om lag halvparten gule og halvparten grøne', 'Alle gule', 'Tre gule for kvar grøne', 'Alle grøne'],
      correct: 0,
      wrong: 'Tel rutene med Gg og gg.',
      right: 'Rett. Får du grøne erter, veit du at den gule var Gg. Er ho GG, blir alle gule.',
    },
  },
  // station 2: Tiril – the pedigree
  skjemaIntro: ['tiril', 'Hugsar du kaninslekta mi? Eg har eit spørsmål om arveskjemaet.'],
  q_skjema: {
    by: 'tiril', q: 'To brune kaninar får ein kvit unge. Kva veit vi sikkert om foreldra?',
    options: ['Begge er heterozygote (Bb)', 'Begge er BB', 'Den eine er bb', 'Ingenting'],
    correct: 0,
    explain: 'Den kvite ungen er bb. Éin b kom frå kvar forelder – og begge er brune. Altså Bb.',
  },
  q_skjult: {
    by: 'tiril', q: 'Kakao er brun, og foreldra er Bb og Bb. Kva er genotypen til Kakao?',
    options: ['BB eller Bb – vi kan ikkje vite det', 'Bb', 'BB', 'bb'],
    correct: 0,
    explain: 'Både BB og Bb gir brun pels. Her gøymer fenotypen genotypen.',
  },
  // station 3: Sander – the words
  ordIntro: ['sander', 'Jeg har laget kort med alle ordene. Hjelp meg å sortere dem før prøven.'],
  sort_ord: {
    by: 'sander',
    prompt: 'Hører ordet eller eksemplet til genotypen eller fenotypen?',
    categories: ['Genotype', 'Fenotype'],
    items: [
      ['Gg', 0], ['bb', 0], ['RH', 0], ['To like varianter (homozygot)', 0],
      ['Gul ert', 1], ['Hvit pels', 1], ['Rosa løvemunn', 1], ['Det du kan se', 1],
    ],
    hint: 'Genotypen er bokstavene – genene. Fenotypen er det du ser.',
    explain: 'Genotypen skrives med bokstaver. Fenotypen er egenskapen som synes – og den påvirkes også av miljøet.',
  },
  q_ord: {
    by: 'sander', q: 'Hva er et gen?',
    options: [
      'En bit av DNA-et som er oppskrift på et protein og påvirker en egenskap',
      'Et helt kromosom',
      'En celle med kjerne',
      'Det samme som en mutasjon',
    ],
    correct: 0,
    explain: 'DNA-et er hele oppskriften. Et gen er én bit av den – én oppskrift.',
  },
  lockedCase: ['ingvild', 'Ta stasjonane først. Montren kan vente.'],
  caseIntro: [
    ['ingvild', 'Då er det tid for montren. Vel ein tittel, og skriv teksten som skal stå på skiltet.'],
  ],
  titlePrompt: 'Kva skal skiltet heite?',
  titles: ['Oppskrifta i kvar celle', 'Erter, kaninar og løvemunn', 'Arv + miljø = deg'],
  skriv: {
    by: 'ingvild',
    prompt: 'Skriv teksten til skiltet ved montren (2–4 korte setningar). Bruk minst tre fagord frå akta.',
    min: 50, key: 'montreteksten', need: 3,
    concepts: [
      { label: 'DNA', stems: ['dna'] },
      { label: 'gen', stems: ['gen(?!otyp)'] },
      { label: 'kromosom', stems: ['kromosom'] },
      { label: 'genotype', stems: ['genotyp'] },
      { label: 'fenotype', stems: ['fenotyp'] },
      { label: 'dominant', stems: ['dominant'] },
      { label: 'recessiv', stems: ['recessiv', 'resessiv'] },
      { label: 'krysningsskjema', stems: ['krysning'] },
      { label: 'mutasjon', stems: ['mutasjon'] },
      { label: 'miljø', stems: ['miljø'] },
    ],
    hint: 'Godt! Kan du òg få med {missing}? Du kan endre teksten og sende han på nytt.',
    praise: 'Flott skilt – du brukte {n} fagord.',
    thanks: 'Takk! Vi hengjer det opp slik.',
  },
  exhibitsFade: 'Dere setter tingene inn i montren: en skål med gule og grønne erter, en DNA-modell, et bilde av kaninslekta og en rosa løvemunn.',
  opened: [
    ['ingvild', 'Sjå! Montren lyser. Det andre rommet i utstillinga er opna.'],
    ['kaja', 'Erter, kaninar, løvemunn – og ei oppskrift i kvar einaste celle.'],
    ['sander', 'Og vi skrev ikke om tungerulling. Det er visst ikke så enkelt som folk tror.'],
    ['ingvild', 'Neste rom handlar om korleis alt levande er i slekt. Mutasjonane de lærte om, er der det byrjar.'],
  ],
  choiceText: 'Montren om arv på biblioteket har fått skiltet ditt: «{title}».',
  obj: {
    step_bibliotek: 'Gå til utstillingen på biblioteket (ved Brønntorget).',
    step_stations: 'Ta repetisjonsstasjonene',
    step_montre: 'Gå til montren om arv og skriv skiltet.',
    step_ute: 'Gå inn i utstillingen på biblioteket igjen.',
  },
};
