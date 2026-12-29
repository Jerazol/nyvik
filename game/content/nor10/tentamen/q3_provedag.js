// Oppdrag 3: Prøvedagen (uke 46–47). Tentamen i klasserommet: les novella «Benken», skriv en analyse på
// hovedmål (fem avsnitt) og en kort tekst på sidemål. Klokka er valgfri og bare til hjelp – ingen frister.
export default {
  title: 'Prøvedagen',
  viken: [
    ['viken', 'Velkommen til tentamen! Dette er en prøve, ikke eksamen. Det viktigste er at du lærer hvordan det føles.'],
    ['viken', 'Du får to oppgaver: en analyse av en novelle på hovedmål, og en kort tekst på sidemål.'],
    ['viken', 'Skriveverkstedet viser en sjekkliste mens du skriver. Den sjekker bare det en maskin kan sjekke – resten vurderer jeg.'],
  ],
  klokke: {
    speaker: 'viken', text: 'Vil du ha en klokke i hjørnet som viser hvor lenge du har skrevet? Den er bare til hjelp. Ingen blir stoppet.',
    options: ['Ja, vis klokka', 'Nei, jeg vil skrive i fred'],
  },
  vikenDone: [['viken', 'Sett deg ved pulten din ved vinduet. Oppgavearket ligger klart.']],
  vikenWaiting: ['viken', 'Pulten din er ved vinduet. Lykke til!'],
  les: { prompt: 'Tentamen, oppgave 1: Les novella «Benken». Bla gjennom alle sidene. Du kan lese den så mange ganger du vil.' },
  analyse: {
    prompt: 'Tentamen, oppgave 2: Skriv en analyse av «Benken». Hvordan forandrer Ida seg, og hva kan novella si om å høre til i en gruppe? Skriv fem avsnitt, og bruk minst ett ordrett sitat i «».',
    brief: 'Avsnitt 1: innledning (tittel, sjanger, kort om handlingen) og påstanden din. Avsnitt 2–4: én ting i hvert – påstand, sitat, forklaring. Avsnitt 5: avslutning som svarer på oppgaven. Lag en tom linje mellom avsnittene. Fagord du kan bruke: tema, budskap, forteller, synsvinkel, vendepunkt, konflikt, symbol.',
    paragraphs: 5, words: [160, 800], capitals: true,
    concepts: { need: 2, list: [
      { label: 'Tema', stems: ['tema'] }, { label: 'Budskap', stems: ['budskap'] }, { label: 'Forteller', stems: ['forteller'] },
      { label: 'Synsvinkel', stems: ['synsvinkel'] }, { label: 'Vendepunkt', stems: ['vendepunkt'] }, { label: 'Konflikt', stems: ['konflikt'] },
      { label: 'Symbol', stems: ['symbol'] },
    ] },
    connectives: { need: 2 },
    ticks: ['Jeg svarer på begge delene av oppgaven', 'Hvert avsnitt har én hovedtanke', 'Sitatene er forklart', 'Avslutningen kommer ikke med noe helt nytt'],
    peers: [
      { by: 'kaja', name: 'Kaja', stars: { quote: 'Du siterer ordrett, og det er lett å finne igjen.', concepts: 'Fagorda sit som dei skal.', paragraphs: 'Fem tydelege avsnitt – det er lett å følgje.' },
        wish: { quote: 'Sitatet står ikkje ordrett i novella. Sjekk det.', paragraphs: 'Lag ei tom linje mellom avsnitta, så sensor ser oppbygginga.', concepts: 'Bruk eit fagord eller to, til dømes synsvinkel.' },
        wishDefault: 'Kanskje du kan seie litt meir om kvifor Ida ler i byrjinga?', starDefault: 'Eg skjønar kva du meiner.' },
      { by: 'sander', name: 'Sander', stars: { connectives: 'Bindeordene gjør at det flyter.', capitals: 'Ingen slurvefeil. Petter hadde vært stolt.', words: 'Passe lengde.' },
        wish: { connectives: 'Prøv «derfor» eller «likevel» mellom avsnittene.', capitals: 'Stor bokstav etter punktum, sier Petter.' },
        wishDefault: 'Hva med benken? Jeg tror den betyr mer enn bare en benk.', starDefault: 'Det leses som en ekte analyse.' },
    ],
    model: '«Benken» er en novelle om fire venninner som har sin faste benk i storefri, og om en ny gutt som setter seg der. Jeg mener at novella viser hvor vanskelig det er å bryte ut av en gruppe, men også at én person kan forandre den.\n\nI begynnelsen er Ida en del av gruppa, selv om hun kjenner seg ille ved det. Da gutten sitter alene, står det: «Hun sier ingenting.» Dette viser at Ida ser hva som skjer, men ikke tør å si fra. Fortelleren er en tredjepersonsforteller som følger Ida, og derfor vet vi at magen strammer seg.\n\nKonflikten handler om Ida selv. Hun husker at det var hun som satt alene i sjette klasse, men likevel ler hun med de andre av «Hvalgutten». At hun ler «litt for høyt», viser at hun skjuler hva hun egentlig føler.\n\nVendepunktet kommer på onsdag. Da går Ida bort alene, og «Hun setter seg midt på, ikke ytterst.» Hun gjør det motsatte av gutten den første dagen, og plassen på benken blir et symbol på å høre til.\n\nTil slutt står det at benken «er ikke deres lenger». Temaet er altså å høre til, og budskapet kan være at det er lett å holde noen utenfor og modig å slippe dem inn.',
  },
  sidemalIntro: [['viken', 'Oppgave 3 er på sidemål. Den er kortere. Kaja ga deg vel et tips om nynorsk?'], ['kaja', 'Kort og enkelt! «Ikkje», «eg», «kva» og «korleis». Og presens på -ar: «Dei snakkar.»']],
  sidemal: {
    prompt: 'Tentamen, oppgave 3 (sidemål): Skriv et kort innlegg på nynorsk til Skuleavisa: Hva kan vi gjøre for at nye elever skal føle seg velkomne? 80–150 ord.',
    brief: 'Skriv på nynorsk. Kom med to eller tre konkrete forslag, og forklar kvifor dei hjelper. Ord du kan bruke: «ikkje», «eg», «vi», «kva», «korleis», «saman», «sjølv», «kvar dag».',
    standard: 'nn', words: [80, 150], sentences: [4, 14], capitals: true, connectives: { need: 1 },
    ticks: ['Jeg har skrevet på nynorsk hele veien', 'Jeg har konkrete forslag', 'Jeg forklarer hvorfor forslagene hjelper'],
    peers: [
      { by: 'kaja', name: 'Kaja', stars: { standard: 'Fin nynorsk! Eg fann ingen bokmålsord.', connectives: 'Du bind saman tankane dine.' },
        wish: { standard: 'Nokre ord ser ut som bokmål. Sjå på sjekklista.', words: 'Hald deg til 80–150 ord.' },
        wishDefault: 'Kanskje du kan avslutte med ei oppmoding?', starDefault: 'Kort og klart.' },
      { by: 'even', name: 'Even', stars: { words: 'Passe langt.', capitals: 'Ryddig.' },
        wish: { capitals: 'Stor bokstav etter punktum.' },
        wishDefault: 'Du kunne brukt deg selv som eksempel. Det virket for meg!', starDefault: 'Det hadde hjulpet meg da jeg var ny.' },
    ],
  },
  // modelltekst på nynorsk – Kaja skreiv han
  sidemalModel: { by: 'kaja', text: 'Det er ikkje lett å vere ny på ein skule der alle kjenner kvarandre. Difor meiner eg at vi alle har eit ansvar.\n\nFor det første kan vi seie hei og spørje kva den nye heiter. Det tek berre eit sekund, men det betyr mykje. For det andre kan vi spørje om han eller ho vil vere med i friminuttet. Ingen likar å stå åleine ved gjerdet.\n\nTil slutt kan klassen ha ein fadder for nye elevar dei første vekene. Då har den nye nokon å spørje om små og store ting.\n\nNeste gong nokon ny kjem, så gå bort og sei hei.' },
  q_ferdig: {
    by: 'viken', q: 'Du blir ferdig før tida er ute. Hva er lurest å gjøre?',
    options: ['Lese gjennom teksten med sjekklista og rette det du finner', 'Levere med en gang og gå', 'Skrive en helt ny tekst', 'Slette avslutningen'],
    correct: 0,
    explain: 'Gjennomlesing er noe av det som lønner seg mest: Du finner slurvefeil og ser om du har svart på oppgaven.',
    why: [null,
      'Leverer du med en gang, mister du sjansen til å finne slurvefeil som er lette å rette.',
      'En helt ny tekst rekker du sjelden å gjøre bedre på kort tid. Bruk heller tiden på teksten du har.',
      'Uten avslutning blir teksten uferdig. Avslutningen samler det du har skrevet.'],
  },
  outro: [
    ['viken', 'Takk! Jeg leser tekstene dine i helga. Husk at sjekklista ikke er karakteren – den er en hjelp.'],
    ['viken', 'Ánde har oversatt en tekst som bestemora hans har skrevet. Han vil vise deg den i Skuleavisa. Den passer godt sammen med «Benken».'],
  ],
  choiceText: 'Du tok tentamen: en analyse av «Benken» på hovedmål og et innlegg på sidemål.',
  obj: {
    step_viken: 'Snakk med Viken i klasserommet.',
    step_pult: 'Sett deg ved pulten din og les novella.',
    step_analyse: 'Skriv analysen ved pulten din.',
    step_sidemal: 'Skriv sidemålsteksten ved pulten din.',
    step_ferdig: 'Lever til Viken ved kateteret.',
  },
};
