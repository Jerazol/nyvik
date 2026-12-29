// Oppdrag 3: Person, sted og problem (uke 42). Gjennom lovsteinen inn i fortellingen: Nyvik rundt 1920,
// en stormkveld ved naustet. Finn stedet, problemet og personen, og snakk med Hanna.
// Tiril skriver nynorsk; du, Petter, Hanna og fortelleren skriver bokmål.
export default {
  title: 'Person, sted og problem',
  goOut: [['forteller', 'Gå opp trappa og ut. Tiril og Petter venter ved lovsteinen på torget.']],
  stone: [
    ['tiril', 'Legg handa på steinen og tenk på historia. Hanna, odden, stormen.'],
    ['petter', 'Hvis dette virker, skal jeg lese en hel bok uten bilder.'],
  ],
  portal: ['Steinen blir kald under hånda. Vinden tar tak i deg, og det smaker salt …', 'rundt 1920', 'Nyvik, i fortellingen «Lykta»'],
  arrive: [
    ['forteller', 'Du står ved fjorden i Nyvik. Det er kveld, det regner, og vinden river i alt som er løst. Byen ser ut som på gamle bilder.'],
    ['forteller', 'Du er inne i fortellingen. Finn de tre tingene nesten alle fortellinger trenger: et sted, et problem og en hovedperson.'],
  ],
  naust: [
    ['forteller', 'Et gammelt naust med torvtak og tjærebredde vegger. Døra står på gløtt og slår i vinden. Bak det: fiskehjeller og en båt som ligger opp-ned.'],
    ['forteller', 'Dette er stedet: Nyvik rundt 1920, ved naustet på odden, en stormkveld i oktober.'],
  ],
  fjorden: [
    ['forteller', 'Bølgene er hvite på toppen og slår mot skjærene ved odden. Langt ute ser du et lite lys som kommer og går.'],
    ['forteller', 'Det er en båt. Den er på vei inn, men den kan ikke se skjærene i mørket. Dette er problemet.'],
  ],
  needPerson: [['forteller', 'Du har funnet stedet og problemet. Hvem er det som står ved lyktestolpen på odden?']],
  hanna: [
    ['hanna', 'Hvem er du? Du har rare klær. Er du fra byen?'],
    ['hanna', 'Jeg heter Hanna. Far er ute med «Svanen». Han sa han skulde være hjemme før mørket.'],
    ['hanna', 'Nu er det mørkt. Og skjærene ved odden … han ser dem ikke uten lys.'],
    ['hanna', 'Jeg maa holde lykten oppe. Jeg maa!'],
  ],
  q_hovedperson: {
    by: 'tiril', q: 'Kven er hovudpersonen i «Lykta»?',
    options: ['Hanna, jenta med lykta', 'Faren hennar, som er ute i båten', 'Gamle Mons', 'Den som skreiv manuset'],
    correct: 0,
    explain: 'Hovudpersonen er den forteljinga følgjer, og den vi kjenner med. Faren er viktig, men vi ser alt gjennom Hanna.',
    why: [null,
      'Faren er viktig for handlinga, men han er ute i båten. Forteljinga følgjer ikkje han.',
      'Mons er ein biperson. Han seier noko viktig, men forteljinga handlar ikkje om han.',
      'Den som skriv, er forfattaren. Forfattaren er ikkje ein person inne i forteljinga.'],
  },
  q_problem: {
    by: 'petter', q: 'Hva er problemet i fortellingen?',
    options: ['Faren er ute i stormen og kan ikke se skjærene i mørket', 'Hanna har mistet lykta', 'Naustet har blitt ødelagt', 'Hanna vil ikke gå hjem fordi hun er sint'],
    correct: 0,
    explain: 'Problemet skaper spenningen: Klarer Hanna å vise faren veien, eller går det galt?',
    why: [null,
      'Hanna har lykta med seg, og den bruker hun til å vise faren veien.',
      'Naustet står der Hanna venter. Det er ikke det som skaper spenningen.',
      'Hanna blir stående ved naustet fordi hun venter på faren, ikke fordi hun er sint.'],
  },
  back: 'Lyset fra lykta blir sterkere og sterkere – og så står du på torget igjen, med hånda på lovsteinen.',
  backLines: [
    ['tiril', 'Du var borte i to sekund. Men du ser våt ut.'],
    ['petter', 'Ok. Jeg skal lese en bok uten bilder. Kanskje.'],
    ['tiril', 'Ragna har ein gjest nede i kjellaren. Ho sa det var viktig.'],
  ],
  choiceText: 'Inne i fortellingen fant du person (Hanna), sted (naustet på odden i Nyvik rundt 1920) og problem (faren er ute i stormen og ser ikke skjærene).',
  obj: { step_ut: 'Gå ut av kjelleren til lovsteinen.', step_stein: 'Legg hånda på lovsteinen.', step_finn: 'Finn stedet og problemet i fortellingen ({n} av 2).', step_hanna: 'Snakk med piken ved lyktestolpen.' },
};
