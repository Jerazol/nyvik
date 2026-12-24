// Folket i naturfag 8. trinn, akt 2 – Forskarlaget. Nyvik i dag, seinhøsten i 8. klasse.
// Akten skal kunne spilles alene: alle presenteres på nytt.
// SPRÅKREGEL: Målformen settes på FAMILIEN (se ../../familier.js). Ingvild, Kaja og Tiril skriver
// nynorsk; du, Petter, Sander, Even og fortelleren skriver bokmål.
import { FAMILIES, BASE_PEOPLE } from '../../familier.js';
export { FAMILIES };

export const PEOPLE = {
  ...BASE_PEOPLE,
  ingvild: { name: 'Ingvild Dale', family: 'dale', title: 'naturfaglæreren din' },
  petter:  { name: 'Petter', family: 'nabo_per', title: 'i klassen din – deler alt han ser' },
  sander:  { name: 'Sander', family: 'sindre', title: 'i klassen din' },
  kaja:    { name: 'Kaja', family: 'nabo_kari', title: 'i klassen din – måler alt' },
  tiril:   { name: 'Tiril', family: 'smed', title: 'i klassen din' },
  even:    { name: 'Even', family: 'tilflytt', title: 'i klassen din – ny i Nyvik' },
};

export const IDLE = {
  ingvild: ['Eit godt spørsmål er halve forsøket.', 'Vernebriller er ikkje pynt. Dei er der for augo dine.'],
  petter:  ['Jeg deler bare det alle andre deler. Er det så farlig?', 'Hvis det står på nettet, er det vel noe i det? … Eller?'],
  sander:  ['Jeg trenger ikke måle. Jeg ser jo at jeg har rett.', 'Labrapport? Kan vi ikke bare si hva som skjedde?'],
  kaja:    ['Eg har med eit ekstra måleband. For sikkerheits skuld.', 'Tre målingar er betre enn éi. Fem er betre enn tre.'],
  tiril:   ['Bestemor seier at hestane blir ville når det er fullmåne. Kanskje vi òg?', 'Eg vil gjerne prøve sjølv før eg trur på noko.'],
  even:    ['Jeg var syk i forrige uke. Men var det egentlig vannet?', 'Der jeg bodde før, hadde vi aldri vitenskapsmesse.'],
};

const pal = { skinA: 0xf0c8a8, skinB: 0xe0b090, skinC: 0xc8946c, skinD: 0x8a5a3a };
export const LOOKS = {
  ingvild: { skin: pal.skinB, hair: 0x3a2a1c, hairStyle: 'ponytail', top: 0x4a6a5a, hood: 0x4a6a5a, bottom: 0x3a3a34, boots: 0x2a3a2a, glasses: true },
  petter:  { scale: 0.95, skin: pal.skinB, hair: 0x9a7a50, top: 0x5a6a4a, hood: 0x5a6a4a, bottom: 0x3a3a42, boots: 0x2a2a2a, glasses: true },
  sander:  { scale: 0.94, skin: 0xd8a07a, hair: 0x1a1410, top: 0x2a2a30, bottom: 0x3a4a6a, boots: 0xf0f0f0 },
  kaja:    { scale: 0.92, skin: pal.skinA, hair: 0xd8b060, hairStyle: 'long', top: 0x8a4a5a, bottom: 0x3a4a6a, boots: 0x2a3a2a },
  tiril:   { scale: 0.93, skin: pal.skinA, hair: 0xb8601a, hairStyle: 'long', top: 0x3a6a8a, hood: 0x3a6a8a, bottom: 0x2a3a5a, boots: 0x2a2a2a },
  even:    { scale: 0.93, skin: pal.skinD, hair: 0x14100c, top: 0xc8a030, bottom: 0x2a2a30, boots: 0x2a3a2a },
};

// Startplasser (null = skjult til et oppdrag trenger personen). Oppdragene plasserer folk ved skolen.
export const HOMES = { ingvild: null, petter: null, sander: null, kaja: null, tiril: null, even: null };
