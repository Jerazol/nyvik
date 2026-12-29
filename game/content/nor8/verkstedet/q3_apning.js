// Oppdrag 3: Tre måter å begynne på (uke 45). Tre løse begynnelser på «Lykta»: kronologisk, in medias res og
// retrospektiv. Eleven sorterer dem, skriver en åpning til sin egen fortelling, og klassen stemmer over tre
// åpninger. Even og Petter skriver bokmål; Tiril skriver nynorsk.
export default {
  title: 'Tre måter å begynne på',
  even: [
    ['even', 'Se! Tre løse ark i manuskassa. Alle er begynnelser på «Lykta», men de starter helt forskjellig.'],
    ['even', 'Det er som om forfatteren ikke klarte å bestemme seg. Hvilken er hvilken?'],
  ],
  sort: { by: 'forteller', prompt: 'Hvilken type åpning er hver av de tre begynnelsene?', categories: ['Kronologisk', 'In medias res', 'Retrospektiv'],
    // why each opening belongs where it does (the cards themselves are the three openings in TEXT.openings)
    why: ['Denne begynner ved starten og forteller det som skjer, i den rekkefølgen det skjer.',
      'Denne kaster leseren rett inn i noe som allerede er i gang, uten forklaring først.',
      'Denne ser tilbake på noe som har skjedd for lenge siden, fra et senere tidspunkt.'] },
  q_retro: {
    by: 'forteller', q: 'Hva forteller en retrospektiv åpning leseren?',
    options: ['At det som skjer, allerede har skjedd, og at fortellingen ser tilbake', 'At fortellingen begynner midt i en kamp', 'At alt skjer i riktig rekkefølge', 'At fortellingen er sann'], correct: 0,
    explain: 'En retrospektiv åpning begynner etter at noe har skjedd («Mange år etter …») og ser tilbake. Leseren vet ofte at det gikk bra – eller dårlig – og lurer på hvordan.',
    why: [null,
      'Å begynne midt i en hendelse heter in medias res. En retrospektiv åpning ser tilbake.',
      'Når alt fortelles i rekkefølge fra begynnelsen, er åpningen kronologisk.',
      'Både sanne og oppdiktede fortellinger kan se tilbake. Åpningen sier noe om tid, ikke om fortellingen er sann.'],
  },
  evenDone: [['even', 'Nå er det din tur. Skriv en åpning til din egen fortelling. Du velger selv hvilken type.']],
  type: {
    by: 'forteller', prompt: 'Hvilken åpning vil du skrive?',
    options: ['Kronologisk – jeg begynner ved begynnelsen', 'In medias res – jeg begynner midt i handlingen', 'Retrospektiv – jeg begynner med å se tilbake'],
  },
  verksted: {
    prompt: 'Skriv åpningen av din egen fortelling: 2–5 setninger.',
    brief: 'En god åpning gjør leseren nysgjerrig. Velg et sted å starte: ved begynnelsen, midt i handlingen, eller med et blikk tilbake.',
    standard: 'nb', sentences: [2, 6], words: [20, 120],
    ticks: ['Åpningen min er av den typen jeg valgte', 'Åpningen gjør meg nysgjerrig på resten'],
    peers: [
      { by: 'petter', name: 'Petter', stars: { capitals: 'Ryddig, med stor bokstav og punktum.', words: 'Passe lang – jeg orket å lese hele.', sentences: 'Den går rett på sak.' },
        wish: { words: 'Litt kort. Hva skjer så?', sentences: 'Kanskje én setning til, så jeg skjønner hvor vi er?' },
        wishDefault: 'Kan du ha med en replikk? Jeg liker når noen sier noe med en gang.', starDefault: 'Jeg vil vite hva som skjer videre.' },
      { by: 'tiril', name: 'Tiril', stars: { sentences: 'Du får mykje sagt på få setningar.', capitals: 'Det er lett å lese.' },
        wish: { capitals: 'Sjekk stor bokstav etter punktum.', words: 'Kanskje du kan skildre staden litt meir?' },
        wishDefault: 'Kva med eit sanseinntrykk – ei lukt eller ein lyd – i første setning?', starDefault: 'Eg vil lese vidare.' },
    ],
    model: 'Lyset gikk akkurat da jeg åpnet døra til kjelleren. Det var helt mørkt, og et sted der nede dryppet det. Jeg hadde lovet meg selv at jeg aldri skulle gå ned dit igjen.',
  },
  capsNote: ['petter', 'Én ting: sjekk stor bokstav etter punktum.'],
  vote: [
    ['forteller', 'Ragna henger tre åpninger på tavla: Petters, Tirils og din. Klubben stemmer over hvilken som gjør dem mest nysgjerrige.'],
    ['petter', 'Min: «– Løp! skrek Jonas. Og vi løp.» Kort og godt.'],
    ['tiril', 'Mi: «Den sommaren eg fylte tolv, forsvann bestefar ut i tåka.»'],
  ],
  tally: {
    title: 'Hvilken åpning gjør deg mest nysgjerrig?', candidates: ['Petters åpning', 'Tirils åpning', 'Din åpning'],
    ballots: [['Petters – det skjer noe med en gang', 0], ['Din!', 2], ['Tirils – kvar forsvann han?', 1], ['Din, jeg vil vite mer', 2], ['Tirils', 1], ['Petters', 0], ['Din – den er skummel', 2], ['Tirils – tåka!', 1], ['Din', 2]],
  },
  afterVote: [
    ['ragna', 'Tre ulike opningar, og alle fekk røyster. Det finst ingen fasit – men kvar opning lovar lesaren noko.'],
    ['ragna', 'Petter lovar fart. Tiril lovar eit mysterium. Og di opning? Den bestemmer du sjølv. No skal du skrive heile forteljinga.'],
  ],
  choiceText: 'Du kjente igjen kronologisk åpning, in medias res og retrospektiv åpning, og skrev en åpning til din egen fortelling.',
  obj: { step_even: 'Se på de tre begynnelsene sammen med Even ved tavla.' },
};
