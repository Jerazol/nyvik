// Folket i norsk 8. trinn, akt 2 – Manuset. Nyvik i dag, oktober i 8. klasse. Akten skal kunne spilles
// alene: alle presenteres på nytt. Hanna er piken i manuset «Lykta» (rundt 1920) og finnes bare i
// fortellingsverdenen bak lovsteinen.
// SPRÅKREGEL: Målformen settes på FAMILIEN (se ../../familier.js). Ragna og Tiril skriver nynorsk; du,
// Gudrun, Petter, Hanna og fortelleren skriver bokmål. Hanna snakker som i 1920 (litt gammeldags bokmål).
import { FAMILIES, BASE_PEOPLE } from '../../familier.js';
export { FAMILIES };

export const PEOPLE = {
  ...BASE_PEOPLE,
  ragna:  { name: 'Ragna Lunde', family: 'lunde', title: 'bibliotekar ved Nyvik bibliotek' },
  gudrun: { name: 'Oldemor Gudrun', family: 'heim', title: 'født 1938' },
  tiril:  { name: 'Tiril', family: 'smed', title: 'i skriveklubben – skriv noveller' },
  petter: { name: 'Petter', family: 'nabo_per', title: 'i skriveklubben – leser helst tegneserier' },
  hanna:  { name: 'Hanna', family: 'heim', title: 'piken med lykta, rundt 1920' },
};

export const IDLE = {
  ragna:  ['Kjellaren luktar papir og fukt. Eg elskar det.', 'Ingen namn, ingen dato – berre ei historie som ventar.'],
  gudrun: ['Den håndskriften … jeg har sett den før, et sted.', 'Da jeg var liten, het det «aa» i alle bøkene på loftet.'],
  tiril:  ['Eg vil vite korleis det endar. Kven stod i båten?', 'Ein god historie treng eit problem. Elles skjer det ingenting.'],
  petter: ['En bok uten bilder er som en kamp uten ball.', 'Er en kokebok sakprosa? Den handler i hvert fall om noe ekte.'],
  hanna:  ['Far kommer snart. Han lovet det.', 'Lykten maa ikke slukne.'],
};

const pal = { skinA: 0xf0c8a8, skinB: 0xe0b090 };
export const LOOKS = {
  ragna:  { skin: pal.skinA, hair: 0xb8a070, hairStyle: 'bun', top: 0x3a6a5a, vest: 0xc8a060, bottom: 0x3a3a42, boots: 0x3a2818, glasses: true },
  gudrun: { scale: 0.86, skin: pal.skinA, hair: 0xe8e8e8, hairStyle: 'bun', top: 0x7a5a7a, dress: 0x4a4a5a, boots: 0x2a2a2a, glasses: true },
  tiril:  { scale: 0.93, skin: pal.skinA, hair: 0xb8601a, hairStyle: 'long', top: 0x3a6a8a, hood: 0x3a6a8a, bottom: 0x2a3a5a, boots: 0x2a2a2a },
  petter: { scale: 0.95, skin: pal.skinB, hair: 0x9a7a50, top: 0x5a6a4a, hood: 0x5a6a4a, bottom: 0x3a3a42, boots: 0x2a2a2a, glasses: true },
  hanna:  { scale: 0.82, skin: pal.skinA, hair: 0x7a5030, hairStyle: 'braids', top: 0x5a4a5a, dress: 0x4a3a3a, apron: 0x9a9080, scarf: 0x6a5a4a, boots: 0x2a1a10 },
};

// Startplasser (null = skjult til et oppdrag trenger personen). Oppdragene plasserer folk.
export const HOMES = { ragna: null, gudrun: null, tiril: null, petter: null, hanna: null };
