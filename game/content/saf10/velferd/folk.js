// Folket i 10. trinn, akt 1 – Fellesskapet. Nyvik i dag, to år etter akt IV – og Nyvik i 1945.
// Akten skal kunne spilles uten at man har spilt 8. trinn: alle presenteres på nytt.
// SPRÅKREGEL: Målformen settes på FAMILIEN (se ../../familier.js).
import { FAMILIES, BASE_PEOPLE } from '../../familier.js';
export { FAMILIES };

export const PEOPLE = {
  ...BASE_PEOPLE,
  // i dag
  gudrun:   { name: 'Oldemor Gudrun', family: 'heim', title: 'født 1938' },
  guro:     { name: 'Guro', family: 'heim', title: 'sykepleierstudent i praksis på helsehuset – storesøstera di' },
  tiril:    { name: 'Tiril', family: 'smed', title: 'i klassen din' },
  sander:   { name: 'Sander', family: 'sindre', title: 'i klassen din' },
  kaja:     { name: 'Kaja', family: 'nabo_kari', title: 'i klassen din' },
  petter:   { name: 'Petter', family: 'nabo_per', title: 'i klassen din' },
  even:     { name: 'Even', family: 'tilflytt', title: 'i klassen din' },
  ande:     { name: 'Ánde', family: 'sara', title: 'i klassen din' },
  solveig:  { name: 'Solveig Lie', family: 'sigrid', title: 'ordfører' },
  // 1945 (Gudruns minne)
  gudrun_ung: { name: 'Gudrun', family: 'heim', title: '7 år' },
  ingrid:   { name: 'Ingrid', family: 'heim', title: 'mora til Gudrun' },
  anton:    { name: 'Gamle Anton', family: 'tilflytt', title: '78 år' },
  marta:    { name: 'Marta', family: 'fiskar', title: 'enke, fire barn' },
  tormod:   { name: 'Tormod', family: 'smed', title: 'anleggsarbeider' },
};

export const IDLE = {
  gudrun:  ['Da jeg var sju, hadde vi rasjoneringskort. Nå har dere apper for alt.', 'Jeg har betalt skatt i over femti år. Og nå får jeg hjelp tilbake. Slik skal det være.'],
  guro:    ['Jeg har praksis på helsehuset i høst. Vi er for få på jobb i dag igjen. Det blir flere eldre, og færre som kan jobbe.', 'Har du funnet noe til leksa?'],
  tiril:   ['Eg skal bli elektrikar. Vidaregåande skule er gratis, det òg.', 'Bestefar seier at skulen var mykje strengare før.'],
  sander:  ['Jeg skriver ikke anonymt på nettet lenger. Nå skriver jeg i skoleavisa.', 'Leksa? Jeg fant bussen. Og skolen. Det teller vel?'],
  kaja:    ['Mamma fekk jobb igjen etter at ho var sjuk lenge. NAV hjelpte henne.', 'Har du høyrt om vindkraftverket på Storfjellet? Alle snakkar om det.'],
  petter:  ['Bestemor sier at hun aldri hadde råd til tannlege da hun var liten.'],
  even:    ['Det er to år siden jeg flyttet hit. Nå er jeg ikke den nye lenger.', 'Jeg har en søster i barnehagen. Mamma sier at den er grunnen til at hun kan jobbe.'],
  ande:    ['Alle snakker om vindkraftverket på Storfjellet. Familien min har reinen sin der oppe.', 'Ordføreren sier at kraftverket gir penger til skole og sykehjem. Bestemor sier at noen ting ikke kan kjøpes for penger.'],
  solveig: ['Velferd kostar pengar. Vindkraftverket på Storfjellet kan gje kommunen nye inntekter.', 'Som ordførar må eg tenkje på alle – både dei unge og dei gamle.'],
  gudrun_ung: ['Mamma sier at vi skal få nytt hus til jul. Kanskje.'],
  ingrid:  ['Det er nok til alle hvis vi deler.'],
  anton:   ['Femti år på sjøen, og så ender man på fattigkassa.'],
  marta:   ['Ungane mine treng sko før vinteren.'],
  tormod:  ['Armen gror, seier doktoren. Men kven skal fø familien til då?'],
};

