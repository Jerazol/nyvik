// Folket i norsk 10. trinn, akt 2 – Smia. Nyvik i dag, to år etter 8. klasse (samme år som samfunnsfag
// 10. trinn). Akten skal kunne spilles alene: alle presenteres på nytt.
// SPRÅKREGEL: Målformen settes på FAMILIEN (se ../../familier.js). Olav og Tiril (smedfamilien) og ordfører
// Solveig Lie skriver nynorsk; du, Even og fortelleren skriver bokmål. Even prøver seg på nynorsk i oppslaget
// sitt – den teksten er bevisst full av bokmålsformer og er merket nolint (content/nor/tekster/nor10_smia_oppslag.js).
import { FAMILIES, BASE_PEOPLE } from '../../familier.js';
export { FAMILIES };

export const PEOPLE = {
  ...BASE_PEOPLE,
  olav:    { name: 'Olav', family: 'smed', title: 'bestefaren til Tiril – driver Smia' },
  tiril:   { name: 'Tiril', family: 'smed', title: 'i klassen din – skriver noveller på nynorsk' },
  solveig: { name: 'Solveig Lie', family: 'sigrid', title: 'ordfører i Nyvik' },
  even:    { name: 'Even', family: 'tilflytt', title: 'i klassen din – lærer nynorsk som sidemål' },
};

export const IDLE = {
  olav:    ['Jern og ord: begge må smiast medan dei er varme.', 'Eg har stått ved denne essa sidan eg var fjorten.', 'Ein god smed tel slaga. Ein god skrivar tel endingane.'],
  tiril:   ['Bestefar seier at nynorsk er eit handverk. Eg seier at det er morsamt.', 'Hokjønn er ikkje vanskeleg. Tenk på ei sol, ei øks, ei bok.'],
  solveig: ['Kommunen skal skrive så folk forstår – på begge målformene.', 'Eg handla min første kniv her for førti år sidan.'],
  even:    ['Jeg skriver «ikke» når jeg skal skrive nynorsk. Hver gang.', 'Olav sier at nynorsk er et håndverk. Da er jeg fortsatt i lære.'],
};

const pal = { skinA: 0xf0c8a8, skinB: 0xe0b090, skinC: 0xc8946c, skinD: 0x8a5a3a };
export const LOOKS = {
  olav:    { width: 1.15, skin: pal.skinB, hair: 0xb8b8b0, beard: 0xc8c8c0, top: 0x5a4a3a, apron: 0x3a2a1e, bottom: 0x2a2a30, boots: 0x2a1a10, rolledSleeves: true },
  tiril:   { scale: 0.97, skin: pal.skinA, hair: 0xb8601a, hairStyle: 'braids', top: 0x3a6a8a, hood: 0x3a6a8a, bottom: 0x2a3a5a, boots: 0x2a2a2a },
  solveig: { skin: pal.skinA, hair: 0x5a3a20, hairStyle: 'bun', top: 0x2a5a4a, dress: 0x2a5a4a, boots: 0x1a1a1a },
  even:    { scale: 0.98, skin: pal.skinD, hair: 0x14100c, top: 0xc8a030, bottom: 0x2a2a30, boots: 0xf0f0f0 },
};

// Startplasser (null = skjult til et oppdrag trenger personen). Oppdragene plasserer folk.
export const HOMES = { olav: null, tiril: null, solveig: null, even: null };
