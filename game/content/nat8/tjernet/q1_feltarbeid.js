// Oppdrag 1: Feltarbeid – ruteanalyse ved Myrtjernet (uke 36). Tre ruter på 1 × 1 meter: i strandkanten,
// ute i vatnet og i skogkanten. I hver rute bruker du utstyret og fører alt inn i feltboka.
// Replikker er [hvem, tekst]. Spørsmål og sorteringsoppgaver har «by» = hvem som spør.
// Måleverdiene er typiske for et lite myrtjern om høsten (se docs/fakta/nat8_tjernet.json).
export default {
  title: 'Feltarbeid',
  intro: [
    ['forteller', 'Nyvik, en liten by ved fjorden. Vest for byen, der skogen begynner, ligger Myrtjernet: et lite, brunt tjern med myr rundt.'],
    ['forteller', 'Du går i 8. klasse. I dag har dere naturfag ute. Ved tjernet står det et nytt skilt: PLANLAGT PARKERING.'],
    ['forteller', 'Kommunen bygger en ny idrettshall, og ordfører Solveig Lie vil fylle igjen tjernet for å lage parkeringsplass. Klassen skal finne ut hva som lever her – før noen bestemmer seg.'],
  ],
  ingvild1: [
    ['ingvild', 'Der er du! Velkomen til Myrtjernet – klasserommet vårt dei neste vekene.'],
    ['ingvild', 'Før nokon bestemmer noko, skal vi vite kva som bur her. Frå i dag er vi forskarlaget i Nyvik.'],
    ['sander', 'Det er jo bare en dam med brunt vann.'],
    ['ingvild', 'Nettopp det skal vi finne ut. Dette er Vilde Myren. Ho er biolog og har kartlagt tjern i heile fylket.'],
    ['vilde', 'Hei! Vi skal gjere ei ruteanalyse. Vi har merkt av tre ruter på 1 × 1 meter: éi i strandkanten, éi ute i vatnet og éi i skogkanten.'],
    ['vilde', 'I kvar rute måler vi det som ikkje lever – temperatur, lys og surleik – og så ser vi etter alt som lever.'],
    ['ingvild', 'Utstyret ligg i kassa. Hent det, så set vi i gang.'],
  ],
  ingvildWaiting: ['ingvild', 'Utstyret ligg i kassa ved sida av meg.'],
  kasse: [
    ['forteller', 'I kassa ligger et termometer, en bunt pH-papir, en lysmåler, en håv og en lupe. Og ei feltbok med tre tomme rader.'],
  ],
  vildeWaiting: ['vilde', 'Du har gjort {n} av tre ruter. Ruta i vatnet når du frå enden av brygga.'],
  feltbok: {
    by: 'vilde',
    prompt: 'Bruk utstyret i ruta. Kva kan du måle her, og kva lever her? Alt du finn, skriv du inn i feltboka.',
    done: 'Ruta er ferdig! Feltboka er oppdatert.',
  },
  // Feltboka (spillerens egne notater): én rad per rute. Hvert redskap gir en måling, funn – eller et hint.
  tools: [
    { id: 'termometer', name: 'Termometer', icon: '🌡️', col: 0 },
    { id: 'ph',         name: 'pH-papir',   icon: '🧪', col: 1 },
    { id: 'lys',        name: 'Lysmåler',   icon: '☀️', col: 2 },
    { id: 'hov',        name: 'Håv',        icon: '🥅', col: 3 },
    { id: 'lupe',       name: 'Lupe',       icon: '🔍', col: 3 },
  ],
  columns: ['Temperatur', 'pH', 'Lys', 'Funn'],
  squares: {
    ruta_strand: { name: 'Strandkanten', tools: {
      termometer: { value: '13 °C', say: 'Termometeret viser 13 °C nede ved bakken.' },
      ph:   { value: '4,5', say: 'pH-papiret blir oransje: pH 4,5. Det er surt. Torvmosen gjør vannet rundt seg surt.' },
      lys:  { value: '85 %', say: 'Lysmåleren viser 85 % av lyset på et åpent jorde. Her er det åpent og lyst.' },
      hov:  { no: 'Her er det bare våt mose, ikke åpent vann. Håven passer bedre ute i tjernet.' },
      lupe: { finds: ['torvmose', 'starr', 'myrull', 'edderkopp', 'dødt bjørkeblad'], say: 'Med lupa ser du torvmose, starr, myrull, en liten edderkopp – og et dødt bjørkeblad.' },
    } },
    ruta_vatn: { name: 'Ute i vannet', tools: {
      termometer: { value: '12 °C', say: 'Vannet er 12 °C – litt kaldere enn lufta.' },
      ph:   { value: '5,5', say: 'pH 5,5. Litt surt, slik vann fra myr ofte er.' },
      lys:  { value: '80 % i overflaten', say: 'I overflaten er det lyst. Men vannet er brunt av myra, så det blir fort mørkere nedover.' },
      hov:  { finds: ['mygglarver', 'vannlopper', 'øyenstikkerlarve', 'vannsnegl'], say: 'Det spreller i håven: mygglarver, bittesmå vannlopper, en øyenstikkerlarve og en vannsnegl.' },
      lupe: { finds: ['alger'], say: 'Gjennom lupa ser du grønne tråder på en pinne i vannet. Det er alger.' },
    } },
    ruta_skog: { name: 'Skogkanten', tools: {
      termometer: { value: '10 °C', say: 'I skyggen under trærne er det bare 10 °C.' },
      ph:   { value: '5', say: 'Den fuktige jorda under granbaret har pH 5.' },
      lys:  { value: '15 %', say: 'Bare 15 % av lyset når ned hit. Trærne fanger resten.' },
      hov:  { no: 'Her er det ikke vann å fange noe i. Håven hører hjemme i tjernet.' },
      lupe: { finds: ['blåbærlyng', 'mose', 'maur', 'meitemark', 'sopp på en død grein'], say: 'Under lupa: blåbærlyng, mose, en maur, en meitemark – og sopp som vokser på en død grein.' },
    } },
  },
  vilde2: [
    ['kaja', 'Eg har skrive alt inn i tabellen. Ruta i skogen var kaldast og mørkast.'],
    ['even', 'Men hvorfor er det så mye liv i vannet, og så lite lys på skogbunnen? Henger det sammen?'],
    ['vilde', 'Godt spørsmål! Lys, temperatur, vatn og surleik avgjer kven som kan leve kvar. Det kallar vi abiotiske faktorar.'],
    ['vilde', 'Alt som lever – eller har levd – kallar vi biotiske faktorar. Saman er dei eit økosystem.'],
  ],
  sort_faktorar: {
    by: 'vilde',
    prompt: 'Sorter det vi har funne og målt: er det biotisk eller abiotisk?',
    categories: ['Biotisk (lever eller har levd)', 'Abiotisk (ikkje levande)'],
    items: [
      ['Mygglarve', 0], ['Torvmose', 0], ['Dødt bjørkeblad', 0], ['Sopp på ei død grein', 0],
      ['Temperaturen i vatnet', 1], ['Lyset', 1], ['Surleiken (pH)', 1], ['Steinen i ruta', 1],
    ],
    hint: 'Spør deg sjølv: har dette nokon gong vore levande?',
    explain: 'Det døde bladet og soppen er biotiske: dei er eller har vore levande. Lys, temperatur, pH og stein er abiotiske.',
  },
  q_blad: {
    by: 'ingvild', q: 'Er eit dødt blad ein biotisk eller ein abiotisk faktor?',
    options: [
      'Biotisk – bladet har vore levande, og det er mat for nedbrytarane',
      'Abiotisk – bladet lever ikkje lenger',
      'Ingen av delane – bladet er berre avfall',
      'Det kjem an på vêret',
    ],
    correct: 0,
    hint: 'Tenk på kva som skjer med bladet i haust. Kven et det?',
    explain: 'Biotiske faktorar er levande eller har vore levande. Det døde bladet blir mat for sopp, bakteriar og smådyr.',
  },
  q_okosystem: {
    by: 'ingvild', q: 'Kva er eit økosystem?',
    options: [
      'Alt som lever i eit område, saman med det ikkje-levande rundt, som lys, vatn og temperatur',
      'Alle dyra som lever i eit område',
      'Alle plantane i eit tjern',
      'Eit område der ingen menneske har vore',
    ],
    correct: 0,
    explain: 'Eit økosystem er både organismane og dei abiotiske faktorane – og korleis dei påverkar kvarandre. Myrtjernet er eit økosystem.',
  },
  outro: [
    ['ingvild', 'Bra jobba, forskarlag! No veit vi litt om kva som bur i Myrtjernet.'],
    ['ingvild', 'Neste spørsmål er minst like viktig: kven et kven?'],
    ['forteller', 'Feltboka di har tre ruter, ni målinger og femten funn. Det er begynnelsen på et svar til ordføreren.'],
  ],
  choiceText: 'I feltarbeidet gjorde du ruteanalyse i strandkanten, ute i vannet og i skogkanten.',
  foundToast: 'Ruta «{name}» er ført inn i feltboka ({n} av 3)',
  // objectives per quest step (keys are step_<step>, so they are not read as speakers)
  obj: {
    step_ingvild: 'Snakk med Ingvild ved Myrtjernet.',
    step_kasse: 'Hent feltutstyret i kassa ved siden av Ingvild.',
    step_ruter: 'Gjør ruteanalyse i de tre rutene ({n} av 3).',
    step_vilde: 'Fortell Vilde hva du fant.',
  },
};
