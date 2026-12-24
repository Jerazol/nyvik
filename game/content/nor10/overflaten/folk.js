// Folket i norsk 10. trinn, akt 1 – Under overflaten. Nyvik, to år etter 8. klasse (samme år som
// samfunnsfag 10. trinn). Akten skal kunne spilles alene: alle presenteres på nytt.
// SPRÅKREGEL: Målformen settes på FAMILIEN (se ../../familier.js). Tiril og Kaja skriver nynorsk; du,
// Viken, Sander, Petter, Ánde og fortelleren skriver bokmål. Det gjelder også tekstene de har skrevet
// (content/nor/tekster: feltet «by»).
import { FAMILIES, BASE_PEOPLE } from '../../familier.js';
export { FAMILIES };

export const PEOPLE = {
  ...BASE_PEOPLE,
  viken:  { name: 'Anders Viken', family: 'viken', title: 'norsklæreren din' },
  tiril:  { name: 'Tiril', family: 'smed', title: 'i klassen din – skriver noveller' },
  sander: { name: 'Sander', family: 'sindre', title: 'i klassen din – redaktør i Skuleavisa' },
  kaja:   { name: 'Kaja', family: 'nabo_kari', title: 'i klassen din – i redaksjonen' },
  ande:   { name: 'Ánde', family: 'sara', title: 'i klassen din – i redaksjonen' },
  petter: { name: 'Petter', family: 'nabo_per', title: 'i klassen din – korrekturleser' },
};

export const IDLE = {
  viken:  ['En god påstand trenger et godt belegg.', 'Les teksten én gang til. Svaret står ofte der.'],
  tiril:  ['Eg skriv alltid slutten først. Så veit eg kvar eg skal.', 'Det beste i ei novelle er det som ikkje står der.'],
  sander: ['Deadline er fredag. Fredag!', 'Skuleavisa trenger flere noveller og færre klager på kantina.'],
  kaja:   ['Eg les Tiril sine noveller to gonger. Andre gongen ser eg alt eg gløymde.', 'Har du eit sitat? Då har du eit argument.'],
  ande:   ['Jeg tegner forsiden. Det er det beste med redaksjonen.', 'Bestemor sier at en god historie har et hjerte under overflaten.'],
  petter: ['Jeg leser korrektur. Det er det eneste lesing jeg får betalt for – i boller.', 'Det står «straffe» to ganger på samme side. Det må noen fikse.'],
};

const pal = { skinA: 0xf0c8a8, skinB: 0xe0b090, skinC: 0xc8946c };
export const LOOKS = {
  viken:  { width: 1.1, skin: pal.skinB, hair: 0x6a6a6a, beard: 0x6a6a6a, top: 0x6a5a4a, vest: 0x4a3a2a, bottom: 0x3a3a42, boots: 0x2a1a10 },
  tiril:  { scale: 0.98, skin: pal.skinA, hair: 0xb8601a, hairStyle: 'ponytail', top: 0x3a6a8a, hood: 0x3a6a8a, bottom: 0x2a3a5a, boots: 0x2a2a2a },
  sander: { scale: 1.0, skin: 0xd8a07a, hair: 0x1a1410, top: 0x2a2a30, bottom: 0x3a4a6a, boots: 0xf0f0f0 },
  kaja:   { scale: 0.97, skin: pal.skinA, hair: 0xd8b060, hairStyle: 'long', top: 0x8a4a5a, bottom: 0x3a4a6a, boots: 0x2a3a2a },
  ande:   { scale: 0.99, skin: pal.skinC, hair: 0x2a1a10, top: 0x2a4a8a, bottom: 0x2a2a30, boots: 0x3a2818 },
  petter: { scale: 1.0, skin: pal.skinB, hair: 0x9a7a50, top: 0x5a6a4a, hood: 0x5a6a4a, bottom: 0x3a3a42, boots: 0x2a2a2a, glasses: true },
};

// Startplasser (null = skjult til et oppdrag trenger personen). Oppdragene plasserer folk.
export const HOMES = { viken: null, tiril: null, sander: null, kaja: null, ande: null, petter: null };
