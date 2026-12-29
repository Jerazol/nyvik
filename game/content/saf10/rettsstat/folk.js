// Folket i 10. trinn, akt 2 – Rettsstaten. Nyvik i dag, to år etter akt IV.
// Akten skal kunne spilles uten 8. trinn og uten akt 1: alle presenteres på nytt.
// SPRÅKREGEL: Målformen settes på FAMILIEN (se ../../familier.js).
import { FAMILIES, BASE_PEOPLE } from '../../familier.js';
export { FAMILIES };

export const PEOPLE = {
  ...BASE_PEOPLE,
  viken:    { name: 'Anders Viken', family: 'viken', title: 'kontaktlærer' },
  ande:     { name: 'Ánde', family: 'sara', title: 'i klassen din' },
  petter:   { name: 'Petter', family: 'nabo_per', title: 'i klassen din' },
  sander:   { name: 'Sander', family: 'sindre', title: 'i klassen din – skriver i skoleavisa' },
  tiril:    { name: 'Tiril', family: 'smed', title: 'i klassen din' },
  kaja:     { name: 'Kaja', family: 'nabo_kari', title: 'i klassen din' },
  even:     { name: 'Even', family: 'tilflytt', title: 'i klassen din' },
  hallgeir: { name: 'Hallgeir', family: 'vakt', title: 'politibetjent' },
  berg:     { name: 'Nora Berg', family: 'berg', title: 'advokat – forsvareren til Ánde' },
  randi:    { name: 'Randi Aas', family: 'konflikt', title: 'megler i konfliktrådet' },
  jonas:    { name: 'Jonas', family: 'kremmer', title: '15 år – barnebarnet til Elias i butikken' },
  solveig:  { name: 'Solveig Lie', family: 'sigrid', title: 'ordfører' },
  // bare i «tenk om»-visjonen ved lovsteinen
  brand:    { name: 'Brand', family: 'brand', title: 'høvding i gamle Nyvik – vil bestemme alt' },
};

export const IDLE = {
  viken:    ['En rettsstat merkes best når den mangler.', 'Rettssikkerhet gjelder alle – også dem vi ikke liker.'],
  ande:     ['Mamma og bestemor er oppe på Storfjellet med reinen. De kommer ned når de hører hva som har skjedd.', 'Alle ser rart på meg i dag.'],
  petter:   ['Jeg sier bare det alle tenker.', 'Hvem ellers skulle det vært?'],
  sander:   ['Jeg skriver i skoleavisa nå. Ikke anonymt på nettet.', 'En god journalist sjekker før hun eller han skriver. Det lærte jeg på den harde måten.'],
  tiril:    ['Eg trur ikkje det var Ánde. Han er ikkje slik.', 'Kven som helst kan kjøpe ein sprayboks.'],
  kaja:     ['Folk dømmer så fort. Det burde vere ein regel mot det.'],
  even:     ['Da jeg var ny her, trodde alle at det var jeg som hadde gjort alt.'],
  hallgeir: ['Vi etterforskar. Det betyr at vi leitar etter bevis – ikkje etter nokon å skulde på.', 'Politiet skal finne ut kva som skjedde. Det er retten som dømmer.'],
  berg:     ['Alle har rett til en forsvarer. Også den som er skyldig.', 'Mistanke er ikke det samme som bevis.'],
  randi:    ['Her snakker vi sammen – ikke om hverandre.', 'Jeg dømmer ingen. Jeg hjelper folk å finne en løsning selv.'],
  jonas:    ['Jeg trodde ingen ville høre på meg hvis jeg ikke gjorde noe stort.'],
  solveig:  ['Vindkraftverket kan gje kommunen inntekter til skule og eldreomsorg.', 'Som ordførar må eg lytte til alle – også dei som er sinte.'],
  brand:    ['Lov? Jeg er loven.'],
};

const pal = { skinA: 0xf0c8a8, skinB: 0xe0b090, skinC: 0xc8946c };
export const LOOKS = {
  viken:    { width: 1.1, skin: pal.skinB, hair: 0x6a6a6a, beard: 0x6a6a6a, top: 0x6a5a4a, vest: 0x4a3a2a, bottom: 0x3a3a42, boots: 0x2a1a10 },
  ande:     { scale: 0.99, skin: pal.skinB, hair: 0x2a1c12, top: 0x2a4a3a, hood: 0x2a4a3a, bottom: 0x2a2a30, boots: 0x4a3a2a },
  petter:   { scale: 1.0, skin: pal.skinB, hair: 0x9a7a50, top: 0x5a6a4a, hood: 0x5a6a4a, bottom: 0x3a3a42, boots: 0x2a2a2a, glasses: true },
  sander:   { scale: 1.0, skin: 0xd8a07a, hair: 0x1a1410, top: 0x2a2a30, bottom: 0x3a4a6a, boots: 0xf0f0f0 },
  tiril:    { scale: 0.97, skin: pal.skinA, hair: 0xb8601a, hairStyle: 'braids', top: 0x3a6a8a, hood: 0x3a6a8a, bottom: 0x2a3a5a, boots: 0x2a2a2a },
  kaja:     { scale: 0.97, skin: pal.skinA, hair: 0xd8b060, hairStyle: 'long', top: 0x8a4a5a, bottom: 0x3a4a6a, boots: 0xf0f0f0 },
  even:     { scale: 0.98, skin: 0x8a5a3a, hair: 0x14100c, top: 0xc8a030, bottom: 0x2a2a30, boots: 0xf0f0f0 },
  hallgeir: { width: 1.15, skin: pal.skinB, hair: 0x3a2a20, top: 0x1a2a4a, vest: 0xd8e040, bottom: 0x1a2a4a, boots: 0x111111, cap: 0x1a2a4a },
  berg:     { skin: pal.skinC, hair: 0x1a1410, hairStyle: 'long', top: 0x111114, dress: 0x111114, boots: 0x111111 },
  randi:    { skin: pal.skinA, hair: 0xd0d0d0, hairStyle: 'bun', top: 0x5a7a6a, bottom: 0x3a3a42, boots: 0x2a2a2a, glasses: true, scarf: 0xc8a040 },
  jonas:    { scale: 0.97, skin: 0xe0b08a, hair: 0x8a6a4a, top: 0x3a3a3a, hood: 0x3a3a3a, bottom: 0x2a3a5a, boots: 0x2a2a2a },
  solveig:  { skin: pal.skinA, hair: 0x5a3a20, hairStyle: 'bun', top: 0x2a5a4a, dress: 0x2a5a4a, boots: 0x1a1a1a },
  brand:    { width: 1.3, scale: 1.08, skin: 0xd0a080, hair: 0x111111, beard: 0x111111, top: 0x1a1a1e, vest: 0x2a2026, belt: 0x6a5a3a, bottom: 0x1a1a1e },
};

// Startplasser (null = skjult til et oppdrag trenger personen; { sit, face } = sitter der, vendt mot face)
export const HOMES = {
  viken: [10.5, -26.2], ande: [-5.6, -10.6], petter: [-4.4, -12.4], sander: [9.0, 19.0], tiril: [-3.2, 3.0],
  kaja: [-9.35, 9.4, { sit: 0.48, face: [-8.6, 9.4] }], even: [6.2, -24.8], hallgeir: [-18.2, -0.8], solveig: [-8.4, -12.6],
  berg: null, randi: null, jonas: null, brand: null,
};
