// Folket i norsk 10. trinn, akt 4 – Tentamen. Nyvik, to år etter 8. klasse. Akten skal kunne spilles
// alene: alle presenteres på nytt.
// SPRÅKREGEL: Målformen settes på FAMILIEN (se ../../familier.js). Solveig, Kaja og sensor Hauge skriver
// nynorsk; du, Viken, Even, Ánde, Sander og fortelleren skriver bokmål. Det gjelder også tekstene de har
// skrevet (content/nor/tekster: feltet «by»).
import { FAMILIES, BASE_PEOPLE } from '../../familier.js';
export { FAMILIES };

export const PEOPLE = {
  ...BASE_PEOPLE,
  viken:   { name: 'Anders Viken', family: 'viken', title: 'norsklæreren din' },
  solveig: { name: 'Solveig Lie', family: 'sigrid', title: 'ordfører i Nyvik' },
  even:    { name: 'Even', family: 'tilflytt', title: 'i klassen din – skriver i Skuleavisa' },
  ande:    { name: 'Ánde', family: 'sara', title: 'i klassen din – tegner forsidene' },
  kaja:    { name: 'Kaja', family: 'nabo_kari', title: 'i klassen din – i redaksjonen' },
  sander:  { name: 'Sander', family: 'sindre', title: 'i klassen din – redaktør i Skuleavisa' },
  hauge:   { name: 'Brit Hauge', family: 'hauge', title: 'sensor ved den muntlige prøva' },
};

export const IDLE = {
  viken:   ['Les oppgaven to ganger. Svar på det den spør om.', 'En analyse er en påstand med bevis.'],
  solveig: ['Eg skreiv talen tre gonger før eg var nøgd.', 'Ein god tale har eitt bodskap. Ikkje ti.'],
  even:    ['Det var skummelt å skrive om dialekten min. Men det var verdt det.', 'Jeg skriver personlig, men ikke privat.'],
  ande:    ['Noen ord kan jeg ikke oversette. Da må jeg forklare dem i stedet.', 'Bestemor leste oversettelsen min to ganger.'],
  kaja:    ['Sidemål er berre eit anna kostyme for dei same tankane.', 'Eg skriv nynorsk kvar dag. Spør meg!'],
  sander:  ['Tentamen? Jeg har lest alle novellene i Skuleavisa. Det må telle.', 'Deadline og tentamen samme uke. Typisk.'],
  hauge:   ['Ta den tida du treng.', 'Eg er ikkje ute etter å ta deg. Eg vil høyre kva du kan.'],
};

const pal = { skinA: 0xf0c8a8, skinB: 0xe0b090, skinC: 0xc8946c, skinD: 0x8a5a3a };
export const LOOKS = {
  viken:   { width: 1.1, skin: pal.skinB, hair: 0x6a6a6a, beard: 0x6a6a6a, top: 0x6a5a4a, vest: 0x4a3a2a, bottom: 0x3a3a42, boots: 0x2a1a10 },
  solveig: { skin: pal.skinA, hair: 0x5a3a20, hairStyle: 'bun', top: 0x2a5a4a, dress: 0x2a5a4a, boots: 0x1a1a1a },
  even:    { scale: 0.99, skin: pal.skinD, hair: 0x14100c, top: 0xc8a030, bottom: 0x2a2a30, boots: 0x2a3a2a },
  ande:    { scale: 0.99, skin: pal.skinC, hair: 0x2a1a10, top: 0x2a4a8a, bottom: 0x2a2a30, boots: 0x3a2818 },
  kaja:    { scale: 0.97, skin: pal.skinA, hair: 0xd8b060, hairStyle: 'long', top: 0x8a4a5a, bottom: 0x3a4a6a, boots: 0x2a3a2a },
  sander:  { scale: 1.0, skin: 0xd8a07a, hair: 0x1a1410, top: 0x2a2a30, bottom: 0x3a4a6a, boots: 0xf0f0f0 },
  hauge:   { skin: pal.skinA, hair: 0xa8a8a8, hairStyle: 'short', top: 0x7a3a4a, bottom: 0x2a2a34, boots: 0x1a1a1a, glasses: true },
};

// Startplasser (null = skjult til et oppdrag trenger personen). Oppdragene plasserer folk.
export const HOMES = { viken: null, solveig: null, even: null, ande: null, kaja: null, sander: null, hauge: null };
