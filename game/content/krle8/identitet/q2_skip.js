// Oppdrag 2 – Theseus’ skip. Mari setter i stand bestefarens gamle robåt i naustet, planke for planke.
// Du skifter plankene selv. Når den siste gamle planken er borte – er det samme båten? Etterpå: bilder av
// deg selv som 5-åring, 10-åring og i dag. Hva har vært det samme hele tiden?
export default {
  call: [
    ['forteller', 'Nede ved sjøen, vest for brygga, står det gamle naustet til fiskarfamilien. Døra er åpen, og det lukter tjære.'],
  ],
  mari1: [
    ['mari', 'Hei! Hedda sa at du kanskje kom. Sjå her: Denne robåten bygde bestefar for sytti år sidan.'],
    ['mari', 'Plankane er råtne, ei etter ei. Så eg skiftar dei ut. Vil du hjelpe til?'],
  ],
  skip: {
    by: 'forteller', title: 'Bestefars robåt',
    prompt: 'Skift plankene én etter én. Trykk på en gammel, mørk planke for å bytte den ut med en ny.',
    comments: {
      1: ['mari', 'Fint. Éi ny planke. Det er openbert framleis bestefars båt.'],
      4: ['mari', 'Halvvegs. Er det framleis bestefars båt? Eg trur det. Han ville ha skifta plankar sjølv.'],
      7: ['mari', 'Berre éi gammal planke att. Når den er borte, er ingenting av bestefars treverk igjen …'],
      8: ['mari', 'Der. Alle plankane er nye.'],
    },
    done: 'Alle de gamle plankene er byttet ut.',
  },
  stance: {
    by: 'du', text: 'Er det fortsatt bestefars båt? Det finnes ikke ett riktig svar, men du må ha en grunn.',
    options: [
      'Ja – formen, navnet og historien er den samme, selv om plankene er nye',
      'Nei – ingenting av det bestefar tok på, er igjen',
      'Både og – det er samme båt på én måte, men ikke på en annen',
    ],
    replies: [
      [['mari', 'Det tenkjer eg òg, mest. Båten heiter «Gamle-Ola» uansett kva plankar han har. Det er historia som gjer han til den same.']],
      [['mari', 'Det er ein god grunn. Treverket var det bestefar sjølv høvla. No er det berre ei kopi, kan ein seie.']],
      [['mari', 'Kanskje det er det beste svaret. Ordet «same» betyr fleire ting på ein gong.']],
    ],
  },
  twist: [
    ['mari', 'Men vent, no blir det rart. Naboen min har teke vare på alle dei gamle plankane. Han vil byggje ein båt av dei.'],
    ['mari', 'Viss han klarer det: Kva for ein båt er då bestefars båt? Min, med nye plankar – eller hans, med dei gamle?'],
    ['forteller', 'Dette tankeeksperimentet er over to tusen år gammelt. Grekerne fortalte om skipet til helten Theseus, som ble tatt vare på i Athen i hundrevis av år mens plankene ble skiftet ut én etter én. Spørsmålet om et nytt skip av de gamle plankene la filosofen Thomas Hobbes til på 1600-tallet.'],
  ],
  q_theseus: {
    by: 'forteller', q: 'Hva handler fortellingen om Theseus’ skip om?',
    options: [
      'Hva som gjør at noe er det samme over tid, selv om delene byttes ut',
      'Hvordan man bygger et sterkt skip',
      'Hvorfor gresk mat er sunn',
      'Hvem som eier et skip når eieren dør',
    ],
    correct: 0,
    explain: 'Filosofer kaller det spørsmålet om identitet over tid. Det gjelder ikke bare skip – det gjelder deg også.',
    why: [null,
      'Fortellingen handler ikke om skipsbygging. Plankene er bare et eksempel – spørsmålet er hva som skjer når alle delene byttes ut.',
      'Fortellingen er gresk, men den handler ikke om mat. Tenk på Maris båt og plankene.',
      'Ingen dør i fortellingen, og det er ingen strid om arv. Det handler om skipet er det samme når delene byttes ut.'],
  },
  photos: [
    ['mari', 'Og du, då? Kroppen din skiftar ut cellene sine heile tida. Du er ikkje laga av dei same bitane som då du var fem.'],
    ['forteller', 'Mari har rett. Mange av cellene i kroppen byttes ut i løpet av noen år – men ikke alle, og ikke like fort.'],
    ['forteller', 'Telefonen din har en mappe med gamle bilder. Du blar fram tre av dem: deg som 5-åring, som 10-åring og i dag.'],
  ],
  pick: {
    by: 'du', text: 'Se på de tre bildene. Hva ved deg har vært det samme hele tiden? Velg så mange du vil (minst ett).',
    options: ['Navnet mitt', 'Minnene mine', 'Familien min', 'Kroppen min', 'Det jeg liker å gjøre', 'Måten jeg ler på', 'Hvordan jeg ser ut', 'Hvem vennene mine er'],
  },
  pickReply: [
    ['mari', 'Interessant. Mange seier minna og namnet. Kroppen og venene endrar seg meir enn vi trur.'],
    ['mari', 'Kanskje du er litt som båten: Same historie, nye plankar.'],
  ],
  clip: ['mari', 'Eg skifta ut alle plankane i båten til bestefar. Er det framleis hans båt? Eg seier ja, fordi historia er den same. Men naboen min er ikkje samd.', 'Theseus’ skip i naustet'],
  choiceText: {
    0: 'I naustet skiftet du alle plankene i Maris båt og mente det fortsatt var bestefarens båt, fordi historien er den samme.',
    1: 'I naustet skiftet du alle plankene i Maris båt og mente det ikke lenger var bestefarens båt, fordi ingenting av det gamle treverket var igjen.',
    2: 'I naustet skiftet du alle plankene i Maris båt og mente at båten var den samme på én måte, men ikke på en annen.',
  },
  obj: {
    step_naust: 'Gå ned til naustet vest for brygga. Mari setter i stand en gammel båt.',
    step_bilder: 'Snakk med Mari igjen om hva som er det samme hos deg.',
  },
};
