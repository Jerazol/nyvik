// Oppdrag 2: Den siste siden (uke 48). Skriv den siste siden av «Lykta» – åpen eller lukket – og begrunn valget.
// Lovsteinen viser scenen du skrev. Oldemor Gudrun avslører hvem som skrev manuset.
// Ragna skriver nynorsk; du, Gudrun, Hanna og fortelleren skriver bokmål.
export default {
  title: 'Den siste siden',
  ragna: [
    ['ragna', 'No er det di tur. Her er dei åtte arka av «Lykta». Det siste sluttar midt i ei setning.'],
    ['forteller', '«Baaten gled inn mot naustet. En skikkelse reiste sig i baugen, og Hanna holdt lykten frem. Da hun saa hvem det var, …»'],
    ['ragna', 'Kven var det i båten? Og skal lesaren få vite det? Du bestemmer.'],
  ],
  type: { prompt: 'Hva slags slutt vil du skrive?', options: ['En lukket slutt – leseren får vite hvordan det gikk', 'En åpen slutt – leseren må tenke selv'] },
  hvem: { prompt: 'Hvem står i båten i din slutt?', options: ['Far, våt og sliten, men i live', 'Gamle Mons, som rodde ut likevel', 'En fremmed fra en annen båt', 'Det vet ingen – skikkelsen er bare en skygge'] },
  verksted: {
    prompt: 'Skriv den siste siden av «Lykta». Begynn der arket slutter: «Da hun så hvem det var, …» Skriv på ditt eget språk – du trenger ikke skrive gammeldags.',
    words: [40, 220], sentences: [4], capitals: true, openings: true,
    ticks: ['Slutten passer til resten av fortellingen', 'Jeg har vist hva Hanna føler, ikke bare sagt det', 'Slutten er den typen jeg valgte (åpen eller lukket)'],
    peers: [
      { by: 'tiril', name: 'Tiril', stars: { openings: 'Setningane dine startar ulikt. Det gir rytme.', sentences: 'Du gir Hanna tid. Det likar eg.' },
        wish: { sentences: 'Kan du skrive litt meir? Eg vil vere på odden lenger.' }, wishDefault: 'Kva høyrer Hanna? Lyden av stormen kunne vore med.', starDefault: 'Eg fekk frysningar.' },
      { by: 'petter', name: 'Petter', stars: { capitals: 'Lett å lese.', words: 'Passe lang – jeg ble ikke lei.' },
        wish: { openings: 'Mange setninger begynner likt. Prøv å bytte på.' }, wishDefault: 'Kan du si hva Hanna gjør med lykta til slutt?', starDefault: 'Jeg ville lest videre.' },
    ],
    model: 'Da hun så hvem det var, slapp hun nesten lykta. Det var far. Han var våt til skinnet, og skjegget var hvitt av salt. «Jeg så lyset ditt,» sa han. «Uten det hadde jeg rodd rett på skjærene.» Hanna sa ingenting. Hun bare holdt lykta høyt, helt til båten lå trygt i naustet.',
  },
  begrunn: {
    prompt: 'Begrunn valget ditt med to setninger: Hvorfor valgte du akkurat denne slutten?',
    words: [12, 80], sentences: [2, 4], capitals: true, connectives: { need: 1 },
    ticks: ['Jeg har sagt hva slutten gjør med leseren'],
    model: 'Jeg valgte en lukket slutt fordi Hanna har ventet hele natta og fortjener å få far hjem. Leseren har også ventet, derfor får leseren vite hvordan det gikk.',
  },
  steinen: [
    ['ragna', 'Vil du sjå scena di? Lovsteinen ventar. Eg trur «Lykta» vil bli ferdig no.'],
  ],
  portal: ['Rundt 1920', 'Inn i fortellingen – den siste siden'],
  arrive: [['forteller', 'Stormen river i naustet. Hanna står på odden med lykta. Ute i mørket kommer et lys nærmere …']],
  hannaLukket: [['hanna', 'Far! Det er far!']],
  hannaApen: [['hanna', 'Hvem er du? Svar meg!']],
  tilbake: 'Lyset fra lykta blir svakere, og du står ved lovsteinen igjen …',
  gudrunInn: 'Du går tilbake til biblioteket. Oldemor Gudrun har kommet …',
  gudrun: [
    ['gudrun', 'Der er du! Jeg har funnet den. Den håndskriften som ikke ga meg fred.'],
    ['gudrun', 'Se her: bestemors dagbok fra loftet. Samme blekk, samme bokstaver som i «Lykta».'],
    ['ragna', 'Så det var bestemora di som skreiv manuset?'],
    ['gudrun', 'Astrid. Bestemor Astrid. Hun var tjuefire år i 1920, og faren hennes var fisker – med båten «Svanen».'],
    ['gudrun', 'Den natta i stormen stod hun selv på odden med lykt. I fortellingen gjorde hun seg om til en pike på tolv.'],
  ],
  lesDagbok: { prompt: 'Les siden fra Astrids dagbok. Hvorfor skrev hun aldri den siste siden?' },
  gudrunEtter: [
    ['gudrun', '«Den som finner den, faar skrive den.» Det var visst deg, vennen.'],
    ['ragna', 'Då skal «Lykta» stå først i Nyvik-boka – med Astrid sitt namn og di slutt.'],
  ],
  q_hvorfor: {
    by: 'gudrun', q: 'Hvorfor skrev Astrid aldri den siste siden?',
    options: ['Hun kunne ikke velge mellom en slutt som var for lett og en som ikke var sann', 'Hun ble lei av fortellingen', 'Faren hennes kom aldri hjem', 'Hun mistet manuset i stormen'],
    correct: 0,
    explain: 'En lukket slutt føltes for lett for henne, og en åpen slutt føltes ikke sann. Derfor lot hun siden ligge tom.',
    why: [null,
      'I dagboka skriver hun at hun har skrevet på «Lykta» hver kveld i tre uker. Hun var ikke lei – hun sto fast.',
      'Gudrun forteller at faren kom hjem den natta. Det var nettopp det som gjorde slutten vanskelig å skrive.',
      'Manuset lå trygt i arkivet i hundre år. Det var bare den siste siden som aldri ble skrevet.'],
  },
  choiceText: 'Du skrev den siste siden av «Lykta», begrunnet valget ditt, og fikk vite at forfatteren var Astrid, oldemor Gudruns bestemor.',
  obj: { step_inn: 'Gå inn i biblioteket.', step_ragna: 'Snakk med Ragna ved arbeidsbordet.', step_steinen: 'Gå til lovsteinen og se scenen du skrev.', step_scene: 'Snakk med Hanna på odden.', step_gudrun: 'Gå tilbake til biblioteket. Gudrun venter.' },
};
