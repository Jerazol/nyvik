// Oppdrag 4: Jordskjelvet – jordas indre (uke 37). Et lite, ufarlig jordskjelv rister Nyvik.
// Ved brygga leser du tre seismogrammer sammen med Kristian og finner episenteret med tre sirkler
// (ui/nat/seismo.js, runSeismo). Så: hvordan vet vi hvordan jorda ser ut inni? Bygg lagene og send
// bølger gjennom (runLag): S-bølgene kommer ikke gjennom den flytende ytterkjernen.
// Stedene på kartet (Fjordneset) og skjelvet er oppdiktet.
// Replikker er [hvem, tekst]. Ingvild, Tiril og Kaja skriv nynorsk; Kristian, Even og fortelleren skriver bokmål.
export default {
  title: 'Jordskjelvet',
  quake: [
    ['forteller', 'Plutselig rister bakken under deg. Et glass klirrer på kafeen, og en måke letter fra taket. Etter noen sekunder er det over.'],
    ['even', 'Var det … et jordskjelv? I Norge?'],
    ['tiril', 'Det kjendest som ein lastebil som køyrde forbi.'],
    ['ingvild', 'Det var eit lite jordskjelv. Slike kjem nokre gonger i Noreg, og dei er nesten alltid ufarlege. Kristian er ved brygga – han har sikkert sett det på seismometera sine.'],
  ],
  kristian1: [
    ['kristian', 'Der er dere! Alle tre seismometrene mine registrerte skjelvet: ett på Storfjellet, ett her ved brygga og ett ute på Fjordneset.'],
    ['kristian', 'Et skjelv sender ut to slags bølger. P-bølgene er raskest og kommer først. S-bølgene er langsommere og rister mer.'],
    ['kristian', 'Jo lenger unna skjelvet er, desto lengre tid går det mellom P og S. En tommelfingerregel: hvert sekund betyr omtrent 8 kilometer.'],
  ],
  seismo: {
    by: 'kristian',
    prompt: 'Les seismogrammet for hver stasjon.',
    stations: [
      { name: 'Storfjellet', x: 17.4, y: 40.8 },
      { name: 'Brygga i Nyvik', x: 76.9, y: 99.4 },
      { name: 'Fjordneset', x: 146.2, y: 16.0 },
    ],
    epi: { x: 70, y: 60 },
    land: [
      [[0, 0], [48, 0], [44, 22], [34, 46], [38, 62], [20, 80], [0, 86]],
      [[92, 0], [186, 0], [186, 125], [50, 125], [58, 104], [70, 98], [86, 96], [96, 84], [104, 62], [112, 40], [100, 18]],
    ],
    labels: {
      station: 'Stasjon', pFound: 'Riktig – der kommer P-bølgen. Finn S-bølgen også.',
      result: '{name}: S – P = {dt} s. Avstand: {dt} × 8 ≈ {km} km. En sirkel med den radiusen er tegnet på kartet.',
      next: 'Neste stasjon ▸', toMap: 'Til kartet ▸', epi: 'Episenter',
    },
    tips: {
      p: 'Klikk på seismogrammet der P-bølgen begynner – de første små utslagene.',
      s: 'Klikk der S-bølgen begynner – der de store utslagene starter.',
      early: 'For tidlig. Der er det bare vanlig støy. Se etter der utslagene blir tydelig større.',
      late: 'For sent. Bølgen har begynt før det. Se etter det aller første utslaget.',
    },
    map: 'Skjelvet må ligge på alle tre sirklene. Klikk på kartet der de møtes.',
    miss: 'Ikke helt. Episenteret ligger der alle tre sirklene krysser hverandre.',
    found: 'Der! Episenteret ligger ute i fjorden, rundt 40 km fra Nyvik. Ingen bor der, så ingen ble skadet.',
  },
  q_episenter: {
    by: 'kristian', q: 'Hva er et episenter?',
    options: ['Punktet på jordoverflata rett over der skjelvet startet', 'Det dypeste punktet i jorda', 'Stedet der seismometeret står', 'Midten av en vulkan'],
    correct: 0,
    explain: 'Skjelvet starter i et punkt nede i jorda. Episenteret er punktet rett over, på overflata.',
    why: [null,
      'Episenteret har ikke noe med jordas dypeste punkt å gjøre. Det er knyttet til ett bestemt skjelv.',
      'Seismometeret står der det står, ofte langt unna skjelvet. Det var jo derfor dere trengte tre sirkler for å finne stedet.',
      'Mange jordskjelv skjer langt fra vulkaner, som det dere nettopp kjente ute i fjorden.'],
  },
  tiril1: [
    ['tiril', 'Men Kristian – ingen har nokon gong vore nede i jorda. Korleis kan de då vite korleis ho ser ut inni?'],
    ['kristian', 'Det beste spørsmålet i dag! Det dypeste hullet som noen har boret, er rundt 12 kilometer. Til midten av jorda er det rundt 6370.'],
    ['kristian', 'Men skjelvbølger går tvers gjennom hele jorda. Seismometre over hele verden lytter. Bølgene bøyes og stoppes av lagene de møter – og avslører dem.'],
  ],
  lag: {
    by: 'kristian',
    prompt: 'Bygg jorda utenfra og inn: trykk på lagene i riktig rekkefølge.',
    layers: [
      { name: 'Jordskorpe', depth: '0–70 km', note: 'Skorpa er tynn som skallet på et egg: 5–10 km under havet, 30–70 km under kontinentene.' },
      { name: 'Mantel', depth: 'ned til ca. 2900 km', note: 'Mantelen er fast stein – men så varm at den kan flyte svært sakte over millioner av år.' },
      { name: 'Ytterkjerne', depth: 'ca. 2900–5150 km', note: 'Ytterkjernen er flytende jern og nikkel. Strømningene der lager jordas magnetfelt.' },
      { name: 'Innerkjerne', depth: 'ca. 5150–6370 km', note: 'Innerkjernen er svært varm, men likevel fast – trykket er så enormt at jernet ikke kan smelte.' },
    ],
    wrong: 'Ikke det laget ennå. Begynn ytterst, og gå innover.',
    wave: {
      prompt: 'Nå skal vi sende et jordskjelv gjennom jorda og se hva seismometrene på den andre siden får.',
      button: '✸ Send skjelvbølger',
      pLabel: 'P-bølger', sLabel: 'S-bølger',
      shadow: 'Ingen S-bølger her',
      done: 'P-bølgene kommer gjennom kjernen. S-bølgene stopper ved ytterkjernen – de kan ikke gå gjennom væske. Derfor vet vi at ytterkjernen er flytende.',
    },
  },
  q_ytterkjerne: {
    by: 'kristian', q: 'Hvordan vet vi at ytterkjernen er flytende?',
    options: [
      'S-bølger kan ikke gå gjennom væske – og de kommer ikke gjennom ytterkjernen',
      'Noen har boret ned dit og målt',
      'Vulkaner sender opp flytende jern fra kjernen',
      'P-bølger stopper i ytterkjernen',
    ],
    correct: 0,
    explain: 'På den andre siden av jorda er det en stor sone der seismometrene ikke får S-bølger. Det kan bare forklares med et flytende lag.',
    why: [null,
      'Det dypeste borehullet er bare rundt 12 kilometer. Ytterkjernen begynner nesten 2900 kilometer ned.',
      'Lava fra vulkaner er smeltet stein fra mantelen eller skorpa, ikke jern fra kjernen.',
      'P-bølgene kommer faktisk gjennom kjernen, så de stopper ikke der. Det er den andre bølgetypen som stopper.'],
  },
  q_innerkjerne: {
    by: 'kristian', q: 'Innerkjernen er det varmeste stedet i jorda. Hvorfor er den likevel fast?',
    options: ['Fordi trykket er så enormt at jernet ikke kan smelte', 'Fordi den er laget av is', 'Fordi den er kald inni', 'Fordi den snurrer så fort'],
    correct: 0,
    explain: 'Høyt trykk gjør at et stoff smelter først ved en høyere temperatur. I innerkjernen vinner trykket.',
    why: [null,
      'Innerkjernen er laget av jern og nikkel. Is ville smeltet med en gang ved de temperaturene.',
      'Spørsmålet sier at innerkjernen er det varmeste stedet i jorda, så den kan ikke være kald inni.',
      'Hvor fort noe snurrer, avgjør ikke om det er fast eller flytende. Tenk på hva som presser på kjernen fra alle kanter.'],
  },
  outro: [
    ['kristian', 'Tenk på det: Ingen har sett kjernen. Men vi vet hvor stor den er, og at den ytre delen er flytende. Det er naturvitenskap – å slutte seg til det vi ikke kan se.'],
    ['kaja', 'Eg har skrive ned alle tala. Dei skal på ein plakat i utstillinga.'],
  ],
  waitKristian: ['ingvild', 'Kristian står ved seismometeret nede ved brygga.'],
  choiceText: 'Etter jordskjelvet leste du tre seismogrammer, fant episenteret med tre sirkler og så at S-bølgene stopper ved den flytende ytterkjernen.',
  obj: {
    step_kristian: 'Gå til Kristian ved seismometeret ved brygga.',
    step_lag: 'Snakk med Tiril og Kristian om jordas indre.',
  },
};
