// Folket i naturfag 10. trinn, akt 2 – Arven. Nyvik i dag, høsten i 10. klasse.
// Akten skal kunne spilles alene: alle presenteres på nytt.
// SPRÅKREGEL: Målformen settes på FAMILIEN (se ../../familier.js). Ingvild, Tiril og Kaja skriver
// nynorsk; du, oldemor Gudrun, Sander, Nadia Rahimi og fortelleren skriver bokmål.
// Arverekkene i akten gjelder erter, kaniner, løvemunn og oppdiktede anlegg – ingen navngitt person
// har en arvelig sykdom (naturfagplanen 5.5).
import { FAMILIES, BASE_PEOPLE } from '../../familier.js';
export { FAMILIES };

export const PEOPLE = {
  ...BASE_PEOPLE,
  ingvild: { name: 'Ingvild Dale', family: 'dale', title: 'naturfaglæreren din' },
  gudrun:  { name: 'Oldemor Gudrun', family: 'heim', title: 'oldemora di – har drivhus' },
  tiril:   { name: 'Tiril', family: 'smed', title: 'i klassen din – har kaniner' },
  sander:  { name: 'Sander', family: 'sindre', title: 'i klassen din' },
  kaja:    { name: 'Kaja', family: 'nabo_kari', title: 'i klassen din – måler alt' },
  nadia:   { name: 'Nadia Rahimi', family: 'lab', title: 'genforsker ved et universitet' },
};

export const IDLE = {
  ingvild: ['Kvar einaste celle i kroppen din har den same oppskrifta. Det er eigentleg heilt vilt.', 'Ein modell er alltid enklare enn verda. Det gjeld krysningsskjema òg.'],
  gudrun:  ['Erter er takknemlige. Litt sol, litt vann, og så gir de tilbake.', 'Jeg har tatt vare på frø fra de samme ertene i over femti år.'],
  tiril:   ['Mokka et berre gulrot og løvetann. Og alt anna ho finn.', 'Eg har lese at kaninar kan få seks–sju ungar i eitt kull.'],
  sander:  ['Hvis alt står i DNA-et, er det vel ikke min feil at jeg ikke gjør lekser?', 'Jeg trodde mutanter hadde superkrefter. Nå vet jeg bedre. Dessverre.'],
  kaja:    ['Eg har talt erter i ein time. Tre til ein. Nesten.', 'Ein tvilling er ein naturleg klon. Det visste eg ikkje.'],
  nadia:   ['Hører du meg? Bildet fryser litt.'],
};

const pal = { skinA: 0xf0c8a8, skinB: 0xe0b090, skinC: 0xc8946c, skinD: 0x8a5a3a };
export const LOOKS = {
  ingvild: { skin: pal.skinB, hair: 0x3a2a1c, hairStyle: 'ponytail', top: 0x4a6a5a, hood: 0x4a6a5a, bottom: 0x3a3a34, boots: 0x2a3a2a, glasses: true },
  gudrun:  { scale: 0.86, skin: pal.skinA, hair: 0xe8e8e8, hairStyle: 'bun', top: 0x7a5a7a, dress: 0x4a4a5a, boots: 0x2a2a2a, glasses: true, apron: 0x6a8a5a },
  tiril:   { scale: 0.98, skin: pal.skinA, hair: 0xb8601a, hairStyle: 'braids', top: 0x3a6a8a, hood: 0x3a6a8a, bottom: 0x2a3a5a, boots: 0x2a2a2a },
  sander:  { scale: 0.99, skin: 0xd8a07a, hair: 0x1a1410, top: 0x2a2a30, bottom: 0x3a4a6a, boots: 0xf0f0f0 },
  kaja:    { scale: 0.98, skin: pal.skinA, hair: 0xd8b060, hairStyle: 'long', top: 0x8a4a5a, bottom: 0x3a4a6a, boots: 0xf0f0f0 },
  nadia:   { skin: pal.skinC, hair: 0x1a1410, hairStyle: 'bun', top: 0xf4f4f4, bottom: 0x2a2a30, boots: 0x1a1a1a, glasses: true },
};

// Startplasser (null = skjult til et oppdrag trenger personen). Gudrun og Tiril plasseres av oppdragene;
// Nadia er bare med på video.
export const HOMES = {
  ingvild: [7.6, -24.4], kaja: [5.0, -23.2], sander: [9.8, -22.4],
  gudrun: null, tiril: null, nadia: null,
};
