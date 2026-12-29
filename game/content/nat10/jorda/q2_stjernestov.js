// Oppdrag 2: Stjernestøv – stjerner, grunnstoffer og planeter (uke 35). Fortsatt på Storfjellet:
// Kaja har funnet Ringtåken i teleskopet. Kristian lar deg bygge en stjerne fra en gassky, se den eldes
// og eksplodere som supernova, og samle støvet til en ny jord (ui/nat/jorda_stov.js). Så: hvor ble
// grunnstoffene i kroppen din laget? Ingvild spør hvorfor jorda er en spesiell planet.
// Replikker er [hvem, tekst]. Ingvild, Tiril og Kaja skriv nynorsk; Kristian, Even og fortelleren skriver bokmål.
export default {
  title: 'Stjernestøv',
  kaja1: [
    ['kaja', 'Sjå her! Den vesle grå ringen – han heiter Ringtåken. Eg fann han i stjernebiletet Lyra, rett ved den lyse stjerna Vega.'],
    ['kristian', 'Godt funnet! Ringtåken er det som er igjen av en stjerne omtrent som sola. Da den ble gammel, blåste den gassen sin ut i rommet.'],
    ['kaja', 'Så sola vår endar også slik?'],
    ['kristian', 'Om rundt fem milliarder år, ja. Store stjerner ender mye mer voldsomt – i en supernova. Og det er der jernet i blodet ditt kommer fra.'],
    ['tiril', 'Jern i blodet frå ei stjerne? No tullar du.'],
    ['kristian', 'Nei! Vi er laget av stjernestøv. La oss bygge en stjerne, så skal du se.'],
  ],
  stov: {
    by: 'kristian',
    steps: [
      { prompt: 'Her er en kald sky av gass og støv – mest hydrogen. Tyngdekraften trekker den sammen. Trykk for å la tyngdekraften virke.', button: '🌀 Tyngdekraft', done: 'Skyen er trukket sammen. Jo tettere den blir, desto varmere blir den i midten.' },
      { prompt: 'Midt i skyen er det nå svært varmt og tett. Snart smelter hydrogenkjerner sammen til helium. Tenn stjernen!', button: '✨ Tenn', done: 'Fusjon! Hydrogen blir til helium, og det frigjør enorme mengder energi. En stjerne er født.' },
      { prompt: 'Dette er en stor stjerne, mange ganger tyngre enn sola. Etter hvert lager den tyngre og tyngre grunnstoffer i lag innover. La tida gå.', button: '⏳ La tida gå', done: 'Helt inne i kjernen er det nå jern. Jern gir ikke energi når det smelter sammen – stjernen har gått tom.' },
      { prompt: 'Kjernen faller sammen på et brøkdels sekund. Hva skjer da?', button: '💥 Supernova', done: 'En supernova! Grunnstoffene fra stjernen blir spredt ut i rommet – og nye grunnstoffer lages i eksplosjonen.' },
      { prompt: 'Støvet blander seg med en ny sky. En ny sol tennes, og rundt den går en skive av gass og støv. Klumper kolliderer og vokser. Trykk for å la klumpene samle seg.', button: '🪨 Kollisjon', done: 'Planetene er ferdige. Den tredje fra sola er laget av stein og jern fra stjerner som døde lenge før: jorda.' },
    ],
    elements: ['Helium', 'Karbon og oksygen', 'Jern i kjernen'],
    earth: 'Jorda',
    final: 'For 4,6 milliarder år siden ble sola og jorda til – av stjernestøv.',
  },
  cards: [
    ['kristian', 'Nå skal du få tre kort å ta med til utstillingen: karbon, oksygen og jern. Alle tre finnes i kroppen din – og alle tre ble laget i stjerner.'],
  ],
  cardToast: '🃏 Grunnstoffkort: karbon (C), oksygen (O) og jern (Fe)',
  sort_grunnstoff: {
    by: 'kristian',
    prompt: 'Hvor ble grunnstoffene i kroppen din laget?',
    categories: ['I Big Bang', 'I stjerner'],
    items: [
      ['Hydrogen (i vannet i kroppen)', 0, 'Hydrogen er det letteste grunnstoffet, og nesten alt hydrogenet ble laget i universets aller første minutter.'],
      ['Karbon (i alle cellene)', 1, 'Karbon lages når heliumkjerner smelter sammen inne i stjerner. Det tidlige universet ble for raskt kaldt til å lage mye av det.'],
      ['Oksygen (i vannet og i lufta du puster inn)', 1, 'Oksygen er tyngre enn hydrogen og helium. Det ble laget ved fusjon dypt inne i stjerner.'],
      ['Jern (i blodet)', 1, 'Jern er et tungt grunnstoff. Det lages i kjernen av store stjerner rett før de eksploderer.'],
      ['Kalsium (i skjelettet)', 1, 'Kalsium er mye tyngre enn hydrogen og helium, og slike grunnstoffer ble laget i stjerner.'],
    ],
    hint: 'Bare de letteste grunnstoffene ble laget i Big Bang. Alt som er tyngre, er laget i stjerner.',
    explain: 'Nesten alt hydrogenet ble laget i Big Bang. Karbon, oksygen, kalsium og jern er laget i stjerner – og spredt ut da stjernene døde, mye av det i supernovaer.',
  },
  q_jern: {
    by: 'kristian', q: 'Hvor ble jernet i blodet ditt laget?',
    options: ['Inne i stjerner som til slutt eksploderte som supernovaer', 'I Big Bang', 'Inne i jordas kjerne', 'I maten du spiser'],
    correct: 0,
    explain: 'Maten gir deg jernet – men den har det fra jorda, og jorda har det fra stjerner som eksploderte før sola og jorda fantes.',
    why: [null,
      'Big Bang laget nesten bare de letteste grunnstoffene, hydrogen og helium. Jern er mye tyngre.',
      'Det er mye jern i jordas kjerne, men det ble ikke laget der. Jorda ble bygd av støv som allerede inneholdt jern.',
      'Maten gir deg jernet, men den lager det ikke. Tenk på hvor jernet i jorda og maten opprinnelig kom fra.'],
  },
  ingvild1: [
    ['ingvild', 'Fleire planetar vart laga av det same støvet. Men berre på éin av dei veit vi at det finst liv.'],
  ],
  q_spesiell: {
    by: 'ingvild', q: 'Kvifor er jorda ein spesiell planet?',
    options: [
      'Ho har passe avstand til sola, så vatnet kan vere flytande, og ho har ein atmosfære og eit magnetfelt som vernar livet',
      'Ho er den største planeten i solsystemet',
      'Ho er den einaste planeten med ein måne',
      'Ho er den planeten som er nærast sola',
    ],
    correct: 0,
    explain: 'Flytande vatn, ein atmosfære og eit magnetfelt som skjermar mot stråling frå sola – det er ein sjeldan kombinasjon.',
    why: [null,
      'Jupiter er mykje større enn jorda. Storleiken åleine gjer ikkje ein planet god for liv.',
      'Mars har to månar, og Jupiter og Saturn har mange. Jorda er ikkje åleine om å ha måne.',
      'Merkur er nærast sola, og der er det altfor varmt på dagen til at vatn kan vere flytande.'],
  },
  outro: [
    ['ingvild', 'Neste gong de ser opp på stjernene, kan de tenkje på at de er laga av det same.'],
    ['even', 'Jeg kommer aldri til å se på en blodprøve på samme måte igjen.'],
    ['ingvild', 'No er det på tide med bussen. God natt, Kristian – og takk!'],
  ],
  homeFade: 'Bussen kjører ned fra fjellet. Neste morgen er det lyst igjen over Nyvik.',
  waiting: ['kristian', 'Kaja har funnet noe i teleskopet. Gå bort til henne.'],
  choiceText: 'Du samlet en gassky til en stjerne, så den eksplodere som en supernova og samlet støvet til jorda – jernet i blodet ditt er laget i stjerner.',
  obj: {
    step_kaja: 'Gå til Kaja ved teleskopet.',
  },
};
