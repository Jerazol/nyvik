// Oppdrag 3: Konfliktrådet (mekling, gjenopprettende rett, reaksjoner for unge lovbrytere)
// Fakta og kilder: docs/fakta/saf10_rettsstat.json
// Fiksjon: En elev som «hjelper til» i meklingen finnes ikke i virkeligheten – meglerne er
// voksne som har fått opplæring av konfliktrådet. Her er det en måte å være med i rommet på.
export default {
  title: 'Konfliktrådet',
  intro: [
    ['forteller', 'Noen dager senere.'],
    ['viken', 'Den som sprayet kommunehuset, har tilstått. Det var Jonas, barnebarnet til Elias i butikken. Han er 15 år.'],
    ['viken', 'I Norge kan man straffes fra man er 15. Men påtalemyndigheten har sendt saken til konfliktrådet i stedet – og både Jonas og kommunen har sagt ja til å møtes.'],
    ['viken', 'Megleren, Randi Aas, vil gjerne ha med en ungdom som kan hjelpe til å stille gode spørsmål. Jeg har sagt at du kan. Hun venter i kommunehuset.'],
  ],
  door: ['forteller', 'Inne i kommunehuset har konfliktrådet lånt et møterom. Jonas og ordføreren sitter allerede ved bordet. Ingen av dem ser på hverandre.'],
  randi1: [
    ['randi', 'Hei, og takk for at du kom. Jeg er megler i konfliktrådet. Jeg er ikke dommer, og jeg bestemmer ingenting. Det er partene som skal finne løsningen.'],
    ['randi', 'Det er frivillig å møtes her. Både Jonas og kommunen har sagt ja.'],
  ],
  q_mekling: {
    by: 'randi', q: 'Hva er målet med et møte i konfliktrådet?',
    options: ['At partene snakker sammen og blir enige om hvordan skaden kan gjøres god igjen', 'At megleren finner ut hvem som lyver', 'At Jonas får en så streng straff som mulig', 'At kommunen får mest mulig penger'],
    correct: 0, explain: 'Mekling er gjenopprettende: Den som har gjort noe galt, møter den som ble rammet, tar ansvar og gjør opp for seg.',
    why: [null,
      'Megleren er ikke dommer eller etterforsker. Partene skal selv snakke sammen og finne en løsning.',
      'Konfliktrådet gir ingen straff. Det handler om at den som gjorde noe galt, tar ansvar overfor den som ble rammet.',
      'Det handler ikke om å tjene penger. Begge partene skal bli enige om en løsning de synes er rettferdig.'],
  },
  meeting: [
    ['solveig', 'Veggen må vaskast, og det kostar pengar. Men det verste var at folk skulda Ánde for noko han ikkje hadde gjort.'],
    ['jonas', 'Jeg … jeg visste ikke at de ville tro at det var han.'],
  ],
  q_sporsmal: {
    by: 'randi', q: 'Randi nikker til deg. Hvilket spørsmål stiller du Jonas?',
    options: ['Kan du fortelle hva som skjedde, og hva du tenkte da du gjorde det?', 'Skjønner du ikke hvor dumt det var?', 'Hvorfor er du sånn?', 'Innrømmer du at du er en kjeltring?'],
    correct: 0, hint: 'Hvilket spørsmål får Jonas til å fortelle – og ikke til å forsvare seg?',
    explain: 'Åpne spørsmål uten skyld får folk til å fortelle. Det er første steg mot en løsning.',
    why: [null,
      'Spørsmålet anklager Jonas. Da er det lett å forsvare seg i stedet for å fortelle.',
      'Spørsmålet handler om hvem Jonas er, ikke om hva han gjorde. Det får folk til å lukke seg.',
      'Et slikt stempel gjør Jonas til en kjeltring i stedet for en som har gjort noe galt. Da forsvarer han seg.'],
  },
  jonas: [
    ['jonas', 'Alle voksne snakker om vindkraftverket, men ingen spør oss unge. Jeg ville at noen skulle se at vi også har en mening.'],
    ['jonas', 'Det var dumt. Og så fikk Ánde skylda. Det er det verste.'],
  ],
  avtale: {
    by: 'randi', text: 'Hva skal stå i avtalen? Partene må være enige – velg to punkter.',
    options: ['Jonas vasker veggen sammen med vaktmesteren', 'Jonas ber Ánde om unnskyldning', 'Jonas får legge fram synet sitt på vindkraft i ungdomsrådet', 'Jonas betaler for ny maling med lommepengene sine'],
  },
  avtaleSvar: [['solveig', 'Det kan kommunen gå med på. Og ungdomsrådet har eigentleg plass til fleire som vil seie meininga si.'], ['jonas', 'Takk. Det er mer enn jeg fortjente.']],
  randi2: [['randi', 'Avtalen er skrevet og signert. Hvis Jonas holder den, er saken ferdig. Han får ingen dom.']],
  sort_reaksjoner: {
    by: 'randi', prompt: 'Konfliktråd, ungdomsstraff eller fengsel? Sorter.',
    categories: ['Mekling i konfliktrådet', 'Ungdomsstraff', 'Fengsel'],
    items: [['Partene møtes og blir enige om en avtale', 0, 'I konfliktrådet møtes partene og blir selv enige om en avtale.'], ['Begge parter må si ja til å møtes', 0, 'Mekling i konfliktrådet er frivillig, så begge må si ja.'],
      ['For unge mellom 15 og 18 år som har gjort alvorlig eller gjentatt kriminalitet', 1, 'Ungdomsstraff er laget for unge mellom 15 og 18 år som har gjort alvorlig eller gjentatt kriminalitet.'], ['Et ungdomsstormøte lager en plan med tiltak', 1, 'Ungdomsstormøtet er en del av ungdomsstraffen.'],
      ['For unge under 18 år bare når det er helt nødvendig', 2, 'Unge under 18 år skal bare settes i fengsel når det er helt nødvendig.'], ['Du blir fratatt friheten i en periode', 2, 'Fengsel betyr at du blir fratatt friheten i en periode.']],
    explain: 'For unge er målet først og fremst at de ikke gjør nye lovbrudd. Derfor brukes fengsel for unge under 18 år bare når det er helt nødvendig.',
  },
  q_lavalder: {
    by: 'randi', q: 'Fra hvilken alder kan man straffes i Norge?',
    options: ['15 år', '12 år', '13 år', '18 år'],
    correct: 0, explain: 'Den kriminelle lavalderen i Norge er 15 år. Barn under 15 kan ikke straffes, men de kan få hjelp og oppfølging.',
    why: [null,
      '12 år er under den kriminelle lavalderen i Norge. Barn på den alderen får hjelp og oppfølging i stedet for straff.',
      '13 år er under den kriminelle lavalderen i Norge. Tenk på hva Viken sa om Jonas.',
      'Med 18 år blir man myndig. Man kan straffes før det, men unge får ofte andre reaksjoner enn voksne.'],
  },
  outro: [
    ['forteller', 'Lørdag morgen står Jonas og vaktmesteren foran kommunehuset med bøtter og skrubber. Ánde kommer forbi.'],
    ['ande', 'Hei, Jonas. Jeg tok imot unnskyldningen din. Og jeg er faktisk ikke for vindkraftverket heller.'],
  ],
  choiceText: 'I konfliktrådet ble partene enige om:',
  obj: {
    randi: 'Gå til konfliktrådet i kommunehuset',
    randi1: 'Snakk med megleren, Randi Aas',
    jonas: 'Hjelp til i meklingen: snakk med Jonas',
    randi2: 'Snakk med Randi før du går',
  },
};
