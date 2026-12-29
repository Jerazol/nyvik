// Folket i akt IV – Nettet. Nyvik i vår tid. Etterkommerne av folka fra bygda bor her
// fortsatt, og de skriver på samme målform som slekta si alltid har gjort.
// SPRÅKREGEL: Målformen settes på FAMILIEN (se ../familier.js).
import { FAMILIES, BASE_PEOPLE } from '../familier.js';
export { FAMILIES };

export const PEOPLE = {
  ...BASE_PEOPLE,
  guro:     { name: 'Guro', family: 'heim', title: 'i praksis i Nyvik Tidende – storesøstera di' },
  viken:    { name: 'Anders Viken', family: 'viken', title: 'kontaktlærer' },
  tiril:    { name: 'Tiril', family: 'smed', title: 'i klassen din' },
  eirik:    { name: 'Eirik', family: 'smed', title: 'sykkelverkstedet' },
  hallgeir: { name: 'Hallgeir', family: 'vakt', title: 'politibetjent' },
  sander:   { name: 'Sander', family: 'sindre', title: 'i klassen din' },
  mari:     { name: 'Mari', family: 'fiskar', title: 'brygga' },
  even:     { name: 'Even', family: 'tilflytt', title: 'ny i klassen' },
  kaja:     { name: 'Kaja', family: 'nabo_kari', title: 'i klassen din' },
  petter:   { name: 'Petter', family: 'nabo_per', title: 'i klassen din' },
  elias:    { name: 'Elias', family: 'kremmer', title: "butikkeier, Kremmer'n" },
  solveig:  { name: 'Solveig Lie', family: 'sigrid', title: 'ordfører' },
  profilen: { name: '@sannheten_nyvik', family: 'ukjent', title: 'anonym profil' },
};

export const ROLES = {
  journalist: { name: 'Journalist', expect: ['sjekke kildene', 'skille fakta fra mening', 'ta hensyn til dem det skrives om'] },
};

export const IDLE = {
  guro:     ['Første regel i journalistikken: Sjekk, sjekk, dobbeltsjekk.', 'Et rykte er ikke en nyhet før noen har sjekket det.'],
  viken:    ['Nyvik har vært her i over tusen år. Nå er det dere som skriver historien videre.', 'Husk: Den som vet hvor informasjonen kommer fra, er vanskeligere å lure.'],
  tiril:    ['Alle i klassechatten snakkar om fontena.', 'Eg veit ikkje kva eg skal tru lenger.'],
  eirik:    ['Eg fiksar syklar, eg øydelegg ikkje fontener.', 'Kjeden din høyrest tørr ut. Kom innom ein dag.'],
  hallgeir: ['Vi har mykje å gjere om dagen – mest på grunn av ting folk har lese på nettet.', 'Ver varsam med kva du deler.'],
  sander:   ['Alt du gjør på nettet, setter spor.', 'Folk tror på alt de leser. Jeg vet det best.'],
  mari:     ['Fisken i fjorden har det fint. Det er folk på nettet eg er bekymra for.', 'Eg tok eit bilete av solnedgangen i går. Fint, ikkje sant?'],
  even:     ['Jeg flyttet hit i sommer. Alle her ser ut til å kjenne hverandre.', 'Jeg har ikke fått lov til å ha sosiale medier ennå.'],
  kaja:     ['Har du sett biletet eg tok? Det er så morosamt!'],
  petter:   ['Ikke spør hva som skjedde ved fontena. Bare … ikke spør.'],
  elias:    ["Velkommen til Kremmer'n! Familien min har drevet handel i Nyvik i mange hundre år."],
  solveig:  ['Grønn uke handlar om å ta vare på naturen i Nyvik. Fontena er grøn med vilje!', 'Som ordførar må eg lytte til alle – også dei som er sinte.'],
  profilen: ['…'],
};

const pal = { skinA: 0xf0c8a8, skinB: 0xe0b090, skinC: 0xc8946c, skinD: 0x8a5a3a };
export const LOOKS = {
  guro:     { skin: pal.skinA, hair: 0x8a5a30, hairStyle: 'ponytail', top: 0x2a4a6a, bottom: 0x2a2a30, boots: 0x3a2a1a, glasses: true },
  viken:    { width: 1.1, skin: pal.skinB, hair: 0x6a6a6a, beard: 0x6a6a6a, top: 0x6a5a4a, vest: 0x4a3a2a, bottom: 0x3a3a42, boots: 0x2a1a10 },
  tiril:    { scale: 0.92, skin: pal.skinA, hair: 0xb8601a, hairStyle: 'braids', top: 0x5a8a6a, hood: 0x5a8a6a, bottom: 0x2a3a5a, boots: 0xf0f0f0 },
  eirik:    { width: 1.15, skin: pal.skinA, hair: 0xb8601a, top: 0x4a4a52, apron: 0x2a2a2e, bottom: 0x2a3a5a, boots: 0x2a2a2a },
  hallgeir: { width: 1.15, skin: pal.skinB, hair: 0x3a2a20, top: 0x1a2a4a, vest: 0xd8e040, bottom: 0x1a2a4a, boots: 0x111111, cap: 0x1a2a4a },
  sander:   { scale: 0.95, skin: 0xd8a07a, hair: 0x1a1410, top: 0x2a5a9a, hood: 0x2a5a9a, bottom: 0x3a4a6a, boots: 0xf0f0f0 },
  mari:     { scale: 0.93, skin: pal.skinA, hair: 0xe8d090, hairStyle: 'long', top: 0xd8a030, bottom: 0x2a3a4a, boots: 0x2a5a3a },
  even:     { scale: 0.9, skin: pal.skinD, hair: 0x14100c, top: 0xa83a3a, hood: 0xa83a3a, bottom: 0x2a2a30, boots: 0xf0f0f0 },
  kaja:     { scale: 0.93, skin: pal.skinA, hair: 0xd8b060, hairStyle: 'ponytail', top: 0xb85a6a, bottom: 0x3a4a6a, boots: 0xf0f0f0 },
  petter:   { scale: 0.94, skin: pal.skinB, hair: 0x9a7a50, top: 0x6a7a5a, hood: 0x6a7a5a, bottom: 0x3a3a42, boots: 0x2a2a2a, glasses: true },
  elias:    { width: 1.25, skin: 0xe0b08a, hair: 0x6a6a6a, beard: 0x8a8a8a, top: 0xc8c0b0, apron: 0x2a5a3a, bottom: 0x3a3a42 },
  solveig:  { skin: pal.skinA, hair: 0x5a3a20, hairStyle: 'bun', top: 0x2a5a4a, dress: 0x2a5a4a, boots: 0x1a1a1a },
  profilen: { skin: 0xd8a07a, hair: 0x1a1410, top: 0x222226, hood: 0x222226, bottom: 0x222226, boots: 0x111111 },
};
// Startplasser i byen (null = skjult til et oppdrag trenger personen; { sit, face } = sitter der, vendt mot face)
export const HOMES = {
  guro: [2.6, 3.4], viken: [10.5, -26.2], tiril: [-3.2, 3.0], eirik: [13.2, -1.4], hallgeir: [-18.2, -0.8],
  sander: null, mari: [4.3, 39.5], even: [6.2, -24.8], kaja: [-9.35, 9.4, { sit: 0.48, face: [-8.6, 9.4] }], petter: [-12.15, 9.0, { sit: 0.48, face: [-11.4, 9.0] }],
  elias: [11.2, 17.6], solveig: [-8.4, -12.6], profilen: null,
};
