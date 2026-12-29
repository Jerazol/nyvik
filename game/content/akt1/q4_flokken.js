// Oppdrag 4: Flokken (hvorfor bor mennesker i samfunn?) – og de første reglene i steinen
export default {
  title: 'Flokken',
  night: [
    ['gyda', 'Se på dette! Et ly mot stormen, et varmt bål og mennesker rundt det.'],
    ['aslak', 'Det du nettopp opplevde, er grunnen til at folk har budd saman i tusenvis av år.'],
  ],
  q_samfunn: {
    by: 'gyda', q: 'Hvilke av disse er grunner til at mennesker velger å bo i samfunn med andre? (Velg alle som passer)',
    options: ['Trygghet og beskyttelse', 'Vi kan dele på oppgavene (arbeidsdeling)', 'Tilhørighet, vennskap og kjærlighet', 'For å slippe å følge regler'],
    correct: [0, 1, 2], hint: 'Ett av alternativene stemmer ikke. Har samfunn regler, eller ikke?',
    explain: 'Samfunn gir oss trygghet, arbeidsdeling og tilhørighet. Men samfunn har også regler og normer – det er en del av prisen og gaven ved å leve sammen.',
    why: [null, null, null,
      'Der mange lever sammen, trengs det regler og normer. Å slippe regler er derfor ikke en grunn til å bo i et samfunn.'],
  },
  writePrompt: 'Tenk deg at du måtte bo helt alene resten av livet. Hva ville du savnet mest? Og hva sier det om hvorfor mennesker velger å leve i samfunn med andre? Skriv noen setninger.',
  writeKey: 'Hvorfor lever vi sammen?',
  sleep: 'Stormen raser hele natten. Dere sover tett sammen under gapahuken.',
  morning: [
    ['forteller', 'Om morgenen er stormen over. Alle har klart seg – sammen.'],
    ['aslak', 'I natt såg vi kva flokken klarer når alle hjelper til. Det bør vi aldri gløyme.'],
    ['gyda', 'La oss hogge reglene våre inn i den store steinen. Da husker barna og barnebarna våre dem – lenge etter at vi er borte.'],
  ],
  rulesPrompt: 'Hvilke TRE regler skal stå i steinen? Velg dem du mener er viktigst for flokken.',
  rules: ['Vi deler maten med alle i flokken', 'Den sterkeste bestemmer alt', 'Ingen skal holdes utenfor', 'Vi hjelper hverandre når stormen kommer', 'Hver må klare seg selv', 'Alle får si sin mening før vi bestemmer'],
  // Kommentarer til regler eleven velger (indeks → replikk)
  ruleReact: {
    1: ['aslak', 'Den sterkaste bestemmer alt? Eg er sterk – men eg vil ikkje at éin person skal ha all makt. Det har vi sett gå gale før.'],
    4: ['siri', 'Kvar må klare seg sjølv? Då hadde ingen av oss overlevd natta.'],
  },
  rulesGood: ['gyda', 'Gode regler. Regler og normer gjør at vi vet hva vi kan forvente av hverandre. Da kan vi leve tett sammen.'],
  rulesMixed: ['gyda', 'Vi hugger inn de reglene flokken ble enige om etter en lang samtale ved bålet. Også det er en del av å leve sammen: å lytte til hverandre.'],
  carve: 'Tor hugger tegnene inn i steinen, ett for ett. Det tar hele dagen.',
  choiceText: 'Reglene du ville hogge inn i steinen:',
  q_regler: {
    by: 'gyda', q: 'Hvorfor trenger et samfunn regler og normer?',
    options: ['For at alle skal bli helt like', 'For at vi skal vite hva vi kan forvente av hverandre, og kunne leve trygt sammen', 'For at én person skal kunne bestemme alt'],
    correct: 1, explain: 'Lover, regler og normer (uskrevne regler) gjør det mulig å leve tett sammen. De gir forutsigbarhet og trygghet.',
    why: ['Regler skal ikke gjøre alle like. Vi kan være ulike og likevel følge de samme reglene.',
      null,
      'Regler skal tvert imot hindre at én person får bestemme alt. De gjelder for alle.'],
  },
  q_flokk: {
    by: 'gyda', q: 'Hvordan henger identitet og fellesskap sammen?',
    options: ['De har ingenting med hverandre å gjøre', 'Vi finner ut hvem vi er gjennom fellesskapene vi er en del av', 'Fellesskap ødelegger identiteten vår'],
    correct: 1, explain: 'Familien, vennene, laget og flokken er med på å forme hvem vi er. Flokken og identiteten henger tett sammen!',
    why: ['Tenk på minnebitene: Familie, venner og språk kom fra menneskene rundt deg.',
      null,
      'Fellesskap kan være krevende iblant, men de fleste finner ut mye om seg selv gjennom andre.'],
  },
  outro: [
    ['gyda', 'Du kom hit uten å vite hvem du var. Nå vet du at identiteten din er bygget av mange biter – og at mange av dem kommer fra menneskene rundt deg.'],
    ['gyda', 'Velkommen til flokken.'],
    ['forteller', 'Steinen står der fortsatt, med reglene hugget inn. Når du legger hånda på den, kjenner du et sug – som om tiden selv drar i deg.'],
  ],
  obj: { night: 'Sett deg ved bålet under gapahuken', stone: 'Gå til den store steinen', end: 'Legg hånda på steinen' },
};
