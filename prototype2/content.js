// ---------------------------------------------------------------------------
// Innhold for «Hvem er jeg?» – prototype 2
//
// All tekst, alle spørsmål og alle minnebiter ligger i denne fila, slik at en
// lærer kan endre innholdet uten å røre spillmotoren (index.html).
//
// Spørsmålsformat:
//   { q: "Spørsmål", options: ["A", "B", ...], correct: 0,   explain: "..." }
//   correct kan også være en liste, f.eks. [0, 2], da er det flervalg
//   (eleven må krysse av alle riktige før hen trykker «Sjekk svar»).
//   explain vises når eleven har svart riktig.
//   hint (valgfri) vises når eleven svarer feil.
//
// Knyttet til LK20 Samfunnsfag (SAF01-05), kompetansemål etter 10. trinn:
//   - reflektere over korleis identitet, sjølvbilete og eigne grenser blir
//     utvikla og utfordra i ulike fellesskap ...
//   - reflektere over likskapar og ulikskapar i identitetar, levesett og
//     kulturuttrykk ...
// Kjerneelement: Identitetsutvikling og fellesskap
// Tverrfaglig tema: Folkehelse og livsmestring
// ---------------------------------------------------------------------------

window.GAME_CONTENT = {
  title: "Hvem er jeg?",
  subtitle: "En samfunnsfagreise om identitet og fellesskap",

  goals: [
    "Forklare begrepet «identitet»",
    "Gi eksempler på hva som er med på å bygge vår egen identitet",
    "Reflektere over hvorfor vi sier at mennesker er flokkdyr, og hvorfor vi velger å bo i samfunn med andre",
  ],

  intro: [
    "Du våkner i skogkanten. Det er stille, bortsett fra vinden i trærne.",
    "Hodet ditt er helt tomt. Du husker ikke navnet ditt, hvor du kommer fra, hva du liker – eller hvem du er.",
    "Mellom trærne ser du røyk fra et bål og noen hus. Kanskje noen der kan hjelpe deg?",
  ],

  // ----------------------------------------------------------- Akt 1 ------
  act1: {
    talk: [
      "Å, stakkars deg. Du ser ut som en som har mistet seg selv.",
      "Du har mistet identiteten din. Identitet handler om hvem du er: hvordan du ser på deg selv, og hvordan andre ser deg.",
      "Ordet kommer fra latin, «idem», som betyr «den samme». Selv om du forandrer deg gjennom livet, opplever du at du er den samme personen.",
      "Vi snakker ofte om to sider. Den personlige identiteten er det som gjør deg unik: tanker, følelser, interesser og erfaringer. Den sosiale identiteten handler om gruppene du hører til: familie, venner, lag, språk, kultur.",
      "Før jeg kan hjelpe deg videre, vil jeg se om du har forstått. Svar på spørsmålene mine!",
    ],
    questions: [
      {
        q: "Hva betyr begrepet «identitet»?",
        options: [
          "Navnet og personnummeret ditt",
          "Hvem du er – hvordan du ser på deg selv, og hvordan andre ser deg",
          "Det landet du er statsborger i",
          "Hvor populær du er på skolen",
        ],
        correct: 1,
        hint: "Navn, pass og statsborgerskap er bare en liten del. Tenk bredere!",
        explain: "Identitet er opplevelsen av hvem man er. Navn og pass kalles ofte «formell identitet», men det er bare en liten del av hele bildet.",
      },
      {
        q: "Ordet identitet kommer fra latin «idem». Hva betyr det?",
        options: ["Den samme", "Den unike", "Den sterke", "Den nye"],
        correct: 0,
        explain: "«Idem» betyr «den samme». Du forandrer deg hele livet, men du opplever likevel at du er den samme personen.",
      },
      {
        q: "Hva er forskjellen på personlig og sosial identitet?",
        options: [
          "Personlig identitet er hvordan du er hjemme, sosial identitet er hvordan du er på skolen",
          "Det er ingen forskjell",
          "Personlig identitet er det som gjør deg unik, sosial identitet handler om gruppene du føler tilhørighet til",
          "Sosial identitet er det du legger ut på sosiale medier",
        ],
        correct: 2,
        hint: "Tenk på hva som gjør deg forskjellig fra andre, og hva du har felles med andre.",
        explain: "Vi er både unike personer og medlemmer av grupper. Begge deler er en del av identiteten vår.",
      },
      {
        q: "Er identiteten din ferdig utviklet når du er 15 år?",
        options: [
          "Ja, den er bestemt når du blir født",
          "Ja, den blir ferdig i ungdomsårene",
          "Nei, den utvikler seg gjennom hele livet, i møte med nye mennesker og erfaringer",
          "Nei, den bestemmes først når du får jobb",
        ],
        correct: 2,
        explain: "Identiteten endrer seg hele livet. Ungdomstiden er en periode der mye skjer, men nye fellesskap og erfaringer former oss også som voksne.",
      },
    ],
    outro: [
      "Flott! Nå vet du hva identitet er. Men du husker fortsatt ikke hvem DU er.",
      "Minnene dine ligger spredt rundt i landsbyen som små, lysende biter. Hver bit er noe som har vært med på å bygge identiteten din.",
      "Finn alle minnebitene, og kom tilbake til meg!",
    ],
  },

  // ----------------------------------------------------------- Akt 2 ------
  // Minnebiter: plassert i verden (x, z). «label» er kategorien eleven lærer.
  shards: [
    { id: "familie",   label: "Familie",              x: 11,  z: -8,  text: "Du husker mamma som synger en gammel sang for deg om kvelden, og pappa som lærer deg å sykle. Familien er de første som former oss – med språk, vaner, verdier og tradisjoner." },
    { id: "venner",    label: "Venner",               x: 6,   z: 9.5, text: "Du husker bestevennen din og alle de interne vitsene dere har. Venner påvirker hva vi liker, hvordan vi snakker og hva vi tør å gjøre." },
    { id: "sprak",     label: "Språk og dialekt",     x: 4,   z: 21,  text: "Du husker at du sier «æ» i stedet for «jeg», og at bestemor snakker et annet språk enn deg. Språket og dialekten vår viser hvor vi kommer fra og hvem vi hører sammen med." },
    { id: "kultur",    label: "Kultur og tradisjoner", x: -8, z: 5.5, text: "Du husker høytidene dere feiret – maten, klærne og musikken. Tradisjoner gir oss tilhørighet og en følelse av å være en del av noe større." },
    { id: "interesser",label: "Interesser og hobbyer", x: 22, z: 14,  text: "Du husker følelsen av å score mål på trening, og gitaren som står på rommet ditt. Det vi liker å holde på med sier mye om hvem vi er – og hvem vi blir kjent med." },
    { id: "livssyn",   label: "Religion og livssyn",  x: 20,  z: -20, text: "Du husker samtaler om hva som er rett og galt, og om hva livet handler om. Det vi tror på og verdiene våre påvirker valgene vi tar." },
    { id: "hjemsted",  label: "Hjemsted",             x: -29, z: -10, text: "Du husker utsikten fra rommet ditt og lukten av havet. Stedet vi vokser opp – by eller bygd, Norge eller et annet land – setter spor i oss." },
    { id: "erfaringer",label: "Erfaringer",           x: -6,  z: 27,  text: "Du husker første dag på ny skole: hvor nervøs du var, og hvor glad du ble da noen spurte om du ville sitte sammen. Både gode og vonde opplevelser former oss." },
    { id: "digitalt",  label: "Digitale fellesskap",  x: -24, z: 5,   text: "Du husker bildene du har lagt ut, og hvor mye du brydde deg om hva andre skrev. På nett viser vi fram en side av oss selv – og andres reaksjoner kan påvirke selvbildet vårt." },
  ],

  act2: {
    notDone: "Du har ikke funnet alle minnebitene ennå. Se etter det som lyser!",
    talk: [
      "Du har funnet alle minnebitene! Ser du nå hvor mange ting som er med på å bygge identiteten din?",
      "Noe er vi født inn i, noe velger vi selv, og mye formes i møte med andre mennesker.",
      "La oss se hva du har lært.",
    ],
    questions: [
      {
        q: "Amir er 14 år. Han er født i Syria, bor i Tromsø, snakker arabisk hjemme og tromsødialekt på skolen, og spiller håndball. Hva stemmer best?",
        options: [
          "Amir må velge om han er syrisk eller norsk",
          "Amir kan ha flere identiteter og tilhørigheter samtidig – det er helt vanlig",
          "Det er bare språket hjemme som teller for identiteten hans",
          "Håndball har ingenting med identitet å gjøre",
        ],
        correct: 1,
        explain: "De fleste av oss har mange tilhørigheter samtidig: familie, sted, språk, venner og interesser. De utelukker ikke hverandre.",
      },
      {
        q: "Hvilke av disse er eksempler på noe som kan bygge identiteten vår? (Velg alle som passer)",
        options: [
          "Familien vi vokser opp i",
          "Språket og dialekten vi snakker",
          "Hvordan været blir i morgen",
          "Fellesskap vi er med i, som et lag eller et kor",
        ],
        correct: [0, 1, 3],
        hint: "Ett av alternativene har ingenting med hvem du er å gjøre.",
        explain: "Familie, språk og fellesskap er alle viktige byggesteiner. Værmeldingen for i morgen sier lite om hvem du er!",
      },
      {
        q: "Hvordan kan sosiale medier påvirke identiteten vår?",
        options: [
          "De påvirker oss ikke i det hele tatt",
          "De bestemmer helt hvem vi er",
          "Vi kan sammenligne oss med andre og bli påvirket av likes og kommentarer – både positivt og negativt",
          "Bare voksne blir påvirket av sosiale medier",
        ],
        correct: 2,
        explain: "På nett kan vi finne fellesskap og uttrykke oss, men også føle press. Det er lurt å tenke over hvordan det vi ser og hører påvirker selvbildet vårt.",
      },
      {
        q: "Hvem er det som former identiteten din?",
        options: [
          "Bare du selv",
          "Bare foreldrene dine",
          "Både du selv og menneskene rundt deg – identitet formes i samspill med andre",
          "Ingen – den er tilfeldig",
        ],
        correct: 2,
        explain: "Vi tar egne valg, men vi blir også formet av hvordan andre ser oss og møter oss. Identitet skapes i samspill.",
      },
    ],
    reflectPrompt: "Velg de TRE byggesteinene som du tror betyr mest for din egen identitet. Her finnes det ingen feil svar!",
    reflectCount: 3,
    outro: [
      "Takk for at du delte. Nå begynner du å huske hvem du er.",
      "Men ingen er seg selv helt alene… Aslak ved bålet ser bekymret ut. Gå og snakk med ham.",
    ],
  },

  // ----------------------------------------------------------- Akt 3 ------
  act3: {
    talk: [
      "Godt at du er her! Kjenner du vinden? Det kommer en storm i natt.",
      "Vi må bygge et ly ved bålet, og til det trenger vi den store stokken ved skogkanten.",
      "Gå og se om du klarer å løfte den.",
    ],
    logAlone: "Du tar tak i stokken og drar alt du kan… men den rikker seg ikke en centimeter. Den er altfor tung for én person.",
    logAloneObjective: "Du trenger hjelp! Få med deg Mira, Amir og Siri.",
    logNotAll: "Dere er ikke mange nok ennå. Finn flere som kan hjelpe!",
    logLift: [
      "«Én, to, tre – LØFT!»",
      "Sammen løfter dere stokken som om den var en kvist. Det dere ikke klarte alene, var lett sammen.",
    ],
    recruits: {
      mira: {
        idle: "Jeg er fisker, som mora mi og mormora mi. Det er en del av hvem jeg er.",
        talk: [
          "Storm, sier du? Jeg kan skaffe mat, men jeg kan ikke bygge et ly.",
          "Amir er flink til å bygge, og Siri kan lege sår. Vi trenger hverandre.",
        ],
        question: {
          q: "Når folk fordeler oppgaver slik at hver gjør det de er gode på, hva kaller vi det?",
          options: ["Konkurranse", "Arbeidsdeling", "Individualisme", "Valg"],
          correct: 1,
          explain: "Arbeidsdeling er en av de viktigste grunnene til at samfunn fungerer. Ingen trenger å kunne alt selv.",
        },
        join: "Jeg blir med deg!",
      },
      amir: {
        idle: "Jeg flyttet hit for tre år siden. Nå har jeg to steder jeg kaller hjem.",
        talk: [
          "Hei! Du trenger hjelp med stokken? Det er ikke rart – mennesker er ikke laget for å klare seg alene.",
          "Vet du hvorfor vi kaller mennesker for flokkdyr?",
        ],
        question: {
          q: "Hvorfor sier vi at mennesker er flokkdyr?",
          options: [
            "Fordi vi liker å gå i flokk på kjøpesenteret",
            "Fordi mennesker gjennom historien har overlevd ved å leve og samarbeide i grupper",
            "Fordi vi har lært det av hunder",
            "Fordi det står i loven at vi må bo sammen",
          ],
          correct: 1,
          explain: "Tidlige mennesker var svake alene, men sterke sammen. I flokken kunne de jakte, dele mat, passe på barna og beskytte hverandre. Behovet for å høre til sitter fortsatt i oss.",
        },
        join: "Kom igjen, vi løfter den sammen!",
      },
      siri: {
        idle: "Jeg kjenner alle urtene i skogen. Det lærte jeg av de eldre i landsbyen.",
        talk: [
          "Jeg blir gjerne med. Vet du, det verste for et menneske er ikke kulde eller sult.",
          "Det verste er å bli holdt utenfor.",
        ],
        question: {
          q: "Hva kan skje med mennesker som blir holdt utenfor fellesskapet over lang tid?",
          options: [
            "Ingenting – mennesker klarer seg fint alene",
            "De blir automatisk mer selvstendige og glade",
            "Mange blir ensomme, og det kan gå ut over både den psykiske og den fysiske helsen",
            "De får mer tid og blir derfor lykkeligere",
          ],
          correct: 2,
          explain: "Ensomhet over tid kan være like skadelig for helsa som røyking. Å høre til et fellesskap er et grunnleggende menneskelig behov.",
        },
        join: "Vi går sammen. Ingen skal være alene i natt.",
      },
    },
    finalTalk: [
      "Se på dette! Et ly mot stormen, et varmt bål og mennesker rundt det.",
      "Det du nettopp opplevde, er grunnen til at mennesker har bodd sammen i tusenvis av år.",
      "Før vi går til ro, la oss tenke litt sammen.",
    ],
    questions: [
      {
        q: "Hvilke av disse er grunner til at mennesker velger å bo i samfunn med andre? (Velg alle som passer)",
        options: [
          "Trygghet og beskyttelse",
          "Vi kan dele på oppgavene (arbeidsdeling)",
          "Tilhørighet, vennskap og kjærlighet",
          "For å slippe å følge regler",
        ],
        correct: [0, 1, 2],
        hint: "Ett av alternativene stemmer ikke. Har samfunn regler, eller ikke?",
        explain: "Samfunn gir oss trygghet, arbeidsdeling og tilhørighet. Men samfunn har også regler og normer – det er en del av prisen og gaven ved å leve sammen.",
      },
      {
        q: "Hva trenger et samfunn for at folk skal kunne leve godt sammen?",
        options: [
          "At alle er helt like",
          "Regler og normer som de fleste følger",
          "At én person bestemmer alt",
          "At ingen samarbeider",
        ],
        correct: 1,
        explain: "Lover, regler og normer (uskrevne regler) gjør det mulig å leve tett sammen. De gir forutsigbarhet og trygghet.",
      },
      {
        q: "Hvordan henger identitet og fellesskap sammen?",
        options: [
          "De har ingenting med hverandre å gjøre",
          "Vi finner ut hvem vi er gjennom fellesskapene vi er en del av",
          "Fellesskap ødelegger identiteten vår",
          "Bare folk uten venner har en identitet",
        ],
        correct: 1,
        explain: "Familien, vennene, laget og landsbyen er med på å forme hvem vi er. Flokken og identiteten henger tett sammen!",
      },
    ],
    writePrompt: "Til slutt: Tenk deg at du måtte bo helt alene resten av livet. Hva ville du savnet mest? Og hva sier det om hvorfor mennesker velger å leve i samfunn med andre? Skriv noen setninger.",
    writeMinLength: 40,
    outro: [
      "Takk. Det var klokt sagt.",
      "Du kom hit uten å vite hvem du var. Nå vet du at identiteten din er bygget av mange biter – og at mange av dem kommer fra menneskene rundt deg.",
      "Velkommen til flokken.",
    ],
  },

  npcIdle: {
    ragnhild: "Har du funnet ut hvem du er ennå?",
    aslakEarly: "Velkommen, fremmede! Du ser forvirret ut. Gå til Ragnhild ved vannet – hun er klok når det gjelder å finne seg selv.",
    aslakWait: "Finn minnene dine først. Så snakkes vi.",
    aslakRecruit: "Skynd deg! Få med deg Mira, Amir og Siri før stormen kommer.",
    aslakDone: "Hvil deg ved bålet. Du hører til her nå.",
  },
};
