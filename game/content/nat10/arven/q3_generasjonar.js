// Oppdrag 3: Tre generasjoner (uke 43). På naturfagrommet: et arveskjema over tre generasjoner av
// Tirils kaniner (oppdiktet, forenklet modell) – hvor skjuler fenotypen genotypen? Så rød-grønn
// fargeblindhet som kjønnsbunden arv (uten navngitte personer), og i drivhuset: løvemunn, intermediær arv.
// Ingvild og Tiril skriver nynorsk; Gudrun og fortelleren skriver bokmål.
const BRUN = ['Brun pels', '#8a6040'], KVIT = ['Kvit pels', '#f4f2ec'];

export default {
  title: 'Tre generasjoner',
  call: [
    ['ingvild', 'Tiril har fortalt meg om kullet. Kom til naturfagrommet, begge to. Vi skal teikne eit arveskjema.'],
  ],
  enterFade: 'Dere går inn på naturfagrommet …',
  board: ['Tre generasjonar', 'Arveskjema · kjønnsbunden arv · intermediær arv'],
  intro: [
    ['ingvild', 'Eit arveskjema viser ein familie over fleire generasjonar. Firkant er hannkjønn, sirkel er hokjønn.'],
    ['tiril', 'Eg har skrive ned alt om kaninane mine. Bestemora til Snø var kvit. Ho heitte Snøfnugg.'],
    ['ingvild', 'Fint. I skulen lagar vi ikkje arveskjema over våre eigne familiar. Men ei kaninslekt går fint.'],
    ['ingvild', 'Nokre genotypar kan vi vite sikkert. Andre kan vi ikkje vite – fenotypen gøymer dei. Finn ut kva som er kva.'],
  ],
  benchWaiting: ['ingvild', 'Arveskjemaet er på skjermen ved lærarbenken.'],
  skjema: {
    by: 'ingvild',
    prompt: 'Kaninslekta til Tiril. Kvit pels er recessiv (bb). Klikk på kvar «?» og vel genotypen. Er det umogleg å vite, vel «BB eller Bb».',
    pheno: { brun: BRUN, kvit: KVIT },
    options: ['BB', 'Bb', 'bb', 'B?'],
    optionText: { 'B?': 'BB eller Bb' },
    people: [
      { id: 'bamse', name: 'Bamse', sex: 'm', gen: 0, x: 150, pheno: 'brun', geno: 'B?' },
      { id: 'snofnugg', name: 'Snøfnugg', sex: 'f', gen: 0, x: 260, pheno: 'kvit', geno: 'bb', given: true },
      { id: 'kanel', name: 'Kanel', sex: 'm', gen: 1, x: 110, pheno: 'brun', geno: 'Bb' },
      { id: 'mokka', name: 'Mokka', sex: 'f', gen: 1, x: 300, pheno: 'brun', geno: 'Bb' },
      { id: 'pepper', name: 'Pepper', sex: 'm', gen: 1, x: 420, pheno: 'brun', geno: 'Bb' },
      { id: 'kakao', name: 'Kakao', sex: 'm', gen: 2, x: 270, pheno: 'brun', geno: 'B?' },
      { id: 'sno', name: 'Snø', sex: 'f', gen: 2, x: 360, pheno: 'kvit', geno: 'bb', given: true },
      { id: 'notti', name: 'Nøtti', sex: 'f', gen: 2, x: 450, pheno: 'brun', geno: 'B?' },
    ],
    couples: [['bamse', 'snofnugg', ['kanel', 'mokka']], ['mokka', 'pepper', ['kakao', 'sno', 'notti']]],
    legend: 'Firkant = hannkjønn · sirkel = hokjønn · fargen = pelsfargen',
    wrong: '{n} stemmer ikkje enno. Tips: Ein unge får éin variant frå kvar forelder. Kva må ein brun unge av ei kvit mor ha fått?',
    right: 'Rett! Kanel og Mokka må vere Bb – mora deira var bb. Pepper må vere Bb fordi Snø er bb. Men Bamse, Kakao og Nøtti? Det veit vi ikkje. Der gøymer fenotypen genotypen.',
  },
  afterSkjema: [
    ['tiril', 'Så Kakao og Nøtti kan vere berarar – eller ikkje. Det ser ein ikkje på dei.'],
    ['ingvild', 'Nettopp. No eit døme frå menneske, som er godt kjent i forskinga: raud-grøn fargeblindheit.'],
    ['ingvild', 'Genet ligg på X-kromosomet. Jenter har to X, gutar har eitt X og eitt Y. Vi brukar ein tenkt familie utan namn.'],
  ],
  fargeblind: {
    by: 'ingvild', kind: 'person', alleles: ['XR', 'Xr', 'Y'],
    prompt: 'Ei mor som er berar (XᴿXʳ) og ein far som ser fargar normalt (XᴿY). R = normalt fargesyn, r = raud-grøn fargeblind. Fyll ut skjemaet.',
    mother: { name: 'mor', geno: ['XR', 'Xr'] }, father: { name: 'far', geno: ['XR', 'Y'] },
    pheno: {
      XRXR: ['Jente, ser fargar', '#4a9a5a'], XRXr: ['Jente, berar', '#9ac8a0'], XrXr: ['Jente, fargeblind', '#c0392b'],
      XRY: ['Gut, ser fargar', '#4a9a5a'], XrY: ['Gut, fargeblind', '#c0392b'],
    },
    wrongFill: 'Nokre ruter stemmer ikkje. Ta éin frå toppen og éin frå sida. Y kjem alltid frå faren.',
    filled: 'Rett! Kvar rute er eitt mogleg barn.',
    predict: {
      prompt: 'Kven av borna kan bli raud-grøn fargeblinde?',
      options: ['Halvparten av gutane, ingen av jentene', 'Alle jentene', 'Ingen', 'Alle barna'],
      correct: 0,
      wrong: 'Sjå på rutene: Kven har berre r og ingen R?',
      right: 'Rett. Jentene har alltid ein R frå faren. Gutane har berre eitt X – frå mora.',
    },
    note: 'Raud-grøn fargeblindheit er vanleg: om lag 8 av 100 gutar og under 1 av 100 jenter i Noreg. Det er ein variant av fargesynet, og dei fleste merkar lite til det i kvardagen.',
  },
  q_fargeblind: {
    by: 'ingvild', q: 'Kvifor er raud-grøn fargeblindheit vanlegare hos gutar enn hos jenter?',
    options: [
      'Genet ligg på X-kromosomet, og gutar har berre eitt X – éin r er nok',
      'Gutar har dårlegare auge',
      'Genet ligg på Y-kromosomet',
      'Jenter får det berre frå mora',
    ],
    correct: 0,
    explain: 'Ei jente må få r frå begge foreldra for å bli fargeblind. Ein gut treng berre éin r – på det eine X-et sitt.',
  },
  outro: [
    ['ingvild', 'Éin ting til: Ikkje alle gen er dominante eller recessive. Gudrun har eit godt døme i drivhuset.'],
    ['tiril', 'Løvemunnane hennar! Eg såg dei. Det var rosa blomar der òg.'],
  ],
  exitFade: 'Dere går ut av naturfagrommet og bort til drivhuset.',
  greenFade: 'Dere går inn i drivhuset …',
  lovemunnIntro: [
    ['gudrun', 'Løvemunn! Jeg krysset en rød med en hvit. Og alle blomstene ble … rosa.'],
    ['gudrun', 'Ingen av fargene vinner. Den rosa blomsten har én rød og én hvit variant, og får litt av begge.'],
    ['gudrun', 'Nå har jeg krysset to rosa med hverandre. Hva tror du skjer?'],
  ],
  flowerWaiting: ['gudrun', 'Løvemunnene står på benken langs sørveggen.'],
  lovemunn: {
    by: 'gudrun', kind: 'blomst', alleles: ['R', 'H'],
    prompt: 'Rosa × rosa løvemunn. R = rød, H = hvit. Ingen av dem er dominant. Fyll ut krysningsskjemaet.',
    mother: { name: 'rosa blomst', geno: ['R', 'H'] }, father: { name: 'rosa blomst', geno: ['R', 'H'] },
    pheno: { RR: ['Rød', '#c8303a', 'Røde'], RH: ['Rosa', '#f090b0', 'Rosa'], HH: ['Hvit', '#f6f4ee', 'Hvite'] },
    wrongFill: 'Noen ruter stemmer ikke. Ta én bokstav fra toppen og én fra siden.',
    filled: 'Riktig! Her får RH sin egen farge.',
    predict: {
      prompt: 'Hvordan blir blomstene, omtrent?',
      options: ['1 rød : 2 rosa : 1 hvit', 'Alle rosa', '3 røde : 1 hvit', '1 rød : 1 hvit'],
      correct: 0,
      wrong: 'Tell rutene med RR, RH og HH.',
      right: 'Riktig. Ved intermediær arv kan du se genotypen på fenotypen: Rosa er alltid RH.',
    },
    count: { button: 'Se på blomstene som har sprunget ut', n: 32, seed: 5, label: 'Blomster', hideGeno: true, after: 'Omtrent én rød for hver hvit, og dobbelt så mange rosa.' },
  },
  q_intermediar: {
    by: 'gudrun', q: 'Hva er intermediær arv?',
    options: [
      'Når ingen genvariant er dominant, så den heterozygote får en blanding av fenotypene',
      'Når den dominante varianten alltid vinner',
      'Når en egenskap hopper over en generasjon',
      'Når genet ligger på X-kromosomet',
    ],
    correct: 0,
    explain: 'Rød × hvit gir rosa løvemunn. Begge variantene synes litt – ingen av dem skjuler den andre.',
  },
  bye: [
    ['gudrun', 'Rosa var min mors yndlingsfarge. Hun hadde løvemunn under vinduet i 1945, ser du.'],
    ['tiril', 'Takk, Gudrun! No har vi tre slags arv: dominant, kjønnsbunden og intermediær.'],
  ],
  choiceText: 'Du laget et arveskjema over tre generasjoner kaniner og fant hvem som må være bærere – og hvem vi ikke kan vite noe om.',
  obj: {
    step_skole: 'Gå til naturfagrommet på skolen.',
    step_skjema: 'Gå til lærerbenken og lag arveskjemaet.',
    step_ute: 'Gå inn på naturfagrommet igjen (døra på skolen).',
    step_drivhus: 'Gå til løvemunnene i drivhuset til Gudrun.',
    step_drivhus_ute: 'Gå inn i drivhuset til Gudrun.',
  },
};
