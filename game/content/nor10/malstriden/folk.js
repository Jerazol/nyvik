// Folket i norsk 10. trinn, akt 3 – Målstriden. Nyvik, to år etter 8. klasse. Akten skal kunne spilles alene:
// alle presenteres på nytt. Kommunen og målformsaken er oppdiktet.
// SPRÅKREGEL: Målformen settes på FAMILIEN (se ../../familier.js). Solveig, Kaja, Tora og ordsamleren Sjur skriver
// nynorsk; du, Sander, Even, Ánde, Gudrun og kommunestyrerepresentant Bjørn Aasen skriver bokmål.
// Dialekt: Seks personer sier én replikk hver på dialekt. Dialektreplikkene står i egne objekter med
// lang: 'dialekt' i oppdragsfilene (språksjekken hopper over dem); alt annet de sier, følger familiens målform.
// Fem av dem har en egen familie her (ikke i familier.js): lofot, buss, turist, hedmark og kafe.
import { FAMILIES as SHARED, BASE_PEOPLE } from '../../familier.js';

export const FAMILIES = {
  ...SHARED,
  lofot:    { name: 'Kåre, fiskar frå Lofoten (budd i Nyvik i førti år)', lang: 'nn' },
  buss:     { name: 'Bussjåfør Hilde, fra Bergen', lang: 'nb' },
  turist:   { name: 'Leif, på høstferie fra Mandal', lang: 'nb' },
  hedmark:  { name: 'Tore, på besøk fra Elverum', lang: 'nb' },
  kafe:     { name: 'Mina, vikar på kafeen, fra Oslo', lang: 'nb' },
  skule1950: { name: 'Læreren i 1951', lang: 'nb' },
};

export const PEOPLE = {
  ...BASE_PEOPLE,
  sander:  { name: 'Sander', family: 'sindre', title: 'i klassen din – redaktør i Skuleavisa' },
  kaja:    { name: 'Kaja', family: 'nabo_kari', title: 'i klassen din – skriver nynorsk' },
  even:    { name: 'Even', family: 'tilflytt', title: 'i klassen din – flyttet hit fra Trøndelag' },
  ande:    { name: 'Ánde', family: 'sara', title: 'i klassen din – tegner i Skuleavisa' },
  gudrun:  { name: 'Oldemor Gudrun', family: 'heim', title: 'oldemora di – gikk på skolen på 1950-tallet' },
  solveig: { name: 'Solveig Lie', family: 'sigrid', title: 'ordførar i Nyvik' },
  aasen:   { name: 'Bjørn Aasen', family: 'aasen', title: 'kommunestyrerepresentant' },
  kare:    { name: 'Kåre', family: 'lofot', title: 'fiskar – kom frå Lofoten for førti år sidan' },
  hilde:   { name: 'Hilde', family: 'buss', title: 'bussjåfør' },
  leif:    { name: 'Leif', family: 'turist', title: 'på ferie' },
  tore:    { name: 'Tore', family: 'hedmark', title: 'på besøk' },
  mina:    { name: 'Mina', family: 'kafe', title: 'vikar på kafeen' },
  anon:    { name: '@nyvikgutt07', family: 'ukjent', title: 'kommentar under Skuleavisa sitt innlegg' },
  sjur:    { name: 'Sjur', family: 'ordsamlar', title: 'ordsamlar – reiser rundt og skriv ned ord (oppdikta, 1840-åra)' },
  tora:    { name: 'Tora', family: 'smed', title: 'i smedfamilien – 1840-åra' },
  gudrun_ung: { name: 'Gudrun (13 år)', family: 'heim', title: 'oldemora di som ung – 1951' },
  laerer:  { name: 'Frøken Holm', family: 'skule1950', title: 'lærer i 1951' },
};

export const IDLE = {
  sander:  ['Saken om målformen blir forsidesaken. Hvis vi rekker deadline.', 'En god avis viser begge sider. Det er det jeg prøver på.'],
  kaja:    ['Nynorsk er ikkje eit museum. Det er språket eg skriv kvar dag.', 'Eg vil at folk skal lytte til argumenta, ikkje berre rope.'],
  even:    ['Det tok meg et halvt år før folk sluttet å herme etter meg.', 'Jeg skriver bokmål, men jeg snakker trøndersk. Begge deler er meg.'],
  ande:    ['Jeg tegner et kart over alle dialektene til forsiden.', 'Bestemor snakker samisk med meg og norsk med naboen.'],
  gudrun:  ['Den gamle steinen har sett mer enn oss alle.', 'Vi lærte å skrive «boken» hjemme og «boka» på skolen. Det var ikke lett.'],
  solveig: ['Det viktigaste er at alle får seie si meining.', 'Eg har skrive nynorsk heile livet, men eg leier møtet for alle.'],
  aasen:   ['Jeg vil at ingen skal føle seg som gjest i sin egen kommune.', 'Et godt kompromiss gjør ingen helt fornøyd. Det er et godt tegn.'],
  kare:    ['Havet bryr seg ikkje om målform.', 'Eg har sett mange kome og gå i Nyvik.'],
  hilde:   ['Neste avgang går om et kvarter.', 'Jeg har kjørt buss i ti år.'],
  leif:    ['For en fin liten by!', 'Vi skal videre nordover i morgen.'],
  tore:    ['Jeg leter etter veien til Storfjellet.', 'Er det fint å gå tur her?'],
  mina:    ['Vi har ferske boller i dag.', 'Jeg skal være her ut året.'],
  sjur:    ['Kvart ord eg skriv ned, er eit ord som ikkje blir gløymt.'],
  tora:    ['Set deg ned, du òg. Det er varmt ved grua.'],
  gudrun_ung: ['Pappa har skrevet i boka mi igjen.'],
  laerer:  ['Rolig nå, alle sammen.'],
};