const pal = { skinA: 0xf0c8a8, skinB: 0xe0b090, skinC: 0xc8946c, skinD: 0x8a5a3a };
export const LOOKS = {
  gudrun:   { scale: 0.86, skin: pal.skinA, hair: 0xe8e8e8, hairStyle: 'bun', top: 0x7a5a7a, dress: 0x4a4a5a, boots: 0x2a2a2a, glasses: true },
  guro:     { skin: pal.skinA, hair: 0x8a5a30, hairStyle: 'ponytail', top: 0xe8f0f0, bottom: 0x6a9aa8, boots: 0xf0f0f0, glasses: true },
  tiril:    { scale: 0.97, skin: pal.skinA, hair: 0xb8601a, hairStyle: 'braids', top: 0x3a6a8a, hood: 0x3a6a8a, bottom: 0x2a3a5a, boots: 0x2a2a2a },
  sander:   { scale: 1.0, skin: 0xd8a07a, hair: 0x1a1410, top: 0x2a2a30, bottom: 0x3a4a6a, boots: 0xf0f0f0 },
  kaja:     { scale: 0.97, skin: pal.skinA, hair: 0xd8b060, hairStyle: 'long', top: 0x8a4a5a, bottom: 0x3a4a6a, boots: 0xf0f0f0 },
  petter:   { scale: 1.0, skin: pal.skinB, hair: 0x9a7a50, top: 0x5a6a4a, hood: 0x5a6a4a, bottom: 0x3a3a42, boots: 0x2a2a2a, glasses: true },
  even:     { scale: 0.98, skin: pal.skinD, hair: 0x14100c, top: 0xc8a030, bottom: 0x2a2a30, boots: 0xf0f0f0 },
  ande:     { scale: 0.99, skin: pal.skinB, hair: 0x2a1c12, top: 0x2a4a3a, hood: 0x2a4a3a, bottom: 0x2a2a30, boots: 0x4a3a2a },
  solveig:  { skin: pal.skinA, hair: 0x5a3a20, hairStyle: 'bun', top: 0x2a5a4a, dress: 0x2a5a4a, boots: 0x1a1a1a },
  gudrun_ung: { scale: 0.62, headScale: 1.12, skin: pal.skinA, hair: 0xc8a060, hairStyle: 'braids', top: 0x8a6a5a, dress: 0x6a4a3a, boots: 0x3a2a1a },
  ingrid:   { skin: pal.skinA, hair: 0x7a5a30, hairStyle: 'bun', top: 0x6a6a5a, dress: 0x4a4a42, boots: 0x2a2018, scarf: 0x8a3a2a },
  anton:    { scale: 0.92, width: 0.95, skin: pal.skinB, hair: 0xd8d8d8, beard: 0xb0aca4, top: 0x3a3a3a, vest: 0x2a2a2a, bottom: 0x2a2a2a, boots: 0x1a1a1a },
  marta:    { skin: pal.skinA, hair: 0x4a3020, hairStyle: 'bun', top: 0x3a4a5a, dress: 0x2a3440, boots: 0x2a2018, scarf: 0x5a5a4a },
  tormod:   { width: 1.15, skin: pal.skinB, hair: 0x6a4a2a, top: 0x5a5040, bottom: 0x3a3a3a, boots: 0x2a2018, rolledSleeves: true },
};

// Startplasser i dag (null = skjult til et oppdrag trenger personen; { sit, face } = sitter der, vendt mot face)
export const HOMES = {
  gudrun: [3.7, 4.66, { sit: 0.52, face: [0, 0] }], guro: [1.4, 5.0], tiril: [-3.2, 3.0], sander: [9.0, 19.0], kaja: [-9.35, 9.4, { sit: 0.48, face: [-8.6, 9.4] }], petter: [-12.15, 9.0, { sit: 0.48, face: [-11.4, 9.0] }],
  even: [6.2, -24.8], ande: [8.4, -25.6], solveig: [-8.4, -12.6],
  gudrun_ung: null, ingrid: null, anton: null, marta: null, tormod: null,
};

// The people who live in the present (hidden during the trip to 1945) and in 1945.
export const PRESENT = ['gudrun', 'guro', 'tiril', 'sander', 'kaja', 'petter', 'even', 'ande', 'solveig'];
export const PAST = ['gudrun_ung', 'ingrid', 'anton', 'marta', 'tormod'];
