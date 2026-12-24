// Oppdrag 4 – Fire svar. Du tar opp podkasten: De samme to spørsmålene til fire personer i Nyvik – Torunn
// (kristen), Karin (livssynshumanist), Yasmin (muslim) og Sander (vet ikke). Hver svarer for seg selv. Til slutt
// sorterer du utsagn i innenfraperspektiv og utenfraperspektiv på skolebiblioteket.
// Hvert intervju: intro, svar på «Hva gir livet mening for deg?», et oppfølgingsspørsmål du velger (åpne
// spørsmål gir bedre svar; ledende spørsmål blir rettet høflig), svar på «Hva tror du skjer når vi dør?».
// Et sitat på nynorsk i en sortering er merket ⟨…⟩, så språksjekken hopper over det (oppdraget fjerner merkene).
export default {
  call: [
    ['forteller', 'En melding fra Hedda tikker inn: «Neste episode! Still de samme to spørsmålene til fire personer: Hva gir livet mening for deg? Og hva tror du skjer når vi dør?»'],
    ['forteller', '«Torunn er hjemme i det grønne huset, Karin er i hagen sin, Yasmin jobber på apoteket, og Sander er på fotballbanen. Husk: La dem snakke for seg selv.»'],
  ],
  q1: 'Hva gir livet mening for deg?',
  q2: 'Hva tror du skjer når vi dør?',
  followPrompt: 'Hvilket oppfølgingsspørsmål stiller du?',
  enterTorunn: 'Du banker på døra til det grønne huset. Torunn åpner og viser deg inn i stua.',
  people: {
    torunn: {
      intro: [['torunn', 'Kom inn, kom inn! Eg har laga kaffi. Du skal intervjue meg til podkasten, seier Tiril?']],
      meaning: [['torunn', 'For meg gir trua livet meining. Eg trur at Gud har skapt meg og elskar meg, same kva eg gjer. Og så er det menneska rundt meg: familien, koret, naboane.']],
      follow: [
        { by: 'du', q: 'Hva betyr kirka for deg i hverdagen?', open: true,
          a: [['torunn', 'Kyrkja er der eg syng, sørgjer og feirar. Der vart borna mine døypte, og der tok vi farvel med mannen min. Men trua er med meg heime òg, når eg ber kveldsbøn.']] },
        { by: 'du', q: 'Alle kristne går vel i kirka hver søndag?', open: false,
          a: [['torunn', 'Nei då, det gjer dei slett ikkje. Mange kristne går sjeldan i kyrkja, og somme ber heime eller går i ein annan kyrkjelyd. Det er eit betre spørsmål å spørje kva kyrkja betyr for meg.']] },
        { by: 'du', q: 'Liker du kaffe?', open: false,
          a: [['torunn', 'Ja, mykje! Men det var vel ikkje det podkasten skulle handle om?']] },
      ],
      death: [['torunn', 'Eg trur at døden ikkje har det siste ordet. Jesus stod opp frå dei døde, og eg trur at vi skal få møte Gud. Korleis det blir, veit eg ikkje. Men det gir meg håp.']],
      diverse: [['torunn', 'Ikkje alle i kyrkja tenkjer som meg. Somme les forteljingane som bilete, andre bokstaveleg. Vi syng i same kor likevel.']],
      clip: ['torunn', 'For meg gir trua livet meining. Eg trur at døden ikkje har det siste ordet – det gir meg håp.', 'Torunn: trua og håpet'],
    },
    karin: {
      intro: [['karin', 'Hei! Eg lukar ugras, men eg kan godt snakke medan eg jobbar.']],
      meaning: [['karin', 'For meg kjem meininga frå menneska eg er glad i, frå naturen og frå å gjere noko godt for andre. Eg trur ikkje på nokon gud, så eg må finne meininga sjølv – saman med andre.']],
      follow: [
        { by: 'du', q: 'Hva gjør du som seremonileder?', open: true,
          a: [['karin', 'Eg held talar ved humanistisk konfirmasjon, namnefest og gravferd. Det handlar om å feire eller minnast eit menneske, utan religiøse ritual.']] },
        { by: 'du', q: 'Så du tror ikke på noe som helst?', open: false,
          a: [['karin', 'Jau, eg trur på mykje! Eg trur på at menneska kan vere gode, og på fornuft og vitskap. Eg trur berre ikkje på noko guddommeleg. Spør heller kva eg trur på.']] },
        { by: 'du', q: 'Hvilke blomster er det?', open: false,
          a: [['karin', 'Ringblomar og georginar. Men eg trur ikkje det var det podkasten skulle handle om?']] },
      ],
      death: [['karin', 'Eg trur at livet sluttar når vi døyr. Det kan kjennast trist, men for meg gjer det kvar dag meir verdifull. Og vi lever vidare i minna til dei vi var glade i.']],
      diverse: [['karin', 'Humanistar er ulike, dei òg. Somme er med i Human-Etisk Forbund, andre ikkje. Kaja har ikkje bestemt seg for kva ho trur, og det er heilt greitt for meg.']],
      clip: ['karin', 'Eg trur ikkje på nokon gud, så eg må finne meininga sjølv – saman med andre. At livet tek slutt, gjer kvar dag meir verdifull.', 'Karin: meining utan gud'],
    },
    yasmin: {
      intro: [['yasmin', 'Hei! Det er rolig her nå, så jeg har tid. Hva lurer du på?']],
      meaning: [['yasmin', 'For meg gir troen på Gud mening. Jeg tror at Gud har skapt alt, og at livet er både en gave og et ansvar. Jobben betyr også mye – jeg hjelper folk hver dag.']],
      follow: [
        { by: 'du', q: 'Hvordan merker du troen din i hverdagen?', open: true,
          a: [['yasmin', 'Jeg ber flere ganger om dagen, og i ramadan faster jeg fra soloppgang til solnedgang. Men mest handler det om hvordan jeg behandler folk: ærlig og vennlig.']] },
        { by: 'du', q: 'Må du bruke hijab fordi du er muslim?', open: false,
          a: [['yasmin', 'Jeg har valgt det selv, fordi det betyr noe for meg. Mange muslimske kvinner bruker ikke hijab, og det er helt vanlig. Spør heller hva det betyr for meg!']] },
        { by: 'du', q: 'Hva er den vanligste medisinen?', open: false,
          a: [['yasmin', 'Ha ha, det er nok smertestillende. Men det var vel ikke det du skulle spørre om?']] },
      ],
      death: [['yasmin', 'Jeg tror at sjelen lever videre etter døden, og at det kommer en dommens dag der Gud dømmer rettferdig og barmhjertig. Det minner meg på å leve godt nå.']],
      diverse: [['yasmin', 'Muslimer er forskjellige. Noen ber fem ganger om dagen, noen sjeldnere. Foreldrene mine kom fra Libanon, men muslimer i Norge har bakgrunn fra mange land – og mange er født her, som meg.']],
      clip: ['yasmin', 'For meg gir troen på Gud mening. Jeg tror at sjelen lever videre etter døden – det minner meg på å leve godt nå.', 'Yasmin: en gave og et ansvar'],
    },
    sander: {
      intro: [['sander', 'Skal jeg være med på podkasten? Jeg vet ikke om jeg har noe lurt å si.']],
      meaning: [['sander', 'Mening? Vennene mine, tror jeg. Fotball. Å få til noe man har øvd lenge på. Jeg har ikke tenkt så mye på det før nå.']],
      follow: [
        { by: 'du', q: 'Er det greit å ikke vite hva man tror?', open: true,
          a: [['sander', 'Ja, synes jeg. Mange voksne vet ikke heller. Kanskje jeg finner ut av det senere, kanskje ikke.']] },
        { by: 'du', q: 'Så du er ateist?', open: false,
          a: [['sander', 'Nei, det har jeg ikke sagt. En ateist mener at det ikke finnes noen gud. Jeg vet bare ikke. Det heter visst agnostiker.']] },
        { by: 'du', q: 'Hvem vant kampen?', open: false,
          a: [['sander', 'Vi tapte 2–1. Men det var vel ikke det du skulle spørre om?']] },
      ],
      death: [['sander', 'Jeg vet ikke. Kanskje ingenting. Kanskje noe. Jeg synes det er litt skummelt å tenke på, men også spennende. Det er greit å ikke vite.']],
      diverse: [['sander', 'Halve klassen svarer sikkert som meg. Den andre halvparten vet det helt sikkert – men ikke det samme.']],
      clip: ['sander', 'Jeg vet ikke hva som skjer når vi dør. Kanskje ingenting, kanskje noe. Det er greit å ikke vite.', 'Sander: det er greit å ikke vite'],
    },
  },
  goodFollow: 'Godt spørsmål – åpent og nysgjerrig.',
  leaveTorunn: 'Du takker for kaffen og går ut.',
  allDone: [
    ['forteller', 'Fire intervjuer, fire ulike svar. Hedda vil høre opptakene på skolebiblioteket.'],
  ],
  enterFade: 'Du går inn på skolebiblioteket og setter deg ved podkasthjørnet sammen med Hedda.',
  hedda: [
    ['hedda', 'Dette er gode opptak. Legg merke til at alle fire snakket om seg selv: «For meg …», «Jeg tror …».'],
    ['hedda', 'Det kalles et innenfraperspektiv. En lærebok beskriver det samme utenfra: nøytralt, uten å si hva som er sant. Klarer du å skille dem?'],
  ],
  sort: {
    by: 'hedda',
    prompt: 'Er utsagnet sagt innenfra (av en som selv tror eller lever slik) eller utenfra (en nøytral beskrivelse)?',
    categories: ['Innenfra', 'Utenfra'],
    items: [
      ['⟨Torunn: «Eg trur at døden ikkje har det siste ordet.»⟩', 0],
      ['⟨Karin: «At livet tek slutt, gjer kvar dag meir verdifull for meg.»⟩', 0],
      ['Yasmin: «Jeg ber flere ganger om dagen. Det gir meg ro.»', 0],
      ['Sander: «Jeg vet ikke hva jeg tror, og det er greit.»', 0],
      ['I kristendommen er troen på at Jesus sto opp fra de døde, helt sentral.', 1],
      ['Livssynshumanister mener at mennesker kan leve et godt liv uten tro på noe guddommelig.', 1],
      ['I islam er troen på et liv etter døden og en dommens dag en av trosartiklene.', 1],
      ['Mange i Norge sier at de ikke vet om det finnes en gud. De kalles ofte agnostikere.', 1],
    ],
    hint: 'Står det «jeg» eller «for meg»? Da snakker noen innenfra. En nøytral beskrivelse sier «mange tror» eller «i islam …».',
    explain: 'Begge perspektivene trengs: Innenfra får du vite hva troen betyr for et menneske. Utenfra får du oversikt uten å ta stilling.',
  },
  q_perspektiv: {
    by: 'hedda', q: 'Hva er forskjellen på et innenfraperspektiv og et utenfraperspektiv?',
    options: [
      'Innenfra: hva troen eller livssynet betyr for den som har det. Utenfra: en nøytral beskrivelse',
      'Innenfra er alltid riktig, utenfra er alltid feil',
      'Innenfra betyr inne i en kirke, utenfra betyr ute i naturen',
      'Det er ingen forskjell',
    ],
    correct: 0,
    explain: 'Et innenfraperspektiv forteller om erfaring og mening. Et utenfraperspektiv forteller hva som kjennetegner en tradisjon – uten å si hva som er sant.',
  },
  q_ulike: {
    by: 'hedda', q: 'Hvorfor kan to mennesker i samme religion svare ulikt på de samme spørsmålene?',
    options: [
      'Fordi en religion rommer ulike tolkninger og tradisjoner, og hver person har sine egne erfaringer',
      'Fordi én av dem har misforstått religionen sin',
      'Fordi de ikke har lest de samme bøkene',
      'Det kan de ikke – alle i samme religion mener det samme',
    ],
    correct: 0,
    explain: 'Torunn fortalte at folk i kirka hennes leser fortellingene ulikt, og Yasmin at muslimer praktiserer troen forskjellig. Mangfold finnes inni hver tradisjon.',
  },
  heddaEnd: [
    ['hedda', 'Bra. Nå har vi stoff til en hel episode. Neste gang tar vi en repetisjonsrunde før prøven – og du skal skrive slutten på episoden.'],
  ],
  exitFade: 'Du går ut av skolebiblioteket.',
  choiceText: 'Du intervjuet Torunn, Karin, Yasmin og Sander om mening og død, og skilte innenfraperspektiv fra utenfraperspektiv. {n} av 4 oppfølgingsspørsmål var åpne og nysgjerrige.',
  obj: {
    step_intervju: 'Intervju {left} til podkasten.',
    step_skole: 'Gå til skolebiblioteket med opptakene.',
    step_ute: 'Gå inn på skolebiblioteket.',
    step_hedda: 'Snakk med Hedda ved podkasthjørnet.',
  },
  names: { torunn: 'Torunn (det grønne huset)', karin: 'Karin (hagen)', yasmin: 'Yasmin (apoteket)', sander: 'Sander (fotballbanen)' },
};
