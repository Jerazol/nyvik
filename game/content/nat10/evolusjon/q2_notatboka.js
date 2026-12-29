// Oppdrag 2: Notatboka – hvordan forskerne kom fram til evolusjonsteorien (uke 47–48). Even har funnet
// en kopi av notatboka til Darwin. Legg bevisene på en tidslinje, og sammenlign Lamarcks og Darwins
// forklaring på den lange giraffhalsen. Årstallene står på faktalista (docs/fakta/nat10_evolusjon.json).
// Replikker er [hvem, tekst]. Ingvild skriv nynorsk; du, Even, Petter og fortelleren skriver bokmål.
export default {
  title: 'Notatboka',
  call: [
    ['even', 'Kom og se! Det ligger en notatbok på lesepulten. Det står «kopi» på den, men likevel.'],
  ],
  book: [
    ['forteller', 'Notatboka er liten og brun. Sidene er fulle av skrå håndskrift, og på én side er det tegnet et tre med greiner. Over treet står det to ord: «I think».'],
    ['even', 'Det er Darwin! Han tegnet dette i 1837, over tjue år før han ga ut boka si. Han tenkte at alle artene er greiner på samme tre.'],
    ['ingvild', 'Men Darwin var ikkje den første som tenkte. Han bygde på mange andre. Even har laga kort til ei tidslinje.'],
  ],
  tidslinje: {
    by: 'even',
    prompt: 'Legg kortene på tidslinja: klikk på det eldste først, så det neste, til alle ligger i riktig rekkefølge.',
    from: 1700, to: 2000,
    cards: [
      { id: 'linne', year: 1735, short: 'Linné', who: 'Carl von Linné', text: 'ordner alle planter og dyr i grupper. Han mener at artene ble skapt slik de er.' },
      { id: 'lamarck', year: 1809, short: 'Lamarck', who: 'Jean-Baptiste Lamarck', text: 'mener at artene forandrer seg – og at det et dyr øver opp, går i arv.' },
      { id: 'lyell', year: 1830, short: 'Lyell', who: 'Charles Lyell', text: 'viser at jorda er svært gammel, formet av langsomme krefter gjennom millioner av år.' },
      { id: 'darwin', year: 1858, short: 'Darwin og Wallace', who: 'Charles Darwin og Alfred Russel Wallace', text: 'legger fram naturlig utvalg – hver for seg kom de fram til den samme ideen.' },
      { id: 'mendel', year: 1866, short: 'Mendel', who: 'Gregor Mendel', text: 'viser med erteplanter at egenskaper arves som små «enheter» – det vi i dag kaller gener.' },
      { id: 'dna', year: 1953, short: 'Franklin, Watson og Crick', who: 'Rosalind Franklin, James Watson og Francis Crick', text: 'viser hvordan DNA er bygd. Nå kan vi sammenligne arvestoffet til alle arter.' },
    ],
    wrong: 'Ikke ennå – det er et kort som er eldre. Se på hva hver forsker bygde på.',
    done: 'Hver forsker sto på skuldrene til de som kom før. Til slutt bekreftet DNA det Darwin bare kunne gjette.',
  },
  toPetter: ['even', 'Petter har en teori om giraffer. Han står ved lesebenken – spør ham.'],
  giraffIntro: [
    ['petter', 'Okei, men giraffen. Den strakk halsen etter bladene hele livet, og så ble halsen lang. Ferdig?'],
    ['ingvild', 'Det var nesten akkurat det Lamarck meinte. Darwin forklarte det på ein annan måte.'],
    ['petter', 'Okei, jeg har skrevet påstandene på lapper. Sorter dem!'],
  ],
  sort_giraff: {
    by: 'even',
    prompt: 'Hvem forklarte den lange giraffhalsen slik – Lamarck eller Darwin?',
    categories: ['Lamarck', 'Darwin'],
    items: [
      ['Giraffen strakk halsen hele livet, og halsen ble lengre', 0, 'Her skjer forandringen i løpet av ett dyrs liv, fordi det øver. Det var den eldste av de to forklaringene.'],
      ['Den lengre halsen som giraffen fikk ved å strekke seg, gikk i arv til ungene', 0, 'Tanken om at noe et dyr øver opp, går i arv, kom før naturlig utvalg. I dag vet vi at det ikke stemmer.'],
      ['Behovet for å nå bladene skapte forandringen', 0, 'At et behov skaper forandringen, var den eldre ideen. Ifølge naturlig utvalg finnes variasjonen allerede før behovet.'],
      ['Giraffene ble født med litt ulik halslengde', 1, 'Variasjon fra fødselen er utgangspunktet for naturlig utvalg. Ingen strekker seg til den.'],
      ['De med lengst hals fikk mer mat i tørketider og fikk flere unger', 1, 'At noen overlever bedre og får flere unger, er selve kjernen i naturlig utvalg.'],
      ['Over mange generasjoner ble lange halser vanligere', 1, 'Forandringen skjer i bestanden over mange generasjoner, ikke i ett dyr. Det er naturlig utvalg.'],
    ],
    hint: 'Lamarck: forandringen skjer i løpet av livet. Darwin: variasjonen er der fra fødselen, og utvalget skjer over generasjoner.',
    explain: 'Lamarck trodde at det et dyr øver opp, går i arv. Darwin så at individene er ulike fra fødselen, og at de som passer best, får flest unger.',
  },
  afterSort: [
    ['petter', 'Så bestefar kan spille trekkspill i femti år uten at jeg får lange fingre. Det forklarer mye.'],
    ['ingvild', 'Nettopp. Musklar du trenar, går ikkje i arv. Det som går i arv, er gena du blei fødd med.'],
  ],
  q_lamarck: {
    by: 'ingvild', q: 'Kva var feil med forklaringa til Lamarck?',
    options: [
      'Eigenskapar eit dyr får i løpet av livet, går ikkje i arv til ungane',
      'Han meinte at artane forandrar seg',
      'Han meinte at jorda var for gammal',
      'Han hadde aldri sett ein giraff',
    ],
    correct: 0,
    explain: 'Lamarck hadde rett i at artane forandrar seg. Men det ein giraff strekkjer ut eller trenar opp, endrar ikkje gena. Ungane arvar gena, ikkje treninga.',
    why: [null,
      'Der hadde Lamarck faktisk rett. Darwin meinte òg at artane forandrar seg.',
      'Lamarck meinte ikkje det. Det var Lyell som viste at jorda er svært gammal, og det var rett.',
      'Kva han hadde sett, er ikkje poenget. Feilen låg i korleis han trudde eigenskapar går i arv.'],
  },
  q_gammal: {
    by: 'ingvild', q: 'Kvifor trong Darwin at jorda var svært gammal?',
    options: [
      'Fordi naturleg utval verkar sakte og treng svært mange generasjonar',
      'Fordi gamle steinar inneheld DNA',
      'Fordi dyra var større før',
      'Fordi Lyell var læraren hans',
    ],
    correct: 0,
    explain: 'Kvar generasjon endrar seg berre litt. Skal ein fisk med finnar bli til eit dyr med fire bein, trengst millionar av år. Lyell viste at jorda hadde den tida.',
    why: [null,
      'DNA vart ikkje oppdaga før lenge etter Darwin, og vanlege steinar inneheld ikkje DNA.',
      'Storleiken på dyra har ingenting med alderen til jorda å gjere. Tenk på kor fort kvar generasjon endrar seg.',
      'Darwin las bøkene til Lyell, men grunnen var ikkje kven læraren var. Det handlar om kor lang tid utvalet treng.'],
  },
  outro: [
    ['ingvild', 'Tidslinja kjem på veggen ved montren. No veit vi kva vi trur, og kvifor.'],
    ['ingvild', 'Men naturleg utval skjer ikkje berre i bøker. Vilde har ringt: ho har noko å vise oss på Storfjellet.'],
  ],
  exitFade: 'Timen er slutt. Dagen etter tar klassen bussen opp mot fjellet …',
  choiceText: 'Du la forskerne på en tidslinje fra Linné til DNA, og sorterte Lamarcks og Darwins forklaring på giraffhalsen.',
  obj: {
    step_bok: 'Se i notatboka på lesepulten – Even venter der.',
    step_giraff: 'Snakk med Petter om giraffen.',
    step_ute: 'Gå inn i biblioteket igjen.',
  },
};
