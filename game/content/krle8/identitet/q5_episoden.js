// Oppdrag 5 – Episoden (repetisjon før prøven). Fire stasjoner på skolebiblioteket i valgfri rekkefølge:
// Filosof-quiz, Begrepsstafetten, Eksistensielt eller ikke?, Innenfra eller utenfra? Så skriver du slutten på
// episoden: «Hvem er jeg, og hva gjør meg til den jeg er?» (minst tre begreper). Teksten er personlig og blir
// bare værende hos deg, med mindre du selv velger å vise den til læreren.
export default {
  call: [
    ['forteller', 'Prøven nærmer seg. Hedda har gjort om skolebiblioteket til en repetisjonsløype med fire stasjoner.'],
  ],
  enterFade: 'Du går inn på skolebiblioteket. Fire plakater henger rundt i rommet, og klassen er allerede i gang.',
  hedda: [
    ['hedda', 'Fire stasjoner, i den rekkefølgen du vil. Når du er ferdig, skriver du slutten på episoden vår.'],
  ],
  stations: {
    filosof: { label: 'Filosof-quiz', who: 'kaja', place: 'a',
      intro: [['kaja', 'Filosof-quiz! Eg har laga to spørsmål. Ikkje juks.']],
      asks: [
        { by: 'forteller', q: 'Hva handlet tankeeksperimentet om Theseus’ skip om?',
          options: ['Hva som gjør at noe er det samme over tid', 'Hvordan grekerne seilte til Norge', 'Hvem som var den beste skipsbyggeren', 'Hvorfor skip flyter'],
          correct: 0, explain: 'Spørsmålet om identitet over tid gjelder både skip og mennesker.' },
        { by: 'forteller', q: 'Hva mente eksistensialisten Jean-Paul Sartre om mennesket?',
          options: ['At mennesket skaper seg selv gjennom valgene sine', 'At alt er bestemt på forhånd', 'At mennesker bare er gener', 'At man ikke bør tenke på store spørsmål'],
          correct: 0, explain: 'Sartre sa at mennesket er «dømt til å være fritt»: Vi må velge – og ta ansvar for valgene.' },
      ] },
    begrep: { label: 'Begrepsstafetten', who: 'sander', place: 'b',
      intro: [['sander', 'Begrepsstafetten. Jeg leser en forklaring, du finner begrepet. Kjør!']],
      asks: [
        { by: 'forteller', q: '«Et samlet syn på hva livet handler om, hva som er godt og hva mennesket er – både religiøst og ikke-religiøst.» Hvilket begrep er det?',
          options: ['Livssyn', 'Rolle', 'Arv', 'Miljø'], correct: 0, explain: 'Både kristendom, islam og livssynshumanisme er livssyn.' },
        { by: 'forteller', q: '«Alt rundt oss som former oss: familie, venner, språk, kultur og sted.» Hvilket begrep er det?',
          options: ['Miljø', 'Arv', 'Religion', 'Eksistensialisme'], correct: 0, explain: 'Miljøet former oss sammen med arven.' },
      ] },
    eksistens: { label: 'Eksistensielt eller ikke?', who: 'tiril', place: 'c',
      intro: [['tiril', 'Sorter spørsmåla. Eg har skrive dei på lappar.']],
      sort: {
        by: 'forteller', prompt: 'Er spørsmålet eksistensielt eller ikke?',
        categories: ['Eksistensielt', 'Ikke eksistensielt'],
        items: [['Er jeg fri til å velge hvem jeg vil være?', 0], ['Hva er et godt liv?', 0], ['Finnes det en mening med alt som skjer?', 0],
          ['Hvor langt er det til Storfjellet?', 1], ['Hvilken buss går til byen?', 1], ['Hvor gammel er skolen?', 1]],
        hint: 'Angår spørsmålet livet selv – og kan folk svare ulikt og begrunne det? Da er det eksistensielt.',
        explain: 'Eksistensielle spørsmål handler om frihet, mening, døden og hvem vi er.',
      } },
    perspektiv: { label: 'Innenfra eller utenfra?', who: 'even', place: 'ring2',
      intro: [['even', 'Siste stasjon. Er det sagt innenfra eller utenfra? To spørsmål.']],
      asks: [
        { by: 'forteller', q: '«For meg er fastemåneden en tid da jeg kjenner meg nær Gud og familien.» Hvilket perspektiv er det?',
          options: ['Innenfraperspektiv', 'Utenfraperspektiv'], correct: 0, explain: 'Personen forteller hva det betyr for seg selv.' },
        { by: 'forteller', q: '«Mange hinduer feirer lysfesten divali om høsten.» Hvilket perspektiv er det?',
          options: ['Utenfraperspektiv', 'Innenfraperspektiv'], correct: 0, explain: 'Det er en nøytral beskrivelse av hva mange gjør.' },
      ] },
  },
  stationDone: 'Stasjonen «{label}» er ferdig ({n} av 4).',
  heddaWrite: [
    ['hedda', 'Alle fire stasjoner! Nå skal du skrive slutten på episoden: «Hvem er jeg, og hva gjør meg til den jeg er?»'],
    ['hedda', 'Teksten er din. Den blir bare liggende her på maskinen, med mindre du selv velger å vise den til læreren.'],
  ],
  write: {
    by: 'hedda', prompt: 'Hvem er jeg, og hva gjør meg til den jeg er? Skriv 3–6 setninger. Bruk minst tre begreper fra Begrepsboka.', min: 80, need: 3,
    concepts: [
      { label: 'identitet', stems: ['identitet'] }, { label: 'arv', stems: ['arv', 'gen'] }, { label: 'miljø', stems: ['miljø'] },
      { label: 'rolle', stems: ['rolle'] }, { label: 'livssyn', stems: ['livssyn', 'religion', 'tro'] },
      { label: 'eksistensielle spørsmål', stems: ['eksistens'] }, { label: 'perspektiv', stems: ['perspektiv', 'innenfra', 'utenfra'] },
    ],
    hint: 'Godt begynt! Kan du også få med {missing}?',
    praise: 'Flott – du har brukt {n} begreper fra faget.',
    thanks: 'Takk. Teksten er din, og du har tenkt godt.',
  },
  share: {
    by: 'du', text: 'Hvem skal kunne se teksten din?',
    options: ['Bare meg – den blir liggende på denne maskinen', 'Vis den for læreren i oppsummeringen'],
  },
  shareReply: [
    [['hedda', 'Helt i orden. Teksten er din. Du kan ombestemme deg i oppsummeringen.']],
    [['hedda', 'Takk for at du deler. Læreren vil se den i oppsummeringen.']],
  ],
  heddaEnd: [
    ['hedda', 'Episoden er klar: «Hvem er jeg?». Fire svar, ett skip med nye planker og en smedslekt – og til slutt dine egne ord.'],
    ['hedda', 'Lykke til på prøven. Og husk: Det er lov å ikke ha alle svarene.'],
  ],
  episodeTitle: 'Episode 2: Hvem er jeg?',
  episodeText: 'Undringspodden spør: Er du den samme hele livet? Mari skiftet alle plankene i en gammel båt, Tiril lurte på om hendene hennes er arv eller miljø, og Torunn, Karin, Yasmin og Sander svarte på hva som gir livet mening.',
  writeKey: 'Hvem er jeg, og hva gjør meg til den jeg er?',
  choiceText: 'Du klarte alle fire repetisjonsstasjonene og skrev slutten på episoden «Hvem er jeg?».',
  obj: {
    step_skole: 'Gå til skolebiblioteket for repetisjonsløypa.',
    step_ute: 'Gå inn på skolebiblioteket.',
    step_hedda: 'Snakk med Hedda ved skranken.',
    step_stasjoner: 'Ta de fire stasjonene i valgfri rekkefølge: {left}.',
    step_skriv: 'Snakk med Hedda og skriv slutten på episoden.',
  },
};
