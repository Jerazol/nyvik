// Oppdrag 3: Konflikten (uke 36–37). Tirils andre novelle, «Laurdagskveld»: hendelsene i rekkefølge på
// spenningskurven med vendepunktet øverst, ytre og indre konflikt, og direkte og indirekte personskildring.
export default {
  title: 'Konflikten',
  sander: [
    ['sander', 'Les den, og si hva du tenker. Jeg vil sette hendelsene på en spenningskurve ved siden av novella i avisa.'],
  ],
  les: { prompt: 'Les Tirils novelle «Laurdagskveld». Bla gjennom alle sidene.' },
  sanderMid: [['sander', 'Okei. Sett hendelsene i riktig rekkefølge, og gjør vendepunktet til toppen av kurven.']],
  rekke: {
    prompt: 'Sett hendelsene i «Laurdagskveld» i rekkefølge. Gjør så vendepunktet til det høyeste punktet på spenningskurven.',
    items: [
      'Jonas sier at han kanskje kommer på festen',
      'Ola sender meldinger, og Jonas skriver at han er syk',
      'Mamma spør om det er på grunn av i fjor',
      'Jonas ser lysene fra naustet og vet ikke hva han vil',
      'Ida sender en melding: «Du er heller ikkje der?»',
      'Jonas går ned på brygga og setter seg ved Ida',
    ],
    curve: { climax: 4 },
    wrong: 'Ikke helt. Les novella på nytt: Hva skjer først, og hva får Jonas til å reise seg?',
    done: 'Bra! Meldingen fra Ida er vendepunktet. Etter den gjør Jonas noe nytt.',
  },
  q_konflikt: {
    by: 'sander', q: 'Er konflikten i «Laurdagskveld» indre, ytre eller begge deler?',
    options: ['Begge: Jonas vil være med, men er redd (indre), og Ola og mamma presser på (ytre)', 'Bare ytre: Ola er sur på Jonas', 'Bare indre: Jonas er syk', 'Ingen konflikt: Jonas vil bare være hjemme'],
    correct: 0,
    explain: 'Jonas vil to ting samtidig – det er en indre konflikt. Meldingene fra Ola og spørsmålene fra mamma er ytre press.',
  },
  sanderDone: [['sander', 'Tiril vil snakke med deg om personene. Hun er ved tavla.']],
  sanderWaiting: ['sander', 'Tiril venter ved tavla.'],
  tiril: [
    ['tiril', 'Eg prøvde å skildre Jonas og Ida på to måtar. Nokre gonger seier eg rett ut korleis dei er. Andre gonger må lesaren skjøne det sjølv.'],
    ['tiril', 'Kan du sortere setningane? Er det direkte eller indirekte personskildring?'],
  ],
  sort: {
    by: 'tiril',
    prompt: 'Seier forteljaren rett ut korleis personen er (direkte), eller må lesaren skjøne det ut frå det personen gjer (indirekte)?',
    categories: ['Direkte', 'Indirekte'],
    items: [
      ['«Jonas har alltid vore ein stille gut.»', 0],
      ['«Ida er ei roleg jente som helst er åleine.»', 0],
      ['«Han skriv «er litt sjuk», slettar det, skriv det igjen og sender.»', 1],
      ['«Jonas snur seg mot veggen.»', 1],
      ['«Ho flyttar seg litt, så det blir plass.»', 1],
      ['«Han ser ikkje mot naustet ein einaste gong.»', 1],
    ],
    done: 'Rett! Det meste i ei novelle er indirekte. Lesaren får gjere jobben.',
  },
  q_vendepunkt: {
    by: 'tiril', q: 'Kvar snur novella?',
    options: ['Når Ida sender meldinga, og Jonas set seg opp', 'Når mamma bankar på døra', 'Når Ola sender den første meldinga', 'Heilt på slutten, når Jonas seier hei'],
    correct: 0,
    explain: 'Fram til meldinga frå Ida blir Jonas liggjande. Etter ho gjer han noko nytt. Det er vendepunktet.',
  },
  outro: [
    ['tiril', 'Men Sander skjønar framleis ikkje kvifor Jonas blir heime. Eg vil ikkje skrive det rett ut!'],
    ['forteller', 'Ánde snur seg fra pulten der han tegner.'],
    ['ande', 'Du trenger ikke skrive det rett ut. Det står der jo. Vi må bare vise Sander hvor.'],
  ],
  choiceText: 'Du satte hendelsene i «Laurdagskveld» på en spenningskurve, fant vendepunktet og skilte mellom indre og ytre konflikt og mellom direkte og indirekte personskildring.',
  obj: {
    step_sander: 'Les Tirils andre novelle sammen med Sander.',
    step_tiril: 'Snakk med Tiril om personene, ved tavla.',
  },
};
