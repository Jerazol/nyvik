// Folket i akt III – Tinget. Først bygda (rett etter Høstfesten), så folk i vår tid
// som du møter på Stortinget, i regjeringen og i tingretten.
// SPRÅKREGEL: Målformen settes på FAMILIEN (se ../familier.js).
import { FAMILIES, BASE_PEOPLE } from '../familier.js';
import { LOOKS as BYGDA, IDLE as IDLE2 } from '../akt2/folk.js';
export { FAMILIES };

export const PEOPLE = {
  ...BASE_PEOPLE,
  // bygda
  gunhild: { name: 'Gunhild', family: 'heim', title: 'vertsmor' },
  ylva:    { name: 'Ylva', family: 'heim', title: '7 år' },
  ivar:    { name: 'Ivar', family: 'smed', title: 'smed' },
  tuva:    { name: 'Tuva', family: 'smed', title: 'smed' },
  jon:     { name: 'Jon', family: 'smed', title: 'kokk' },
  sigrid:  { name: 'Gamle Sigrid', family: 'sigrid', title: 'den eldste' },
  solrun:  { name: 'Solrun', family: 'sigrid', title: 'barnebarnet til Sigrid' },
  edvard:  { name: 'Edvard', family: 'kremmer', title: 'kremmer' },
  halvor:  { name: 'Halvor', family: 'vakt', title: 'vakt' },
  sindre:  { name: 'Sindre', family: 'sindre', title: 'brygga-gjengen' },
  maja:    { name: 'Maja', family: 'fiskar', title: 'brygga-gjengen' },
  arvid:   { name: 'Arvid', family: 'tilflytt', title: 'nabo' },
  kari:    { name: 'Kari', family: 'nabo_kari', title: 'nabo' },
  per:     { name: 'Per', family: 'nabo_per', title: 'nabo' },
  brand:   { name: 'Brand', family: 'brand', title: 'vil bestemme alt' },
  grim:    { name: 'Grim', family: 'brand', title: 'Brands mann' },
  // vår tid
  ragnhild: { name: 'Ragnhild Haugen', family: 'haugen', title: 'stortingspresident' },
  signe:    { name: 'Signe Lie', family: 'sigrid', title: 'stortingsrepresentant, Kystpartiet' },
  ola:      { name: 'Ola Strand', family: 'strand', title: 'stortingsrepresentant, Byfolkets parti' },
  lien:     { name: 'Knut Lien', family: 'lien', title: 'statsminister' },
  hovde:    { name: 'Marit Hovde', family: 'hovde', title: 'kunnskapsminister' },
  rod:      { name: 'Aslaug Rød', family: 'rod', title: 'dommer i tingretten' },
  moe:      { name: 'Henrik Moe', family: 'moe', title: 'aktor' },
  berg:     { name: 'Nora Berg', family: 'berg', title: 'forsvarer' },
  sander:   { name: 'Sander', family: 'sindre', title: 'tiltalt' },
  elias:    { name: 'Elias', family: 'kremmer', title: 'butikkeier' },
  kaja:     { name: 'Kaja', family: 'nabo_kari', title: 'vitne' },
  petter:   { name: 'Petter', family: 'nabo_per', title: 'meddommer' },
};

// Spillerens roller i akt III (tast 1–4)
export const ROLES = {
  innbygger: { name: 'Innbygger', expect: ['følge bygdas regler', 'delta på tinget', 'si fra om urett'] },
};

export const IDLE = {
  ...IDLE2,
  sigrid:   ['Tinget er der alle frie folk møtest for å bestemme saman.', 'Makt bør delast. Det har eg lært på den harde måten.'],
  solrun:   ['Bestemor har leidd bygda i mange år. Eg veit ikkje om eg vil ta over.'],
  brand:    ['Demokrati! Prat og atter prat. Ingenting blir gjort.'],
  grim:     ['Gå videre. Her er det ingenting å se.'],
  halvor:   ['Eg passar på at lovene blir følgde. Men eg lagar dei ikkje sjølv.'],
  ragnhild: ['Velkommen til Stortinget! Her er det fritt fram for å se på – debattene er åpne for alle.'],
  signe:    ['Eg kjem frå ein liten stad ved kysten. Det er dei eg representerer her på Stortinget.'],
  ola:      ['Jeg er valgt av folk fra byen. Det er dem jeg skal snakke for.'],
  lien:     ['Regjeringen har mye å gjøre. Men det er Stortinget som har det siste ordet.'],
  hovde:    ['Departementet mitt har ansvaret for skulen. No skal vi få den nye lova ut i livet.'],
  rod:      ['I retten skal alle behandlast likt. Det er heile poenget.'],
  moe:      ['Jeg fører saken for påtalemyndigheten. Men det er retten som dømmer.'],
  berg:     ['Alle har rett til en forsvarer. Også den som er skyldig.'],
  sander:   ['Jeg har ikke gjort noe. Jeg var på trening!'],
  elias:    ['Noen tok en hel kasse epler fra butikken min. Jeg vil bare ha svar.'],
  kaja:     ['Eg skal vitne. Eg er litt nervøs.'],
  petter:   ['Jeg er meddommer. Det betyr at jeg er en vanlig person som dømmer sammen med dommeren.'],
};

