// Folket i 10. trinn, akt 3 – Storfjellet (bærekraftig utvikling).
// Akten skal kunne spilles uten at man har spilt 8. trinn eller de andre aktene: alle presenteres på nytt.
// SPRÅKREGEL: Målformen settes på FAMILIEN (se ../../familier.js).
// Samisk innhold: se docs/10trinn-samisk-faktasjekk.md. Alt som gjelder reindrift er merket «åpen»
// i docs/fakta/saf10_berekraft.json til det er kontrollert.
import { FAMILIES, BASE_PEOPLE } from '../../familier.js';
export { FAMILIES };

export const PEOPLE = {
  ...BASE_PEOPLE,
  ande:    { name: 'Ánde Sara', family: 'sara', title: 'i klassen din' },
  elle:    { name: 'Elle Sara', family: 'sara', title: 'reineier, mora til Ánde' },
  terje:   { name: 'Terje Holm', family: 'kraft', title: 'prosjektleder i kraftselskapet' },
  vilde:   { name: 'Vilde Myren', family: 'natur', title: 'miljøorganisasjon' },
  mari:    { name: 'Mari', family: 'fiskar', title: 'lærling på oppdrettsanlegget' },
  solveig: { name: 'Solveig Lie', family: 'sigrid', title: 'ordfører' },
  kaja:    { name: 'Kaja', family: 'nabo_kari', title: 'i klassen din' },
  even:    { name: 'Even', family: 'tilflytt', title: 'i klassen din' },
  tiril:   { name: 'Tiril', family: 'smed', title: 'i klassen din' },
};

export const IDLE = {
  ande:    ['Folk tror vi bare driver med rein. Jeg spiller fotball og gamer, jeg også.', 'Reinen bruker hele året på å flytte mellom beitene. Storfjellet er en del av den veien.'],
  elle:    ['Reindrift er en næring, med budsjett og regnskap – og med dyr som ikke leser kart.', 'GPS-halsbånd og snøscooter hjelper. Men det er fortsatt beitet som bestemmer.'],
  terje:   ['Vi vil bygge fornybar energi. Men vi må gjøre det på en måte folk kan leve med.', 'Ingen avgjørelse er tatt ennå. Det er derfor vi lytter.'],
  vilde:   ['Fornybar energi er bra. Men naturen vi byggjer ned, kjem ikkje att.', 'Eg har tal på fuglane her oppe. Vil du sjå?'],
  mari:    ['Eg byrja som lærling på anlegget i haust. Tidleg opp, men eg likar det.', 'Laksen er jobben min. Villaksen er det eg fiskar på fritida.'],
  solveig: ['Som ordførar må eg tenkje på arbeidsplassar, natur og folk – alt på ein gong.', 'Kommunestyret skal handsame saka om Storfjellet etter jul.'],
  kaja:    ['Eg har rekna ut fotavtrykket mitt. Det var mest flyreisa i sommar.', 'Vindkraft eller ikkje? Eg veit ærleg talt ikkje.'],
  even:    ['Jeg sykler til skolen. Mest fordi bussen går så sjelden.', 'Faren min jobber på anlegget. Han sier at det er bra for Nyvik.'],
  tiril:   ['Eg skal bli elektrikar. Det trengst mange av oss om vi skal byggje meir fornybart.'],
};

const pal = { skinA: 0xf0c8a8, skinB: 0xe0b090, skinC: 0xc8946c, skinD: 0x8a5a3a };
export const LOOKS = {
  ande:    { scale: 0.99, skin: pal.skinB, hair: 0x2a1c12, top: 0x2a4a3a, hood: 0x2a4a3a, bottom: 0x2a2a30, boots: 0x4a3a2a },
  elle:    { skin: pal.skinB, hair: 0x3a2a1a, hairStyle: 'ponytail', top: 0x8a2a2a, hood: 0x8a2a2a, bottom: 0x2a2a30, boots: 0x3a2a1a },
  terje:   { width: 1.1, skin: pal.skinA, hair: 0x8a8070, top: 0xe06a20, vest: 0xe06a20, bottom: 0x2a3a4a, boots: 0x2a2a2a, glasses: true },
  vilde:   { scale: 0.96, skin: pal.skinA, hair: 0xc89050, hairStyle: 'braids', top: 0x3a6a3a, hood: 0x3a6a3a, bottom: 0x4a4a3a, boots: 0x5a4a2a },
  mari:    { scale: 0.95, skin: pal.skinA, hair: 0xe8d090, hairStyle: 'long', top: 0xe0c020, bottom: 0x2a3a4a, boots: 0x2a5a3a },
  solveig: { skin: pal.skinA, hair: 0x5a3a20, hairStyle: 'bun', top: 0x2a5a4a, dress: 0x2a5a4a, boots: 0x1a1a1a },
  kaja:    { scale: 0.97, skin: pal.skinA, hair: 0xd8b060, hairStyle: 'long', top: 0x8a4a5a, bottom: 0x3a4a6a, boots: 0xf0f0f0 },
  even:    { scale: 0.98, skin: pal.skinD, hair: 0x14100c, top: 0xc8a030, bottom: 0x2a2a30, boots: 0xf0f0f0 },
  tiril:   { scale: 0.97, skin: pal.skinA, hair: 0xb8601a, hairStyle: 'braids', top: 0x3a6a8a, hood: 0x3a6a8a, bottom: 0x2a3a5a, boots: 0x2a2a2a },
};

// Startplasser i byen (null = skjult til et oppdrag trenger personen; { sit, face } = sitter der, vendt mot face)
export const HOMES = {
  ande: [9.0, -25.0], terje: [11.0, -24.0], vilde: [7.4, -23.6], kaja: [-9.35, 9.4, { sit: 0.48, face: [-8.6, 9.4] }], even: [6.2, -24.8], tiril: [-3.2, 3.0],
  mari: [4.3, 39.5], solveig: [-8.4, -12.6], elle: null,
};
