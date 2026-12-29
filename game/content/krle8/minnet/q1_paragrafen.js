// Oppdrag 1 – Jødeparagrafen. Ruth viser en tidslinje over jødisk historie i Norge (bare virkelige,
// daterte hendelser). Gjennom lovsteinen til riksforsamlingen i 1814, der § 2 leses opp, og videre til
// Stortinget i 1851, der du hører tre typiske argumenter og teller et utvalg av stemmene.
// Representantene har ikke navn og sier ikke sitater, bare typiske synspunkter (se k8-4-02 og k8-4-03).
export default {
  call: [
    ['forteller', 'Les før du spiller: Denne akten handler om fordommer mot jøder og om Holocaust. Ingenting blir vist, men noe blir fortalt. Det er lov å ta pauser og snakke med en voksen.'],
    ['forteller', 'Desember i Nyvik. Noa har sagt at bestemor Ruth vil vise deg noe. Ruth venter utenfor huset sitt.'],
  ],
  ruth: [
    ['ruth', 'Hei igjen. Noa sier at dere lager podkast om jødedom. Da må dere også høre om jødene i Norge.'],
    ['ruth', 'Det er ikke bare en glad historie. Men den er vår, og den er Norges historie også. Jeg har laget en tidslinje.'],
  ],
  tidslinje: {
    prompt: 'Jøder i Norge. Sett hendelsene på riktig plass på tidslinjen.',
    from: 1800, to: 2025, step: 25,
    wrong: 'Ikke helt. Tenk på hva som må ha skjedd først.',
    done: 'Over 200 år på én linje. Noe av det var forbud, noe var frihet, og noe var det verste som har skjedd.',
    cards: [
      { year: 1814, short: 'Grunnloven', text: 'Grunnloven blir skrevet. I § 2 står det at jøder ikke får komme inn i riket.' },
      { year: 1851, short: 'Forbudet opphevet', text: 'Stortinget opphever forbudet. Jøder kan bosette seg i Norge.' },
      { year: 1892, short: 'Menighet i Oslo', text: 'Den første jødiske menigheten blir stiftet i hovedstaden.' },
      { year: 1942, short: 'Deportasjonen', text: 'Under den tyske okkupasjonen blir jøder i Norge arrestert og deportert.' },
      { year: 1998, short: 'Nasjonal minoritet', text: 'Jøder blir anerkjent som én av fem nasjonale minoriteter i Norge, som staten forplikter seg til å verne.' },
      { year: 2012, short: 'Unnskyldningen', text: 'Statsministeren ber om unnskyldning for at nordmenn deltok i deportasjonen.' },
    ],
  },
  afterLine: [
    ['ruth', 'Den første streken er den rare. Grunnloven fra 1814 regnes som en av de frieste i sin tid. Likevel stengte den døra for oss.'],
    ['ruth', 'Gå til lovsteinen, du. Jeg tror den har noe å vise deg.'],
  ],
  atStone: [
    ['forteller', 'Du legger hånda på lovsteinen. Det kjennes som om den drar deg bakover i tid.'],
  ],
  portal1814: ['Eidsvoll', 'våren 1814'],
  arrive1814: [
    ['forteller', 'Du står bakerst i en stor sal. Representantene har kommet fra hele landet for å skrive en grunnlov for Norge.'],
    ['forteller', 'Ved bordet foran sitter presidenten. Han skal lese opp paragrafen om religion.'],
  ],
  paragraf: [
    ['president', '§ 2: Den evangelisk-lutherske religion forblir statens offentlige religion.'],
    ['president', 'Og videre: ⟨Jøder ere fremdeles udelukkede fra Adgang til Riget.⟩'],
    ['forteller', '«Fremdeles» betyr at det allerede var slik. Jøder hadde lenge trengt spesielt pass for å komme inn i Norge. Nå ble forbudet skrevet inn i selve Grunnloven.'],
    ['forteller', 'Paragrafen gjaldt også munkeordener og jesuitter. Mange av representantene mente at en felles religion holdt landet samlet. Fordommer mot jøder var vanlige i hele Europa.'],
  ],
  q_paragraf: {
    by: 'forteller', q: 'Hva sa jødeparagrafen i Grunnloven av 1814?',
    options: [
      'At jøder ikke fikk komme inn i Norge',
      'At jøder måtte betale ekstra skatt',
      'At jøder måtte bo i egne bydeler',
      'At jøder fikk egne skoler',
    ],
    correct: 0,
    why: [null,
      'Paragrafen sa ingenting om skatt. Hør på ordene presidenten leste opp: Det handler om «Adgang til Riget».',
      'Det fantes ingen jødiske bydeler i Norge, for paragrafen handlet om noe annet: om jøder i det hele tatt fikk være i landet.',
      'Paragrafen ga ikke jøder noen rettigheter. Den stengte dem ute.'],
    explain: 'Jøder ble stengt ute fra riket. Forbudet var en del av § 2, den samme paragrafen som gjorde den evangelisk-lutherske religionen til statens religion.',
  },
  to1851: [
    ['forteller', 'Lovsteinen drar deg videre. Salen forandrer seg rundt deg.'],
  ],
  portal1851: ['Christiania', 'Stortinget i 1851'],
  arrive1851: [
    ['forteller', 'Det er 37 år senere. Stortinget skal stemme over om jødeparagrafen skal fjernes. For å endre Grunnloven trengs to tredjedeler av stemmene.'],
    ['forteller', 'Dikteren Henrik Wergeland kjempet for saken i mange år, men han døde i 1845. Andre har tatt over. Gå rundt og hør hva tre av representantene mener.'],
  ],
  args: {
    rf_a: { who: 'rep_a', label: 'representanten fra kystbyen', text: 'handel', lines: [
      ['rep_a', 'Andre land i Europa har for lengst åpnet grensene. Jøder driver handel overalt, og byene våre har bare tjent på handel.'],
      ['rep_a', 'Det er dumt og gammeldags at Norge er et av de få landene som stenger døra.'],
    ] },
    rf_b: { who: 'rep_b', label: 'representanten fra bondebygda', text: 'frykt', lines: [
      ['rep_b', 'Mange hjemme hos meg har aldri møtt en jøde. Det ukjente kan gjøre folk usikre.'],
      ['rep_b', 'Jeg har tenkt lenge. Å være usikker er ingen grunn til å stenge noen ute. Jeg kan ikke stemme ut fra frykt for noe folk ikke kjenner.'],
    ] },
    rf_c: { who: 'rep_c', label: 'representanten fra Christiania', text: 'frihet', lines: [
      ['rep_c', 'Grunnloven vår handler om frihet. Da kan vi ikke stenge noen ute bare på grunn av religionen deres.'],
      ['rep_c', 'Wergeland skrev at rettferdighet må gjelde alle mennesker. Det er på tide at vi lytter.'],
    ] },
  },
  argsDone: [
    ['forteller', 'Du har hørt tre syn: handel, frykten for det ukjente og frihet. Nå skal det stemmes. Du får hjelpe til å telle et utvalg av stemmene.'],
  ],
  tally: {
    title: 'Opptellingen: 12 av stemmene',
    candidates: ['Oppheve forbudet', 'Beholde forbudet'],
    ballots: [
      ['Representanten stemmer for å OPPHEVE', 0], ['Representanten stemmer for å OPPHEVE', 0], ['Representanten stemmer for å OPPHEVE', 0],
      ['Representanten stemmer for å BEHOLDE', 1], ['Representanten stemmer for å OPPHEVE', 0], ['Representanten stemmer for å OPPHEVE', 0],
      ['Representanten stemmer for å OPPHEVE', 0], ['Representanten stemmer for å OPPHEVE', 0], ['Representanten stemmer for å OPPHEVE', 0],
      ['Representanten stemmer for å OPPHEVE', 0], ['Representanten stemmer for å OPPHEVE', 0], ['Representanten stemmer for å OPPHEVE', 0],
    ],
  },
  result: [
    ['forteller', 'I hele Stortinget ble resultatet 93 mot 10. Forslaget fikk langt mer enn to tredjedeler. Jødeparagrafen er borte.'],
    ['forteller', 'Det hadde vært stemt over saken flere ganger før. Da fikk forslaget flertall, men ikke to tredjedeler.'],
    ['forteller', 'Fra nå av kunne jøder bosette seg i Norge. De første kom noen år senere.'],
  ],
  q_1851: {
    by: 'forteller', q: 'Hvorfor var det vanskelig å fjerne jødeparagrafen?',
    options: [
      'For å endre Grunnloven trengs to tredjedeler av stemmene på Stortinget',
      'Fordi kongen bestemte alt alene',
      'Fordi bare kongen kunne foreslå endringer i Grunnloven',
      'Fordi Høyesterett måtte godkjenne alle endringer',
    ],
    correct: 0,
    why: [null,
      'Etter 1814 bestemte ikke kongen alt alene. Det var Stortinget som stemte over saken, mange ganger.',
      'Forslagene om å fjerne paragrafen kom fra representanter på Stortinget, ikke fra kongen.',
      'Høyesterett godkjenner ikke grunnlovsendringer. Det er Stortinget som stemmer over dem.'],
    explain: 'En grunnlovsendring krever to tredjedels flertall. Forslaget hadde flertall flere ganger før det til slutt fikk nok stemmer i 1851.',
  },
  home: [
    ['forteller', 'Du står ved lovsteinen i Nyvik igjen. Ruth har gått bort til deg.'],
    ['ruth', 'Etter 1851 kom de første jødene. De fleste var fattige og kom fra Øst-Europa. De ble skomakere, handelsfolk og skreddere – vanlige nordmenn.'],
    ['ruth', 'Neste gang skal vi inn til byen. Det er noe jeg vil at du skal se.'],
  ],
  portalBack: ['Nyvik', 'i dag'],
  choiceText: 'Var med i riksforsamlingen i 1814 og på Stortinget i 1851, og hørte argumentene for og mot jødeparagrafen.',
  obj: {
    step_ruth: 'Snakk med Ruth utenfor huset til familien Stern.',
    step_stein: 'Gå til lovsteinen.',
    step_paragraf: 'Gå fram til presidentens bord.',
    step_args: 'Hør hva tre representanter mener: {left}',
    step_urne: 'Gå til stemmeurna.',
    step_ute: 'Gå til lovsteinen.',
  },
};
