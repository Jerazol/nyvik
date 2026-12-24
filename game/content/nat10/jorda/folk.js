// Folket i naturfag 10. trinn, akt 1 – Jorda. Nyvik i dag, høsten i 10. klasse (to år etter 8. trinn).
// Akten skal kunne spilles alene: alle presenteres på nytt.
// SPRÅKREGEL: Målformen settes på FAMILIEN (se ../../familier.js). Ingvild, Tiril og Kaja skriver
// nynorsk; du, fortelleren, Kristian Nes, oldemor Gudrun og Even skriver bokmål.
import { FAMILIES, BASE_PEOPLE } from '../../familier.js';
export { FAMILIES };

export const PEOPLE = {
  ...BASE_PEOPLE,
  ingvild:  { name: 'Ingvild Dale', family: 'dale', title: 'naturfaglæreren din' },
  kristian: { name: 'Kristian Nes', family: 'geo', title: 'geolog – har satt ut seismometre rundt Nyvik' },
  gudrun:   { name: 'Oldemor Gudrun', family: 'heim', title: 'født 1938' },
  even:     { name: 'Even', family: 'tilflytt', title: 'i klassen din – spør om alt' },
  tiril:    { name: 'Tiril', family: 'smed', title: 'i klassen din' },
  kaja:     { name: 'Kaja', family: 'nabo_kari', title: 'i klassen din – måler alt' },
};

export const IDLE = {
  ingvild:  ['Jorda er 4,6 milliardar år gamal. Nyvik har berre vore her eit augeblink av den tida.', 'Ein god modell er feil på ein nyttig måte.'],
  kristian: ['Berget her i Nyvik er eldre enn dinosaurene. Mye eldre.', 'En geolog leser fjell slik andre leser bøker.'],
  gudrun:   ['Da jeg var liten, sa vi at fjellene alltid hadde stått der. Nå lærer dere noe helt annet.', 'Jeg har gått forbi lovsteinen hver dag i over åtti år.'],
  even:     ['Hvis jorda snurrer så fort, hvorfor merker vi det ikke?', 'Jeg har lastet ned en stjerne-app. Den sier at det er Jupiter der borte.'],
  tiril:    ['Eg har alltid lurt på kvifor fjella våre er så runde på toppen.', 'Jern i blodet frå ei stjerne? Då er eg i slekt med ei stjerne.'],
  kaja:     ['Eg har teke med målebandet. For sikkerheits skuld.', 'Eg skriv ned alt Kristian seier. Han snakkar fort.'],
};

const pal = { skinA: 0xf0c8a8, skinB: 0xe0b090, skinC: 0xc8946c, skinD: 0x8a5a3a };
export const LOOKS = {
  ingvild:  { skin: pal.skinB, hair: 0x3a2a1c, hairStyle: 'ponytail', top: 0x4a6a5a, hood: 0x4a6a5a, bottom: 0x3a3a34, boots: 0x2a3a2a, glasses: true },
  kristian: { skin: pal.skinC, hair: 0x4a3a2a, beard: 0x4a3a2a, top: 0x5a6a4a, vest: 0xd8742a, bottom: 0x3a3a3a, boots: 0x4a3a2a },
  gudrun:   { scale: 0.86, skin: pal.skinA, hair: 0xe8e8e8, hairStyle: 'bun', top: 0x7a5a7a, dress: 0x4a4a5a, boots: 0x2a2a2a, glasses: true },
  even:     { scale: 0.98, skin: pal.skinD, hair: 0x14100c, top: 0xc8a030, bottom: 0x2a2a30, boots: 0xf0f0f0 },
  tiril:    { scale: 0.97, skin: pal.skinA, hair: 0xb8601a, hairStyle: 'braids', top: 0x3a6a8a, hood: 0x3a6a8a, bottom: 0x2a3a5a, boots: 0x2a2a2a },
  kaja:     { scale: 0.97, skin: pal.skinA, hair: 0xd8b060, hairStyle: 'long', top: 0x8a4a5a, bottom: 0x3a4a6a, boots: 0xf0f0f0 },
};

// Startplasser i byen (null = skjult til et oppdrag trenger personen).
export const HOMES = {
  ingvild: [-4.4, 15.6], kristian: null, gudrun: [3.0, 4.0], even: [1.2, 16.4], tiril: [-3.2, 3.0], kaja: [-9.0, 10.8],
};
