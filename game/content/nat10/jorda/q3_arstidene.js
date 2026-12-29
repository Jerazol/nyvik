// Oppdrag 3: Årstidene (uke 36). Even tror at det er sommer fordi jorda er nærmest sola da.
// På naturfagrommet: globus og lampe (ui/nat/jorda_arstid.js) – juni og desember i Nyvik, uten
// helning, og Tromsø i desember. To spørsmål. Så hjem til oldemor Gudrun: forklar det med egne ord
// (fritekst med begrepssjekk).
// Replikker er [hvem, tekst]. Ingvild, Tiril og Kaja skriv nynorsk; Gudrun, Even og fortelleren skriver bokmål.
export default {
  title: 'Årstidene',
  call: [
    ['even', 'Oldemoren din spurte meg i butikken hvorfor det er kaldt om vinteren. Jeg sa at jorda er lenger unna sola da.'],
    ['even', 'Hun så litt rart på meg og sa: «Spør læreren din.» Så nå spør jeg. Ingvild venter på naturfagrommet.'],
  ],
  enterFade: 'Dere går inn på naturfagrommet …',
  labIntro: [
    ['forteller', 'På lærerbenken står en lampe uten skjerm og en globus på en skrå stang. Gardinene er trukket for.'],
    ['ingvild', 'Velkomne! Lampa er sola, og globusen er jorda. Legg merke til at aksen hellar – og at han peikar same veg heile året.'],
  ],
  benchWaiting: ['ingvild', 'Kom fram til benken med globusen.'],
  arstid: {
    by: 'ingvild',
    prompt: 'Flytt globusen rundt lampa og samanlikn. Kryss av alle fire måla nedanfor.',
    months: { jun: 'Juni', sep: 'September', des: 'Desember', mar: 'Mars' },
    tilt: ['Aksen hellar 23,4°', 'Inga helling'],
    places: [['Nyvik (63° N)', 63], ['Tromsø (70° N)', 69.65]],
    labels: { setting: 'Innstilling', dist: 'Avstand til sola', noon: 'Solhøgd kl. 12', day: 'Daglengd', below: 'under horisonten', midnight: 'midnattssol', polar: 'mørketid', noTilt: 'inga helling' },
    goals: [
      { id: 'juni', text: 'Juni i Nyvik' },
      { id: 'des', text: 'Desember i Nyvik' },
      { id: 'flat', text: 'Prøv utan helling' },
      { id: 'nord', text: 'Desember i Tromsø' },
    ],
    allDone: 'Alle fire måla er gjort. Sjå på tabellen.',
    conclude: {
      prompt: 'Sjå på avstanden til sola i tabellen. Når er jorda nærast sola?',
      options: ['I juni – midt på sommaren vår', 'Avstanden er lik heile året', 'I desember – midt på vinteren vår'],
      correct: 2,
      wrong: 'Sjå på kolonna «Avstand til sola». Kva månad har det minste talet?',
      right: 'Rett! Jorda er nærast sola i desember og januar – når vi har vinter. Avstanden kan altså ikkje vere grunnen til årstidene.',
    },
  },
  afterModel: [
    ['ingvild', 'Utan helling vart det same solhøgd og tolv timar dag heile året. Altså ingen årstider. Det er hellinga som gjer det.'],
    ['ingvild', 'Når vår halvdel av jorda hellar mot sola, står sola høgt. Strålane treffer meir rett på, og dagane er lange: sommar.'],
  ],
  q_sommar: {
    by: 'ingvild', q: 'Kvifor har vi sommar?',
    options: [
      'Jordaksen hellar, så vår halvdel av jorda hellar mot sola: sola står høgare og dagane blir lengre',
      'Jorda er nærast sola om sommaren',
      'Sola lyser sterkare om sommaren',
      'Det er færre skyer om sommaren',
    ],
    correct: 0,
    explain: 'Når sola står høgt, fordeler same mengd sollys seg på eit mindre område, og lange dagar gir meir tid til oppvarming.',
    why: [null,
      'Tabellen viste at jorda er nærast sola i januar, når vi har vinter. Avstanden kan ikkje forklare sommaren.',
      'Sola lyser omtrent like sterkt heile året. Det som endrar seg, er kor høgt ho står på himmelen her.',
      'Det kan vere mykje skyer om sommaren òg. Skyer forklarer ikkje kvifor dagane blir lengre.'],
  },
  q_morketid: {
    by: 'ingvild', q: 'Kvifor er det mørketid lenger nord, men ikkje i Nyvik?',
    options: [
      'Nord for polarsirkelen kjem ikkje sola over horisonten midt på vinteren. Nyvik ligg sør for polarsirkelen',
      'Det er meir skyer lenger nord',
      'Nyvik ligg nærare sola enn Tromsø',
      'Jordaksen hellar mindre i nord',
    ],
    correct: 0,
    explain: 'Polarsirkelen ligg på om lag 66,6° nord. Nord for han går sola ikkje opp midt på vinteren – og ho går ikkje ned midt på sommaren.',
    why: [null,
      'Skyer kan gjere det grått, men sola er der likevel bak dei. I mørketida kjem ho ikkje over horisonten i det heile.',
      'Forskjellen i avstand til sola mellom Nyvik og Tromsø er bitteliten. Det er breiddegraden som avgjer.',
      'Jordaksen er ein rett linje gjennom heile jorda, så hellinga er den same overalt.'],
  },
  homework: [
    ['ingvild', 'Lekse til i morgon: forklar årstidene til nokon heime. Med eigne ord.'],
    ['even', 'Jeg skulle forklare det til oldemoren din … men du gjør det sikkert bedre.'],
  ],
  exitFade: 'Timen er slutt. Oldemor Gudrun sitter på benken sin ved fontenen.',
  gudrun1: [
    ['gudrun', 'Der er du! Even sa at du skulle forklare meg noe om sola.'],
    ['gudrun', 'Jeg har alltid trodd at det er sommer fordi vi er nærmere sola da. Er ikke det riktig?'],
  ],
  skriv: {
    by: 'gudrun',
    prompt: 'Forklar oldemor Gudrun hvorfor vi har sommer og vinter. (2–3 setninger)',
    min: 40, key: 'Årstidene – forklart til oldemor Gudrun', need: 2,
    concepts: [
      { label: 'jordaksen og at den heller', stems: ['akse', 'aksen', 'jordakse', 'hell', 'skrå', 'tilt'] },
      { label: 'hvor høyt sola står', stems: ['høy', 'høg', 'solhøyde', 'solhøgd', 'lav', 'låg'] },
      { label: 'hvor lange dagene er', stems: ['daglengde', 'daglengd', 'lange dag', 'lengre dag', 'lyse', 'timer'] },
      { label: 'at avstanden ikke er grunnen', stems: ['avstand', 'nærmest', 'nærast', 'nærmere', 'nærare', 'januar'] },
    ],
    hint: 'Nå begynner jeg å skjønne det. Kan du si litt om {missing} også? Du kan endre teksten din.',
    praise: 'Det var godt forklart – du brukte {n} fagord. Nå skjønner til og med jeg det!',
    thanks: 'Takk, vennen min. Jeg skal tenke på det neste gang sola står lavt.',
  },
  gudrun2: [
    ['gudrun', 'Og jeg som har trodd på det andre i over åtti år! Det er aldri for sent å lære noe nytt.'],
  ],
  choiceText: 'Med globus og lampe fant du ut at sommeren kommer av at jordaksen heller – ikke av avstanden til sola – og forklarte det til oldemor Gudrun.',
  obj: {
    step_skole: 'Gå til naturfagrommet på skolen.',
    step_globus: 'Gå fram til benken med globusen.',
    step_gudrun: 'Gå til oldemor Gudrun ved fontenen og forklar årstidene.',
    step_ute: 'Gå inn på naturfagrommet igjen (døra på skolen).',
  },
};
