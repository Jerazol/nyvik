// Oppdrag 4: Rapporten (uke 46). Bygg labrapporten frå pulsforsøket: legg bitane under rett overskrift.
// Så les du rapporten til Sander og finn fire feil – å vurdere andre sine undersøkingar.
// Replikker er [hvem, tekst]. Ingvild og Kaja skriv nynorsk; Sander, Even, du og fortelleren skriv bokmål.
export default {
  title: 'Rapporten',
  call: [
    ['forteller', 'Uke 46. Det regner. Ingvild står ved skoledøra med en bunke labrapporter under armen.'],
    ['ingvild', 'I dag skriv vi labrapport frå pulsforsøket. Kom inn på naturfagrommet.'],
  ],
  enterFade: 'Dere går inn på naturfagrommet …',
  intro: [
    ['ingvild', 'Ein labrapport skal vere så tydeleg at ein annan klasse – i ein annan by – kan gjere akkurat det same forsøket.'],
    ['ingvild', 'Han har alltid dei same overskriftene. Kom til lærarbenken, så set vi han saman.'],
  ],
  benchWaiting: ['ingvild', 'Kom til lærarbenken, så set vi saman rapporten.'],
  bench: [
    ['ingvild', 'Her er alle bitane frå pulsforsøket ditt. Legg kvar bit under rett overskrift. Éin bit høyrer ikkje heime i rapporten i det heile.'],
  ],
  rapport: {
    by: 'forteller',
    prompt: 'Legg hver bit under riktig overskrift i labrapporten. Klikk på en bit, og så på overskriften.',
    title: 'Labrapport: Puls i hvile og etter aktivitet',
    sections: ['Problemstilling', 'Hypotese', 'Utstyr', 'Framgangsmåte', 'Resultater', 'Konklusjon', 'Feilkilder'],
    bin: 'Hører ikke hjemme i rapporten',
    cards: [
      ['Hva skjer med pulsen når vi har vært i aktivitet?', 0],
      ['{hypo}', 1],
      ['Stoppeklokke, målark og blyant.', 2],
      ['Vi målte pulsen til fem personer i hvile: slag i 15 sekunder, ganget med 4.', 3],
      ['Så hoppet alle sprellemann i ett minutt, og vi målte på samme måte igjen.', 3],
      ['Tabell og søylediagram. Gjennomsnitt: {rest} slag/min i hvile og {after} slag/min etter sprellemann.', 4],
      ['{conclusion}', 5],
      ['Vi teller ikke alltid likt: Kaja og Sander fikk 33 og 34 slag på Even.', 6],
      ['Noen kan ha hoppet raskere enn andre.', 6],
      ['Det var kjempegøy å hoppe sprellemann!', 7],
    ],
    hypos: ['Hvis vi hopper sprellemann i ett minutt, så går pulsen opp.', 'Hvis vi hopper sprellemann i ett minutt, så går pulsen ned.', 'Hvis vi hopper sprellemann i ett minutt, så endrer ikke pulsen seg.'],
    conclusions: ['Pulsen gikk opp hos alle fem. Dataene støtter hypotesen.', 'Pulsen gikk opp hos alle fem. Dataene støtter ikke hypotesen.'],
    wrong: 'Ikke helt. Tenk: Er dette et spørsmål, en gjetning, noe vi brukte, noe vi gjorde, noe vi målte, svaret – eller noe som kan ha gått galt?',
    done: 'Rapporten er ferdig! Nå kan hvem som helst gjenta forsøket ditt.',
  },
  q_feilkjelder: {
    by: 'ingvild', q: 'Kva høyrer heime under feilkjelder i ein labrapport?',
    options: ['Ting som kan ha gjort målingane unøyaktige, til dømes at vi tel ulikt', 'Kva vi syntest var kjekkast', 'Svaret på problemstillinga', 'Lista over utstyret'],
    correct: 0,
    explain: 'Feilkjelder er ærlegheit: kva kunne gått betre? Det gjer rapporten meir truverdig, ikkje mindre.',
  },
  toSander: [
    ['ingvild', 'Sander har òg skrive ein rapport – om nye joggesko. Han er … svært nøgd med han. Sjå om du finn fire feil.'],
  ],
  sanderWaiting: ['ingvild', 'Sander sit ved benken sin med rapporten. Gå og sjå på han.'],
  sander: [
    ['sander', 'Her. Det er verdens beste rapport. Jeg fikk nye sko og løp kjempefort.'],
    ['sander', 'Men greit, du kan se på den. Du finner ingen feil.'],
  ],
  feil: {
    by: 'sander',
    prompt: 'Les rapporten til Sander. Klikk på de fire setningene som har en feil.',
    title: 'Labrapport: Gjør nye joggesko meg raskere? – Sander',
    lines: [
      ['Problemstilling', 'Gjør de nye joggeskoene mine at jeg løper fortere?'],
      ['Hypotese', 'Hvis jeg løper med de nye skoene, så løper jeg 60 meter fortere enn med de gamle.'],
      ['Utstyr', 'Nye joggesko, stoppeklokke og målebånd.'],
      ['Framgangsmåte', 'Jeg løp 60 meter én gang med de nye skoene. Jeg løp ikke med de gamle, for jeg vet at jeg er tregere med dem.', 'kontroll'],
      ['Resultater', 'Tid med nye sko: 9,8.', 'enhet'],
      ['', 'Skoene er mye kulere enn de gamle, og alle sa at de var fete.', 'mening'],
      ['Konklusjon', 'Nye joggesko gjør alle raskere.', 'konklusjon'],
      ['Feilkilder', 'Det blåste litt den dagen.'],
    ],
    explain: {
      kontroll: 'Ingen kontroll: Sander løp aldri med de gamle skoene under like forhold. Da har han ingenting å sammenligne med.',
      enhet: 'Enheten mangler. 9,8 hva – sekunder? Uten enhet betyr tallet ingenting.',
      mening: 'Her blandes resultater og meninger. At skoene er kule, er ikke en måling.',
      konklusjon: 'Konklusjonen sier mye mer enn dataene: én person, én gang – og ingenting om «alle».',
    },
    wrong: 'Den setningen er grei nok. Se etter noe som mangler, noe som er en mening, eller noe som sier mer enn dataene viser.',
    done: 'Alle fire feilene er funnet!',
  },
  q_sander: {
    by: 'ingvild', q: 'Støttar dataa konklusjonen til Sander?',
    options: ['Nei. Han målte éin person éin gong, utan noko å samanlikne med', 'Ja, 9,8 er ei god tid', 'Ja, fordi han trudde det på førehand', 'Ja, fordi skoa er nye'],
    correct: 0,
    explain: 'Ein konklusjon kan berre seie det dataa viser. Éi måling av éin person kan ikkje seie noko om alle.',
  },
  outro: [
    ['sander', 'Okei, okei. Jeg kan løpe med begge skoene, tre ganger hver. Og skrive «sekunder».'],
    ['kaja', 'Og kanskje ta tida på nokon andre òg? Eg har stoppeklokke.'],
    ['ingvild', 'No tenkjer de som forskarar. Neste veke vel kvar av dykk sitt eige forsøk.'],
  ],
  exitFade: 'Dere går ut av naturfagrommet …',
  reportKey: 'Labrapporten min (pulsforsøket)',
  choiceText: 'Rapporten: Du satte sammen labrapporten fra pulsforsøket og fant fire feil i Sanders rapport.',
  obj: {
    step_skole: 'Gå til skoledøra og inn på naturfagrommet',
    step_ute: 'Gå inn på naturfagrommet (skoledøra)',
    step_rapport: 'Sett sammen labrapporten ved lærerbenken',
    step_sander: 'Se på rapporten til Sander',
  },
};
