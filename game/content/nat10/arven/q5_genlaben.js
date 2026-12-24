// Oppdrag 5: Genlaben (uke 45). Videosamtale med genforsker Nadia Rahimi (oppdiktet) på naturfagrommet –
// en laptop på lærerbenken, ikke noe 3D-laboratorium. Dilemmarutenett: fordeler og risiko ved CRISPR,
// genmodifiserte planter, kloning og gentester. Så en reklame for gentest i Kildelupen.
// Nadia, Sander og fortelleren skriver bokmål; Ingvild og Kaja skriver nynorsk.
export default {
  title: 'Genlaben',
  call: [
    ['ingvild', 'I dag har vi videosamtale med ei genforskar. Kom til naturfagrommet!'],
  ],
  enterFade: 'Dere går inn på naturfagrommet …',
  board: ['Kva kan vi gjere med gen?', 'Videosamtale med genlaben'],
  roomIntro: [
    ['ingvild', 'Laptopen står på lærarbenken. Ho ringjer når som helst.'],
  ],
  benchWaiting: ['ingvild', 'Laptopen står på lærarbenken. Gå fram, så set vi i gang.'],
  call2: { name: 'Nadia Rahimi', place: 'Genlaben' },
  nadia1: [
    ['nadia', 'Hei, Nyvik! Hører dere meg? Jeg heter Nadia Rahimi, og jeg er genforsker ved et universitet.'],
    ['nadia', 'Dere har krysset erter og laget arveskjema. Vi leser DNA direkte – og noen ganger kan vi endre det.'],
    ['nadia', 'Med CRISPR kan vi klippe i DNA-et på et bestemt sted, nesten som en saks. Vi kan genmodifisere planter, vi kan klone dyr, og vi kan teste gener.'],
    ['nadia', 'Men det vi kan gjøre, er ikke alltid det vi bør gjøre. Hjelp meg å fylle ut dette rutenettet.'],
  ],
  dilemma: {
    by: 'nadia',
    prompt: 'Fordel eller risiko? Velg et kort og legg det i riktig rute.',
    cols: ['Fordel', 'Risiko'],
    techs: [
      { id: 'crispr', name: 'CRISPR (gensaks)' },
      { id: 'gmo', name: 'GMO-planter' },
      { id: 'klon', name: 'Kloning' },
      { id: 'test', name: 'Gentester' },
    ],
    cards: [
      { text: 'Kan kanskje rette opp gener som gir alvorlig sykdom', tech: 'crispr', side: 0 },
      { text: 'Saksa kan klippe på feil sted i DNA-et', tech: 'crispr', side: 1, hint: 'Er det bra eller farlig om saksa bommer?' },
      { text: 'Planter som tåler tørke eller skadedyr kan gi mer mat', tech: 'gmo', side: 0 },
      { text: 'Nye gener kan spre seg til ville slektninger av planten', tech: 'gmo', side: 1, hint: 'Kan vi styre hvor genene havner?' },
      { text: 'Kan ta vare på dyr eller planter med ønskede egenskaper', tech: 'klon', side: 0 },
      { text: 'Mange forsøk mislykkes, og like individer gir mindre genetisk mangfold', tech: 'klon', side: 1, hint: 'Tenk på potetene i Irland: Hva skjer om alle er like?' },
      { text: 'Kan finne arvelige sykdommer tidlig, så man kan få behandling', tech: 'test', side: 0 },
      { text: 'Opplysninger om genene dine kan komme på avveie', tech: 'test', side: 1, hint: 'Hvem bør få vite hva genene dine sier?' },
    ],
    wrong: 'Ikke helt. Les kortet en gang til.',
    wrongTech: 'Det kortet handler om en annen teknologi. Se på ordene i kortet.',
    pickFirst: 'Velg et kort først.',
    right: 'Rutenettet er fullt. Ingen av teknologiene er bare gode eller bare farlige. Derfor har vi lover – og derfor må vi diskutere.',
  },
  nadia2: [
    ['nadia', 'Godt jobbet. Før jeg går: Det finnes mange firmaer som selger gentester på nettet. Noen er seriøse, noen er det ikke.'],
    ['sander', 'Som den reklamen jeg fikk i går! Vent, jeg viser dere.'],
  ],
  ad: {
    kind: 'post', from: 'GenTalent – sponset innlegg', date: 'Sponset',
    title: 'Finn barnets skjulte talent i DNA-et!',
    body: [
      { t: 'Vi finner fotballgenet, musikkgenet og mattegenet!', q: 'Hvor kommer opplysningene fra?', clue: 'Talent styres av mange gener og mye trening. Det finnes ikke ett «fotballgen».' },
      ' Spytt i et rør og få svaret på 3 dager. ',
      { t: 'Forskning viser at testen er 99 % sikker.', q: 'Hvor kommer opplysningene fra?', clue: 'Hvilken forskning? Ingen kilde, ingen forsker, ingen dato.' },
      ' ',
      { t: 'Kun 499 kr – bare i dag!', q: 'Hvorfor ble det laget?', clue: 'Firmaet vil selge. «Bare i dag» skal få deg til å bestemme deg fort.' },
      ' ',
      { t: 'Prøven sendes til et laboratorium i utlandet.', q: 'Hvem står bak?', clue: 'Hvem får DNA-et ditt, og hva gjør de med det? Det står ingenting om personvern.' },
    ],
    rate: 0,
    explain: 'Reklamen lover mer enn genetikken kan gi, har ingen kilde og sier ingenting om hva som skjer med DNA-et ditt.',
  },
  nadia3: [
    ['nadia', 'Godt sett! Gener påvirker mye, men et talent står ikke skrevet i én bokstav. Og DNA-et ditt er noe av det mest personlige du har.'],
  ],
  q_kloning: {
    by: 'nadia', q: 'Hva er kloning?',
    options: [
      'Å lage et individ med nøyaktig de samme genene som et annet',
      'Å krysse to ulike arter',
      'Å flytte et gen fra en art til en annen',
      'Å teste hvilke gener du har',
    ],
    correct: 0,
    explain: 'En klon har de samme genene som originalen. Eneggede tvillinger og stiklinger av planter er naturlige kloner.',
  },
  q_gmo: {
    by: 'nadia', q: 'Hvilket svar nevner én fordel og én risiko ved genmodifisering?',
    options: [
      'Fordel: planter som tåler tørke. Risiko: genene kan spre seg til ville planter.',
      'Fordel: maten blir alltid sunnere. Risiko: ingen.',
      'Fordel: ingen. Risiko: maten blir radioaktiv.',
      'Fordel: plantene blir kloner. Risiko: plantene blir gule.',
    ],
    correct: 0,
    explain: 'Genmodifisering kan gi mer mat der det er tørt, men vi må passe på at genene ikke sprer seg ukontrollert. I Norge må GMO godkjennes etter genteknologiloven.',
  },
  bye: [
    ['nadia', 'Lykke til med utstillingen! Send meg et bilde av montren.'],
    ['kaja', 'Det var spennande. Men det er ikkje lett å vite kva som er rett.'],
    ['ingvild', 'Nei. Det er nettopp difor de må lære dette. No har vi alt vi treng til montren på biblioteket.'],
  ],
  exitFade: 'Skjermen blir svart. Dere går ut av naturfagrommet.',
  choiceText: 'Du snakket med genforskeren Nadia Rahimi, veide fordeler og risiko ved genteknologi og avslørte en gentest-reklame i Kildelupen.',
  obj: {
    step_skole: 'Gå til naturfagrommet på skolen.',
    step_laptop: 'Gå fram til laptopen på lærerbenken.',
    step_ute: 'Gå inn på naturfagrommet igjen (døra på skolen).',
  },
};
