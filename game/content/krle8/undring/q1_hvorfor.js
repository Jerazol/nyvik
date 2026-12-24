// Oppdrag 1 – Hvorfor? Du passer Liv (5), Petters lillesøster, mens Guro er på jobb. Liv spør «hvorfor?»
// om alt, ved brygga, ved kafeen og ved fontena. Du samler åtte spørsmål og sorterer dem.
export default {
  call: [
    ['forteller', 'Første uke i 8. klasse. I KRLE skal klassen lage en podkast: «Undringspodden – Nyvik tenker, tror og tviler». Første tema er undring.'],
    ['forteller', 'Men først en annen jobb. Storesøstera di, Guro, står nede ved brygga med en liten jente i gul regnjakke.'],
  ],
  guro: [
    ['guro', 'Der er du! Kan du passe Liv i en time? Petter har trening, og jeg må på jobb i avisa.'],
    ['du', 'Klart. Hvor vanskelig kan det være?'],
    ['guro', 'Hun spør «hvorfor» om alt. ALT. Svar så godt du kan, og skriv ned de spørsmålene du ikke klarer å svare på.'],
    ['guro', 'Det er jo filosofi, sier læreren hennes i barnehagen. Lykke til!'],
    ['liv', 'Hei! Hvorfor heter du det du heter?'],
  ],
  // the three stops: each gives questions for the notebook
  brygge: [
    ['liv', 'Hvorfor flyter båten? Den er jo kjempetung!'],
    ['du', 'Den skyver vekk masse vann, og vannet skyver tilbake. Det har vi lært i naturfag.'],
    ['liv', 'Hvorfor er himmelen blå da?'],
    ['du', 'Det har med lyset fra sola å gjøre … Det kan forskerne svare på.'],
    ['liv', 'Hvorfor har noen båt og ikke andre? Er det rettferdig?'],
    ['du', 'Hm. Den skriver jeg ned.'],
  ],
  kafe: [
    ['liv', 'Kan jeg få is? Hvor mye koster en is?'],
    ['du', 'Tretti kroner. Den var lett.'],
    ['liv', 'Hvorfor blir isen til vann?'],
    ['du', 'Den smelter når den blir varm. Naturfag igjen.'],
    ['liv', 'Hvis jeg sier at jeg ikke har fått is, så får jeg en til. Er det galt å lyve hvis man er snill etterpå?'],
    ['du', 'Den … skriver jeg også ned.'],
  ],
  fontene: [
    ['liv', 'I natt drømte jeg at jeg kunne fly. Var det ekte? Hvordan vet jeg at jeg ikke drømmer nå?'],
    ['du', 'Fordi … Jeg vet faktisk ikke.'],
    ['liv', 'Når går bussen hjem?'],
    ['du', 'Halv fem. Den står på skiltet.'],
    ['liv', 'Hvorfor finnes det noe i det hele tatt? Hvorfor er det ikke bare ingenting?'],
    ['forteller', 'Du åpner munnen. Ingenting kommer ut. Liv ser fornøyd på deg.'],
    ['liv', 'Du vet ikke! Ingen vet!'],
  ],
  // the stops' toasts
  collected: ['3 av 8 spørsmål skrevet ned', '6 av 8 spørsmål skrevet ned', '8 av 8 spørsmål skrevet ned'],
  sort: {
    by: 'du',
    prompt: 'Spørsmålene i notatboka di. Noen kan forskerne svare på, noen kan du slå opp eller ordne, og noen er filosofiske. Sorter.',
    categories: ['Filosofisk', 'Naturfaglig', 'Praktisk'],
    items: [
      ['Hvorfor finnes det noe i det hele tatt?', 0], ['Er det galt å lyve hvis man er snill etterpå?', 0], ['Hvordan vet jeg at jeg ikke drømmer nå?', 0],
      ['Hvorfor flyter båten?', 1], ['Hvorfor er himmelen blå?', 1], ['Hvorfor blir isen til vann?', 1],
      ['Hvor mye koster en is?', 2], ['Når går bussen hjem?', 2],
    ],
    hint: 'Kan du finne svaret ved å måle, gjøre et forsøk eller slå det opp? Da er det ikke et filosofisk spørsmål.',
    explain: 'De filosofiske spørsmålene kan ikke løses med målinger eller et busskilt. Folk svarer ulikt – og kan likevel begrunne svarene sine.',
  },
  q_filosofisk: {
    by: 'forteller', q: 'Hva gjør et spørsmål filosofisk?',
    options: [
      'Det kan ikke besvares ved å måle eller slå opp, og folk kan begrunne ulike svar',
      'Det er et vanskelig spørsmål med et svar bare eksperter kjenner',
      'Det handler alltid om Gud',
      'Det er et spørsmål som ingen bryr seg om',
    ],
    correct: 0,
    explain: 'Filosofiske spørsmål handler om ting som rettferdighet, sannhet, kunnskap og det gode. De kan ikke måles – men man kan tenke grundig og gi gode grunner.',
  },
  q_male: {
    by: 'forteller', q: 'Liv spør: «Er det rettferdig at noen har båt og ikke andre?» Kan du finne svaret ved å måle?',
    options: [
      'Nei. Du kan måle hvor mange som har båt, men ikke om det er rettferdig',
      'Ja, hvis man teller båtene nøyaktig nok',
      'Ja, en forsker kan regne det ut',
      'Nei, for spørsmålet er dumt',
    ],
    correct: 0,
    explain: 'Fakta kan hjelpe oss å tenke (hvem har båt, og hvorfor?), men om det er rettferdig, er et spørsmål om verdier. Det må vi diskutere.',
  },
  guroBack: [
    ['guro', 'Jeg er tilbake! Lever hun fortsatt? Lever DU?'],
    ['du', 'Jeg har en hel liste med spørsmål jeg ikke klarer å svare på.'],
    ['guro', 'Perfekt. Da har du stoff til podkasten deres. Hedda på skolebiblioteket ba meg si at dere starter i morgen.'],
    ['liv', 'Hvorfor skal du lage podkast?'],
    ['guro', 'Kom, Liv. Nå går vi.'],
  ],
  clip: ['Liv, 5 år', 'Hvorfor finnes det noe i det hele tatt? Hvorfor er det ikke bare ingenting?', 'Til episode 1: undring'],
  choiceText: 'Du passet Liv og samlet spørsmålene hennes. Du skilte filosofiske spørsmål fra spørsmål som kan måles eller slås opp.',
  obj: {
    step_guro: 'Snakk med Guro ved brygga.',
    step_brygge: 'Gå ut på brygga med Liv.',
    step_kafe: 'Gå til kafeen med Liv.',
    step_fontene: 'Gå til fontena med Liv.',
    step_sorter: 'Se over spørsmålene i notatboka (snakk med Liv).',
  },
};
