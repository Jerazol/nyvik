// Folket i naturfag 10. trinn, akt 3 – Slektstreet. Nyvik i dag, seinhausten i 10. klasse.
// Akten skal kunne spilles alene: alle presenteres på nytt.
// SPRÅKREGEL: Målformen settes på FAMILIEN (se ../../familier.js). Ingvild, Vilde og Mari skriver
// nynorsk; du, Even, Petter og fortelleren skriver bokmål.
import { FAMILIES, BASE_PEOPLE } from '../../familier.js';
export { FAMILIES };

export const PEOPLE = {
  ...BASE_PEOPLE,
  ingvild: { name: 'Ingvild Dale', family: 'dale', title: 'naturfaglæreren din' },
  vilde:   { name: 'Vilde Myren', family: 'natur', title: 'biolog i en miljøorganisasjon' },
  mari:    { name: 'Mari', family: 'fiskar', title: 'fisker røye på fritida' },
  even:    { name: 'Even', family: 'tilflytt', title: 'i klassen din' },
  petter:  { name: 'Petter', family: 'nabo_per', title: 'i klassen din' },
};

export const IDLE = {
  ingvild: ['Ei utstilling er eit argument du kan gå rundt i.', 'Alt levande er i slekt. Det er den største ideen eg veit om.'],
  vilde:   ['Fjellharen skiftar pels to gonger i året. Det er dagslyset som styrer det, ikkje snøen.', 'Viltkameraet mitt har teke over tusen bilete denne hausten.'],
  mari:    ['Røya i Storfjellvatna har vore der sidan isen smelta. Lenger enn nokon av oss.', 'Eg fiskar mest i helgane. Det er då eg tenkjer best.'],
  even:    ['Jeg trodde evolusjon handlet om aper. Det handler om alt.', 'Darwin skrev i notatboka si i mange år før han turte å gi ut noe.'],
  petter:  ['Hvis giraffen strakk halsen hele livet, burde ikke bestefaren min hatt kjempelange armer? Han spilte trekkspill i femti år.', 'Jeg lager plakatene til utstillingen. Jeg har bare skrevet feil to ganger.'],
};

const pal = { skinA: 0xf0c8a8, skinB: 0xe0b090, skinC: 0xc8946c, skinD: 0x8a5a3a };
export const LOOKS = {
  ingvild: { skin: pal.skinB, hair: 0x3a2a1c, hairStyle: 'ponytail', top: 0x4a6a5a, hood: 0x4a6a5a, bottom: 0x3a3a34, boots: 0x2a3a2a, glasses: true },
  vilde:   { scale: 0.96, skin: pal.skinA, hair: 0xc89050, hairStyle: 'braids', top: 0x3a6a3a, hood: 0x3a6a3a, bottom: 0x4a4a3a, boots: 0x5a4a2a },
  mari:    { scale: 0.95, skin: pal.skinA, hair: 0xe8d090, hairStyle: 'long', top: 0xc84a2a, hood: 0xc84a2a, bottom: 0x2a3a4a, boots: 0x2a5a3a },
  even:    { scale: 0.98, skin: pal.skinD, hair: 0x14100c, top: 0xc8a030, bottom: 0x2a2a30, boots: 0xf0f0f0 },
  petter:  { scale: 1.0, skin: pal.skinB, hair: 0x9a7a50, top: 0x5a6a4a, hood: 0x5a6a4a, bottom: 0x3a3a42, boots: 0x2a2a2a, glasses: true },
};

// Startplasser i byen (null = skjult til et oppdrag trenger personen). Ingvild venter ved biblioteket.
export const HOMES = {
  ingvild: [-2.6, 18.2], vilde: null, mari: null, even: [-0.6, 19.4], petter: [-11.6, 10.4],
};
