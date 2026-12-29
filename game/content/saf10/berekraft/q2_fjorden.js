// 10. trinn, akt 3, oppdrag 2: Fjorden (havbruk, naturressurser og interessekonflikter)
// Oppdrettsanlegget i Nyvik er oppdiktet. Grensen for lakselus står med kilde i docs/fakta/saf10_berekraft.json.
export default {
  title: 'Fjorden',
  intro: [
    ['forteller', 'Noen dager senere. Ute i fjorden ved Nyvik ligger to store merder og en fôrflåte: oppdrettsanlegget.'],
    ['forteller', 'Mari har begynt som lærling på anlegget. Hun står ytterst på brygga med en balje full av fisk.'],
  ],
  mari1: [
    ['mari', 'Hei! Kjem du for å hjelpe til? Kvar veke tel vi lakselus på eit utval fisk frå merdane.'],
    ['mari', 'Vi tel berre dei vaksne holusene – dei store med eggstrengar. Talet blir rapportert til styresmaktene.'],
    ['mari', 'Grensa er ein halv vaksen holus per fisk i snitt. Er det fleire, må vi gjere noko med det.'],
  ],
  count: {
    by: 'forteller', ove: false,
    prompt: 'Tell lakselusene på de fem fiskene i prøven. Klikk bare på de voksne hunnlusene – de store med to eggstrenger. De små lusene skal ikke telles.',
    fish: [{ adult: 1, small: 2 }, { adult: 0, small: 1 }, { adult: 2, small: 1 }, { adult: 0, small: 0 }, { adult: 1, small: 3 }],
    limit: 0.5,
    wrongSmall: 'Den er for liten og har ingen eggstrenger. Tell bare de voksne hunnlusene.',
    result: '{n} voksne hunnlus på 5 fisk gir {avg} lus per fisk i snitt. Grensen er {limit}.',
    over: 'Det er over grensen! Anlegget må gjøre tiltak.',
    under: 'Det er under grensen.',
  },
  mari2: [
    ['mari', 'Over grensa, altså. Då må vi avluse fisken, og det kostar mykje pengar. Det er ikkje bra for fisken heller.'],
    ['mari', 'Lus frå anlegga kan spreie seg til villaksen som vandrar forbi i fjorden. Difor er grensa så streng.'],
    ['mari', 'No vil selskapet byggje to merdar til. Fleire arbeidsplassar – og fleire fisk. Kva meiner du?'],
  ],
  decide: {
    text: 'Selskapet vil utvide anlegget. Hva mener du? Her finnes det ikke noe fasitsvar.',
    options: ['Utvide – Nyvik trenger arbeidsplassene og eksportinntektene', 'Utvide bare hvis lusa holdes godt under grensen', 'Ikke utvide – villaksen og fjorden må vernes'],
  },
  write: {
    by: 'forteller', key: 'Fjorden – argumentet mitt', min: 30,
    prompt: 'Skriv ett argument for valget ditt. Bruk minst én av dimensjonene: økonomisk, sosial eller miljømessig bærekraft.',
  },
  mari3: ['mari', 'Det er akkurat slik dei diskuterer i kommunestyret òg. Snakk med Even, faren hans jobbar her.'],
  even: [
    ['even', 'Pappa sier anlegget er grunnen til at vi kunne flytte hit. Han fikk jobb her.'],
    ['even', 'Men morfar fisker laks i elva, og han sier det er mindre villaks enn før. Så de krangler litt i jula.'],
  ],
  q_konflikt: {
    by: 'even', q: 'Hva kalles det når grupper vil bruke den samme naturen eller ressursen til ulike ting?',
    options: ['En interessekonflikt', 'En rollekonflikt', 'En naturkatastrofe', 'Et monopol'],
    correct: 0, explain: 'Fjorden er en naturressurs som mange vil bruke: oppdrett, fiske, friluftsliv og natur. Da oppstår interessekonflikter.',
    why: [null,
      'En rollekonflikt er når én person får motstridende forventninger, for eksempel som venn og lagkaptein.',
      'En naturkatastrofe er for eksempel et ras eller en flom. Her handler det om mennesker som er uenige.',
      'Et monopol er når bare ett selskap selger en vare eller tjeneste. Her handler det om ulike ønsker for den samme naturen.'],
  },
  sort_ressurser: {
    by: 'even', prompt: 'Hvilke naturressurser er fornybare, og hvilke tar slutt? Sorter kortene.',
    categories: ['Fornybare – kommer igjen hvis vi ikke bruker for mye', 'Ikke fornybare – tar slutt'],
    items: [['Vind', 0, 'Vinden blåser igjen og igjen, uansett hvor mye vi bruker.'], ['Fisk i havet', 0, 'Fisk formerer seg og kommer igjen, så lenge vi ikke fisker for mye.'], ['Skog', 0, 'Skog vokser opp igjen etter hogst, selv om det tar mange år.'], ['Olje og gass', 1, 'Olje og gass ble dannet over millioner av år og kommer ikke igjen.'], ['Mineraler i fjellet', 1, 'Mineraler i fjellet lages ikke på nytt i løpet av et menneskeliv.'], ['Kull', 1, 'Kull ble dannet over millioner av år og tar slutt når det er brukt opp.']],
    hint: 'Kan naturen lage mer av det i løpet av et menneskeliv?',
    explain: 'Fisk og skog er fornybare bare så lenge vi ikke tar mer enn naturen klarer å lage på nytt. Derfor må også fornybare ressurser forvaltes.',
  },
  choiceText: 'Om utvidelsen av oppdrettsanlegget mente du:',
  obj: { mari: 'Gå ned til brygga og snakk med Mari', count: 'Tell lakselusene i fiskeprøven på brygga', mari2: 'Snakk med Mari om resultatet', even: 'Snakk med Even' },
};
