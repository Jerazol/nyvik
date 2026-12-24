// Oppdrag 1: Tema og motiv (uke 34–35). Første møte i Skuleavisa-redaksjonen. Tirils novelle «Kassane»
// i Leseren, åtte kort sortert i motiv og tema, og temaet skrevet som én setning.
// Tiril og Kaja skriver nynorsk; Viken, Sander, du og fortelleren skriver bokmål.
export default {
  title: 'Tema og motiv',
  intro: [
    ['forteller', 'To år har gått siden 8. klasse. Nå går du i 10., og skoleåret har så vidt begynt.'],
    ['forteller', 'Sander er blitt redaktør for Skuleavisa, og han har spurt om du vil være med i redaksjonen.'],
  ],
  meet: [
    ['sander', 'Der er du! Velkommen til Skuleavisa. Vi har kontor i andre etasje, rett ved biblioteket.'],
    ['sander', 'Første nummer kommer om tre uker. Vi trenger nyheter, en tegneserie og minst to noveller.'],
    ['tiril', 'Og novellene har eg! To stykke. Men Viken seier at vi skal lese dei skikkeleg først, som i norsktimane.'],
    ['sander', 'Viken er med i redaksjonen i høst. Han sier at en redaktør må kunne lese under overflaten. Kom inn!'],
  ],
  fadeIn: 'Dere går opp trappa til redaksjonskontoret …',
  tirilWaiting: ['tiril', 'Eg sit i sofaen. Kom når du er klar!'],
  tiril: [
    ['tiril', 'Dette er «Kassane». Ho handlar om ei jente som skal flytte. Eller … det er i alle fall det som skjer.'],
    ['tiril', 'Les ho, så skal Viken vise deg kva han meiner med «under overflaten».'],
  ],
  les: { prompt: 'Les Tirils novelle «Kassane». Bla gjennom alle sidene.' },
  tirilAfter: [['tiril', 'Viken står ved tavla. Han har kort med seg – han har alltid kort med seg.']],
  vikenWaiting: ['viken', 'Les novella først, så tar vi en prat ved tavla.'],
  viken: [
    ['viken', 'Alle tekster har to lag. Motivet er det konkrete som skjer: hvem, hva, hvor.'],
    ['viken', 'Temaet er det teksten egentlig handler om. Det er større enn handlingen, og det kan gjelde hvem som helst.'],
    ['viken', 'Sorter kortene mine. Er det motiv eller tema?'],
  ],
  sort: {
    by: 'viken',
    prompt: 'Er dette motivet (det som skjer) eller et tema (det teksten egentlig handler om)?',
    categories: ['Motiv', 'Tema'],
    items: [
      ['En jente skal fortelle bestevenninnen at hun flytter', 0],
      ['To venninner spiser boller på kafeen', 0],
      ['Elleve flyttekasser i gangen', 0],
      ['En melding om et tidlig tog', 0],
      ['Å miste noen man er glad i', 1],
      ['Hvor vanskelig det er å si noe som gjør vondt', 1],
      ['Et vennskap som tåler en forandring', 1],
      ['Mot til å være ærlig', 1],
    ],
    done: 'Riktig! Motivet kan du se. Temaet må du tolke.',
  },
  q_motiv: {
    by: 'viken', q: 'Hva er motivet i «Kassane»?',
    options: ['En jente som skal fortelle bestevenninnen at hun flytter', 'Vennskap', 'At det er vanskelig å være ærlig', 'Bergen'],
    correct: 0,
    explain: 'Motivet er den konkrete situasjonen. Vennskap og ærlighet er temaer.',
  },
  write: [['viken', 'Nå skal du skrive temaet som én setning. Ikke fortell hva som skjer – si hva novella egentlig handler om.']],
  verksted: {
    prompt: 'Skriv temaet i «Kassane» som én eller to setninger. Si hva novella egentlig handler om, ikke hva som skjer.',
    brief: 'Begynn gjerne med «Novella handler om …» og fortsett med noe som kunne gjelde hvem som helst: vennskap, å miste noen, å tørre å si noe vanskelig.',
    sentences: [1, 2], words: [6, 40], capitals: true,
    concepts: { need: 1, list: [{ label: 'Et temaord', stems: ['vennskap', 'venn', 'miste', 'ærlig', 'mot', 'tap', 'savn', 'forandring', 'endring', 'vanskelig', 'redd', 'frykt', 'avskjed'] }] },
    ticks: ['Setningen min sier noe som kunne gjelde hvem som helst', 'Jeg har ikke bare gjenfortalt handlingen'],
    peers: [
      { by: 'tiril', name: 'Tiril', stars: { concepts: 'Ja! Det var akkurat det eg prøvde å få fram.', sentences: 'Kort og klart. Det er vanskeleg!' },
        wish: { concepts: 'Kan du seie det med eit ord som kunne gjelde alle, til dømes «venskap»?', sentences: 'Prøv å seie det på éi setning.' },
        wishDefault: 'Kanskje du kan få med kvifor det er så vanskeleg for Synne?', starDefault: 'Eg skjønar kva du meiner.' },
      { by: 'kaja', name: 'Kaja', stars: { capitals: 'Ryddig setning.', concepts: 'Temaet ditt er større enn handlinga. Bra!' },
        wish: { capitals: 'Sjekk stor bokstav og punktum.' },
        wishDefault: 'Kva med budskapet? Kva vil Tiril seie oss?', starDefault: 'Det er lett å forstå.' },
    ],
    model: 'Novella handler om hvor vanskelig det er å si noe som gjør vondt, og om et vennskap som tåler en forandring.',
  },
  q_tema: {
    by: 'viken', q: 'Hvilken setning sier et tema, ikke handlingen?',
    options: ['«Novella handler om å tørre å være ærlig mot noen man er glad i.»', '«Synne flytter til Bergen og forteller det til Maja i krysset.»', '«Maja sender et bilde av to kanelboller.»', '«Det står elleve flyttekasser i gangen.»'],
    correct: 0,
    explain: 'Et tema kan gjelde hvem som helst. De andre setningene forteller hva som skjer i akkurat denne novella.',
  },
  outro: [
    ['viken', 'Motiv og tema. Det første ser du, det andre må du tolke. Og en tolkning trenger belegg – det kommer vi til.'],
    ['tiril', 'Så «Kassane» handlar om venskap. Eg visste ikkje det før eg var ferdig med ho, eigentleg.'],
  ],
  choiceText: 'Du skilte mellom motiv og tema i Tirils novelle «Kassane» og skrev temaet som én setning.',
  obj: {
    step_sander: 'Møt Sander og Tiril ved skolen.',
    step_tiril: 'Les Tirils novelle i sofaen i redaksjonen.',
    step_viken: 'Snakk med Viken ved tavla.',
  },
};
