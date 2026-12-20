// Folket i Nyvik – akt II.
//
// SPRÅKREGEL: Målformen settes på FAMILIEN (se ../familier.js), ikke på personen.
// Kjør spillet med ?sjekk=1 i adressen for å få en språksjekk i konsollen.

import { FAMILIES, BASE_PEOPLE } from '../familier.js';
export { FAMILIES };

// id → navn, familie og «tittel» som vises i dialogboksen
export const PEOPLE = {
  ...BASE_PEOPLE,
  gunhild:   { name: 'Gunhild', family: 'heim', title: 'vertsmor' },
  ylva:      { name: 'Ylva', family: 'heim', title: '7 år' },
  ivar:      { name: 'Ivar', family: 'smed', title: 'smed' },
  tuva:      { name: 'Tuva', family: 'smed', title: 'dotter til Ivar' },
  jon:       { name: 'Jon', family: 'smed', title: 'son til Ivar' },
  sigrid:    { name: 'Gamle Sigrid', family: 'sigrid', title: 'den eldste' },
  edvard:    { name: 'Edvard', family: 'kremmer', title: 'kremmer' },
  halvor:    { name: 'Halvor', family: 'vakt', title: 'vakt' },
  sindre:    { name: 'Sindre', family: 'sindre', title: 'brygga-gjengen' },
  maja:      { name: 'Maja', family: 'fiskar', title: 'brygga-gjengen' },
  arvid:     { name: 'Arvid', family: 'tilflytt', title: 'nykommer' },
  eilif:     { name: 'Eilif', family: 'tilflytt', title: 'nykommer, 9 år' },
  kari:      { name: 'Kari', family: 'nabo_kari', title: 'nabo' },
  per:       { name: 'Per', family: 'nabo_per', title: 'nabo' },
  brand:     { name: 'Brand', family: 'brand', title: 'fremmed' },
};

// Rollene spilleren kan ha. Tast 1–4 bytter rolle.
export const ROLES = {
  storesosken: { name: 'Storesøsken', expect: ['passe på Ylva', 'være et godt forbilde', 'hjelpe til hjemme'] },
  laerling:    { name: 'Lærling', expect: ['møte presis', 'gjøre det mesteren sier', 'lære av feil'] },
  venn:        { name: 'Venn', expect: ['stille opp for vennene', 'være lojal', 'ha det gøy sammen'] },
  innbygger:   { name: 'Innbygger', expect: ['følge bygdas regler', 'hjelpe til i fellesskapet', 'vise respekt for andre'] },
};

// Det folk sier når de ikke har noe oppdrag til deg (velges tilfeldig)
export const IDLE = {
  gunhild: ['Har du sett Ylva? Den jenta er aldri der jeg tror hun er.', 'Godt å ha deg i huset. Det merkes at du hjelper til.'],
  ylva:    ['Vet du at jeg kan telle til hundre? Nesten.', 'Mamma sier at du er storesøsken nå. Det betyr at du må leke med meg!'],
  ivar:    ['Jarnet må smiast medan det er varmt. Det seier far min, og far hans før han.', 'Ein god smed lærer av kvar einaste feil.'],
  tuva:    ['Eg har sett far smi i heile mitt liv. Eg kan alle slaga.', 'Ein dag skal eg ha mi eiga smie.'],
  jon:     ['Kjenner du lukta? Det er fiskesuppe med timian. Oppskrifta er mi eiga.', 'Far meiner eg burde stå i smia. Men eg vil heller lage mat.'],
  sigrid:  ['Eg har budd i Nyvik sidan bygda berre var ein leir ved fjorden.', 'Lovene står i steinen. Resten står i hjarta til folk.'],
  edvard:  ['Ferske epler! Søte som honning og røde som solnedgangen.', 'Handel holder en bygd i live, det skal du vite.'],
  halvor:  ['Eg held auge med bygda. Det er jobben min.', 'Det er roleg i dag. Slik liker eg det.'],
  sindre:  ['Brygga er stedet å være. Alt annet er kjedelig.', 'Kult at du kom. Gjengen trenger flere folk.'],
  maja:    ['Far og eg fiskar kvar morgon. Fjorden er som ein venn.', 'Sindre er grei nok. Men han tek ofte litt for mykje plass.'],
  arvid:   ['Det er mye som er nytt her. Hjemme gjorde vi ting litt annerledes.'],
  eilif:   ['Er det sant at dere har en smed her? Jeg har aldri sett en smie.'],
  kari:    ['Det er alltid kø ved brønnen om morgonen.', 'Ein god dag til deg!'],
  per:     ['Vannet her er det beste i hele dalen.', 'Kø eller ikke kø, vann må vi ha.'],
  brand:   ['…'],
};

