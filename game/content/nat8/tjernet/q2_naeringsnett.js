// Oppdrag 2: Kven et kven? – næringskjede og næringsnett i Myrtjernet (uke 37–38).
// Først ei næringskjede, så eit næringsnett, så forsvinn frosken. Etterpå: nedbrytarane, og at nettet er ein modell.
// Replikker er [hvem, tekst]. Ingvild og Vilde skriv nynorsk; Even og Sander skriv bokmål.
// Nettet er forenkla (se docs/fakta/nat8_tjernet.json): det viser vanlege artar i eit lite norsk tjern.
export default {
  title: 'Kven et kven?',
  ingvild1: [
    ['ingvild', 'I feltboka di står det mygglarver, vasslopper, algar og ein øyenstikkarlarve. Men kven et kven?'],
    ['sander', 'Abboren spiser alt. Ferdig.'],
    ['ingvild', 'Så enkelt er det ikkje, Sander. La oss teikne det. Vi startar med ei næringskjede – og så lagar vi eit heilt nett.'],
  ],
  // Nettet: artane, kvar dei står (x, y i ein 600 × 360-boks) og kven som et kven (frå → til = den som blir eten → den som et).
  web: {
    by: 'ingvild',
    species: {
      algar:       { name: 'Algar', icon: '🟢', x: 150, y: 300, role: 'p' },
      vassplanter: { name: 'Vassplanter', icon: '🌿', x: 420, y: 300, role: 'p' },
      vasslopper:  { name: 'Vasslopper', icon: '🦐', x: 80, y: 215, role: 'k' },
      mygg:        { name: 'Mygg (larver)', icon: '🦟', x: 270, y: 215, role: 'k' },
      vassnigel:   { name: 'Vassnigel', icon: '🐌', x: 470, y: 215, role: 'k' },
      oyenstikkar: { name: 'Øyenstikkar (larve)', icon: '🪲', x: 150, y: 135, role: 'k' },
      frosk:       { name: 'Frosk', icon: '🐸', x: 420, y: 125, role: 'k' },
      abbor:       { name: 'Abbor', icon: '🐟', x: 230, y: 60, role: 'k' },
      hegre:       { name: 'Gråhegre', icon: '🪶', x: 470, y: 40, role: 'k' },
    },
    edges: [
      ['algar', 'vasslopper'], ['algar', 'mygg'], ['algar', 'vassnigel'], ['vassplanter', 'vassnigel'],
      ['vasslopper', 'oyenstikkar'], ['mygg', 'oyenstikkar'], ['mygg', 'frosk'], ['vassnigel', 'frosk'],
      ['vasslopper', 'abbor'], ['mygg', 'abbor'], ['oyenstikkar', 'abbor'],
      ['frosk', 'hegre'], ['abbor', 'hegre'],
    ],
    decomposers: 'Nedbrytarar: sopp, bakteriar og smådyr i botnslammet tek imot alt som døyr.',
    chainPrompt: 'Lag ei næringskjede med fire ledd. Start med ein produsent, og klikk så på den som et han – heilt til toppen.',
    chainStart: 'Ei næringskjede startar alltid med ein produsent: noko som lagar si eiga næring med lys.',
    chainDone: 'Ei næringskjede! Pila peikar frå den som blir eten, til den som et – same veg som energien går.',
    webPrompt: 'Ingen et berre éin art. Teikn fleire piler: klikk først på den som blir eten, så på den som et. Finn minst seks piler til.',
    backwards: 'Snu pila: ho skal peike frå den som blir eten, til den som et.',
    wrong: 'Et {b} {a}? Ikkje i modellen vår. Prøv ei anna pil.',
    webDone: 'Sjå så mange piler! Det er eit næringsnett: mange næringskjeder som heng saman.',
    removePrompt: 'Ein sjukdom tek nesten alle froskane i tjernet. Klikk på frosken for å fjerne han frå nettet.',
    removed: {
      mygg: '↑ fleire', vassnigel: '↑ fleire', hegre: '↓ mindre mat', abbor: '↓ hegren et meir abbor',
    },
    removeDone: 'Utan frosk blir det fleire mygg og sniglar – og hegren må ete meir abbor. Ei endring ein stad merkast mange stader i nettet.',
  },
  q_pil: {
    by: 'ingvild', q: 'Kvifor peikar pila frå mygglarva til abboren?',
    options: [
      'Pila viser kvar energien går: abboren et mygglarva',
      'Mygglarva jagar abboren',
      'Abboren er mindre enn mygglarva',
      'Pila viser kven som kom først til tjernet',
    ],
    correct: 0,
    explain: 'Pilene i ei næringskjede viser kva veg energien og næringa går: frå den som blir eten, til den som et.',
  },
  ingvildWaiting: ['ingvild', 'Snakk med Vilde. Ho har eit spørsmål om det som døyr.'],
  vilde1: [
    ['even', 'Men hva skjer med alt som dør i tjernet? Bladene, froskene, fiskene?'],
    ['vilde', 'Det er nedbrytarane sin jobb. Sopp, bakteriar og smådyr bryt ned det som døyr, og næringsstoffa går tilbake til vatnet og jorda.'],
    ['vilde', 'Så kan algane og plantane bruke dei igjen. Utan nedbrytarar ville tjernet fyllast opp med døde blad.'],
  ],
  sort_roller: {
    by: 'vilde',
    prompt: 'Kven er produsent, kven er konsument, og kven er nedbrytar?',
    categories: ['Produsent', 'Konsument', 'Nedbrytar'],
    items: [
      ['Algar', 0], ['Starr', 0], ['Torvmose', 0],
      ['Abbor', 1], ['Mygglarve', 1], ['Gråhegre', 1],
      ['Sopp på ei død grein', 2], ['Bakteriar i botnslammet', 2], ['Meitemark', 2],
    ],
    hint: 'Produsentar lagar næring sjølv med lys. Konsumentar et andre. Nedbrytarar et det som er dødt.',
    explain: 'Produsentar lagar si eiga næring. Konsumentar et andre organismar. Nedbrytarar bryt ned det som er dødt.',
  },
  q_nedbrytar: {
    by: 'vilde', q: 'Kva skjer med næringsnettet utan nedbrytarar?',
    options: [
      'Døde planter og dyr hopar seg opp, og produsentane får ikkje nye næringsstoff',
      'Ingenting – nedbrytarane er ikkje ein del av nettet',
      'Det blir fleire produsentar',
      'Rovdyra døyr med ein gong',
    ],
    correct: 0,
    explain: 'Nedbrytarane lukkar krinsløpet: dei gjer døde organismar om til næringsstoff som produsentane treng.',
  },
  vildeWaiting: ['vilde', 'Gå til Ingvild – ho vil snakke om modellen de teikna.'],
  ingvild2: [
    ['ingvild', 'Nettet de teikna, er ein modell. Ein modell er ei forenkling av verkelegheita – som eit kart.'],
    ['kaja', 'Men vi har jo ikkje med alt. Det var mange fleire smådyr i håven.'],
    ['ingvild', 'Nettopp, Kaja. Ein modell viser aldri alt. Spørsmålet er kva han hjelper oss å forstå – og kva han ikkje viser.'],
  ],
  q_modell: {
    by: 'ingvild', q: 'Næringsnettet er ein modell. Kva viser ikkje modellen vår?',
    options: [
      'Kor mange det er av kvar art, og at det endrar seg gjennom året',
      'Kven som et kven',
      'Kva veg energien går',
      'At nokre artar et fleire andre artar',
    ],
    correct: 0,
    explain: 'Modellen viser samanhengane, men ikkje kor mange det er av kvar art, eller korleis det endrar seg med årstida.',
  },
  outro: [
    ['ingvild', 'Godt. No veit vi kven som bur i tjernet, og korleis dei heng saman.'],
    ['ingvild', 'Men kvar kjem energien frå i utgangspunktet? Algane og plantane – korleis lagar dei mat av lys? Det skal vi finne ut på naturfagrommet.'],
  ],
  choiceText: 'I næringsnettet viste du hvordan artene i Myrtjernet henger sammen – og hva som skjer når frosken forsvinner.',
  // objectives per quest step (keys are step_<step>, so they are not read as speakers)
  obj: {
    step_ingvild: 'Snakk med Ingvild om hvem som spiser hvem.',
    step_vilde: 'Snakk med Vilde om det som dør i tjernet.',
    step_ingvild2: 'Snakk med Ingvild om modellen.',
  },
};
