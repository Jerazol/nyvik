// Oppdrag 6: Forskarmessa (uke 49–51). Lag plakaten frå rapporten og forsøket ditt, svar på to spørsmål
// frå publikum og gi tilbakemelding på plakaten til Tiril. Til slutt: kvifor forskarar sjekkar arbeidet
// til kvarandre (fagfellevurdering og gjentaking).
// Replikker er [hvem, tekst]. Ingvild, Kaja og Tiril skriv nynorsk; Petter, Sander, Even, du og fortelleren skriv bokmål.
export default {
  title: 'Forskarmessa',
  call: [
    ['forteller', 'Uke 50. Det er mørkt allerede klokka tre, og skolen lyser i desembermørket. I dag er det forskermesse.'],
    ['ingvild', 'Aulaen er klar, og foreldra kjem klokka seks. Kom – plakatstativet ditt står og ventar.'],
  ],
  enterFade: 'Dere går inn i aulaen …',
  intro: [
    ['forteller', 'Aulaen er full av plakatstativer. På scenen henger et banner: «FORSKERMESSA – 8. TRINN». Det lukter gløgg fra kjøkkenet.'],
    ['ingvild', 'Stativet ditt er det tomme ved scenen. Lag plakaten frå forsøket og rapporten din.'],
  ],
  posterWaiting: ['ingvild', 'Stativet ditt står ved scenen. Lag plakaten først.'],
  plakat: {
    by: 'forteller',
    prompt: 'Lag plakaten din. En god plakat er kort, tydelig og viser dataene.',
    title: { prompt: 'Velg en tittel.', options: ['{question}', 'Forsøket mitt', 'Naturfag'], right: 0, wrong: 'En god tittel sier hva forsøket handler om. Hva var spørsmålet ditt?' },
    graph: { prompt: 'Hvordan vil du vise dataene?', options: ['Søylediagram med gjennomsnittet for hver gruppe', 'Kakediagram', 'Ingen graf – bare tekst'], right: 0, wrong: 'Vi vil sammenligne gruppene. Hvilken graf gjør det lett å se forskjellen?' },
    extra: { prompt: 'Hva mer skal med på plakaten? Velg alle som passer.', options: ['Hypotesen', 'Kort om framgangsmåten', 'Feilkilder', 'Hva utstyret kostet', 'Et bilde av kjæledyret mitt'], right: [0, 1, 2], wrong: 'Ta med det som hjelper andre å forstå og gjenta forsøket – ikke mer.' },
    done: 'Plakaten er ferdig! Den henger nå på stativet ditt.',
  },
  visitors: [
    ['forteller', 'Klokka seks fylles aulaen. Foreldre, besteforeldre og sjuendeklassinger går fra stativ til stativ.'],
    ['even', 'Kan jeg spørre om noe? Jeg er publikum nå. Med gløgg.'],
  ],
  q_tre: {
    by: 'even', q: 'Hvorfor gjorde du hvert forsøk tre ganger?',
    options: ['For å se hvor mye målingene varierer, og få et sikrere gjennomsnitt', 'Fordi det var så gøy', 'For å få flere søyler i diagrammet', 'Fordi den første målingen alltid er feil'],
    correct: 0,
    explain: 'Ingen måling er helt nøyaktig. Flere gjentak viser hvor mye tilfeldighetene betyr.',
    why: [null,
      'Om noe er gøy, er ikke en grunn i forskning. Tenk på hva som kan skje tilfeldig i én enkelt måling.',
      'Flere søyler gjør ikke resultatet sikrere i seg selv. Det er gjennomsnittet av gjentakene som teller.',
      'Den første målingen er ikke alltid feil. Men hver måling kan avvike litt tilfeldig.'],
  },
  q_likt: {
    by: 'kaja', q: 'Korleis kan du vite at det var det du endra, og ikkje noko anna, som gjorde skilnaden?',
    options: ['Berre éin variabel vart endra, og alt anna vart halde likt', 'Fordi resultatet vart slik eg trudde', 'Fordi forsøket tok lang tid', 'Det kan ein aldri vite noko om'],
    correct: 0,
    explain: 'Det er heile poenget med kontrollerte variablar.',
    why: [null,
      'At resultatet vart som du trudde, kan vere tilfeldig. Det seier ingenting om kva som verka.',
      'Lang tid seier ingenting om kva som gav skilnaden. Andre ting kan ha endra seg undervegs.',
      'Vi kan aldri vere heilt sikre, men vi kan bli mykje sikrare. Det handlar om korleis vi planlegg forsøket.'],
  },
  kaja: [
    ['kaja', 'Eg hadde tørkepapir òg! Men eg fekk andre tal enn deg. Interessant.'],
  ],
  toTiril: [
    ['ingvild', 'Godt svara! No skal du vere fagfelle: gi tilbakemelding på plakaten til Tiril.'],
  ],
  tirilWaiting: ['ingvild', 'Tiril står ved plakaten sin om fullmånen. Gi ho ei tilbakemelding.'],
  tiril: [
    ['tiril', 'Endeleg! Eg testa ryktet om fullmånen. Eg talde kor mange gonger nokon avbraut i timane.'],
    ['tiril', 'På fullmånedagen var det 14 avbrot. På ein vanleg dag berre 9. Så bestemor har rett!'],
  ],
  feedback: {
    by: 'forteller',
    prompt: 'Gi Tiril «to stjerner og ett ønske»: noe som er bra, og noe som kan bli bedre.',
    poster: { title: 'Gjør fullmånen oss urolige?', bars: [['Fullmånedag', 14], ['Vanlig dag', 9]], conclusion: 'Konklusjon: Fullmånen gjør oss urolige.' },
    stars: { prompt: 'Hva er bra? Velg to stjerner.', options: ['Hun har en tydelig problemstilling', 'Hun har talt avbrytelser – en måling med tall', 'Plakaten har fine farger', 'Bestemoren hennes har hester'], right: [0, 1] },
    wish: { prompt: 'Hva er det viktigste ønsket?', options: ['Tell flere dager med og uten fullmåne – to dager kan være tilfeldig', 'Du tar feil, fullmåne er bare tull', 'Bruk større skrift', 'Skriv at bestemoren din tar feil'], right: 0 },
    wrong: 'Tenk på hva som gjør forsøket bedre – og si det på en måte som hjelper Tiril.',
    done: 'Godt gitt tilbakemelding: konkret, vennlig og til nytte.',
  },
  tirilAfter: [
    ['tiril', 'Hm. To dagar … det er ikkje mykje. Kanskje det var ein prøve i timen etter, eller snø ute? Det hadde eg ikkje tenkt på.'],
    ['tiril', 'Eg skal telje fleire dagar etter jul. Og spørje Kaja om ho vil telje òg, så vi kan samanlikne.'],
  ],
  ending: [
    ['ingvild', 'Det de gjorde no, gjer forskarar kvar dag. Før ein artikkel blir publisert, les andre forskarar han og leitar etter svake punkt. Det heiter fagfellevurdering.'],
    ['ingvild', 'Og når andre gjentek forsøket og får det same svaret, blir vi sikrare. Får dei eit anna svar, må vi tenkje på nytt.'],
  ],
  q_gjenta: {
    by: 'ingvild', q: 'Kvifor er det viktig at andre kan gjenta forsøket ditt?',
    options: ['Då kan dei sjekke om dei får same resultat – og finne feil vi ikkje såg sjølve', 'Då slepp vi å skrive rapport', 'For at alle skal få same karakter', 'Det er ikkje viktig'],
    correct: 0,
    explain: 'Eit resultat som andre kan gjenta, kan vi stole meir på. Difor skriv vi labrapportar som andre kan følgje.',
    why: [null,
      'Rapporten er nettopp det som gjer at andre kan gjenta forsøket. Han blir viktigare, ikkje unødvendig.',
      'Karakterar har ingenting med dette å gjere. Det handlar om å sjekke om resultatet held.',
      'Det er svært viktig. Eit resultat som berre éin person har fått, kan vere feil eller tilfeldig.'],
  },
  outro: [
    ['petter', 'Jeg har forresten sjekket kilden før jeg delte noe hele uka. Det er faktisk ganske slitsomt.'],
    ['ingvild', 'Velkommen til forskarlaget, Petter. Og velkomne alle saman. God jul!'],
  ],
  exitFade: 'Forskermessa er over. Dere går ut i desembermørket …',
  posterKey: 'Plakaten min til forskermessa',
  feedbackKey: 'Tilbakemeldingen min til Tiril',
  obj: {
    step_skole: 'Gå til skoledøra – forskermessa er i aulaen',
    step_ute: 'Gå inn til aulaen (skoledøra)',
    step_plakat: 'Lag plakaten din ved stativet ved scenen',
    step_tiril: 'Gi tilbakemelding på plakaten til Tiril',
    step_ingvild: 'Snakk med Ingvild',
  },
};
