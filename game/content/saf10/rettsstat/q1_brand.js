// Oppdrag 1: Om Brand hadde vært politi (rettsstat og rettssikkerhet)
// Replikker er [hvem, tekst]. Spørsmål og sorteringsoppgaver har «by» = hvem som spør.
// Fakta og kilder: docs/fakta/saf10_rettsstat.json
const PRINCIPLES = ['Ingen straff uten lov', 'Uskyldig til det motsatte er bevist', 'Rett til forsvarer', 'Offentlige rettssaker', 'Likhet for loven'];
const ask = correct => ({ by: 'forteller', q: 'Hvilket rettssikkerhetsprinsipp bryter Brand her?', options: PRINCIPLES, correct });

export default {
  title: 'Om Brand hadde vært politi',
  // Kort repetisjon, så akten kan spilles uten 8. trinn og uten akt 1
  intro: [
    ['forteller', 'Nyvik, en liten by ved fjorden. Folk har bodd her i over tusen år – fra en leir ved fjorden, via bygda, til byen du ser nå.'],
    ['forteller', 'Midt på torget står den gamle lovsteinen, der de første lovene i Nyvik ble hogd inn. Den som legger hånda på den, kan se ting som var – eller som kunne ha vært.'],
    ['forteller', 'Du går i 10. klasse. I natt har noen sprayet store, røde bokstaver på veggen til kommunehuset.'],
  ],
  crowd: [
    ['petter', 'Har du sett? «Nei til vindkraft». Det er jo helt opplagt hvem som har gjort det.'],
    ['petter', 'Familien til Ánde har rein på Storfjellet, der vindkraftverket skal bygges. De er imot. Ferdig snakka.'],
    ['ande', 'Jeg har ikke gjort det! Jeg var hjemme hele kvelden.'],
    ['petter', 'Det er akkurat det en skyldig ville sagt.'],
    ['solveig', 'No roar vi oss ned. Det er politiet som skal finne ut av dette – ikkje folk på torget.'],
  ],
  viken1: [
    ['viken', 'Jeg hørte hva som skjedde ved kommunehuset. Det passer dessverre godt med temaet vårt denne uka: rettsstaten.'],
    ['viken', 'Petter dømte Ánde på ti sekunder. Uten bevis, og uten å høre på ham. Tenk om politiet hadde gjort det samme.'],
    ['viken', 'I gamle Nyvik prøvde en høvding som het Brand å bestemme alt selv. Gå til lovsteinen og spør: Hva om Brand hadde vært politi i dag?'],
    ['viken', 'Finn de fem prinsippene han bryter. Da har du nøklene til det vi kaller rettssikkerhet.'],
  ],
  stone: [
    ['forteller', 'Du legger hånda på lovsteinen. Fargene renner ut av byen. Nyvik ser ut som før – men nå er det Brand som bestemmer.'],
    ['brand', 'Fra i dag er jeg politi, aktor og dommer i Nyvik – alt på én gang. Det sparer tid.'],
    ['forteller', 'Gå rundt i byen og se hvordan Brand «holder orden». Fem steder, fem brudd. Finn prinsippet han bryter hvert sted.'],
  ],
  // De fem stedene: Brand bryter et prinsipp, eleven finner hvilket. Rekkefølgen er valgfri.
  keys: {
    door_kommune: {
      label: 'Kommunehuset', term: 'legalitet',
      scene: [
        ['brand', 'Han som skrev på veggen i natt? Jeg har nettopp laget en ny lov: Det er forbudt å skrive på vegger. Han skal straffes etter den.'],
        ['forteller', 'Men loven fantes ikke da det skjedde. Og Brand lager lovene alene, akkurat når det passer ham.'],
      ],
      q: { ...ask(0), explain: 'Ingen kan straffes uten at det står i loven at handlingen er straffbar – og en ny lov kan ikke straffe noe som skjedde før loven kom. Dette står i Grunnloven § 96 og § 97.',
      why: [null,
        'Her er ikke problemet at skylden ikke er bevist. Se på når loven ble laget, og hvem som laget den.',
        'Ingen nekter noen advokat her. Problemet er loven Brand straffer etter.',
        'Det handler ikke om en lukket rettssak. Tenk på at handlingen ikke var forbudt da den skjedde.',
        'Her blir ingen behandlet bedre enn andre. Spørsmålet er om det fantes en lov da det skjedde.'] },
    },
    fountain: {
      label: 'Fontena på torget', term: 'uskyldspresumsjon',
      scene: [
        ['brand', 'Alle på torget sier at det var gutten med reinen. Da var det ham. Bevis er bortkastet tid.'],
        ['forteller', 'Brand spør ikke engang Ánde hva han har å si.'],
      ],
      q: { ...ask(1), explain: 'Alle skal regnes som uskyldige til skylden er bevist. Det er påtalemyndigheten som må bevise skyld. Er det rimelig tvil, skal den tiltalte frifinnes.',
      why: ['Det handler ikke om hvilken lov som gjelder. Se på hva Brand bygger dommen sin på.',
        null,
        'Ánde blir ikke nektet advokat i denne scenen. Brand bestemmer at han er skyldig før noen har bevist noe.',
        'Det er ikke snakk om en lukket rettssak her. Tenk på hva som skal til før noen kan regnes som skyldig.',
        'Brand gjør ikke forskjell på rike og fattige her. Problemet er at han dømmer på rykter.'] },
    },
    door_politi: {
      label: 'Politistasjonen', term: 'forsvarer',
      scene: [
        ['brand', 'Advokat? Den som er uskyldig, trenger ingen advokat. Og den som er skyldig, fortjener ingen.'],
        ['forteller', 'Den mistenkte står helt alene mot Brand, som både anklager og dømmer.'],
      ],
      q: { ...ask(2), explain: 'Den som er mistenkt for en straffbar handling, har rett til å la seg hjelpe av en forsvarer – en advokat som skal passe på rettighetene hans eller hennes.',
      why: ['Det handler ikke om hva som står i loven. Se på hvem den mistenkte får hjelp av – eller ikke.',
        'Brand snakker om skyldige og uskyldige, men det han nekter den mistenkte, er noe konkret. Hva er det?',
        null,
        'Det står ikke noe om at saken holdes hemmelig. Tenk på at den mistenkte står helt alene.',
        'Brand behandler ikke noen bedre enn andre her – han nekter alle det samme. Hva er det han nekter dem?'] },
    },
    kafe: {
      label: 'Kafeen', term: 'offentlighet',
      scene: [
        ['brand', 'Rettssaken tar vi på bakrommet her i kveld. Bare jeg og vennene mine. Ingen trenger å vite hva som blir sagt.'],
        ['forteller', 'Ingen tilhørere, ingen journalister. Ingen kan se om saken går riktig for seg.'],
      ],
      q: { ...ask(3), explain: 'Rettssaker skal som hovedregel være åpne, så alle kan se at de går rettferdig for seg. Dørene kan bare lukkes av særlige grunner, for eksempel for å verne barn.',
      why: ['Det handler ikke om hvilken lov som gjelder. Se på hvor rettssaken skal være, og hvem som får se den.',
        'Problemet er ikke bevisene i denne scenen. Tenk på at ingen utenfor kan følge med.',
        'Det står ikke at den tiltalte nektes advokat. Tenk på hvem som ikke får være til stede.',
        null,
        'Det handler ikke om at noen får særbehandling her. Tenk på at saken skjer bak lukkede dører.'] },
    },
    door_butikk: {
      label: "Kremmer'n", term: 'likhet',
      scene: [
        ['brand', 'Kremmeren gir meg gode priser. Så når barnebarnet hans knuser et vindu, ser vi gjennom fingrene med det.'],
        ['forteller', 'Den som har penger eller venner hos Brand, slipper unna. Alle andre straffes hardt.'],
      ],
      q: { ...ask(4), explain: 'Alle er like for loven. Det skal ikke spille noen rolle hvem du er, hvem du kjenner eller hvor mye penger du har.',
      why: ['Det finnes regler mot å knuse vinduer. Problemet er hvem som slipper unna dem.',
        'Her er det ingen tvil om hvem som knuste vinduet. Problemet er at han slipper straff fordi familien har gode forbindelser.',
        'Ingen nekter noen advokat her. Tenk på hvorfor barnebarnet til kremmeren slipper unna.',
        'Det handler ikke om åpne eller lukkede rettssaker. Tenk på hvorfor noen slipper unna og andre ikke.',
        null] },
    },
  },
  keyToast: '🗝️ Nøkkel {n} av 5: {name}',
  visionEnd: [
    ['forteller', 'Den femte nøkkelen klikker på plass. Fargene kommer tilbake, og Brand blir borte som tåke.'],
    ['forteller', 'Nyvik er en rettsstat igjen. Gå tilbake til Viken på skolen.'],
  ],
  viken2: [
    ['viken', 'Fem nøkler. Legg merke til hva de har til felles: Alle beskytter den enkelte mot makta – mot staten, politiet og flertallet.'],
  ],
  q_rettsstat: {
    by: 'viken', q: 'Hva er en rettsstat?',
    options: ['En stat der makta er bundet av lover som alle må følge – også de som styrer', 'En stat med mange politifolk og strenge straffer', 'En stat der domstolene bestemmer alt', 'En stat der lederen alltid har rett'],
    correct: 0, explain: 'I en rettsstat er det lovene som styrer, ikke tilfeldige personer. Rettssikkerhet betyr at du er beskyttet mot vilkårlig maktbruk – du vet hvilke regler som gjelder, og du får en rettferdig behandling.',
    why: [null,
      'Også diktaturer kan ha mye politi og harde straffer. Rettsstaten handler om noe annet: hvem som er bundet av reglene.',
      'Domstolene dømmer, men de lager ikke lovene og styrer ikke landet. Makta er delt.',
      'Det er nettopp det motsatte. I en rettsstat kan også lederen stilles til ansvar.'],
  },
  sort_rettsstat: {
    by: 'viken', prompt: 'Rettsstat eller ikke? Sorter eksemplene.',
    categories: ['Slik er det i en rettsstat', 'Slik er det ikke i en rettsstat'],
    items: [['Politiet må ha skjellig grunn til mistanke før de pågriper noen', 0, 'Politiet kan ikke pågripe folk uten god grunn – det beskytter oss mot vilkårlig makt.'], ['En mistenkt får vite hva hun eller han er mistenkt for', 0, 'Den som er mistenkt, har rett til å vite hva saken gjelder, så hun eller han kan forsvare seg.'], ['Dommerne kan ikke sparkes fordi regjeringen er misfornøyd med en dom', 0, 'Uavhengige domstoler er en grunnstein i rettsstaten.'],
      ['Lederen kan sette folk i fengsel uten rettssak', 1, 'I en rettsstat kan ingen holdes i fengsel uten at en domstol har bestemt det.'], ['Straffen avhenger av hvem du kjenner', 1, 'Alle er like for loven – det skal ikke spille noen rolle hvem du kjenner.'], ['Den mistenkte må bevise at han er uskyldig', 1, 'I en rettsstat er det påtalemyndigheten som må bevise skyld – ikke den mistenkte som må bevise at han er uskyldig.']],
    explain: 'Rettssikkerhet handler om at staten må følge reglene når den bruker makt mot innbyggerne – og at uavhengige domstoler passer på.',
  },
  outro: ['viken', 'I morgen skal vi se hvordan dette fungerer i virkeligheten. Jeg er redd Ánde får merke det på kroppen.'],
  obj: {
    crowd: 'Noe har skjedd ved kommunehuset. Gå dit og se',
    viken: 'Gå til læreren din, Viken, ved skolen',
    stone: 'Legg hånda på lovsteinen på torget',
    keys: 'Finn de fem bruddene på rettssikkerheten ({n} av 5)',
    back: 'Gå tilbake til Viken ved skolen',
  },
};
