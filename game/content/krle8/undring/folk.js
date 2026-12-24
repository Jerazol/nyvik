// Folket i KRLE 8. trinn, akt I – Undringa. Nyvik i dag, de første ukene i 8. klasse – og Athen rundt
// år 400 før vår tidsregning, gjennom lovsteinen. Akten skal kunne spilles alene: alle presenteres på nytt.
// SPRÅKREGEL: Målformen settes på FAMILIEN (se ../../familier.js). Kaja skriver nynorsk; du, Guro, Liv,
// Petter, Sander, Hedda, folket i Athen og fortelleren skriver bokmål.
import { FAMILIES, BASE_PEOPLE } from '../../familier.js';
export { FAMILIES };

export const PEOPLE = {
  ...BASE_PEOPLE,
  guro:     { name: 'Guro', family: 'heim', title: 'storesøstera di' },
  liv:      { name: 'Liv', family: 'nabo_per', title: 'Petters lillesøster, 5 år' },
  petter:   { name: 'Petter', family: 'nabo_per', title: 'i klassen din' },
  sander:   { name: 'Sander', family: 'sindre', title: 'i klassen din' },
  kaja:     { name: 'Kaja', family: 'nabo_kari', title: 'i klassen din' },
  hedda:    { name: 'Hedda Brekke', family: 'bibliotek', title: 'skolebibliotekar – leder Undringspodden' },
  sokrates: { name: 'Sokrates', family: 'athen', title: 'filosof i Athen' },
  kriton:   { name: 'Kriton', family: 'athen', title: 'Sokrates’ gamle venn' },
  lysis:    { name: 'Lysis', family: 'athen', title: 'en ung gutt i Athen' },
  melitta:  { name: 'Melitta', family: 'athen', title: 'en athener ved alteret' },
};

export const IDLE = {
  guro:     ['Liv spør om alt. Jeg mener ALT.', 'Første regel når man passer barn: Svar så godt du kan. Andre regel: Ha med deg is.'],
  liv:      ['Hvorfor?', 'Men hvorfor DET da?', 'Jeg vet ikke hva jeg skal spørre om nå. Jo, hvorfor?'],
  petter:   ['Liv har spurt meg hvorfor jeg finnes. Jeg svarte «fordi». Hun godtok det ikke.', 'Jeg trodde filosofi var noe gamle menn med skjegg drev med.'],
  sander:   ['Jeg lyver aldri. Nesten aldri. Det kommer an på hva du mener med å lyve.', 'Hvorfor skal vi spørre når vi kan google?'],
  kaja:     ['Det er eit godt spørsmål. Men kva meiner du eigentleg?', 'Eg likar når nokon spør tilbake. Då må eg tenkje.'],
  hedda:    ['Et godt spørsmål er verdt mer enn ti raske svar.', 'Biblioteket er fullt av folk som var uenige med hverandre. Det er det fine med det.'],
  sokrates: ['Jeg vet én ting: at jeg ingenting vet.', 'Et liv uten undring er ikke verdt å leve, mener jeg.'],
  kriton:   ['Han hører ikke på meg. Han hører bare på argumentene.'],
  lysis:    ['Sokrates spør så mye at hodet mitt verker. Men jeg vil høre mer.'],
  melitta:  ['Vi bærer fram honningkake til gudene. Det har familien min alltid gjort.'],
};

const pal = { skinA: 0xf0c8a8, skinB: 0xe0b090, skinC: 0xc8946c, skinD: 0x8a5a3a };
export const LOOKS = {
  guro:     { skin: pal.skinA, hair: 0x8a5a30, hairStyle: 'ponytail', top: 0x2a4a6a, bottom: 0x2a2a30, boots: 0x3a2a1a, glasses: true },
  liv:      { scale: 0.6, skin: pal.skinB, hair: 0xb89060, hairStyle: 'braids', ribbon: 0xe8b020, top: 0xe85a6a, bottom: 0x3a5a9a, boots: 0xe8e020 },
  petter:   { scale: 0.94, skin: pal.skinB, hair: 0x9a7a50, top: 0x6a7a5a, hood: 0x6a7a5a, bottom: 0x3a3a42, boots: 0x2a2a2a, glasses: true },
  sander:   { scale: 0.95, skin: 0xd8a07a, hair: 0x1a1410, top: 0x2a5a9a, hood: 0x2a5a9a, bottom: 0x3a4a6a, boots: 0xf0f0f0 },
  kaja:     { scale: 0.93, skin: pal.skinA, hair: 0xd8b060, hairStyle: 'ponytail', top: 0xb85a6a, bottom: 0x3a4a6a, boots: 0xf0f0f0 },
  hedda:    { skin: pal.skinC, hair: 0x2a1a14, hairStyle: 'bun', top: 0x6a3a6a, bottom: 0x2a2a34, boots: 0x3a2a2a, glasses: true },
  // Athens: a chiton (a long tunic) is drawn as a top and a long skirt in the same colour, sandals
  sokrates: { body: 'm', scale: 0.96, width: 1.18, headScale: 1.06, skin: pal.skinC, hair: 0x9a9890, hairStyle: 'bald', beard: 0xa8a49a, top: 0xd8ccb0, dress: 0xd8ccb0, boots: 0x7a5a3a },
  kriton:   { body: 'm', skin: pal.skinC, hair: 0xb8b4aa, beard: 0xb8b4aa, top: 0x8a3a3a, dress: 0x8a3a3a, belt: 0xc8a040, boots: 0x5a3a2a },
  lysis:    { body: 'm', scale: 0.78, skin: pal.skinC, hair: 0x2a1a10, top: 0xe8e0cc, dress: 0xe8e0cc, boots: 0x7a5a3a },
  melitta:  { skin: pal.skinC, hair: 0x2a1a10, hairStyle: 'bun', scarf: 0x6a7a9a, top: 0x6a7a9a, dress: 0x6a7a9a, boots: 0x7a5a3a },
};

// Startplasser i Nyvik (null = skjult til et oppdrag trenger personen). Guro og Liv står ved brygga.
export const HOMES = {
  guro: [4.6, 34.6], liv: [3.4, 35.2], petter: null, sander: null, kaja: null, hedda: null,
  sokrates: null, kriton: null, lysis: null, melitta: null,
};