const pal = { skinA: 0xf0c8a8, skinB: 0xe0b090, skinC: 0xc8946c, skinD: 0x9a6a48 };
export const LOOKS = {
  sander:  { scale: 1.0, skin: 0xd8a07a, hair: 0x1a1410, top: 0x2a2a30, bottom: 0x3a4a6a, boots: 0xf0f0f0 },
  kaja:    { scale: 0.97, skin: pal.skinA, hair: 0xd8b060, hairStyle: 'long', top: 0x8a4a5a, bottom: 0x3a4a6a, boots: 0x2a3a2a },
  even:    { scale: 1.0, skin: pal.skinB, hair: 0x4a3020, top: 0x3a6a4a, hood: 0x3a6a4a, bottom: 0x2a2a34, boots: 0x2a2a2a },
  ande:    { scale: 0.99, skin: pal.skinC, hair: 0x2a1a10, top: 0x2a4a8a, bottom: 0x2a2a30, boots: 0x3a2818 },
  gudrun:  { scale: 0.92, skin: pal.skinA, hair: 0xe8e8e8, hairStyle: 'bun', top: 0x6a4a6a, dress: 0x4a3a5a, boots: 0x2a2018, glasses: true },
  solveig: { scale: 1.0, skin: pal.skinB, hair: 0x8a6a4a, hairStyle: 'bun', top: 0x2a4a6a, dress: 0x2a3a4a, boots: 0x1a1a1a },
  aasen:   { scale: 1.02, width: 1.1, skin: pal.skinA, hair: 0x9a9a9a, top: 0xe8e8e8, vest: 0x3a3a4a, bottom: 0x2a2a32, boots: 0x1a1a1a, tie: 0x7a2a2a },
  kare:    { scale: 1.0, width: 1.1, skin: pal.skinB, hair: 0xb8b8b8, beard: 0xb8b8b8, top: 0xe0b020, bottom: 0x2a3a4a, boots: 0x1a1a1a, cap: 0x2a3a5a },
  hilde:   { scale: 0.98, skin: pal.skinA, hair: 0x6a3a2a, hairStyle: 'ponytail', top: 0x2a4a7a, vest: 0xd8c020, bottom: 0x2a2a34, boots: 0x1a1a1a },
  leif:    { scale: 1.0, skin: pal.skinB, hair: 0xc8a060, top: 0xe8e0c8, bottom: 0x6a5a40, boots: 0x6a4a2a, hat: 0xd8c8a0 },
  tore:    { scale: 1.0, skin: pal.skinA, hair: 0x5a4030, beard: 0x5a4030, top: 0x8a2a2a, bottom: 0x3a3a3a, boots: 0x3a2818 },
  mina:    { scale: 0.96, skin: pal.skinD, hair: 0x1a1210, hairStyle: 'braids', top: 0x2a7a7a, apron: 0xf0f0f0, bottom: 0x2a2a30, boots: 0xf0f0f0 },
  anon:    { scale: 1.0, skin: pal.skinB, hair: 0x3a2a1a, top: 0x3a3a3a, bottom: 0x2a2a2a },
  sjur:    { scale: 1.0, skin: pal.skinB, hair: 0x6a4a2a, beard: 0x6a4a2a, top: 0xd8ccb0, vest: 0x3a5a4a, bottom: 0x4a3a2a, boots: 0x2a1a10 },
  tora:    { scale: 0.96, skin: pal.skinA, hair: 0x8a5a2a, scarf: 0x8a2a2a, top: 0xc8b890, dress: 0x4a3a2a, apron: 0xe8dcc0, boots: 0x2a1a10 },
  gudrun_ung: { scale: 0.82, skin: pal.skinA, hair: 0xc89a5a, hairStyle: 'braids', top: 0xe0d8c0, dress: 0x4a5a7a, boots: 0x3a2818 },
  laerer:  { scale: 0.98, skin: pal.skinA, hair: 0x6a5a4a, hairStyle: 'bun', top: 0xe8e0d0, dress: 0x3a3a4a, boots: 0x1a1a1a, glasses: true },
};

// Startplasser (null = skjult til et oppdrag trenger personen). Oppdragene plasserer folk.
export const HOMES = Object.fromEntries(Object.keys(LOOKS).map(id => [id, null]));
