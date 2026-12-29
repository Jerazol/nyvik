// Oppdrag 4: Riktig verktøy (uke 38). Fire tekster fra innleveringskassa i bokbussen: en rutetabell, en
// oppskrift, en fortelling og en lærebokside. Velg lesemåte for hver, og skriv tre setninger om hvordan du leser.
// Sander, Petter, du og fortelleren skriver bokmål.
export default {
  title: 'Riktig verktøy',
  goOut: [['forteller', 'Bokbussen står parkert i gata utenfor biblioteket. Gå ut bakdøra.']],
  sander: [
    ['sander', 'Ragna ba oss sortere innleveringskassa i bokbussen. Det er alt mulig her.'],
    ['petter', 'En rutetabell, en oppskrift, en fortelling og en side fra en lærebok. Skal vi lese alt sammen likt? Da blir vi her til jul.'],
  ],
  maate: {
    by: 'petter', prompt: 'Hvordan leser du denne teksten? Velg lesemåten som passer best.',
    ways: ['Skumlese: få oversikt raskt', 'Letelese: finne én bestemt opplysning', 'Nærlese: lese nøye for å forstå og huske', 'Lese for opplevelsen'],
    items: [
      { key: 'rute', task: 'Du lurer på når bokbussen står ved Nordvika skule.', accept: [1], explain: 'Du trenger bare én opplysning. Let etter «Nordvika» og les klokkeslettet – resten kan du hoppe over.' },
      { key: 'oppskrift', task: 'Du skal bake vafler i kveld.', accept: [0, 2], explain: 'Skumles først for å se om du har alt du trenger. Så nærleser du trinnene mens du baker.' },
      { key: 'forteljing', task: 'Tiril har gitt deg begynnelsen på novellen sin.', accept: [3], explain: 'En fortelling leser du for å leve deg inn i den. Du trenger ikke pugge detaljer.' },
      { key: 'fagbok', task: 'Du har prøve i naturfag på fredag.', accept: [2], explain: 'Fagstoff må du forstå og huske. Les nøye, stopp ved begrepene og test deg selv etterpå.' },
    ],
  },
  sanderDone: [['petter', 'Så jeg trenger ikke lese hele rutetabellen? Det er det beste jeg har hørt i dag.']],
  petter: [
    ['petter', 'Kan du skrive tre setninger om hvordan du leser? Jeg skal prøve å lære det av deg.'],
  ],
  verksted: {
    prompt: 'Skriv minst tre setninger om hvordan du leser ulike tekster. Bruk minst to av ordene skumlese, letelese, nærlese og opplevelse.',
    standard: 'nb', sentences: [3, 7], words: [20, 120], capitals: true, openings: true,
    concepts: { need: 2, list: [{ label: 'skumlese', stems: ['skumles'] }, { label: 'letelese', stems: ['leteles', 'lete'] }, { label: 'nærlese', stems: ['nærles'] }, { label: 'opplevelse', stems: ['oppleve'] }, { label: 'nøkkelord', stems: ['nøkkelord'] }] },
    ticks: ['Jeg har gitt eksempler på tekster', 'Jeg har forklart hvorfor jeg leser ulikt'],
    peers: [
      { by: 'petter', name: 'Petter', stars: { concepts: 'Du bruker de riktige ordene. Nå skjønner jeg forskjellen.', sentences: 'Det er kort nok til at jeg orket å lese det.', openings: 'Setningene dine starter forskjellig, så det blir ikke kjedelig.' },
        wish: { concepts: 'Kan du ta med ordet nærlese? Det er det jeg trenger før prøven.', sentences: 'Kanskje én setning til?' }, wishDefault: 'Kan du gi et eksempel fra din egen lesing?', starDefault: 'Jeg skjønte hva du mente.' },
      { by: 'sander', name: 'Sander', stars: { concepts: 'Fint at du skiller mellom lesemåtene.', capitals: 'Ryddig skrevet.', standard: 'Lett å lese.' },
        wish: { openings: 'Tre setninger starter likt. Bytt om på én av dem.' }, wishDefault: 'Hva gjør du når du leser på telefonen? Det kunne vært med.', starDefault: 'Det var tydelig.' },
    ],
    model: 'Når jeg leser en rutetabell, leteleser jeg etter den ene opplysningen jeg trenger. En fagbok må jeg nærlese, og da stopper jeg ved nøkkelord og begreper. Fortellinger leser jeg for opplevelsen, så der lar jeg meg rive med. Før jeg begynner på en lang tekst, skumleser jeg ofte overskriftene for å få oversikt.',
  },
  q_hvorfor: {
    by: 'sander', q: 'Hvorfor leser vi en fortelling på en annen måte enn en lærebokside?',
    options: ['Fortellingen leser vi for opplevelsen, læreboka for å forstå og huske fagstoff', 'Fortellinger er alltid kortere', 'Lærebøker er alltid skrevet på nynorsk', 'Det er ingen forskjell'],
    correct: 0,
    explain: 'Lesemåten følger formålet: Hvorfor leser du, og hva slags tekst er det?',
    why: [null,
      'Det finnes både korte og lange fortellinger og lærebøker. Lengden avgjør ikke hvordan du leser.',
      'Lærebøker finnes både på bokmål og nynorsk, og målformen avgjør ikke lesemåten.',
      'Tenk på hva du vil med lesingen: En fortelling vil du leve deg inn i, mens fagstoff skal forstås og huskes til prøven.'],
  },
  outro: [
    ['sander', 'Ragna spør om du kan komme inn igjen. Det er noe med hobbykvelden på fredag.'],
  ],
  petterWaiting: ['petter', 'Jeg står her. Jeg venter på de tre setningene dine.'],
  choiceText: 'Du valgte lesemåte etter tekst og formål: letelesing i rutetabellen, skumlesing og nærlesing i oppskriften og læreboka, og lesing for opplevelsen i fortellingen.',
  obj: { step_ut: 'Gå ut av biblioteket til bokbussen.', step_sander: 'Hjelp Sander og Petter ved bokbussen.', step_petter: 'Skriv tre setninger til Petter om hvordan du leser.' },
};
