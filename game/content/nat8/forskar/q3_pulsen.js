// Oppdrag 3: Pulsen (uke 45). Hypotese først, så variablane, ein kort risikosjekk og målingane: puls i
// kvile og etter eitt minutt med sprellemann, for Petter og fire klassekameratar. Tabell og søylediagram.
// Replikker er [hvem, tekst]. Ingvild, Kaja og Tiril skriv nynorsk; Petter, Sander, Even, du og fortelleren skriv bokmål.
export default {
  title: 'Pulsen',
  call: [
    ['forteller', 'Uke 45. Ingvild og Petter står ved skoledøra med en stoppeklokke og en bunke målark.'],
    ['ingvild', 'I dag gjer vi det første ordentlege forsøket. Vi skal i gymsalen – og vi skal måle pulsen.'],
  ],
  enterFade: 'Dere går til gymsalen …',
  gymIntro: [
    ['forteller', 'Gymsalen lukter av gulvlakk og gamle matter. Petter, Kaja og Sander sitter på benken under ribbeveggen – resten av klassen skifter fortsatt.'],
    ['ingvild', 'Problemstillinga står på tavla: Kva skjer med pulsen når vi har vore i aktivitet?'],
    ['sander', 'Den går opp, da. Det vet jo alle. Hvorfor må vi måle det?'],
    ['ingvild', 'Fordi eit forsøk der vi trur vi veit svaret, er ein god måte å teste metoden vår på. Og fordi «det veit alle» ikkje er ei måling.'],
  ],
  hypoText: 'Kva trur du? Vel hypotesen din – du får sjå etterpå om dataa støttar han.',
  hypos: ['Viss vi hoppar sprellemann i eitt minutt, så går pulsen opp.', 'Viss vi hoppar sprellemann i eitt minutt, så går pulsen ned.', 'Viss vi hoppar sprellemann i eitt minutt, så endrar ikkje pulsen seg.'],
  hypoChoice: 'Hypotesen din (pulsen): «{h}»',
  hypoReply: [
    ['ingvild', 'Fint. Skriv hypotesen øvst på målearket. Då kan ingen – heller ikkje du sjølv – endre han i etterkant.'],
  ],
  vars: {
    by: 'ingvild', prompt: 'Kva endrar vi, kva måler vi, og kva held vi likt?',
    categories: ['Uavhengig variabel (det vi endrar)', 'Avhengig variabel (det vi måler)', 'Kontrollert variabel (det vi held likt)'],
    items: [['Aktivitet: kvile eller sprellemann', 0], ['Pulsen (slag per minutt)', 1], ['Teljetid: 15 sekund', 2], ['Same måte å telje på: to fingrar på handleddet', 2], ['Like lenge med sprellemann: eitt minutt', 2]],
    explain: 'Vi endrar berre aktiviteten. Alt anna held vi likt, så vi veit at det var aktiviteten som endra pulsen.',
  },
  riskIntro: ['ingvild', 'Og før vi startar: den korte risikosjekken. Tre klikk.'],
  risk: {
    by: 'ingvild', quick: true, activity: 'Sprellemann i gymsalen',
    prompt: 'Risikosjekk: vel rett tiltak for kvar risiko.',
    rows: [
      { risk: 'Nokon kan krasje i kvarandre.', options: ['Hald god avstand til kvarandre', 'Hopp så tett som mogleg'], right: 0 },
      { risk: 'Nokon kan bli svimle eller få vondt.', options: ['Stopp og sei frå', 'Hald fram uansett'], right: 0 },
      { risk: 'Ein kan skli på golvet.', options: ['Joggesko på', 'Sokkar på glatt golv'], right: 0 },
    ],
    wrong: 'Det tiltaket gjer det ikkje tryggare. Prøv det andre.',
    done: 'Risikosjekken er ferdig.',
  },
  toPetter: [
    ['ingvild', 'Klart! Petter er den første forsøkspersonen. Kaja tek tida.'],
  ],
  ingvildWaiting: ['ingvild', 'Petter ventar ved benken. Start med han.'],
  petter: [
    ['petter', 'Okei, her er håndleddet mitt. Kjenner du pulsen? Rett under tommelen.'],
    ['kaja', 'Eg seier «no» når dei 15 sekunda startar. Du trykkjer på hjartet for kvart slag.'],
  ],
  puls: {
    by: 'petter',
    prompt: 'Mål pulsen til Petter: trykk på hjertet hver gang det slår, i 15 sekunder. Antall slag × 4 = slag per minutt.',
    people: [['Petter', 72, 128], ['Kaja', 80, 136], ['Sander', 68, 120], ['Tiril', 76, 140], ['Even', 84, 132]],
    others: 'Kaja og Sander måler de andre på samme måte, mens du skriver inn i tabellen.',
    jump: 'Alle hopper sprellemann i ett minutt …',
    afterPrompt: 'Nå er alle andpustne. Mål Petter igjen – med en gang, før pulsen roer seg.',
    conclude: {
      prompt: 'Se på tabellen og diagrammet. Hva viser målingene?',
      options: ['Pulsen gikk opp hos alle fem etter sprellemann, og gjennomsnittet steg mye', 'Pulsen gikk ned etter sprellemann', 'Pulsen var omtrent lik før og etter', 'Bare Petter fikk høyere puls'],
      correct: 0,
      wrong: 'Sammenlign søylene for hvile og etter sprellemann for hver person.',
      right: 'Riktig. Alle fem fikk høyere puls – og gjennomsnittet viser det tydelig.',
    },
  },
  q_avhengig: {
    by: 'ingvild', q: 'Kva var den avhengige variabelen i forsøket?',
    options: ['Pulsen – talet på hjarteslag per minutt', 'Aktiviteten – kvile eller sprellemann', 'Kor lenge vi talde', 'Kven som vart målt'],
    correct: 0,
    explain: 'Den avhengige variabelen er den vi måler. Han «er avhengig av» det vi endrar – her aktiviteten.',
  },
  q_fleire: {
    by: 'ingvild', q: 'Kvifor måler vi fleire personar, og ikkje berre éin?',
    options: ['Éin person kan vere spesiell. Med fleire ser vi om resultatet gjeld generelt, og gjennomsnittet jamnar ut tilfeldige skilnader', 'Fordi det er kjekkare', 'For at forsøket skal ta lengre tid', 'Fordi éin person alltid tel feil'],
    correct: 0,
    explain: 'Kvar kropp er litt ulik, og vi tel av og til feil. Fleire målingar og eit gjennomsnitt gir eit sikrare svar.',
  },
  hypoCheck: {
    up: ['ingvild', 'Hypotesen din var at pulsen går opp – og dataa støttar han. Men legg merke til ordet: støttar. Vi har ikkje bevist noko for alle menneske.'],
    other: ['ingvild', 'Dataa støttar ikkje hypotesen din – pulsen gjekk opp. Det er heilt i orden! Ein hypotese som ikkje held, lærer oss òg noko.'],
  },
  outro: [
    ['kaja', 'Eg talde 33 slag på Even, men Sander fekk 34. Kven har rett?'],
    ['ingvild', 'Godt spørsmål. Det er ei feilkjelde: vi tel ikkje alltid likt. Skriv det ned – vi treng det til labrapporten neste veke.'],
  ],
  exitFade: 'Dere går tilbake til skolegården …',
  dataChoice: 'Pulsforsøket: gjennomsnitt i hvile {rest} og etter sprellemann {after} slag per minutt (5 personer).',
  obj: {
    step_skole: 'Gå til skoledøra – klassen skal i gymsalen',
    step_ute: 'Gå inn til gymsalen (skoledøra)',
    step_ingvild: 'Snakk med Ingvild i gymsalen',
    step_maale: 'Mål pulsen til Petter og klassen',
  },
};
