// Oppdrag 1: Korleis kan vi vite? (uke 43). To rykter i klassechatten. Sorter påstander, gjør to av dem
// om til spørsmål som kan testes og en hypotese, og sjekk kilden til ryktet med kildelupen.
// Replikker er [hvem, tekst]. Ingvild skriver nynorsk; Petter, Even, du og fortelleren skriver bokmål.
export default {
  title: 'Korleis kan vi vite?',
  postMoon: { from: '@ukjent123', text: 'Fullmåne på fredag = alle blir gale 🌕🌕 Berre vent og sjå!!', likes: 31, shares: 4 },
  postWater: { from: '@ukjent123', text: 'ALLE veit at vatnet i Myrtjernet gjer deg sjuk!! Ein kompis av broren min vart dritsjuk etter at han bada der. DEL før kommunen slettar dette!!!', likes: 112, shares: 47, flag: true },
  intro: [
    ['forteller', 'Det er mandag morgen i uke 43, og høstmørket har kommet til Nyvik. Telefonen din summer: klassechatten.'],
    ['forteller', 'Et innlegg er delt over førti ganger før første time. Trykk M for å se på telefonen – eller gå bort til skoledøra, der Ingvild og klassen venter.'],
  ],
  meet: [
    ['ingvild', 'God morgon! Eg ser at nokon har lese klassechatten i staden for å sove.'],
    ['petter', 'Har dere sett det? Vannet i Myrtjernet gjør deg syk! Jeg har allerede delt det.'],
    ['even', 'Jeg var syk i forrige uke … etter feltarbeidet ved tjernet. Var det vannet?'],
    ['petter', 'Og Tiril sier at det er fullmåne på fredag. Da blir alle urolige, ifølge bestemoren hennes. Hestene hennes også.'],
    ['ingvild', 'Kanskje. Kanskje ikkje. Men korleis kan vi vite det?'],
    ['ingvild', 'Dette er ein forskar sitt viktigaste spørsmål. I denne perioden skal de bli eit forskarlag. Vi startar med å sortere.'],
  ],
  sort: {
    by: 'ingvild', prompt: 'Kva for påstandar kan vi teste med eit forsøk, kva kan vi ikkje teste, og kva veit vi allereie?',
    categories: ['Kan testast med eit forsøk', 'Kan ikkje testast', 'Veit vi allereie'],
    items: [
      ['«Vatnet i Myrtjernet gjer deg sjuk»', 0, 'Vi kan ta vassprøver og telje bakteriar. Svaret er ikkje kjent på førehand, og det handlar ikkje om smak.'],
      ['«Fullmåne gjer alle urolege»', 0, 'Vi kan telje uro i timane på dagar med og utan fullmåne og samanlikne. Det er ikkje ei smakssak.'],
      ['«Salt får is til å smelte fortare»', 0, 'Vi kan leggje like isbitar med og utan salt og ta tida. Det er ikkje ei meining, men noko vi kan måle.'],
      ['«Raud er den finaste fargen»', 1, '«Finast» er smak. Ingen måling kan avgjere kva farge som er finast for alle.'],
      ['«Fotball er kjekkare enn handball»', 1, 'Kva som er kjekkast, er ei meining. Folk kan vere ueinige utan at nokon tek feil.'],
      ['«Det var betre å vere ung før i tida»', 1, 'Kva som er «betre», er ei vurdering, og vi kan ikkje reise tilbake og gjere forsøk i fortida.'],
      ['«Vatn frys til is ved 0 °C»', 2, 'Dette er målt utallige gonger over heile verda. Vi treng ikkje eit nytt forsøk for å vite det.'],
      ['«Jorda går rundt sola»', 2, 'Astronomar har vist dette med målingar i fleire hundre år. Det er godt kjent kunnskap.'],
    ],
    explain: 'Smak og meiningar kan ikkje testast. Det vi veit allereie, har andre testa mange gonger. Men rykta? Dei kan vi teste!',
  },
  q_teste: {
    by: 'ingvild', q: 'Kva for eitt av desse spørsmåla kan vi teste med eit forsøk?',
    options: ['Sug tørkepapir A opp meir vatn enn tørkepapir B?', 'Er tørkepapir A finare enn tørkepapir B?', 'Kva er den beste fargen på tørkepapir?', 'Kjem tørkepapir B til å bli populært?'],
    correct: 0,
    explain: 'Kor mykje vatn papiret syg opp, kan vi måle – i millilitrar. «Finast» og «best» er meiningar som ikkje kan målast.',
    why: [null,
      '«Finare» er smak. To personar kan meine ulikt, og ingen måling avgjer kven som har rett.',
      'Kva farge som er best, er ei meining. Det finst ikkje noko måleinstrument for det.',
      'Det handlar om framtida og om kva folk kjem til å like. Det kan vi ikkje teste i eit forsøk på naturfagrommet.'],
  },
  toEven: [
    ['ingvild', 'Even, du var sjuk etter feltarbeidet. Lag gode spørsmål av dei to rykta – saman med klassekameraten din her.'],
  ],
  ingvildWaiting: ['ingvild', 'Even ventar på deg. Lag spørsmål og hypotesar av rykta saman med han.'],
  even: [
    ['even', 'Okei. Ryktet sier at vannet gjør deg syk. Men hvordan gjør vi det om til noe vi kan teste?'],
    ['even', 'Først trenger vi et spørsmål vi kan måle svaret på. Så gjetter vi på et svar – en hypotese.'],
  ],
  hypo: {
    by: 'even',
    prompt: 'Gjør ryktene om til spørsmål som kan testes, og lag en hypotese: «Hvis …, så …».',
    claims: [
      {
        claim: '«Vannet i Myrtjernet gjør deg syk»',
        questions: ['Er det mange sykdomsbakterier i vannet i Myrtjernet?', 'Er Myrtjernet ekkelt?', 'Hvorfor liker ingen Myrtjernet?'],
        correct: 0,
        ifs: ['Hvis vannet i Myrtjernet gjør folk syke,', 'Hvis Myrtjernet er stygt,', 'Hvis mange tror på ryktet,'],
        thens: ['så finner vi mange tarmbakterier i vannprøver fra tjernet.', 'så blir alle redde.', 'så er det sant.'],
        right: [0, 0],
      },
      {
        claim: '«Fullmåne gjør alle urolige»',
        questions: ['Er det mer uro i timene på dager med fullmåne enn på andre dager?', 'Er fullmånen fin?', 'Hva synes Tirils bestemor om månen?'],
        correct: 0,
        ifs: ['Hvis fullmånen gjør folk urolige,', 'Hvis månen er rund,', 'Hvis bestemor har rett,'],
        thens: ['så teller vi flere avbrytelser i timene på fullmånedager enn på andre dager.', 'så er den fin å se på.', 'så stemmer det.'],
        right: [0, 0],
      },
    ],
    wrongQ: 'Kan vi måle svaret på det spørsmålet? Velg et spørsmål der svaret kan telles eller måles.',
    wrongH: 'Den hypotesen kan vi ikke teste. «Så»-delen må være noe vi kan observere eller måle.',
    good: 'Bra! Den kan vi teste.',
  },
  q_hypotese: {
    by: 'ingvild', q: 'Kva er ein hypotese?',
    options: ['Eit grunngitt forslag til svar, som vi kan teste', 'Eit svar vi allereie veit er sant', 'Ei meining om kva som er finast', 'Resultatet av eit forsøk'],
    correct: 0,
    explain: 'Ein hypotese er ei kvalifisert gjetting. Forsøket avgjer om ho held – eller om vi må tenkje nytt.',
    why: [null,
      'Ein hypotese er noko vi ikkje veit enno. Om ho stemmer, finn vi ut gjennom forsøket.',
      'Kva som er finast, er smak og kan ikkje testast. Ein hypotese må kunne prøvast.',
      'Resultatet kjem etter forsøket. Hypotesen lagar vi før vi byrjar.'],
  },
  afterHypo: [
    ['even', 'Så … hvis det ikke er bakterier i vannet, var det kanskje ikke vannet som gjorde meg syk?'],
    ['ingvild', 'Kanskje. Mor og veslebror din var òg sjuke den veka, var dei ikkje? Det er òg ein mogleg grunn. Men no: Petter har delt ryktet. Sjå på kjelda saman med han.'],
  ],
  evenWaiting: ['even', 'Petter står der borte. Han har delt det innlegget til halve skolen.'],
  petter: [
    ['petter', 'Ja, ja, jeg delte det. Men over hundre stykker har likt det. Da må det jo være noe i det?'],
    ['petter', 'Okei, la oss se på det med kildelupen. Hvem har egentlig skrevet det?'],
  ],
  post: {
    kind: 'post', from: '@ukjent123', date: 'i går kl. 22.47',
    body: [
      { t: 'ALLE veit', q: 'Hvor kommer opplysningene fra?', clue: '«Alle vet» er ikke en kilde. Hvem har sett noe, og hvordan vet de det?' },
      ' at vatnet i Myrtjernet gjer deg sjuk!! ',
      { t: 'Ein kompis av broren min vart dritsjuk etter at han bada der.', q: 'Hvor kommer opplysningene fra?', clue: 'Dette er en historie fra en kompis av en bror – annenhånds. Og selv om noen ble syk, vet vi ikke hva som gjorde dem syke.' },
      ' ', { t: 'DEL før kommunen slettar dette!!!', q: 'Hvorfor ble det laget?', clue: 'Innlegget vil at du skal dele fort, før du rekker å sjekke. Det er et varseltegn.' },
      ' ', { t: '(anonym profil, oppretta i går)', q: 'Hvem står bak?', clue: 'Vi vet ikke hvem som står bak, og ingen kan stilles til ansvar for det som står der.' },
    ],
    rate: 0, explain: 'Kilden er lite troverdig. Men det betyr ikke at ryktet er usant – bare at vi ikke vet. Det kan vi finne ut med et forsøk.',
  },
  outro: [
    ['petter', 'Okei. Jeg sletter delingen min. Men da må vi jo finne ut om det stemmer!'],
    ['ingvild', 'Nettopp. Det er det forskarar gjer. Men før vi tek ei einaste vassprøve, må de kunne vere trygge på labben.'],
    ['ingvild', 'I morgon: naturfagrommet. Eg har førebudd ei lita overrasking.'],
  ],
  choiceText: 'Du gjorde to rykter om til spørsmål som kan testes, laget hypoteser og vurderte kilden til ryktet som lite troverdig.',
  obj: {
    step_ingvild: 'Gå til skoledøra og snakk med Ingvild',
    step_even: 'Lag spørsmål og hypoteser sammen med Even',
    step_petter: 'Sjekk kilden til ryktet sammen med Petter',
  },
};
