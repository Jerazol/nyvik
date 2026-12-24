// Oppdrag 5 – Mange måter. I samtalesirkelen på skolebiblioteket: Det finnes mange måter å være jøde på.
// Utsagnene sorteres; Torunn sammenligner Hillels gylne regel med Jesu versjon; et kart viser hvor jøder
// bor (avrundede tall). Til slutt lager du episoden «Hva er jødedom – for Noa, Rakel og Ruth?».
export default {
  call: [
    ['forteller', 'Siste uke før desember. Hedda har samlet klassen i samtalesirkelen på skolebiblioteket. Noa og Torunn er med.'],
  ],
  enterFade: 'Du går inn på skolebiblioteket.',
  board: ['Hvordan er man jøde?', 'Undringspodden · mange måter'],
  ring: [
    ['hedda', 'I dag skal vi snakke om mangfold. Noa, kan du si noe om det?'],
    ['noa', 'Hos oss er vi tre generasjoner, og vi er jøder på hver vår måte. Bestemor går i en ortodoks synagoge. Mamma går av og til i en liberal. Jeg er kanskje mest sekulær, men jeg elsker høytidene.'],
    ['sander', 'Kan man være jøde uten å tro på Gud?'],
    ['noa', 'Ja. For mange er det å være jøde noe man er gjennom familien, historien og kulturen – ikke bare noe man tror.'],
    ['hedda', 'La oss sortere noen utsagn. Hvem passer de best for?'],
  ],
  sort: {
    by: 'hedda',
    prompt: 'Hvilken retning passer utsagnet best for? Noen gjelder alle.',
    categories: ['Ortodoks', 'Liberal', 'Sekulær', 'Gjelder alle'],
    items: [
      ['Menn og kvinner sitter hver for seg i synagogen.', 0],
      ['Shabbat holdes strengt: ingen strøm, ingen bilkjøring.', 0],
      ['Kvinner kan være rabbinere.', 1],
      ['Tradisjonen kan tilpasses det moderne livet.', 1],
      ['Jeg tror ikke på Gud, men jeg feirer hanukka med familien.', 2],
      ['Det å være jøde handler mest om historie og kultur for meg.', 2],
      ['Fortellingen om utgangen fra Egypt er en del av historien vår.', 3],
      ['Det er ikke én riktig måte å være jøde på.', 3],
    ],
  },
  regel: [
    ['torunn', 'Eg har tenkt på noko etter samtalen med Ruth. Det finst ei kjend forteljing om rabbinaren Hillel, som levde for om lag 2000 år sidan.'],
    ['torunn', 'Ein mann bad han forklare heile Torah medan han stod på eitt bein. Hillel svarte: «Det du ikkje vil at andre skal gjere mot deg, skal du ikkje gjere mot andre. Resten er forklaring. Gå og lær!»'],
    ['torunn', 'Jesus, som sjølv var jøde, sa det på ein annan måte: «Alt de vil at andre skal gjere mot dykk, skal de gjere mot dei.»'],
    ['noa', 'Så Hillel sier hva man ikke skal gjøre, og Jesus sier hva man skal gjøre?'],
    ['torunn', 'Nett. Mange kallar begge for den gylne regelen. Han finst i mange religionar og livssyn.'],
  ],
  q_regel: {
    by: 'torunn', q: 'Kva er skilnaden på Hillel og Jesus sine versjonar av den gylne regelen?',
    options: [
      'Hillel seier kva ein ikkje skal gjere mot andre, Jesus seier kva ein skal gjere',
      'Hillel gjeld berre jødar, Jesus gjeld berre kristne',
      'Dei to seier heilt motsette ting',
      'Det er ingen skilnad, orda er like',
    ],
    correct: 0,
    explain: 'Begge handlar om å behandle andre slik du sjølv vil bli behandla. Den eine er formulert som eit forbod, den andre som ei oppmoding.',
  },
  kart: [
    ['hedda', 'Til slutt: Hvor bor jøder i verden i dag? Her er et kart med avrundede tall.'],
    ['forteller', 'Det bor rundt 15 millioner jøder i verden. Omtrent 7 millioner bor i Israel, og omtrent 6 millioner i USA. Resten bor spredt i mange land, blant annet i Frankrike, Canada, Storbritannia og Argentina.'],
    ['forteller', 'I Norge bor det noen få tusen jøder. Mange av dem bor i Oslo og Trondheim, der det finnes synagoger.'],
    ['noa', 'Så vi er ikke mange her. Det er derfor det betyr så mye når noen spør i stedet for å gjette.'],
  ],
  q_kart: {
    by: 'hedda', q: 'Hvor bor de fleste jøder i verden i dag?',
    options: ['I Israel og USA', 'I Norge og Sverige', 'I Egypt', 'Alle bor i Jerusalem'],
    correct: 0,
    explain: 'Over fire av fem jøder bor i Israel eller USA. Tallene er avrundet og varierer litt etter hvordan man teller.',
  },
  episodeIntro: [
    ['hedda', 'Nå har vi nok til en ny episode. Den skal hete «Hva er jødedom – for Noa, Rakel og Ruth?».'],
  ],
  episode: {
    by: 'hedda',
    prompt: 'Skriv teksten til episoden «Hva er jødedom – for Noa, Rakel og Ruth?». Fortell hva du har lært, og vis at familien Stern er jøder på ulike måter. Bruk minst tre begreper fra Begrepsboka.',
    min: 120, key: 'episode_jodedom', need: 3,
    concepts: [
      { label: 'pakt', stems: ['pakt'] },
      { label: 'shabbat', stems: ['shabbat', 'sabbat'] },
      { label: 'Torah', stems: ['torah', 'tora'] },
      { label: 'synagoge', stems: ['synagog'] },
      { label: 'rabbiner', stems: ['rabbiner', 'rabbi'] },
      { label: 'monoteisme', stems: ['monotei', 'én gud', 'en gud'] },
      { label: 'kosher', stems: ['kosher'] },
      { label: 'bar/bat mitzvah', stems: ['mitzvah', 'mitsva'] },
      { label: 'ortodoks, liberal eller sekulær', stems: ['ortodoks', 'liberal', 'sekulær'] },
    ],
    hint: 'Godt i gang! Kan du få med noe om {missing}?',
    praise: 'Flott! Du brukte {n} begreper. Episoden er klar.',
    thanks: 'Takk! Episoden er klar.',
  },
  outro: [
    ['hedda', 'Takk alle sammen. Jeg skal ikke si hva som er riktig å tro. Men dere har blitt mye flinkere til å spørre.'],
    ['noa', 'Bestemor har spurt om du vil bli med på noe neste gang. Hun vil fortelle om familien vår i Norge. Det er ikke bare en glad historie.'],
  ],
  exitFade: 'Du går ut av skolebiblioteket.',
  episodeTitle: 'Hva er jødedom – for Noa, Rakel og Ruth?',
  choiceText: 'Sorterte utsagn om ulike måter å være jøde på og sammenlignet to versjoner av den gylne regel.',
  betterNone: 'Spør, ikke gjett: Alle spørsmålene var åpne og respektfulle.',
  betterSome: 'Spørsmål du kunne stilt bedre:',
  obj: {
    step_skole: 'Gå til skolebiblioteket. Klassen samles i sirkelen.',
    step_ring: 'Sett deg i samtalesirkelen.',
    step_torunn: 'Snakk med Torunn.',
    step_ute: 'Gå inn på skolebiblioteket igjen.',
  },
};
