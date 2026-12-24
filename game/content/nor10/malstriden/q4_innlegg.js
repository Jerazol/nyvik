// Norsk 10. trinn, akt 3, Q4 – Leserinnlegget. Eleven velger side i målformsaken (oppdiktet) og skriver et
// leserinnlegg etter femavsnittsmodellen i Skriveverkstedet: påstand, argumenter, et motargument med svar,
// en kilde («ifølge …») og en avslutning. Kaja og Even gir to stjerner og et ønske. Innlegget kommer på
// forsiden av temanummeret og lagres i Skrivemappa. Alle tre sidene er like gode å skrive for.
export default {
  sander: [
    ['sander', 'Nå er det din tur. Temanummeret trenger et innlegg til, og vi vil ha et som er skrevet av en elev.'],
    ['sander', 'Du velger side selv. Det viktigste er at du argumenterer godt, ikke hva du mener.'],
  ],
  sidePrompt: 'Hva mener du at Nyvik bør velge?',
  sides: [
    { id: 'nynorsk', name: 'Nynorsk – kommunen skriver nynorsk', head: 'Nyvik bør velge nynorsk' },
    { id: 'bokmal', name: 'Bokmål – kommunen skriver bokmål', head: 'Nyvik bør velge bokmål' },
    { id: 'noytral', name: 'Nøytral – kommunen velger ikke', head: 'Nyvik bør være nøytral' },
  ],
  sideSaid: {
    nynorsk: ['kaja', 'Endeleg nokon med vett! Men skriv det godt, då. Eg kjem til å lese det.'],
    bokmal: ['sander', 'Modig. Det er nesten ingen som skriver for bokmål i denne saken. Det blir spennende.'],
    noytral: ['even', 'Sånn som Aasen? Da må du være enda bedre enn ham, for alle har lest hans.'],
  },
  femavsnitt: [
    ['ande', 'Husk femavsnittsmodellen: innledning med påstand, to avsnitt med argumenter, ett med et motargument og svar, og en avslutning.'],
    ['kaja', 'Og ta med ei kjelde. «Ifølgje …» gjer at folk trur på deg.'],
  ],
  verksted: {
    prompt: 'Skriv et leserinnlegg om hvilken målform Nyvik bør ha. Bruk femavsnittsmodellen.',
    brief: 'Avsnitt 1: Hva saken gjelder, og påstanden din. Avsnitt 2 og 3: Ett argument hver, med en grunn eller et eksempel. Avsnitt 4: Et motargument («Noen vil kanskje si …») og svaret ditt. Avsnitt 5: Avslutning som gjentar påstanden. Ta med en kilde: «Ifølge …». Sett en tom linje mellom avsnittene.',
    words: [140, 520], paragraphs: 5, connectives: { need: 3 }, counter: true, capitals: true, openings: true,
    concepts: { need: 2, list: [
      { label: 'kilde (ifølge …)', stems: ['ifølge'] },
      { label: 'målform', stems: ['målform'] },
      { label: 'nynorsk / bokmål', stems: ['nynorsk', 'bokmål'] },
    ] },
    ticks: ['Påstanden står i første avsnitt', 'Hvert argument har en grunn eller et eksempel', 'Jeg svarer på motargumentet', 'Jeg bruker både etos, patos og logos'],
    peers: [
      { by: 'kaja', name: 'Kaja', stars: { counter: 'Du svarar på motargumentet. Det er det som skil eit godt innlegg frå eit sint innlegg.', concepts: 'Du har med ei kjelde. Då kan ingen seie at du berre finn på.', paragraphs: 'Fem avsnitt. Det er lett å følgje.' },
        wish: { counter: 'Ta med kva den andre sida meiner. Skriv «Nokon vil kanskje seie …» og svar.', concepts: 'Ta med ei kjelde: «Ifølgje …».', paragraphs: 'Del teksten i fem avsnitt med ei tom linje mellom.' },
        wishDefault: 'Kanskje du kan få med litt patos i avslutninga?', starDefault: 'Eg er ikkje einig med alt, men eg trur på deg.' },
      { by: 'even', name: 'Even', stars: { connectives: 'Bindeordene gjør at jeg henger med hele veien.', openings: 'Setningene starter forskjellig. Det leses fint.' },
        wish: { connectives: 'Bruk flere bindeord: for det første, dessuten, derfor.', words: 'Det er litt kort. Gi hvert argument et eksempel.' },
        wishDefault: 'Hva med et eksempel fra Nyvik i det ene argumentet?', starDefault: 'Det her ville jeg delt videre.' },
    ],
    models: {
      nynorsk: 'Neste torsdag skal Nyvik bestemme hvilken målform kommunen skal ha. Jeg mener at Nyvik bør velge nynorsk.\n\nFor det første ligger nynorsk nær dialekten mange snakker her. Når de eldste i byen snakker, hører du mange av de samme ordene og formene som i nynorsk. Derfor er det naturlig at kommunen skriver slik.\n\nFor det andre trenger nynorsk at noen bruker det. Ifølge Språkrådet har bare om lag tolv prosent av elevene nynorsk som hovedmål. Hvis også Nyvik slutter, blir det enda færre som ser nynorsk i hverdagen.\n\nNoen vil kanskje si at mange som har flyttet hit, skriver bokmål. Det stemmer, men en nynorskkommune nekter ingen å skrive bokmål. Det betyr bare at kommunen selv skriver nynorsk, og alle kan fortsatt skrive som de vil.\n\nTil slutt handler dette om hvem vi er. Målformen er en del av historien til Nyvik. Derfor ber jeg kommunestyret velge nynorsk.',
      bokmal: 'Snart skal Nyvik bestemme hvilken målform kommunen skal ha. Jeg mener at Nyvik bør velge bokmål.\n\nFor det første skriver de fleste i Nyvik bokmål til daglig. På skolen har de fleste elevene bokmål som hovedmål, og mange av dem som har flyttet hit, har aldri skrevet nynorsk. Derfor blir det enklest for flest mulig.\n\nFor det andre er det lettere for nye innbyggere å forstå brev fra kommunen når de er skrevet på den målformen de kan best. Ifølge Språkrådet har de fleste elevene i Norge bokmål som hovedmål.\n\nNoen vil kanskje si at nynorsk trenger hjelp, og at bokmål klarer seg fint alene. Det er et godt poeng. Likevel må kommunen først og fremst skrive slik at innbyggerne forstår. Dessuten kan skolen og kulturlivet fortsatt bruke mye nynorsk.\n\nTil slutt handler dette om å gjøre det enkelt for alle. Derfor ber jeg kommunestyret velge bokmål.',
      noytral: 'Kommunestyret i Nyvik skal snart bestemme hvilken målform kommunen skal ha. Jeg mener at Nyvik bør være nøytral.\n\nFor det første skriver folk i Nyvik både nynorsk og bokmål. Hvis kommunen velger én målform, kan halve byen føle at den andre siden har vunnet. Derfor er det bedre at begge får plass.\n\nFor det andre kan en nøytral kommune bruke begge målformene. Ifølge språkloven kan en kommune velge å være nøytral. For eksempel kan nettsidene finnes på både nynorsk og bokmål.\n\nNoen vil kanskje si at nøytral bare blir bokmål i praksis, fordi bokmål vinner når ingen velger. Det er et viktig motargument. Men kommunen kan bestemme at en viss del av tekstene skal være på nynorsk, og telle etter hvert år.\n\nTil slutt handler dette om at alle skal føle seg hjemme. Derfor ber jeg kommunestyret om å velge nøytral.',
    },
  },
  after: [
    ['sander', 'Dette setter jeg på forsiden. Gå bort til oppslagstavla og se.'],
  ],
  front: [
    ['forteller', 'På oppslagstavla henger forsiden av temanummeret. Innlegget ditt står øverst.'],
    ['sander', 'Folkemøtet er i kommunestyresalen i kveld. Solveig Lie vil at elevene skal få si noe. Hun har lest innlegget ditt.'],
    ['kaja', 'Då må du stå på talarstolen. Eg skjelv allereie.'],
  ],
  choiceText: 'Du skrev et leserinnlegg etter femavsnittsmodellen, med påstand, argumenter, motargument og kilde, og det kom på forsiden av Skuleavisa.',
  obj: {
    sander: 'Snakk med Sander i redaksjonen.',
    oppslag: 'Se på forsiden på oppslagstavla.',
  },
};
