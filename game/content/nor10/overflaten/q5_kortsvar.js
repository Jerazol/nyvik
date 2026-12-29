// Oppdrag 5: Kortsvar (uke 38–39). Sanders novelle «Straffen» og tre kortsvarsoppgaver i eksamensstil:
// velg det beste av tre svar og se hva de svake mangler, skriv så ett kortsvar selv. Viken avslutter.
export default {
  title: 'Kortsvar',
  petter: [
    ['petter', 'Sander har skrevet en novelle selv. Han vil at jeg skal lese korrektur, men jeg tror han egentlig vil ha ros.'],
    ['petter', 'Viken har laget tre kortsvarsoppgaver til den, som på eksamen. Les den først.'],
  ],
  les: { prompt: 'Les Sanders novelle «Straffen». Bla gjennom alle sidene.' },
  petterMid: [['petter', 'Her er oppgavene. For hver av dem har tre elever svart. Hvilket svar er best?']],
  tasks: [
    {
      by: 'petter', prompt: 'Oppgave 1: Hvordan har Mats det rett før straffen? Bruk tekstbelegg.',
      options: [
        'Mats er nervøs. Det står at «Hjertet slår så hardt at jeg kjenner det i halsen». Dette viser at han er redd for å bomme.',
        'Mats tar fem skritt tilbake og skyter til høyre, og ballen går i mål.',
        'Mats er nervøs fordi det er en viktig kamp.',
      ],
      right: 0,
      wrongs: { 1: 'Dette svaret gjenforteller bare hva som skjer. Det sier ikke hvordan Mats har det.', 2: 'Påstanden kan stemme, men svaret har ikke noe sitat som viser det.' },
      done: 'Riktig! Påstand, sitat og forklaring.',
    },
    {
      by: 'petter', prompt: 'Oppgave 2: Hva er vendepunktet i novella?',
      options: [
        'Vendepunktet er når Mats ser på pappa i stedet for keeperen: «han nikker. Bare et lite nikk.» Etter det tør han skyte, og forholdet til pappa endrer seg.',
        'Vendepunktet er når kampen starter.',
        'Vendepunktet er når laget vinner, fordi det er det viktigste i novella.',
      ],
      right: 0,
      wrongs: { 1: 'Kampen har startet før novella begynner. Et vendepunkt er der noe snur.', 2: 'Seieren er en følge av vendepunktet, og svaret har ikke noe belegg.' },
      done: 'Riktig! Nikket fra pappa er stedet der noe snur.',
    },
    {
      by: 'petter', prompt: 'Oppgave 3: Hva kan være temaet i novella?',
      options: [
        'Temaet kan være forholdet mellom en far og en sønn, og redselen for å skuffe noen man er glad i. Pappa sier: «Jeg så på deg også». Dette viser at han har brydd seg hele tiden.',
        'Temaet er fotball.',
        'Temaet er at Mats scorer på straffe.',
      ],
      right: 0,
      wrongs: { 1: 'Fotball er motivet – det som skjer. Temaet er det novella egentlig handler om.', 2: 'Dette er handlingen, ikke et tema.' },
      done: 'Riktig! Et tema, og et sitat som viser det.',
    },
  ],
  q_mangler: {
    by: 'petter', q: 'Svaret «Mats er nervøs fordi det er en viktig kamp» får lite uttelling. Hva mangler?',
    options: ['Et sitat fra novella som viser at påstanden stemmer', 'Flere vanskelige ord', 'At det er skrevet på nynorsk', 'At det er lengre'],
    correct: 0,
    explain: 'Påstanden kan godt stemme, men uten belegg fra teksten er det bare en mening.',
    why: [null,
      'Vanskelige ord gjør ikke svaret sterkere. Sensor vil se at du kan vise til teksten.',
      'Målformen påvirker ikke uttellingen. Det som mangler, er noe som beviser påstanden.',
      'Et langt svar uten bevis er fortsatt bare en mening. Det er innholdet som teller, ikke lengden.'],
  },
  petterDone: [['petter', 'Sander vil at du skriver et kortsvar selv. Han står ved oppslagstavla med førsteutgaven.']],
  petterWaiting: ['petter', 'Sander venter ved oppslagstavla.'],
  sander: [
    ['sander', 'Novella mi skal på side 7. Viken sier at du skal skrive et kortsvar om den – som på eksamen.'],
    ['sander', 'Hvordan forandrer forholdet mellom Mats og pappa seg? Husk sitat, og forklar det. Og ikke vær for snill.'],
  ],
  verksted: {
    prompt: 'Kortsvar: Hvordan forandrer forholdet mellom Mats og pappa seg i «Straffen»? Skriv 2–4 setninger med minst ett ordrett sitat i «» og en forklaring.',
    brief: 'Påstand – sitat – forklaring, kort. I fjor sa pappa ingenting i bilen. Hva skjer på slutten?',
    sentences: [2, 5], words: [25, 110], capitals: true,
    concepts: { need: 1, list: [{ label: 'Forklaring («Dette viser at …»)', stems: ['viser', 'tyder', 'forklarer'] }] },
    ticks: ['Jeg svarer på det oppgaven spør om', 'Sitatet er ordrett', 'Jeg forklarer sitatet'],
    peers: [
      { by: 'sander', name: 'Sander', stars: { quote: 'Du siterer novella mi! Jeg føler meg som en ekte forfatter.', concepts: 'Du forklarer hva sitatet viser. Viken kommer til å like det.' },
        wish: { quote: 'Sitatet står ikke ordrett i novella. Sjekk igjen.', concepts: 'Skriv hva sitatet viser.' },
        wishDefault: 'Kanskje du kan si noe om i fjor også?', starDefault: 'Kort og presist.' },
      { by: 'petter', name: 'Petter', stars: { capitals: 'Ingen korrekturfeil. Imponerende.', sentences: 'Passe kort.' },
        wish: { capitals: 'Stor bokstav etter punktum, takk.' },
        wishDefault: 'Hva med å bruke ordet «forandrer» i første setning, så ser sensor at du svarer på oppgaven?', starDefault: 'Lett å lese.' },
    ],
    model: 'Før straffen er det stille mellom Mats og pappa, for i fjor sa pappa ingenting hele veien hjem. På slutten sier pappa: «Jeg så på deg også». Dette viser at han har brydd seg hele tiden, og derfor snakker de sammen hele veien hjem denne gangen.',
  },
  viken: [
    ['viken', 'Tema, motiv, vis og fortell, konflikt, vendepunkt, belegg og kortsvar. Det er verktøyene til en leser som ser under overflaten.'],
    ['viken', 'Og det er de samme verktøyene du trenger på eksamen. Ikke fordi sensor vil ha dem, men fordi de gjør lesingen din bedre.'],
    ['sander', 'Første nummer av Skuleavisa går i trykken på fredag. Med to noveller av Tiril, én av meg – og en spenningskurve.'],
    ['tiril', 'Og ingen av novellene seier rett ut kva dei handlar om. Det er heile poenget.'],
  ],
  mappa: {
    speaker: 'viken', text: 'Vil du laste ned Skrivemappa med tekstene du har skrevet i denne akten? Den kan du levere til meg.',
    options: ['Ja, last ned Skrivemappa', 'Nei takk, ikke nå'],
  },
  choiceText: 'Du vurderte kortsvar på Sanders novelle «Straffen» og skrev et kortsvar med tekstbelegg selv.',
  obj: {
    step_petter: 'Les Sanders novelle med Petter.',
    step_sander: 'Skriv et kortsvar for Sander ved oppslagstavla.',
    step_viken: 'Snakk med Viken.',
  },
};
