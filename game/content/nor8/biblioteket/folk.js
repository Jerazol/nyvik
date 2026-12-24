// Folket i norsk 8. trinn, akt 1 – Biblioteket. Nyvik i dag, starten av 8. klasse (samme år som
// samfunnsfag akt IV). Akten skal kunne spilles alene: alle presenteres på nytt.
// SPRÅKREGEL: Målformen settes på FAMILIEN (se ../../familier.js). Ragna, Tiril og Kaja skriver
// nynorsk; du, Viken, Sander, Petter, Even og fortelleren skriver bokmål. Det gjelder også tekstene de
// har skrevet (content/nor/tekster: feltet «by»).
import { FAMILIES, BASE_PEOPLE } from '../../familier.js';
export { FAMILIES };

export const PEOPLE = {
  ...BASE_PEOPLE,
  ragna:  { name: 'Ragna Lunde', family: 'lunde', title: 'bibliotekar ved Nyvik bibliotek' },
  viken:  { name: 'Anders Viken', family: 'viken', title: 'norsklæreren din' },
  tiril:  { name: 'Tiril', family: 'smed', title: 'i klassen din – skriver noveller' },
  kaja:   { name: 'Kaja', family: 'nabo_kari', title: 'i klassen din' },
  sander: { name: 'Sander', family: 'sindre', title: 'i klassen din' },
  petter: { name: 'Petter', family: 'nabo_per', title: 'i klassen din – leser helst ikke' },
  even:   { name: 'Even', family: 'tilflytt', title: 'i klassen din – ny i Nyvik' },
};

export const IDLE = {
  ragna:  ['Eit bibliotek utan folk er berre eit lager.', 'Har du funne noko å lese? Spør meg, så finn vi noko.'],
  viken:  ['En god leser stopper opp og spør: Hva betyr dette egentlig?', 'Det er lov å ikke skjønne alt første gang.'],
  tiril:  ['Eg har skrive tre noveller i sommar. Ingen av dei er ferdige.', 'Den beste setninga i ei bok er ofte den første.'],
  kaja:   ['Eg les alltid slutten først. Ikkje sei det til nokon.', 'Biblioteket luktar av måling no.'],
  sander: ['Kan vi ikke bare se filmen?', 'Jeg leser mye, bare ikke bøker. Telefonen teller vel?'],
  petter: ['Jeg leser helst ikke. Men tegneserier er greit.', 'Hvis teksten har bilder, er den halvveis lest.'],
  even:   ['Der jeg bodde før, var biblioteket i et kjøpesenter.', 'Jeg har aldri vært i en bokbuss før.'],
};

const pal = { skinA: 0xf0c8a8, skinB: 0xe0b090, skinC: 0xc8946c, skinD: 0x8a5a3a };
export const LOOKS = {
  ragna:  { skin: pal.skinA, hair: 0xb8a070, hairStyle: 'bun', top: 0x3a6a5a, vest: 0xc8a060, bottom: 0x3a3a42, boots: 0x3a2818, glasses: true },
  viken:  { width: 1.1, skin: pal.skinB, hair: 0x6a6a6a, beard: 0x6a6a6a, top: 0x6a5a4a, vest: 0x4a3a2a, bottom: 0x3a3a42, boots: 0x2a1a10 },
  tiril:  { scale: 0.93, skin: pal.skinA, hair: 0xb8601a, hairStyle: 'long', top: 0x3a6a8a, hood: 0x3a6a8a, bottom: 0x2a3a5a, boots: 0x2a2a2a },
  kaja:   { scale: 0.92, skin: pal.skinA, hair: 0xd8b060, hairStyle: 'long', top: 0x8a4a5a, bottom: 0x3a4a6a, boots: 0x2a3a2a },
  sander: { scale: 0.94, skin: 0xd8a07a, hair: 0x1a1410, top: 0x2a2a30, bottom: 0x3a4a6a, boots: 0xf0f0f0 },
  petter: { scale: 0.95, skin: pal.skinB, hair: 0x9a7a50, top: 0x5a6a4a, hood: 0x5a6a4a, bottom: 0x3a3a42, boots: 0x2a2a2a, glasses: true },
  even:   { scale: 0.93, skin: pal.skinD, hair: 0x14100c, top: 0xc8a030, bottom: 0x2a2a30, boots: 0x2a3a2a },
};

// Startplasser (null = skjult til et oppdrag trenger personen). Oppdragene plasserer folk.
export const HOMES = { ragna: null, viken: null, tiril: null, kaja: null, sander: null, petter: null, even: null };
