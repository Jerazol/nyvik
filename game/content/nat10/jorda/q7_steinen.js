// Oppdrag 7: Steinen fortel (uke 39). Gjennom lovsteinen til Nyvik for 400 millioner år siden (to
// kontinenter kolliderer, den kaledonske fjellkjeden reiser seg) og for 20 000 år siden (isen graver
// fjorden). Tilbake i dag: skuringsstripene på svaberget og foldene i strandberget. Så repetisjon i
// utstillingsrommet (tre stasjoner), og montretekstene til de tre gjenstandene i montren «Jorda».
// Til slutt åpner det første rommet i utstillingen.
// Replikker er [hvem, tekst]. Ingvild, Tiril og Kaja skriv nynorsk; Kristian, Gudrun, Even og fortelleren skriver bokmål.
export default {
  title: 'Steinen fortel',
  call: [
    ['kristian', 'Vi har lest jorda gjennom stjerner, bølger og kart. Nå skal vi lese steinene i Nyvik. Møt meg ved lovsteinen!'],
  ],
  atStone: [
    ['kristian', 'Lovsteinen har stått her i over tusen år. Men berget den er hogd ut av, er mye, mye eldre. Legg hånda på den og tenk deg langt tilbake.'],
  ],
  portal1: ['400 millioner år siden', 'Nyvik – der to kontinenter kolliderer'],
  past1: [
    ['forteller', 'Det er varmt og støvete. Ingen trær, ikke noe gress – nesten ingen planter på land ennå. Bare naken stein, og i vest reiser fjellene seg.'],
    ['kristian', 'To kontinenter presses sammen: Baltika, som Norge er en del av, og Laurentia, som Grønland og Nord-Amerika er en del av. Havet mellom dem er nesten borte.'],
    ['kristian', 'Steinlagene blir presset og foldet som en duk du skyver sammen på et bord. Fjellkjeden som blir til nå, kalles den kaledonske. Den kan ha vært like høy som Himalaya er i dag.'],
  ],
  q_kaledon: {
    by: 'kristian', q: 'Fjellene i Norge er mye lavere i dag enn da de ble til. Hvorfor?',
    options: [
      'Vann, is og vind har slitt dem ned gjennom hundrevis av millioner år',
      'De har sunket ned i havet',
      'De var aldri høye',
      'Menneskene har sprengt dem bort',
    ],
    correct: 0,
    explain: 'Erosjon tar tid – men 400 millioner år er nok til å slite ned en hel fjellkjede. Det vi ser i dag, er bare røttene.',
  },
  portal2: ['20 000 år siden', 'Nyvik under isen'],
  past2: [
    ['forteller', 'Kulda biter i kinnene. Alt er hvitt, så langt du ser. Bare noen svarte fjelltopper stikker opp gjennom isen.'],
    ['kristian', 'Du står på en isbre som dekker hele Skandinavia. Under føttene dine er isen kanskje over en kilometer tykk.'],
    ['kristian', 'Isen sklir sakte mot havet. Stein som sitter fast under den, skraper i berget og graver dalene dypere. Det har skjedd i mange istider etter hverandre.'],
    ['kristian', 'Der fjorden i Nyvik ligger i dag, har isen gravd en dyp renne. Når isen smelter, renner havet inn – og fjorden er født.'],
  ],
  q_fjord: {
    by: 'kristian', q: 'Hvordan ble fjorden i Nyvik til?',
    options: [
      'Isbreer gravde ut en dyp dal, og havet fylte den da isen smeltet',
      'Et jordskjelv delte landet i to',
      'En elv gravde den på noen hundre år',
      'En meteoritt laget et krater',
    ],
    correct: 0,
    explain: 'Fjorder er dype daler som isen har gravd ut gjennom mange istider. De er ofte dypest innerst, der isen var tykkest.',
  },
  portal3: ['I dag', 'Nyvik'],
  back: [
    ['kristian', 'Velkommen tilbake. Se på svaberget her ved lovsteinen: de tynne stripene som går på skrå, er skuringsstriper. Stein under isen skrapte dem – de viser hvilken vei isen gikk.'],
    ['kristian', 'Og nede ved fjorden står strandberget. Kom, så skal du se hva kollisjonen gjorde med det.'],
  ],
  cliff: [
    ['forteller', 'Strandberget er stripete. Lysegrå og mørke lag bølger seg opp og ned, og en hvit stripe av kvarts følger foldene.'],
    ['kristian', 'Disse lagene var en gang flate – sand og leire på bunnen av et hav. Så kom kollisjonen og foldet dem. Varme og trykk gjorde dem om til hard stein.'],
    ['tiril', 'Så berget i Nyvik har lege djupt nede i ein fjellkjede som var like høg som Himalaya?'],
    ['kristian', 'Nettopp. Toppene er slitt bort. Vi står på røttene av en gammel fjellkjede.'],
  ],
  sort_spor: {
    by: 'kristian',
    prompt: 'Hva forteller sporene i Nyvik om? Sorter.',
    categories: ['Kollisjonen for 400 millioner år siden', 'Isen for 20 000 år siden'],
    items: [
      ['Foldene i strandberget', 0],
      ['Stein som er presset og varmet opp dypt nede', 0],
      ['Rester av en fjellkjede som var like høy som Himalaya', 0],
      ['Skuringsstripene på svaberget', 1],
      ['Den dype fjorden', 1],
      ['Store steiner som ligger alene oppe i lia (flyttblokker)', 1],
    ],
    hint: 'Foldet stein trenger kolliderende plater. Riper, dype daler og steiner som er flyttet langt, trenger is.',
    explain: 'Landskapet i Nyvik er laget i to store kapitler: kollisjonen som bygde fjellkjeden, og isen som slipte den ned og gravde fjorden.',
  },
  toLibrary: [
    ['ingvild', 'No har vi alt vi treng! Kom til biblioteket. Vi øver litt før de skriv tekstane til montren.'],
  ],
  enterFade: 'Du går inn i utstillingsrommet på biblioteket …',
  roomIntro: [
    ['ingvild', 'Velkomen inn. Før vi fyller montren, går du rundt til tre stasjonar. Kvar stasjon har ein klassekamerat som spør deg.'],
  ],
  stationNames: { univers: 'Universet', indre: 'Jordas indre', plater: 'Platene' },
  stationDone: '✔ Stasjon ferdig: {name}',
  univers: [
    ['ingvild', 'Stasjon 1: universet. Kva hugsar du frå stjernekvelden?'],
  ],
  q_r_bigbang: {
    by: 'ingvild', q: 'Nesten alle galaksar fjernar seg frå oss. Kva er den beste forklaringa?',
    options: ['Universet utvidar seg, slik det har gjort sidan Big Bang', 'Vi er midt i universet', 'Lyset frå galaksane blir raudt av støv', 'Galaksane krinsar rundt Melkevegen'],
    correct: 0,
    explain: 'Rommet sjølv utvidar seg. Frå kva galakse som helst ser alle dei andre ut til å fjerne seg.',
  },
  q_r_arstid: {
    by: 'ingvild', q: 'Kva skjer med solhøgda i Nyvik frå juni til desember?',
    options: ['Ho blir lågare, fordi den nordlege halvkula hellar bort frå sola', 'Ho blir høgare', 'Ho er lik heile året', 'Sola går ikkje opp i heile desember'],
    correct: 0,
    explain: 'I desember hellar vår halvkule bort frå sola. Sola står lågt, og dagane er korte – men i Nyvik går ho opp kvar dag.',
  },
  indre: [
    ['kaja', 'Stasjon 2: jordas indre. Eg har laga ein sortering og eit spørsmål.'],
  ],
  sort_r_lag: {
    by: 'kaja',
    prompt: 'Er laget fast eller flytande?',
    categories: ['Fast', 'Flytande'],
    items: [['Jordskorpa', 0], ['Mantelen (fast, men kan flyte svært sakte)', 0], ['Ytterkjernen', 1], ['Innerkjernen', 0]],
    hint: 'Berre eitt av laga stoppar S-bølgjene.',
    explain: 'Berre ytterkjernen er flytande. Mantelen er fast stein som kan flyte sakte over millionar av år, og innerkjernen er fast på grunn av det store trykket.',
  },
  q_r_episenter: {
    by: 'kaja', q: 'Kor mange seismometer treng du for å finne episenteret til eit jordskjelv?',
    options: ['Tre – der tre sirklar møtest', 'Eitt er nok', 'To', 'Minst ti'],
    correct: 0,
    explain: 'Kvart seismometer gir ein avstand, altså ein sirkel. To sirklar møtest i to punkt. Den tredje viser kva for eitt som er rett.',
  },
  plater: [
    ['even', 'Stasjon 3: platene. Jeg har en sortering til deg – og ett spørsmål om Wegener.'],
  ],
  sort_r_grenser: {
    by: 'even',
    prompt: 'Hva slags plategrense er det?',
    categories: ['Fra hverandre', 'Mot hverandre', 'Forbi hverandre'],
    items: [['Den midtatlantiske ryggen', 0], ['Island', 0], ['Himalaya', 1], ['Andesfjellene', 1], ['En djuphavsgrøft', 1], ['San Andreas-forkastningen', 2]],
    hint: 'Rygger og ny havbunn: fra hverandre. Fjell og grøfter: mot hverandre. Forkastninger der platene gnisser: forbi hverandre.',
    explain: 'Ved alle tre slags grenser blir det jordskjelv. Vulkaner er vanligst der platene glir fra hverandre, og der en plate synker ned under en annen.',
  },
  q_r_wegener: {
    by: 'even', q: 'Hva manglet Wegener for at andre forskere skulle tro på ham?',
    options: ['En forklaring på hva som får kontinentene til å flytte seg', 'Fossiler', 'Kart over kontinentene', 'Bevis fra bergarter'],
    correct: 0,
    explain: 'Wegener hadde mange gode observasjoner, men ingen mekanisme. Den kom med kartene over havbunnen på 1950- og 60-tallet.',
  },
  caseIntro: [
    ['ingvild', 'No er montren klar. Kristian har lånt oss tre ting: ein jernmeteoritt, seismogrammet frå skjelvet – og ein bit av strandberget.'],
    ['ingvild', 'Kvar ting skal ha ein montretekst. Bruk fagorda! Ein god tekst forklarar kva tingen fortel om kvar Nyvik kjem frå.'],
  ],
  labels: [
    {
      name: 'Jernmeteoritten',
      skriv: {
        by: 'ingvild',
        prompt: 'Montretekst 1 – jernmeteoritten: Kvar vart jernet laga, og kva har det med deg og jorda å gjere? (2–3 setningar)',
        min: 40, key: 'Montretekst: Jernmeteoritten', need: 2,
        concepts: [
          { label: 'stjerne', stems: ['stjern'] },
          { label: 'supernova', stems: ['supernova'] },
          { label: 'grunnstoff', stems: ['grunnstoff'] },
          { label: 'Big Bang', stems: ['big bang'] },
          { label: 'blodet ditt', stems: ['blod'] },
          { label: 'planet', stems: ['planet'] },
        ],
        hint: 'Godt! Kan du òg få med {missing}?',
        praise: 'Flott montretekst – du brukte {n} fagord.',
        thanks: 'Takk! Teksten kjem i montren.',
      },
    },
    {
      name: 'Seismogrammet',
      skriv: {
        by: 'ingvild',
        prompt: 'Montretekst 2 – seismogrammet frå skjelvet: Kva viser det, og kva fortel skjelvbølgjer om jordas indre? (2–3 setningar)',
        min: 40, key: 'Montretekst: Seismogrammet', need: 2,
        concepts: [
          { label: 'jordskjelv', stems: ['jordskjelv', 'skjelv'] },
          { label: 'episenter', stems: ['episenter'] },
          { label: 'P- og S-bølgjer', stems: ['p-bølg', 's-bølg', 'bølg'] },
          { label: 'ytterkjernen', stems: ['ytterkjerne', 'kjerne'] },
          { label: 'flytande', stems: ['flytande', 'flytende'] },
          { label: 'mantelen', stems: ['mantel'] },
        ],
        hint: 'Godt! Kan du òg få med {missing}?',
        praise: 'Flott montretekst – du brukte {n} fagord.',
        thanks: 'Takk! Teksten kjem i montren.',
      },
    },
    {
      name: 'Den folda steinen',
      skriv: {
        by: 'ingvild',
        prompt: 'Montretekst 3 – den folda steinen frå strandberget: Korleis vart han folda, og kva fortel han om landskapet i Nyvik? (2–3 setningar)',
        min: 40, key: 'Montretekst: Den folda steinen', need: 2,
        concepts: [
          { label: 'platene', stems: ['plate', 'platetektonikk'] },
          { label: 'kollisjon', stems: ['kollid', 'kollisjon', 'kolli'] },
          { label: 'fjellkjede', stems: ['fjellkjede', 'kaledonsk', 'fjell'] },
          { label: 'kontinent', stems: ['kontinent', 'baltika', 'laurentia'] },
          { label: 'isen', stems: ['is ', 'isen', 'isbre', 'istid'] },
          { label: 'fjorden', stems: ['fjord'] },
        ],
        hint: 'Godt! Kan du òg få med {missing}?',
        praise: 'Flott montretekst – du brukte {n} fagord.',
        thanks: 'Takk! Teksten kjem i montren.',
      },
    },
  ],
  opening: [
    ['ingvild', 'Sjå – montren lyser! Det første rommet i utstillinga er ferdig.'],
  ],
  openFade: 'Om kvelden kommer familiene til biblioteket for å se det første rommet …',
  ending: [
    ['gudrun', 'Jeg har gått forbi lovsteinen hver dag i over åtti år. Først nå vet jeg hva den forteller.'],
    ['kristian', 'Jern fra stjernene, en fjellkjede som var like høy som Himalaya, og is som gravde fjorden. Det er en ganske god historie for en liten by.'],
    ['even', 'Og så var det et jordskjelv midt i alt sammen. Jeg kommer til å huske denne høsten.'],
    ['ingvild', 'Det første rommet er opna! Neste rom i utstillinga skal handle om oss sjølve: «Kvifor liknar vi – og kvifor ikkje?»'],
  ],
  waitKristian: ['ingvild', 'Kristian ventar på deg ved lovsteinen.'],
  waitCliff: ['ingvild', 'Kristian og Tiril står ved strandberget nede ved fjorden.'],
  choiceText: 'Du reiste gjennom lovsteinen til kollisjonen for 400 millioner år siden og isen for 20 000 år siden, leste foldene i strandberget og skuringsstripene på svaberget – og skrev montretekstene til det første rommet i utstillingen.',
  obj: {
    step_stein: 'Gå til Kristian ved lovsteinen.',
    step_berg: 'Gå til strandberget nede ved fjorden.',
    step_bibliotek: 'Gå til utstillingsrommet på biblioteket.',
    step_stasjonar: 'Repetisjon',
    step_montre: 'Gå til montren «Jorda» og skriv montretekstene.',
    step_ute: 'Gå inn i utstillingsrommet igjen.',
  },
};
