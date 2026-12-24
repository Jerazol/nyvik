// Folket i norsk 8. trinn, akt 4 – Den siste siden. Nyvik i dag, desember i 8. klasse. Biblioteket er pusset opp
// og skal åpne igjen før jul. Akten skal kunne spilles alene: alle presenteres på nytt. Hanna er piken i manuset
// «Lykta» (rundt 1920) og finnes bare i fortellingsverdenen bak lovsteinen.
// SPRÅKREGEL: Målformen settes på FAMILIEN (se ../../familier.js). Ragna, Tiril og Kaja skriver nynorsk; du,
// Gudrun, Guro, Petter, Even, Sander, Hanna og fortelleren skriver bokmål.
import { FAMILIES, BASE_PEOPLE } from '../../familier.js';
export { FAMILIES };

export const PEOPLE = {
  ...BASE_PEOPLE,
  ragna:  { name: 'Ragna Lunde', family: 'lunde', title: 'bibliotekar ved Nyvik bibliotek' },
  gudrun: { name: 'Oldemor Gudrun', family: 'heim', title: 'født 1938' },
  guro:   { name: 'Guro', family: 'heim', title: 'storesøsteren din – i praksis i Nyvik Tidende' },
  tiril:  { name: 'Tiril', family: 'smed', title: 'i skriveklubben – skriv noveller' },
  petter: { name: 'Petter', family: 'nabo_per', title: 'i skriveklubben – leser helst tegneserier' },
  kaja:   { name: 'Kaja', family: 'nabo_kari', title: 'i skriveklubben' },
  even:   { name: 'Even', family: 'tilflytt', title: 'i klassen din' },
  sander: { name: 'Sander', family: 'sindre', title: 'i klassen din' },
  hanna:  { name: 'Hanna', family: 'heim', title: 'piken med lykta, rundt 1920' },
};

export const IDLE = {
  ragna:  ['Nye hyller, nytt golv – og dei same gode bøkene.', 'Eg har ikkje sove skikkeleg på ei veke. Det er så mykje å gjere før opninga.'],
  gudrun: ['Bestemor skrev hver eneste kveld. Jeg trodde det var brev.', 'Jeg var tolv år da hun døde. Hun luktet alltid blekk og kaffe.'],
  guro:   ['Et godt lysbilde har få ord. Resten sier du selv.', 'I avisa sier vi: Bildet skal fortelle noe teksten ikke sier.'],
  tiril:  ['Eg likar sluttar som lèt meg lure lenge etterpå.', 'Kven trur du stod i båten?'],
  petter: ['Jeg vil vite hvordan det går. Er det for mye å be om?', 'En åpen slutt er som en kamp uten resultat.'],
  kaja:   ['Eg har skrive om opninga mi fire gonger no. Den femte blir best.', 'Eg les alltid slutten først. Ikkje sei det til nokon.'],
  even:   ['Bokpraten min handler om en tegneserieroman. Teller det?', 'Det lukter ny maling her inne fortsatt.'],
  sander: ['Kan vi ikke bare vise filmen av boka?', 'Jeg har laget lysbildet. Det har bare fire ord.'],
  hanna:  ['Far kommer snart. Han lovet det.', 'Jeg slipper ikke lykten.'],
};

const pal = { skinA: 0xf0c8a8, skinB: 0xe0b090, skinD: 0x8a5a3a };
export const LOOKS = {
  ragna:  { skin: pal.skinA, hair: 0xb8a070, hairStyle: 'bun', top: 0x3a6a5a, vest: 0xc8a060, bottom: 0x3a3a42, boots: 0x3a2818, glasses: true },
  gudrun: { scale: 0.86, skin: pal.skinA, hair: 0xe8e8e8, hairStyle: 'bun', top: 0x7a5a7a, dress: 0x4a4a5a, boots: 0x2a2a2a, glasses: true },
  guro:   { skin: pal.skinA, hair: 0x8a5a30, hairStyle: 'ponytail', top: 0x2a4a6a, bottom: 0x2a2a30, boots: 0x3a2a1a, glasses: true },
  tiril:  { scale: 0.93, skin: pal.skinA, hair: 0xb8601a, hairStyle: 'long', top: 0x8a2a3a, hood: 0x8a2a3a, bottom: 0x2a3a5a, boots: 0x2a2a2a },
  petter: { scale: 0.95, skin: pal.skinB, hair: 0x9a7a50, top: 0x5a6a4a, hood: 0x5a6a4a, bottom: 0x3a3a42, boots: 0x2a2a2a, glasses: true },
  kaja:   { scale: 0.92, skin: pal.skinA, hair: 0xd8b060, hairStyle: 'long', top: 0x8a4a5a, bottom: 0x3a4a6a, boots: 0x2a3a2a },
  even:   { scale: 0.93, skin: pal.skinD, hair: 0x14100c, top: 0xc8a030, bottom: 0x2a2a30, boots: 0x2a3a2a },
  sander: { scale: 0.94, skin: 0xd8a07a, hair: 0x1a1410, top: 0x2a2a30, bottom: 0x3a4a6a, boots: 0xf0f0f0 },
  hanna:  { scale: 0.82, skin: pal.skinA, hair: 0x7a5030, hairStyle: 'braids', top: 0x5a4a5a, dress: 0x4a3a3a, apron: 0x9a9080, scarf: 0x6a5a4a, boots: 0x2a1a10 },
};

// Startplasser (null = skjult til et oppdrag trenger personen). Oppdragene plasserer folk.
export const HOMES = { ragna: null, gudrun: null, guro: null, tiril: null, petter: null, kaja: null, even: null, sander: null, hanna: null };
