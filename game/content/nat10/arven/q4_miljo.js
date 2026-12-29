// Oppdrag 4: Arv og miljø (uke 44). Ved fontena på Brønntorget: mutasjoner som skrivefeil (uten
// betydning, skadelige, nyttige), eneggede tvillinger – naturlige kloner som likevel ikke er helt like –
// og en forsiktig innføring i epigenetikk, et ungt fagfelt der mye er uavklart.
// Ingvild og Kaja skriver nynorsk; Sander og fortelleren skriver bokmål.
export default {
  title: 'Arv og miljø',
  call: [
    ['tiril', 'Ingvild skreiv at vi skal møtast ved fontena. Sander har visst eit spørsmål om mutantar.'],
  ],
  leaveFade: 'Du går ned til Brønntorget …',
  sander1: [
    ['sander', 'Okei, spørsmål: Er mutasjoner sånn som i filmene? At du plutselig kan fly eller skyte laser med øynene?'],
    ['ingvild', 'Ikkje heilt. Ein mutasjon er ein skrivefeil i DNA-et. Når ei celle deler seg, blir heile oppskrifta kopiert – og av og til blir ein bokstav feil.'],
    ['ingvild', 'Dei fleste skrivefeila gjer ingenting. Nokre er skadelege. Og nokre få er nyttige. Sorter desse.'],
  ],
  sort_mutasjon: {
    by: 'ingvild',
    prompt: 'Utan betydning, skadeleg eller nyttig? Sorter mutasjonane.',
    categories: ['Utan betydning', 'Skadeleg', 'Nyttig'],
    items: [
      ['Ein base blir bytt, men cella lagar akkurat det same proteinet', 0, 'Når proteinet blir heilt likt, merkar ikkje kroppen nokon skilnad.'],
      ['Ein skrivefeil i ein bit av DNA-et som ikkje er oppskrift på noko', 0, 'Ingen oppskrift blir endra, så cella lagar dei same proteina som før.'],
      ['Ein feil gjer at eit viktig protein ikkje verkar', 1, 'Når eit viktig protein sluttar å verke, får kroppen problem med jobben proteinet skulle gjere.'],
      ['Ein feil får ei celle til å dele seg utan å stoppe', 1, 'Celler som deler seg utan stopp, kan bli til kreft.'],
      ['Ein bakterie får ein mutasjon som gjer at han toler antibiotika', 2, 'For bakterien er dette ein fordel: Han overlever medan dei andre bakteriane døyr.'],
      ['Ein mutasjon gjer at nokre menneske kan fordøye mjølk som vaksne', 2, 'Dei som kan fordøye mjølk, får ei ekstra matkjelde. Det var ein fordel der folk heldt kyr og geiter.'],
    ],
    hint: 'Spør deg sjølv: Endrar feilen noko? Er det til skade – eller til nytte – for den som har han?',
    explain: 'Mutasjonar gir ny variasjon. Kva som er nyttig, kjem an på miljøet: Ein bakterie som toler antibiotika, har nytte av det – men for oss er det eit problem.',
  },
  q_mutasjon: {
    by: 'ingvild', q: 'Er alle mutasjonar skadelege?',
    options: [
      'Nei – dei fleste gjer ingenting, nokre er skadelege og nokre få er nyttige',
      'Ja, alle mutasjonar er skadelege',
      'Nei, alle mutasjonar er nyttige',
      'Ja, men berre hos dyr',
    ],
    correct: 0,
    explain: 'Utan mutasjonar ville det ikkje funnest ny variasjon – og ingen evolusjon. Det kjem vi tilbake til i neste akt.',
    why: [null,
      'Dei fleste mutasjonar endrar ingenting. Og nokre er til nytte, som når vaksne kan fordøye mjølk.',
      'Mange mutasjonar er skadelege, til dømes dei som kan gje kreft. Og dei fleste gjer ingenting i det heile.',
      'Mutasjonar skjer i alle levande ting: plantar, sopp, bakteriar og menneske. Tenk på bakterien som tolte antibiotika.'],
  },
  sander2: [
    ['sander', 'Så jeg kan ikke skyte laser. Skuffende.'],
    ['ingvild', 'Kaja har eit spørsmål om tvillingar. Snakk med henne.'],
  ],
  kaja1: [
    ['kaja', 'Eg har lese om einegga tvillingar. Dei kjem frå same befrukta egg, så dei har det same DNA-et.'],
    ['kaja', 'Dei er altså naturlege klonar! Men dei er ikkje heilt like. Forskarar har studert tvillingar som voks opp i kvar sin familie.'],
    ['kaja', 'Dei likna på kvarandre i mykje, til dømes i høgd. Men dei hadde ulike interesser, ulike venner og ikkje alltid dei same sjukdommane.'],
  ],
  q_tvilling: {
    by: 'kaja', q: 'Kvifor er einegga tvillingar ikkje heilt like?',
    options: [
      'Miljøet – mat, venner, erfaringar og tilfeldigheiter – påverkar korleis gena blir brukte',
      'Dei har heilt ulikt DNA',
      'Den eine tvillingen får alle dei dominante gena',
      'Dei er heilt like i alt',
    ],
    correct: 0,
    explain: 'Same gen, ulikt miljø. Fenotypen kjem både av arv og av miljø.',
    why: [null,
      'Einegga tvillingar kjem frå same befrukta egg, så DNA-et er (nesten heilt) likt.',
      'Tvillingane har det same DNA-et, så den eine kan ikkje få andre gen enn den andre.',
      'Kaja fortalde at tvillingane hadde ulike interesser, venner og sjukdommar. Så heilt like er dei ikkje.'],
  },
  epi: [
    ['ingvild', 'Og her kjem noko nytt. Forskarar har funne ut at miljøet kan slå gen av og på – utan å endre sjølve DNA-et. Det kallar vi epigenetikk.'],
    ['ingvild', 'Det er eit ungt fagfelt, og mykje er framleis uavklart. Du kjem til å sjå store påstandar på nettet. Ver kritisk.'],
    ['sander', 'Så DNA-et er oppskriften, og miljøet bestemmer litt hvilke sider i kokeboka som blir brukt?'],
    ['ingvild', 'Det er eit godt bilete, Sander. Ikkje perfekt – men godt.'],
  ],
  skriv: {
    by: 'ingvild',
    prompt: 'Forklar med eigne ord: Korleis verkar arv og miljø saman? Bruk gjerne tvillingane eller ein mutasjon som døme. (2–3 setningar)',
    min: 40, key: 'arv og miljø', need: 3,
    concepts: [
      { label: 'gen eller DNA', stems: ['gen', 'dna', 'arv'] },
      { label: 'miljø', stems: ['miljø'] },
      { label: 'mutasjon', stems: ['mutasjon'] },
      { label: 'tvillingar', stems: ['tvilling', 'klon'] },
      { label: 'epigenetikk', stems: ['epigenet'] },
      { label: 'fenotype', stems: ['fenotyp', 'egenskap', 'eigenskap'] },
    ],
    hint: 'Godt i gang! Kan du òg få med {missing}? Du kan endre teksten og sende han på nytt.',
    praise: 'Flott – du brukte {n} fagord. Teksten er lagra i forskarloggen din.',
    thanks: 'Takk! Teksten er lagra i forskarloggen din, og vi ser på han saman seinare.',
  },
  outro: [
    ['ingvild', 'Neste gong får vi besøk – på video. Ei genforskar skal fortelje kva ein kan gjere med gen i dag.'],
  ],
  choiceText: 'Ved fontena sorterte du mutasjoner som skrivefeil og forklarte hvordan arv og miljø virker sammen.',
  obj: {
    step_torget: 'Gå til fontena på Brønntorget og snakk med Sander.',
    step_kaja: 'Snakk med Kaja om tvillinger.',
  },
};
