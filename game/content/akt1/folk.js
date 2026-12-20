// Folket i leiren – akt I. Forfedrene til familiene i Nyvik.
//
// SPRÅKREGEL: Målformen settes på FAMILIEN (se ../familier.js), ikke på personen.
// Gyda og Embla (vertsfamilien) og Amir (tilflytterne) skriver bokmål.
// Aslak (vaktfamilien), Mira (fiskarfamilien), Siri (Sigrids slekt) og Tor (smedfamilien) skriver nynorsk.
import { FAMILIES, BASE_PEOPLE } from '../familier.js';
export { FAMILIES };

export const PEOPLE = {
  ...BASE_PEOPLE,
  gyda:  { name: 'Gyda', family: 'heim', title: 'den eldste' },
  embla: { name: 'Embla', family: 'heim', title: 'barnebarnet til Gyda' },
  aslak: { name: 'Aslak', family: 'vakt', title: 'passar på leiren' },
  mira:  { name: 'Mira', family: 'fiskar', title: 'fiskar' },
  amir:  { name: 'Amir', family: 'tilflytt', title: 'båtbygger' },
  siri:  { name: 'Siri', family: 'sigrid', title: 'kjenner urtene' },
  tor:   { name: 'Tor', family: 'smed', title: 'lagar reiskap' },
};
export const ROLES = {};

export const IDLE = {
  gyda:  ['Har du funnet ut hvem du er ennå?', 'Fjorden har sett mange komme og gå. Men den har aldri sett noen som deg.'],
  embla: ['Bestemor sier at du kommer fra langt borte. Lenger enn fjellene?', 'Jeg kan fløyte med et grasstrå. Vil du høre?'],
  aslak: ['Eg held auge med vêret. Det er ikkje godt i dag.', 'Ingen her klarer seg åleine. Ikkje eg heller.'],
  mira:  ['Eg er fiskar, som mor mi og mormor mi. Det er ein del av den eg er.', 'Fjorden gir oss mat kvar dag – om vi tek vare på han.'],
  amir:  ['Jeg kom hit for tre år siden. Nå har jeg to steder jeg kaller hjem.', 'Båten blir ferdig til våren. Da kan vi fiske lenger ute.'],
  siri:  ['Eg kjenner alle urtene i skogen. Det lærte eg av dei eldste i leiren.', 'Ryllik for sår, mjødurt for vondt i hovudet.'],
  tor:   ['Ein god flintkniv tek ein heil dag å lage. Eg lærte det av far min.', 'Vil du sjå? Slå her – forsiktig – og flisa sprett av.'],
};

const hide = 0x8a6a48, dark = 0x5a4430, fur = 0xb8a080;
const child = { scale: 0.66, headScale: 1.18 };
export const LOOKS = {
  gyda:  { scale: 0.95, skin: 0xe8c8b0, hair: 0xc8c8c8, hairStyle: 'long', top: 0x6a5a48, dress: 0x6a5a48, scarf: fur },
  embla: { ...child, skin: 0xf0c8a8, hair: 0xc89850, hairStyle: 'braids', top: hide, dress: hide },
  aslak: { width: 1.2, skin: 0xd8a07a, hair: 0x5a3a20, beard: 0x5a3a20, top: dark, vest: fur, belt: 0x2a1a10, bottom: 0x4a3a2a },
  mira:  { skin: 0xf0c8a8, hair: 0xe0c070, hairStyle: 'long', top: 0x7a6a58, vest: 0x4a5a5a, bottom: 0x4a4038, boots: 0x2a3a3a },
  amir:  { skin: 0xb07a50, hair: 0x1a1410, beard: 0x1a1410, top: 0x8a7050, belt: 0x5a3a20, bottom: 0x4a3a2a, rolledSleeves: true },
  siri:  { skin: 0xe8bc98, hair: 0x8a3a1a, hairStyle: 'braids', top: 0x6a7a4a, dress: 0x6a7a4a, apron: 0xb8a888 },
  tor:   { width: 1.15, skin: 0xe0b08a, hair: 0xa86a30, beard: 0xa86a30, top: hide, apron: 0x3a2a1c, bottom: dark, rolledSleeves: true },
};
// Hvor folk står når ingen oppdrag flytter dem (null = skjult)
export const HOMES = {
  gyda: [-8.2, 30.4], embla: [-1.8, 3.4], aslak: [2.6, 2.4], mira: [6.0, 25.4], amir: [13.4, 15.2], siri: [-19.4, -9.2], tor: [-5.2, 15.4],
};
