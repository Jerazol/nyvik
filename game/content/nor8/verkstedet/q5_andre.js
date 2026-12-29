// Oppdrag 5: Les andres (uke 46). Eleven leser utkastene til Petter (bokmål) og Tiril (nynorsk), gir «to
// stjerner og et ønske» fra sjekklista, og finner tre feil i ett avsnitt hos Petter. Til slutt havner
// fortellingen i Skrivemappa. Ragna og Tiril skriver nynorsk; du, Petter og fortelleren skriver bokmål.
export default {
  title: 'Les andres',
  ragna: [
    ['ragna', 'Det beste ein forfattar kan få, er ein god lesar. I dag les de kvarandre.'],
    ['ragna', 'Regelen er enkel: to stjerner og eit ønske. Stjernene er det som fungerer. Ønsket er éin ting som kan bli betre. Aldri meir enn éin.'],
  ],
  petter: [
    ['petter', 'Okei, her er min. Den handler om fotball. Den er nesten bare replikker, for det er sånn folk snakker.'],
    ['petter', 'Vær ærlig. Men ikke for ærlig.'],
  ],
  lesPetter: { prompt: 'Les Petters fortelling. Etterpå gir du ham to stjerner og et ønske.' },
  responsPetter: {
    prompt: 'Gi Petter respons: to stjerner og et ønske.', name: 'Petter',
    items: [
      { id: 'replikk', text: 'Mange og levende replikker', has: true },
      { id: 'problem', text: 'Et tydelig problem: de må vinne for å fortsette', has: true },
      { id: 'skildring', text: 'Skildring med sanseinntrykk – hva vi ser, hører og lukter', has: false },
      { id: 'tanke', text: 'Tankereferat – hva jeg-personen tenker og føler', has: false },
      { id: 'hoydepunkt', text: 'Et høydepunkt som får god plass', has: false },
    ],
    wrongStar: 'Les teksten en gang til – finnes det virkelig i Petters fortelling?',
    wrongWish: 'Det har Petter allerede. Hva mangler i teksten hans?',
  },
  feil: {
    prompt: 'Midt i fortellingen, fra «etter ti minutter» til stolpen, er det tre feil. Trykk på de tre setningene med feil.',
    explain: 'Se etter: stor bokstav, tegn foran replikker, og to personer som snakker på samme linje.',
    hint: 'Én setning mangler stor bokstav. Én replikk mangler tankestrek. To personer snakker på samme linje.',
  },
  petterDone: [
    ['petter', 'Huff. Ja, jeg ser det. «Treneren ropte kom igjen gutter» – det skal jo være en replikk.'],
    ['petter', 'Og skildring … Kanskje jeg kan skrive hvordan gresset luktet etter regnet? Det husker jeg faktisk.'],
  ],
  tiril: [
    ['tiril', 'Her er mi. Eg er redd ho er litt … stille.'],
  ],
  lesTiril: { prompt: 'Les Tirils fortelling. Etterpå gir du henne to stjerner og et ønske.' },
  responsTiril: {
    prompt: 'Gi Tiril respons: to stjerner og et ønske.', name: 'Tiril',
    items: [
      { id: 'skildring', text: 'Skildring med mange sanseinntrykk', has: true },
      { id: 'avsnitt', text: 'Ryddige avsnitt', has: true },
      { id: 'replikk', text: 'Replikker som får personene til å leve', has: false },
      { id: 'handling', text: 'Handling – at det skjer noe', has: false },
      { id: 'hoydepunkt', text: 'Et problem og et høydepunkt', has: false },
    ],
    wrongStar: 'Les teksten en gang til – finnes det virkelig i Tirils fortelling?',
    wrongWish: 'Det har Tiril allerede. Hva mangler i teksten hennes?',
  },
  q_hjelp: {
    by: 'forteller', q: 'Hvilken endring ville hjulpet Tirils fortelling mest?',
    options: ['Et problem som skaper spenning – noe som må løses', 'Enda flere sanseinntrykk', 'Kortere avsnitt', 'En annen tittel'], correct: 0,
    explain: 'Tiril skildrer allerede godt. Det som mangler, er et problem og et høydepunkt – noe som driver fortellingen framover.',
    why: [null,
      'Tiril skildrer allerede med mange sanseinntrykk. Det er en av stjernene hennes.',
      'Avsnittene hennes er allerede ryddige. Det løser ikke at det skjer lite.',
      'En ny tittel endrer ikke det som skjer i teksten. Fortellingen mangler noe som driver den framover.'],
  },
  tirilDone: [
    ['tiril', 'Eit problem. Ja. Kanskje båten ute på fjorden ikkje skal vere der? Kanskje det er bestefar sin?'],
    ['tiril', 'Takk. No veit eg kva eg skal skrive vidare på.'],
  ],
  outro: [
    ['ragna', 'Fire linser, tre opningar, ei heil forteljing og to lesarar. Det er ei god økt.'],
    ['ragna', 'Forteljinga di ligg i Skrivemappa no. Før jul skal vi skrive den siste sida på «Lykta» – og finne ut kven som skreiv ho.'],
  ],
  mappa: { speaker: 'ragna', text: 'Vil du laste ned Skrivemappa med tekstane dine frå denne akta, så du kan levere ho til læraren?', options: ['Ja, last ned Skrivemappa', 'Nei, ikke nå'] },
  endFade: 'Du går ut av biblioteket. Det har sluttet å regne …',
  choiceText: 'Du ga Petter og Tiril to stjerner og et ønske hver, og fant tre feil i Petters avsnitt.',
  obj: { step_petter: 'Les Petters fortelling sammen med ham.', step_tiril: 'Les Tirils fortelling sammen med henne.' },
};
