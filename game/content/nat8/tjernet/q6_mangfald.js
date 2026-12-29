// Oppdrag 6: Mangfoldet – biologisk og genetisk mangfald (uke 41–42). Tel artar i ei rute i
// blandingsskogen og ei rute i granplantasjen og samanlikn. Så potetpesten i to åkrar (klonar mot
// ulike sortar). Til slutt skriv klassen ei tilråding til ordføraren ved skiltet.
// Replikker er [hvem, tekst]. Ingvild, Vilde og Kaja skriv nynorsk; Sander, Even, du og fortelleren skriv bokmål.
export default {
  title: 'Mangfoldet',
  call: [
    ['ingvild', 'Siste feltdag før tjernmøtet! Vilde vil at de skal telje artar. Ho ventar ved skogruta vest for tjernet.'],
  ],
  vilde1: [
    ['vilde', 'I dag samanliknar vi to ruter: ei her i blandingsskogen, og ei i granplantasjen sør for tjernet. Grana der vart planta på rekkjer for førti år sidan.'],
    ['vilde', 'Tel kor mange ulike artar de finn i kvar rute. Ikkje kor mange individ – kor mange artar.'],
    ['even', 'Så ti blåbærbusker er bare én art?'],
    ['vilde', 'Nettopp, Even. Start der du vil.'],
  ],
  arter: {
    by: 'vilde',
    prompt: 'Finn alle artane i ruta. Klikk på ein organisme for å skrive han opp.',
    again: '{sp} har du alt skrive opp. Vi tel artar, ikkje individ.',
    done: 'Ferdig: {n} artar og {i} individ i ruta.',
    colSpecies: 'Artar', colIndividuals: 'Individ',
    squares: {
      ruta_skog: {
        name: 'Blandingsskogen', ground: '#6a7a3a',
        items: [
          { sp: 'Blåbær', icon: '🫐', n: 5 }, { sp: 'Tyttebær', icon: '🔴', n: 2 }, { sp: 'Bjørk (spire)', icon: '🌱', n: 2 },
          { sp: 'Gran (spire)', icon: '🌲', n: 1 }, { sp: 'Rogn (spire)', icon: '☘️', n: 1 }, { sp: 'Bregne', icon: '🌿', n: 2 },
          { sp: 'Mose', icon: '🟩', n: 3 }, { sp: 'Sopp', icon: '🍄', n: 2 }, { sp: 'Maur', icon: '🐜', n: 4 },
          { sp: 'Edderkopp', icon: '🕷️', n: 1 }, { sp: 'Bille', icon: '🪲', n: 2 }, { sp: 'Meitemark', icon: '🪱', n: 1 },
        ],
      },
      ruta_gran: {
        name: 'Granplantasjen', ground: '#5a4430',
        items: [
          { sp: 'Gran', icon: '🌲', n: 4 }, { sp: 'Mose', icon: '🟩', n: 2 }, { sp: 'Sopp', icon: '🍄', n: 1 },
        ],
      },
    },
  },
  ruteToast: 'Ruta i {name} er talt ({n} av 2).',
  vildeWaiting: ['vilde', 'De har talt {n} av 2 ruter. Granplantasjen ligg sør for tjernet.'],
  vilde2: [
    ['kaja', 'Tolv artar i blandingsskogen. Tre i granplantasjen. Det er ein fjerdedel!'],
    ['vilde', 'I granplantasjen står trea tett, alle like gamle. Det kjem nesten ikkje lys ned, og nålene gjer jorda sur. Berre nokre få artar klarar seg der.'],
    ['vilde', 'Talet på ulike artar, og kor mange ulike økosystem vi har, er ein del av det biologiske mangfaldet. Myrtjernet er eitt slikt økosystem.'],
  ],
  q_biologisk: {
    by: 'vilde', q: 'Kvifor fann vi så mange færre artar i granplantasjen?',
    options: [
      'Grana står tett og skuggar, og nålene gjer jorda sur – få andre artar klarar seg der',
      'Vi leita ikkje godt nok',
      'Grana et dei andre plantane',
      'Det er kaldare i ein granplantasje',
    ],
    correct: 0,
    explain: 'Lys og jord er abiotiske faktorar. Når dei endrar seg, endrar heile samfunnet av artar seg.',
    why: [null,
      'Vi leita like nøye i begge rutene. Skilnaden på tolv og tre artar er for stor til å vere tilfeldig.',
      'Grana er ein plante og et ingen. Men ho kan ta frå andre plantar noko dei treng.',
      'Temperaturen er ikkje hovudgrunnen. Tenk på kor mykje lys som når ned, og korleis nålene endrar jorda.'],
  },
  vildeDone: ['vilde', 'Ingvild har noko meir til deg. Ho står ved feltkassa.'],
  ingvild1: [
    ['ingvild', 'Mangfald handlar ikkje berre om kor mange artar det er. Det handlar òg om kor ulike individa innanfor éin art er – om gena deira.'],
    ['ingvild', 'Sjå på desse to potetåkrane. I den eine er alle plantene av same sort – klonar med heilt like gen. I den andre er det fire ulike sortar.'],
    ['sander', 'Poteter er poteter. Hva er forskjellen?'],
    ['ingvild', 'La oss sjå kva som skjer når tørråte – potetpesten – kjem.'],
  ],
  potet: {
    by: 'ingvild',
    prompt: 'Potetpesten kjem med vinden og landar på dei same tre stadene i begge åkrane. Kva skjer?',
    fieldA: 'Åker A: éin sort (klonar)', fieldB: 'Åker B: fire sortar',
    varieties: ['Kvit blom (blir sjuk)', 'Lilla blom (tåler pesten)', 'Rosa blom (tåler pesten)', 'Blå blom (blir sjuk)'],
    start: '🌧️ Send potetpesten',
    result: 'Åker A: {a} av {n} plantar sjuke. Åker B: {b} av {n}.',
  },
  q_variert: {
    by: 'ingvild', q: 'Kvifor klarte åker B seg betre?',
    options: [
      'Nokre sortar hadde gen som gjorde dei motstandsdyktige, så sjukdommen stoppa opp',
      'Åker B fekk meir regn',
      'Sjukdommen likte ikkje fargane i åker B',
      'Det var flaks',
    ],
    correct: 0,
    explain: 'Når individa er genetisk ulike, er det nesten alltid nokon som tåler ein ny sjukdom eller eit nytt klima. Då overlever arten.',
    why: [null,
      'Begge åkrane fekk same vêr. Skilnaden ligg i plantane sjølve.',
      'Sjukdommar ser ikkje fargar. Blomefargen er berre eit teikn på at sortane har ulike gen.',
      'Smitta landa på dei same stadene i begge åkrane. At han stoppa i åker B, har ei forklaring i gena.'],
  },
  q_skilnad: {
    by: 'ingvild', q: 'Kva er skilnaden på biologisk og genetisk mangfald?',
    options: [
      'Biologisk mangfald er all variasjon i naturen – økosystem, artar og gen. Genetisk mangfald er variasjonen i gena innanfor ein art',
      'Dei betyr det same',
      'Genetisk mangfald handlar berre om menneske',
      'Biologisk mangfald handlar berre om dyr, genetisk mangfald berre om plantar',
    ],
    correct: 0,
    explain: 'Det biologiske mangfaldet har tre nivå: mangfald av økosystem, av artar og av gen. Genetisk mangfald er det innerste nivået.',
    why: [null,
      'Genetisk mangfald er berre ein del av det biologiske. Det biologiske omfattar òg artar og økosystem.',
      'Alle artar har genetisk mangfald – potetene i åkeren er eit døme på det.',
      'Begge omgrepa gjeld alle levande ting: plantar, dyr, sopp og bakteriar.'],
  },
  ingvildDone: ['ingvild', 'Gå til skiltet ved tjernet. Klassen skal skrive tilrådinga til ordføraren no.'],
  signFade: 'Klassen går bort til skiltet …',
  skilt1: [
    ['forteller', 'Klassen samles ved skiltet med PLANLAGT PARKERING. Alle har en mening.'],
    ['sander', 'Hallen trenger parkering. Folk kjører jo dit uansett, og nå parkerer de langs veien.'],
    ['kaja', 'Men vi har talt tolv artar på éin kvadratmeter i skogen, og tjernet har eit heilt næringsnett. Det får vi ikkje tilbake.'],
    ['even', 'Kan man ikke lage et nytt tjern et annet sted?'],
    ['ingvild', 'Det er det de skal tenkje gjennom. Kva skal klassen tilrå? Det finst ikkje eitt rett svar – men grunngivinga må byggje på det de har funne ut.'],
  ],
  stance: {
    by: 'du',
    prompt: 'Hva vil du at klassen skal anbefale?',
    options: [
      'Ta vare på tjernet – parkeringsplassen bør ligge et annet sted.',
      'Bygg parkeringsplassen, men lag et nytt tjern et annet sted.',
      'Bygg parkeringsplassen – behovet for parkering er viktigst.',
    ],
  },
  skriv: {
    by: 'ingvild',
    prompt: 'Skriv tilrådinga til ordføraren: kva meiner klassen, og kvifor? Bruk det de har funne ut. (2–3 setningar)',
    min: 60, key: 'tilråding', need: 2,
    concepts: [
      { label: 'økosystem', stems: ['økosystem'] },
      { label: 'næringsnett', stems: ['næringsnett', 'næringskjed'] },
      { label: 'biologisk mangfald', stems: ['biologisk mangf', 'mangfold', 'mangfald'] },
      { label: 'artar', stems: ['art', 'arter', 'artar'] },
      { label: 'fotosyntese', stems: ['fotosyntes', 'produsent'] },
      { label: 'framand art', stems: ['fremmed', 'framand', 'vasspest'] },
    ],
    hint: 'Godt i gang! Ordføraren lyttar mest til fakta. Kan du få med {missing}?',
    praise: 'Ei god tilråding – du brukte {n} fagord. Ho blir lest opp på tjernmøtet.',
    thanks: 'Takk! Tilrådinga blir lest opp på tjernmøtet.',
  },
  outro: [
    ['ingvild', 'Tilrådinga er klar. I morgon er tjernmøtet. Ordføraren kjem – og heile klassen skal vise kva de har lært.'],
  ],
  choiceText: [
    'Klassen anbefalte å ta vare på Myrtjernet og legge parkeringsplassen et annet sted.',
    'Klassen anbefalte å bygge parkeringsplassen, men lage et nytt tjern et annet sted.',
    'Klassen anbefalte å bygge parkeringsplassen fordi behovet for parkering er størst.',
  ],
  countText: 'Du talte {a} arter i blandingsskogen og {b} i granplantasjen, og så at et felt med ulike potetsorter tålte potetpesten bedre.',
  // objectives per quest step (keys are step_<step>, so they are not read as speakers)
  obj: {
    step_vilde: 'Gå til Vilde ved skogruta vest for tjernet.',
    step_ruter: 'Tell artene i begge rutene ({n} av 2).',
    step_vilde2: 'Snakk med Vilde om hva dere fant.',
    step_ingvild: 'Gå til Ingvild ved feltkassa.',
    step_skilt: 'Gå til skiltet og skriv anbefalingen til ordføreren.',
  },
};
