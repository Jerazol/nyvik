// Oppdrag 3: Etterpå (uke 37). Sammendrag på 3–4 setninger i Skriveverkstedet (egne ord, tre av
// nøkkelordene dine), to stjerner og et ønske fra Tiril og Kaja, og et tankekart med nøkkelordene.
// Tiril og Kaja skriver nynorsk; du og fortelleren skriver bokmål.
export default {
  title: 'Etterpå',
  tiril: [
    ['tiril', 'Viken seier at vi skal skrive samandrag. Eg hatar samandrag. Eg vil heller skrive noveller!'],
    ['tiril', 'Men greitt. Tre–fire setningar, med eigne ord. Så les vi kvarandre sine.'],
  ],
  verksted: {
    prompt: 'Skriv et sammendrag av Vikens tekst på 3–4 setninger, med dine egne ord. Bruk minst tre av nøkkelordene du merket.',
    brief: 'Et sammendrag har bare med det viktigste. Tenk: Hva er hovedpoenget? Hvilke to–tre ting forklarer teksten? Ikke kopier setninger fra teksten.',
    standard: 'nb', sentences: [3, 5], words: [30, 110], capitals: true,
    ticks: ['Jeg har fått med hovedpoenget', 'Jeg har skrevet med egne ord', 'Jeg har lest gjennom teksten min'],
    peers: [
      { by: 'tiril', name: 'Tiril', stars: { keywords: 'Du brukar nøkkelorda frå teksten, så eg skjønar kva han handlar om.', own: 'Du har skrive med eigne ord. Det er vanskeleg!', sentences: 'Det er kort og greitt – akkurat passe.', capitals: 'Setningane dine er ryddige.' },
        wish: { keywords: 'Kanskje du kan få med eitt nøkkelord til?', own: 'Nokre bitar er heilt like teksten. Kan du seie dei på din måte?', sentences: 'Prøv å halde deg til tre–fire setningar.' },
        wishDefault: 'Kanskje du kan byrje med hovudpoenget i første setning?', starDefault: 'Eg skjønar kva teksten handlar om.' },
      { by: 'kaja', name: 'Kaja', stars: { sentences: 'Du har fått plass til mykje på få setningar.', keywords: 'Orda «hjerne» og «glemme» gjer det tydeleg.', standard: 'Språket ditt er ryddig.' },
        wish: { capitals: 'Sjekk stor bokstav etter punktum.', words: 'Det blir litt kort. Kva meir forklarer teksten?' },
        wishDefault: 'Kva med eit døme frå teksten, til dømes om søvn?', starDefault: 'Det er lett å lese.' },
    ],
    model: 'Teksten forklarer hvorfor vi glemmer mye av det vi leser, og hva vi kan gjøre med det. Hjernen rydder bort det den tror er uviktig, og når vi bare leser den samme siden om igjen, tror vi at vi kan stoffet. Det virker bedre å lukke boka og gjenkalle det vi husker, å repetere litt hver dag og å sove godt.',
  },
  q_hovud: {
    by: 'forteller', q: 'Tiril vil vite: Hvilken setning er hovedpoenget i Vikens tekst?',
    options: ['«Det finnes måter å lese på som gjør at mer blir sittende.»', '«Hjernen får inn enormt mye informasjon hver dag.»', '«Det lurer oss.»', '«Søvn er ikke bortkastet tid for den som lærer.»'],
    correct: 0,
    explain: 'Hovedpoenget står i ingressen, og resten av teksten forklarer hvordan. De andre setningene er detaljer.',
    why: [null,
      'Det er en bakgrunnsopplysning om hjernen. Den forklarer hvorfor vi glemmer, men er ikke det teksten vil fram til.',
      'Den setningen er for kort til å stå alene – du må lese setningene rundt for å skjønne hva «det» er.',
      'Søvn er ett av rådene i teksten. Et hovedpoeng dekker hele teksten, ikke bare én del av den.'],
  },
  tirilDone: [['tiril', 'Kaja vil vise deg noko. Ho lagar tankekart av alt – til og med handlelista.']],
  tirilWaiting: ['tiril', 'Kaja ventar på deg ved scena.'],
  kaja: [
    ['kaja', 'Eg lagar alltid tankekart. Då ser eg korleis ting heng saman.'],
    ['kaja', 'Prøv med nøkkelorda dine! Plasser kvart ord på ei grein.'],
  ],
  tankekart: { prompt: 'Lag et tankekart: Trykk på et nøkkelord, så på greina det hører til.', centre: 'Hvorfor glemmer vi?', branches: ['Hvorfor vi glemmer', 'Det som ikke virker', 'Det som hjelper'], minPer: 1 },
  q_beste: {
    by: 'forteller', q: 'Kaja viser deg to sammendrag. Hvilket er best?',
    options: [
      '«Hjernen rydder bort det som virker uviktig. Å lese det samme om igjen lurer oss. Det hjelper å gjenkalle, repetere litt hver dag og sove godt.»',
      '«Teksten handler om hjernen. Forskere målte noe for over hundre år siden. Det er en måne på bildet på side 2. Viken skrev teksten.»',
    ],
    correct: 0,
    explain: 'Det første har med hovedpoenget og de viktigste rådene. Det andre har bare tilfeldige detaljer.',
    why: [null,
      'Det andre sammendraget forteller ikke hva teksten vil si. Bildet og hvem som skrev teksten, er uviktige detaljer.'],
  },
  outro: [
    ['kaja', 'Samandrag og tankekart er etterlesing. Då flyttar du teksten frå boka og inn i hovudet.'],
    ['forteller', 'Ragna stikker hodet ut fra kontoret.'],
    ['ragna', 'Sander og Petter treng hjelp ved bokbussen. Kan du gå ut til dei?'],
  ],
  choiceText: 'I etterlesefasen skrev du et sammendrag med egne ord og laget et tankekart av nøkkelordene dine.',
  obj: { step_tiril: 'Skriv et sammendrag sammen med Tiril i lesekroken.', step_kaja: 'Lag et tankekart med Kaja ved scenen.' },
};