// Utseende (farger og klær) og hvor folk står når ingen oppdrag flytter dem (null = skjult).
const child = { scale: 0.66, headScale: 1.18 }, teen = { scale: 0.9, headScale: 1.04 };
export const LOOKS = {
  gunhild: { skin: 0xe8bc98, hair: 0x6a4428, hairStyle: 'bun', top: 0x3a5a7a, dress: 0x3a5a7a, apron: 0xd8cfb8, scarf: 0xa83a2a },
  ylva:    { ...child, skin: 0xf0c8a8, hair: 0xd8b060, hairStyle: 'braids', top: 0xb85a3a, dress: 0xb85a3a },
  ivar:    { width: 1.22, skin: 0xd8a07a, hair: 0x7a3a1a, beard: 0x7a3a1a, top: 0x6a5a48, rolledSleeves: true, apron: 0x3a2a1c, bottom: 0x3e352c },
  tuva:    { ...teen, skin: 0xe8b890, hair: 0x8a3a1a, hairStyle: 'braids', top: 0x8a6a4a, bottom: 0x4a3a2a, rolledSleeves: true },
  jon:     { ...teen, skin: 0xe8b890, hair: 0x8a3a1a, top: 0xd8d0b8, apron: 0xf0ece0, bottom: 0x4a4a52 },
  sigrid:  { scale: 0.95, skin: 0xe8c8b0, hair: 0xb8b8b8, hairStyle: 'bun', top: 0x2a2a3a, dress: 0x2a2a3a, scarf: 0xd8d0c0 },
  edvard:  { width: 1.3, skin: 0xe0b08a, hair: 0x8a8a8a, beard: 0x9a9a9a, top: 0xb8a888, vest: 0x5a2a2a, hat: 0x3a2a1a, bottom: 0x3a3a42 },
  halvor:  { width: 1.1, skin: 0xe0b08a, hair: 0xc8a060, beard: 0xc8a060, top: 0x5a6a4a, vest: 0x4a3a2a, belt: 0x2a1a10, cap: 0x6a2a2a },
  sindre:  { ...teen, skin: 0xd8a07a, hair: 0x1a1410, top: 0x2a4a7a, cap: 0x2a2a2a, bottom: 0x3a3028 },
  maja:    { ...teen, skin: 0xf0c8a8, hair: 0xe0c070, hairStyle: 'long', top: 0x7a8a9a, vest: 0x3a4a5a, bottom: 0x4a4038 },
  arvid:   { skin: 0xc8946c, hair: 0x2a1a10, beard: 0x2a1a10, top: 0x6a6a72, vest: 0x2a2a32, hat: 0x222222, bottom: 0x2a2a30 },
  eilif:   { ...child, skin: 0xc8946c, hair: 0x2a1a10, top: 0x5a5a62, cap: 0x222222, bottom: 0x2a2a30 },
  kari:    { skin: 0xe8bc98, hair: 0x5a3a20, top: 0x5a6a3a, dress: 0x5a6a3a, scarf: 0x7a5a3a, apron: 0xb8a888 },
  per:     { skin: 0xe0b090, hair: 0x6a5a40, beard: 0x6a5a40, top: 0x7a6a5a, hat: 0x4a3a2a },
  brand:   { width: 1.3, scale: 1.08, skin: 0xd0a080, hair: 0x111111, beard: 0x111111, top: 0x1a1a1e, vest: 0x2a2026, belt: 0x6a5a3a, bottom: 0x1a1a1e },
};
// Where people stand when no quest moves them. null = hidden until a quest needs them.
export const HOMES = {
  gunhild: [-12.2, 9.6], ylva: [-8.6, 11.2], ivar: [12.4, -2.0], tuva: [16.8, -0.6], jon: [17.2, -7.0],
  sigrid: [-1.2, -10.8], edvard: [14.2, 21.6], halvor: [-17.5, -1.5], sindre: [3.5, 38.6], maja: [4.6, 40.4],
  kari: [7.5, 11.4], per: [8.1, 12.9], arvid: null, eilif: null, brand: null,
};

