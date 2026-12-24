// Folket i KRLE 8. trinn, akt IV – Minnet. Nyvik i dag, i desember. Akten skal kunne spilles alene.
// LES FØR BRUK: Akten handler om antisemittisme i Norge og om Holocaust. Familien Stern snakker bare om livet
// i dag – spillet dikter ikke opp noen familiehistorie fra 1942. Historien fortelles med virkelige,
// dokumenterte hendelser (se docs/fakta/krle8_minnet.json).
// SPRÅKREGEL: Målformen settes på FAMILIEN. Torunn og Tiril skriver nynorsk; resten skriver bokmål.
// Representantene i 1814 og 1851 har ikke navn: De sier typiske synspunkter fra debattene, ikke sitater.
import { FAMILIES as SHARED, BASE_PEOPLE } from '../../familier.js';
export const FAMILIES = {
  ...SHARED,
  eidsvoll: { name: 'Riksforsamlingen på Eidsvoll 1814 (navnløse representanter)', lang: 'nb' },
  storting1851: { name: 'Stortinget i 1851 (navnløse representanter med typiske synspunkter fra debattene)', lang: 'nb' },
  museum: { name: 'Formidler i et museum (oppdiktet)', lang: 'nb' },
};

export const PEOPLE = {
  ...BASE_PEOPLE,
  noa:      { name: 'Noa Stern', family: 'stern', title: 'i klassen din' },
  ruth:     { name: 'Ruth', family: 'stern', title: 'bestemora til Noa' },
  rakel:    { name: 'Rakel Stern', family: 'stern', title: 'mora til Noa' },
  hedda:    { name: 'Hedda Brekke', family: 'bibliotek', title: 'skolebibliotekar – leder Undringspodden' },
  torunn:   { name: 'Torunn', family: 'smed', title: 'farmora til Tiril – aktiv i Nyvik kyrkje' },
  tiril:    { name: 'Tiril', family: 'smed', title: 'i klassen din' },
  sander:   { name: 'Sander', family: 'sindre', title: 'i klassen din' },
  president: { name: 'Presidenten', family: 'eidsvoll', title: 'i riksforsamlingen, 1814' },
  rep_a:    { name: 'En representant', family: 'storting1851', title: 'fra en kystby' },
  rep_b:    { name: 'En representant', family: 'storting1851', title: 'fra en bondebygd' },
  rep_c:    { name: 'En representant', family: 'storting1851', title: 'fra Christiania' },
  formidler: { name: 'Formidleren', family: 'museum', title: 'arbeider i museet' },
};

export const IDLE = {
  noa:      ['Det er litt rart å være den eneste jøden i klassen. Men det er fint når folk spør.', 'Snart er det hanukka. Da tenner vi ett lys til hver kveld.'],
  ruth:     ['Det er viktig å huske. Men det er like viktig å leve.', 'Spør meg gjerne om hvordan det er å være jøde i Norge i dag.'],
  rakel:    ['Vi har feiret hanukka i Norge i mange generasjoner.', 'Det beste mot fordommer er at folk blir kjent med hverandre.'],
  hedda:    ['Dette er tunge temaer. Det er lov å trenge en pause.', 'Vi skal være nøyaktige og rolige når vi snakker om dette.'],
  torunn:   ['Kyrkja var òg med på å stø opp om fordommar. Det må vi seie høgt.', 'Det tok lang tid før nokon bad om orsaking.'],
  tiril:    ['Eg visste ikkje at dette hadde skjedd i Noreg.', 'Kan vi gjere noko sjølv? Det trur eg vi kan.'],
  sander:   ['Jeg trodde alt dette skjedde langt unna.', 'Hvordan kan noen påstå at det ikke skjedde?'],
  president: ['Forsamlingen skal skrive en grunnlov for Norge.', 'Hvert ord i loven skal veies nøye.'],
  rep_a:    ['Handel med alle er bra for byen vår.', 'Jeg har lest Wergelands skrifter.'],
  rep_b:    ['Folket hjemme er redde for det nye.', 'Jeg må tenke på hva velgerne mine mener.'],
  rep_c:    ['En grunnlov som lover frihet, må gjelde alle.', 'Andre land har allerede åpnet grensene.'],
  formidler: ['Ta den tiden du trenger.', 'Her kan du lese og tenke i ro.'],
};

const pal = { skinA: 0xf0c8a8, skinB: 0xe0b090, skinC: 0xc8946c };
export const LOOKS = {
  noa:      { scale: 0.92, skin: pal.skinA, hair: 0x3a2418, hairStyle: 'long', top: 0x2a6a8a, hood: 0x2a6a8a, bottom: 0x2a2a34, boots: 0xf0f0f0 },
  ruth:     { scale: 0.94, skin: pal.skinA, hair: 0xc8c4bc, hairStyle: 'bun', top: 0x4a4a6a, dress: 0x3a3a52, boots: 0x2a2a2a, glasses: true },
  rakel:    { skin: pal.skinA, hair: 0x2a1a12, hairStyle: 'bun', top: 0x6a2a4a, bottom: 0x2a2a34, boots: 0x2a2a2a },
  hedda:    { skin: pal.skinC, hair: 0x2a1a14, hairStyle: 'bun', top: 0x6a3a6a, bottom: 0x2a2a34, boots: 0x3a2a2a, glasses: true },
  torunn:   { scale: 0.95, skin: pal.skinA, hair: 0xd0ccc4, hairStyle: 'short', top: 0x7a3a3a, vest: 0x5a4a6a, bottom: 0x3a3a42, boots: 0x3a2a1a },
  tiril:    { scale: 0.92, skin: pal.skinA, hair: 0xb8601a, hairStyle: 'braids', top: 0x5a8a6a, hood: 0x5a8a6a, bottom: 0x2a3a5a, boots: 0xf0f0f0 },
  sander:   { scale: 0.95, skin: 0xd8a07a, hair: 0x1a1410, top: 0x2a5a9a, hood: 0x2a5a9a, bottom: 0x3a4a6a, boots: 0xf0f0f0 },
  president: { skin: pal.skinA, hair: 0xe8e4dc, hairStyle: 'short', top: 0x1a1a2a, vest: 0xe8e0d0, bottom: 0xd8ccb0, boots: 0x1a1a1a },
  rep_a:    { skin: pal.skinB, hair: 0x6a4a2a, beard: 0x6a4a2a, top: 0x2a3a5a, vest: 0x8a6a3a, bottom: 0x3a3a42, boots: 0x1a1a1a },
  rep_b:    { skin: pal.skinA, hair: 0xb89a6a, top: 0x5a4a3a, vest: 0x3a5a3a, bottom: 0x4a3a2a, boots: 0x2a1a12 },
  rep_c:    { skin: pal.skinA, hair: 0x2a1a12, top: 0x1a1a24, vest: 0xd8c8a8, bottom: 0x2a2a34, boots: 0x1a1a1a, glasses: true },
  formidler: { skin: pal.skinC, hair: 0x1a1210, hairStyle: 'short', top: 0x2a2a30, bottom: 0x2a2a30, boots: 0x1a1a1a },
};

// Startplasser i Nyvik (null = skjult til et oppdrag trenger personen).
export const HOMES = {
  noa: null, ruth: [-23.6, -7.9], rakel: null, hedda: null, torunn: null, tiril: null, sander: null,
  president: null, rep_a: null, rep_b: null, rep_c: null, formidler: null,
};
