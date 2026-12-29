// Oppdrag 1: Åpen eller lukket (uke 47). Biblioteket er nesten ferdig pusset opp. Ragna lar skriveklubben møtes i
// den nye storsalen. Tiril har skrevet en novelle med to ulike slutter. Hvilken er åpen, og hvilken er lukket?
// Ragna, Tiril og Kaja skriver nynorsk; du, Petter og fortelleren skriver bokmål.
export default {
  title: 'Åpen eller lukket',
  intro: [
    ['forteller', 'Desember i Nyvik. Biblioteket har vært stengt hele høsten, men nå er det nesten ferdig pusset opp.'],
    ['forteller', 'Skriveklubben har funnet et gammelt, uferdig manus i arkivet: «Lykta», fra rundt 1920. Den siste siden mangler.'],
    ['forteller', 'Gå inn i biblioteket. Ragna venter på skriveklubben i den nye storsalen.'],
  ],
  fadeIn: 'Du går inn i det nye biblioteket. Det lukter fortsatt maling …',
  ragna: [
    ['ragna', 'Velkomen! Sjå her – nye hyller, ny scene, og eit lerret som er større enn kjøkkenet mitt.'],
    ['ragna', 'Om tre veker opnar vi. Då skal Nyvik-boka vere trykt, med forteljingane dykkar i.'],
    ['ragna', 'Men først: sluttar. «Lykta» manglar den siste sida. Før de skriv ho, må de vite kva ein slutt kan gjere.'],
    ['tiril', 'Eg har skrive ei novelle med to sluttar. Same forteljing – men det kjennest heilt ulikt å lese dei.'],
  ],
  les: { prompt: 'Les Tirils novelle «Den siste bussen» fram til mannen står ved porten.' },
  lesA: { prompt: 'Slutt A. Hva får du vite?' },
  lesB: { prompt: 'Slutt B. Hva får du vite – og hva får du ikke vite?' },
  sort_slutter: {
    by: 'ragna',
    prompt: 'Er sluttane opne eller lukka? Sorter dei.',
    categories: ['Åpen slutt', 'Lukket slutt'],
    items: [
      ['Tirils slutt B: lyset sloknar, og bussen køyrer vidare', 0, 'Vi får aldri vite om døra gjekk opp, eller kven mannen var. Lesaren må tenkje ut resten sjølv.'],
      ['Tirils slutt A: døra går opp, og mor fortel kven mannen var', 1, 'Her får vi svar på det vi lurte på: kven mannen var, og korleis det gjekk. Problemet er løyst.'],
      ['«Ho la telefonen frå seg. Kanskje ville han ringje i morgon.»', 0, '«Kanskje» viser at vi ikkje veit korleis det går. Spørsmålet står att når teksten sluttar.'],
      ['«Og frå den dagen var dei bestevener.»', 1, 'Setninga fortel korleis det gjekk vidare, og det er ingenting att å lure på.'],
      ['«Han opna konvolutten. Så smilte han.»', 0, 'Vi får ikkje vite kva som stod i konvolutten. Lesaren må gjette kvifor han smilte.'],
      ['«Tjuven vart teken, og sykkelen kom heim att.»', 1, 'Problemet er løyst: Tjuven er teken, og sykkelen er tilbake. Då er slutten lukka.'],
    ],
    hint: 'Ein lukka slutt svarer på spørsmåla. Ein open slutt lèt lesaren lure.',
    explain: 'Ein lukka slutt løyser problemet og fortel korleis det gjekk. Ein open slutt stoppar før vi veit alt.',
  },
  reaksjon: [
    ['petter', 'Slutt A, helt klart. Jeg vil vite hvem han var! Ellers føles det som om noen har revet ut den siste siden.'],
    ['tiril', 'Men slutt B sit i meg. Eg lurer framleis på kva som var i pakka – og kvifor lyset slokna.'],
    ['petter', 'Nettopp. Du lurer. Det er det jeg ikke liker.'],
    ['tiril', 'Og det er det eg likar.'],
  ],
  q_apen: {
    by: 'tiril', q: 'Kva for ein av sluttane mine er open?',
    options: ['Slutt B, der lyset sloknar og bussen køyrer vidare', 'Slutt A, der døra går opp', 'Begge to', 'Ingen av dei'],
    correct: 0,
    explain: 'I slutt B får vi aldri vite om døra gjekk opp. Det må lesaren tenkje ut sjølv.',
    why: [null,
      'I slutt A får vi vite kven mannen var og korleis det gjekk. Då er det ingenting att å lure på.',
      'Berre den eine sluttar før vi får svar. Den andre fortel korleis det gjekk.',
      'Sjå etter den slutten der du framleis lurer på noko når teksten er ferdig.'],
  },
  q_leseren: {
    by: 'petter', q: 'Hva krever en åpen slutt av leseren?',
    options: ['At leseren tenker selv og fyller inn det som ikke står der', 'At leseren hopper over slutten', 'At leseren leser boka en gang til', 'Ingenting – den forklarer alt'],
    correct: 0,
    explain: 'En åpen slutt gir leseren en jobb: Du må bruke det du vet fra teksten og tenke ut resten selv.',
    why: [null,
      'Slutten er like viktig å lese som resten. Det er der du får jobben med å tenke videre.',
      'Du får ikke flere svar av å lese boka på nytt. Svarene står ikke i teksten – du må finne dem selv.',
      'Det er en lukket slutt som forklarer alt. En åpen slutt lar noe stå ubesvart.'],
  },
  outro: [
    ['ragna', 'Begge sluttane er gode. Dei gjer berre ulike ting med lesaren.'],
    ['ragna', 'Neste gong skal de skrive den siste sida av «Lykta». Tenk på kva slags slutt Hanna fortener.'],
  ],
  choiceText: 'Du skilte åpne og lukkede slutter: En lukket slutt forteller hvordan det gikk, en åpen slutt lar leseren tenke selv.',
  obj: { step_inn: 'Gå inn i det nye biblioteket.', step_ragna: 'Snakk med Ragna ved arbeidsbordet.', step_reaksjon: 'Hør hva Petter og Tiril synes om de to sluttene.' },
};
