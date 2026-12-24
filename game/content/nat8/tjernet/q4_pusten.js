// Oppdrag 4: Pusten – celleånding og karbonkretsløpet (uke 39–40). På naturfagrommet: blås i
// bromtymolblått (med lufta i rommet som kontroll), og gjær i ballongar ved ulike temperaturar.
// Kaja: ordlikninga for celleåndinga og sortering. Ved den råtne stokken i Myrtjernet: krinsløpet.
// Replikker er [hvem, tekst]. Ingvild, Kaja og Vilde skriv nynorsk; Sander, Even og fortelleren skriv bokmål.
export default {
  title: 'Pusten',
  call: [
    ['ingvild', 'Plantane lagar sukker og oksygen. Men kva gjer vi andre med det? Kom til naturfagrommet – i dag skal de få blåse i røyr.'],
  ],
  enterFade: 'Dere går inn på naturfagrommet igjen …',
  labIntro: [
    ['forteller', 'Du henter vernebrillene ved døra før noen rekker å si noe. På lærerbenken står to reagensrør med blå væske, og ved vasken et vannbad med tre kolber og tre ballonger.'],
    ['ingvild', 'Godt, brillene er alt på. Kom fram til benken.'],
  ],
  bench: [
    ['ingvild', 'Den blå væska heiter bromtymolblått. Ho skiftar farge når det kjem karbondioksid i ho: frå blå til grøn til gul.'],
    ['even', 'Men hvordan vet vi at det er pusten som gjør det, og ikke bare at vi blåser luft?'],
    ['ingvild', 'Godt spørsmål, Even! Difor har vi to røyr. I det eine blæs du med pusten din. I det andre pumpar du vanleg luft frå rommet. Det er kontrollen vår.'],
  ],
  blase: {
    by: 'ingvild',
    prompt: 'Blås pusten din gjennom sugerøret i det eine røyret. Pump lufta i rommet gjennom det andre. Følg med på fargen.',
    breath: '😮‍💨 Blås (pusten din)', pump: '🫧 Pump (lufta i rommet)',
    breathLabel: 'Pusten din', pumpLabel: 'Lufta i rommet',
    need: 8,
    almost: 'Det eine røyret er ferdig – no det andre.',
    done: 'Røyret med pusten din vart gult. Røyret med lufta frå rommet er framleis blått.',
  },
  q_blase: {
    by: 'ingvild', q: 'Kvifor vart væska gul berre i røyret du blæs i?',
    options: [
      'Pusten din inneheld mykje meir karbondioksid enn lufta i rommet',
      'Pusten din er varmare enn lufta i rommet',
      'Det kom spytt i røyret',
      'Lufta i rommet har ikkje noko oksygen',
    ],
    correct: 0,
    explain: 'Kroppen din lagar karbondioksid når cellene brukar sukker. Det pustar du ut – og det gjer væska gul.',
  },
  yeastIntro: [
    ['ingvild', 'Ikkje berre menneske gjer dette. Gjær er levande sopp-celler. Her har dei fått sukker og vatn, og ein ballong over kolbeflaska.'],
    ['sander', 'Gjær lager gass? Er det derfor brødet hever seg?'],
    ['ingvild', 'Nettopp. Men kva temperatur liker gjæret best? Det skal du finne ut.'],
  ],
  forsok: {
    by: 'ingvild',
    model: 'gjaer',
    change: {
      prompt: 'Vi vil vite om temperaturen påverkar gjæret. Kva skal du endre?',
      options: ['Mengda sukker', 'Temperaturen i vassbadet', 'Storleiken på ballongen', 'Kor mykje gjær vi har i'],
      correct: 1,
      wrong: 'Vi vil finne ut kva temperaturen gjer. Kva må vi då endre – og halde alt anna likt?',
      right: 'Rett! Same mengd gjær, sukker og vatn kvar gong – berre temperaturen endrar seg.',
    },
    run: {
      prompt: 'Set vassbadet til ein temperatur og mål gassen i ballongen etter 20 minutt. Gjer minst fire målingar.',
      label: 'Temperatur', unit: '°C', values: [5, 20, 35, 50, 65], y: 'Gass i ballongen (ml)', yMax: 60, counting: 'Måler …', minRuns: 4,
    },
    conclude: {
      prompt: 'Sjå på tabellen og grafen. Kva viser forsøket?',
      options: [
        'Jo varmare, jo meir gass – heile vegen',
        'Temperaturen har ingenting å seie',
        'Gjæret lagar mest gass ved om lag kroppstemperatur. Kaldt går sakte, og for varmt øydelegg gjærcellene',
        'Gjæret lagar mest gass i kulde',
      ],
      correct: 2,
      wrong: 'Sjå på grafen: kvar er toppen – og kva skjer på dei varmaste målingane?',
      right: 'Nettopp. Gjæret arbeider fortare når det er varmt – men berre til ei grense. Er det for varmt, døyr cellene.',
    },
  },
  ingvildWaiting: ['ingvild', 'Kaja har korta til ei ny ordlikning. Gå bort til henne.'],
  kaja1: [
    ['kaja', 'Eg har skrive opp tala. Men eg skjønar ikkje heilt: Kvifor lagar både gjæret og pusten vår karbondioksid?'],
    ['ingvild', 'Begge bryt ned sukker for å få energi. Cellene i kroppen bruker oksygen, og då blir karbondioksid og vatn til overs. Det er celleånding.'],
    ['ingvild', 'Gjær kan òg drive celleånding. Men i flaska er det lite oksygen. Då gjærar det i staden: Sukkeret blir til alkohol og karbondioksid.'],
    ['kaja', 'Då er jo celleånding nesten fotosyntesen baklengs! Her er korta.'],
  ],
  likning: {
    by: 'kaja',
    prompt: 'Lag ordlikninga for celleåndinga. Kva går inn, og kva kjem ut?',
    cards: ['glukose (sukker)', 'oksygen', 'karbondioksid', 'vatn', 'energi', 'lys', 'nitrogen'],
    left: ['glukose (sukker)', 'oksygen'],
    right: ['karbondioksid', 'vatn', 'energi'],
    wrong: 'Den passar ikkje der. Tenk: kva brukar cellene, og kva blir til overs?',
    done: 'Glukose + oksygen → karbondioksid + vatn + energi. Det er celleåndinga!',
  },
  sort_prosessar: {
    by: 'kaja',
    prompt: 'Fotosyntese, celleånding – eller begge? Sorter.',
    categories: ['Fotosyntese', 'Celleånding', 'Begge'],
    items: [
      ['Treng lys', 0], ['Lagar sukker av karbondioksid og vatn', 0], ['Skjer berre i plantar og algar', 0],
      ['Bryt ned sukker og gir energi', 1], ['Skjer i ein frosk', 1], ['Skjer i vasspesten midt på natta', 1],
      ['Skjer i vasspesten midt på dagen', 2], ['Har med karbondioksid og oksygen å gjere', 2],
    ],
    hint: 'Fotosyntesen treng lys. Celleåndinga skjer i alle levande celler – heile døgnet, òg i plantane.',
    explain: 'Plantane driv med fotosyntese når det er lyst, men celleånding heile døgnet. Dyr driv berre med celleånding.',
  },
  q_begge: {
    by: 'kaja', q: 'Kva for ein prosess skjer både i plantar og i dyr?',
    options: ['Celleånding', 'Fotosyntese', 'Begge prosessane skjer i både plantar og dyr', 'Ingen av dei'],
    correct: 0,
    explain: 'Alle levande celler treng energi, så alle driv med celleånding. Berre plantar, algar og nokre bakteriar driv med fotosyntese.',
  },
  outroRoom: [
    ['ingvild', 'Neste spørsmål: Kvar blir det av karbonet når noko døyr? Vilde ventar på oss ved den råtne stokken i Myrtjernet.'],
  ],
  exitFade: 'Dere tar av brillene og går ned til Myrtjernet.',
  stokkWaiting: ['ingvild', 'Vilde står ved den råtne stokken på nordsida av tjernet.'],
  vilde1: [
    ['vilde', 'Sjå på denne stokken. For nokre år sidan var han eit tre. No et sopp, bakteriar og smådyr han opp – og dei driv òg med celleånding.'],
    ['vilde', 'Karbonet i treet går ut i lufta som karbondioksid. Så tek plantane det opp igjen. Det er eit krinsløp. Vil du teikne det?'],
  ],
  kretslop: {
    by: 'vilde',
    prompt: 'Karbonkrinsløpet i Myrtjernet',
    nodes: {
      luft:   { name: 'Lufta', icon: '☁️' },
      plante: { name: 'Planta', icon: '🌿' },
      dyr:    { name: 'Menneske og dyr', icon: '🧍' },
      stokk:  { name: 'Døde ting', icon: '🪵' },
    },
    moves: [
      { token: 'CO₂', from: 'luft', to: 'plante', via: 'fotosyntese', q: 'Karbondioksid i lufta. Kven tek det opp?', hint: 'Kven brukar karbondioksid til å lage sukker?' },
      { token: 'O₂', from: 'plante', to: 'luft', via: 'fotosyntese', q: 'Planta lagar oksygen. Kvar går det?', hint: 'Oksygenet er eit avfallsstoff for planta. Kvar slepp ho det ut?' },
      { token: 'Sukker', badge: '🍬', from: 'plante', to: 'dyr', via: 'mat', q: 'Sukkeret i planta. Kven får det?', hint: 'Kven et plantar?' },
      { token: 'O₂', from: 'luft', to: 'dyr', via: 'pusten', q: 'Oksygen i lufta. Kven pustar det inn?', hint: 'Kven treng oksygen til celleåndinga si – og har lunger eller gjeller?' },
      { token: 'CO₂', from: 'dyr', to: 'luft', via: 'celleånding', q: 'Dyra lagar karbondioksid. Kvar går det?', hint: 'Kva skjer med karbondioksidet når du pustar ut?' },
      { token: 'Daude blad', badge: '🍂', from: 'plante', to: 'stokk', via: 'døyr', q: 'Blada fell av om hausten. Kvar hamnar dei?', hint: 'Kvar endar alt som døyr?' },
      { token: 'CO₂', from: 'stokk', to: 'luft', via: 'nedbrytarar', q: 'Nedbrytarane et det døde og lagar karbondioksid. Kvar går det?', hint: 'Nedbrytarane driv òg med celleånding. Kvar går karbondioksidet?' },
    ],
    done: 'Krinsløpet er lukka: det same karbonet går rundt og rundt – frå lufta til planta, til dyra og dei døde tinga, og tilbake til lufta.',
  },
  q_energi: {
    by: 'vilde', q: 'Kvar kjem energien i maten din frå til slutt?',
    options: ['Frå sola – plantane fangar lysenergien i fotosyntesen', 'Frå oksygenet i lufta', 'Frå jorda plantane veks i', 'Frå vatnet du drikk'],
    correct: 0,
    explain: 'All energi i næringskjedene startar som sollys. Plantane lagrar han i sukker, og vi får han når vi et.',
  },
  outro: [
    ['vilde', 'Karbonet går i krinsløp – men energien gjer ikkje det. Han kjem frå sola, og går til slutt bort som varme. Difor treng tjernet sol kvar dag.'],
    ['ingvild', 'No veit de korleis maten og pusten heng saman. Neste veke: kven vinn kampen om lyset?'],
  ],
  choiceText: 'Du viste at pusten din inneholder karbondioksid, fant ut hvilken temperatur gjæret liker best, og tegnet karbonkretsløpet ved den råtne stokken.',
  // objectives per quest step (keys are step_<step>, so they are not read as speakers)
  obj: {
    step_skole: 'Gå til naturfagrommet på skolen.',
    step_benk: 'Gå fram til forsøksbenken.',
    step_kaja: 'Snakk med Kaja om ordlikningen.',
    step_stokk: 'Gå til Vilde ved den råtne stokken i Myrtjernet.',
    step_ute: 'Gå inn på naturfagrommet igjen (døra på skolen).',
  },
};