const suit = (c, extra = {}) => ({ top: c, vest: c, bottom: c, boots: 0x1a1a1a, ...extra });
export const LOOKS = {
  ...Object.fromEntries(['gunhild', 'ylva', 'ivar', 'tuva', 'jon', 'sigrid', 'edvard', 'halvor', 'sindre', 'maja', 'arvid', 'kari', 'per', 'brand'].map(id => [id, BYGDA[id]])),
  solrun:   { skin: 0xe8c0a0, hair: 0xa8a8a8, hairStyle: 'braids', top: 0x3a4a6a, dress: 0x3a4a6a, apron: 0xd8d0c0 },
  grim:     { width: 1.25, skin: 0xd0a080, hair: 0x2a2018, beard: 0x2a2018, top: 0x2a2a2e, vest: 0x1a1a1e, belt: 0x6a5a3a, bottom: 0x1a1a1e, cap: 0x1a1a1e },
  ragnhild: { skin: 0xe8bc98, hair: 0xc8a060, hairStyle: 'bun', ...suit(0x2a2a4a), dress: 0x2a2a4a, glasses: true },
  signe:    { skin: 0xf0c8a8, hair: 0x6a3a20, hairStyle: 'ponytail', top: 0x6a8a6a, bottom: 0x2a2a30, boots: 0x2a1a10 },
  ola:      { width: 1.15, skin: 0xe0b090, hair: 0x5a4a3a, ...suit(0x2a3a5a), tie: 0x8a2a2a },
  lien:     { skin: 0xe0b090, hair: 0x8a8a8a, ...suit(0x222228), tie: 0x2a4a8a, glasses: true },
  hovde:    { skin: 0xe8c0a0, hair: 0x3a2a20, hairStyle: 'bun', ...suit(0x5a2a3a), dress: 0x5a2a3a },
  rod:      { skin: 0xe8c0a0, hair: 0xb8b8b8, hairStyle: 'bun', top: 0x111114, dress: 0x111114, boots: 0x111111, glasses: true },
  moe:      { skin: 0xe0b090, hair: 0x2a2018, ...suit(0x111114), tie: 0xf0f0f0 },
  berg:     { skin: 0xc8946c, hair: 0x1a1410, hairStyle: 'long', top: 0x111114, dress: 0x111114, boots: 0x111111 },
  sander:   { scale: 0.95, skin: 0xd8a07a, hair: 0x1a1410, top: 0x2a5a9a, hood: 0x2a5a9a, bottom: 0x3a4a6a, boots: 0xf0f0f0 },
  elias:    { width: 1.25, skin: 0xe0b08a, hair: 0x6a6a6a, beard: 0x8a8a8a, top: 0xc8c0b0, apron: 0x2a5a3a, bottom: 0x3a3a42 },
  kaja:     { skin: 0xf0c8a8, hair: 0xd8b060, hairStyle: 'ponytail', top: 0xb85a6a, bottom: 0x3a4a6a, boots: 0xf0f0f0 },
  petter:   { skin: 0xe0b090, hair: 0x9a7a50, beard: 0x9a7a50, top: 0x6a7a5a, bottom: 0x3a3a42, glasses: true },
};
// Startplasser i bygda (null = skjult til et oppdrag trenger personen)
export const HOMES = {
  gunhild: [-12.2, 9.6], ylva: [-8.6, 11.2], ivar: [12.4, -2.0], tuva: [16.8, -0.6], jon: [17.2, -7.0],
  sigrid: [-1.2, -10.8], solrun: [-8.6, -12.4], edvard: [14.2, 21.6], halvor: [-17.5, -1.5], sindre: [3.5, 38.6], maja: [4.6, 40.4],
  arvid: [-19.5, 15], kari: [7.5, 11.4], per: [8.1, 12.9], brand: [0, -6.2], grim: null,
  ragnhild: null, signe: null, ola: null, lien: null, hovde: null, rod: null, moe: null, berg: null, sander: null, elias: null, kaja: null, petter: null,
};
