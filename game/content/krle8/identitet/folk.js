// Folket i KRLE 8. trinn, akt II – Hvem er jeg? Nyvik i dag, utover høsten i 8. klasse. Akten skal kunne
// spilles alene: alle presenteres på nytt.
// SPRÅKREGEL: Målformen settes på FAMILIEN (se ../../familier.js). Mari, Tiril og farmora Torunn,
// Kaja og mora Karin skriver nynorsk; du, Hedda, Sander, Even, Yasmin og fortelleren skriver bokmål.
import { FAMILIES, BASE_PEOPLE } from '../../familier.js';
export { FAMILIES };

export const PEOPLE = {
  ...BASE_PEOPLE,
  hedda:  { name: 'Hedda Brekke', family: 'bibliotek', title: 'skolebibliotekar – leder Undringspodden' },
  mari:   { name: 'Mari', family: 'fiskar', title: 'fisker – setter i stand en gammel robåt' },
  tiril:  { name: 'Tiril', family: 'smed', title: 'i klassen din' },
  torunn: { name: 'Torunn', family: 'smed', title: 'farmora til Tiril – med i Nyvik kyrkje' },
  kaja:   { name: 'Kaja', family: 'nabo_kari', title: 'i klassen din' },
  karin:  { name: 'Karin', family: 'nabo_kari', title: 'mora til Kaja – livssynshumanist og seremonileder' },
  yasmin: { name: 'Yasmin Haddad', family: 'haddad', title: 'farmasøyt på apoteket' },
  sander: { name: 'Sander', family: 'sindre', title: 'i klassen din' },
  even:   { name: 'Even', family: 'tilflytt', title: 'i klassen din – flyttet hit for tre år siden' },
};

export const IDLE = {
  hedda:  ['Jeg skal ikke fortelle deg hva som er sant. Jeg skal hjelpe deg å spørre godt.', 'Spørrekassa blir fullere for hver uke. Folk lurer på mye.'],
  mari:   ['Ein båt er aldri ferdig. Det er alltid ei planke som treng skifte.', 'Bestefar bygde denne båten. Eller – han bygde ein båt som liknar veldig på denne.'],
  tiril:  ['Smedslekta har vore i Nyvik i hundrevis av år. Seier farmor.', 'Eg likar å skru på syklar. Kanskje det ligg i blodet. Kanskje berre i verkstaden.'],
  torunn: ['Kom inn, kom inn. Kaffien er nettopp trekt.', 'Eg har sunge i kyrkjekoret i førti år.'],
  kaja:   ['Mamma held talar ved konfirmasjonar. Ho seier det er det finaste arbeidet ho har.', 'Eg veit ikkje heilt kva eg trur. Er det lov?'],
  karin:  ['Hagen er der eg tenkjer best.', 'Eg trur på menneska. Det er ikkje alltid lett, men eg prøver.'],
  yasmin: ['Husk å ta medisinen med mat!', 'Spør gjerne. Jeg liker folk som spør.'],
  sander: ['Jeg vet ikke hva jeg tror. Og det er greit.', 'Hvorfor skal alle ha et svar på alt?'],
  even:   ['Hvor kommer jeg fra egentlig? Det er ikke så lett å svare på når man har flyttet fire ganger.'],
};

const pal = { skinA: 0xf0c8a8, skinB: 0xe0b090, skinC: 0xc8946c, skinD: 0x8a5a3a };
export const LOOKS = {
  hedda:  { skin: pal.skinC, hair: 0x2a1a14, hairStyle: 'bun', top: 0x6a3a6a, bottom: 0x2a2a34, boots: 0x3a2a2a, glasses: true },
  mari:   { skin: pal.skinB, hair: 0x6a4a2a, hairStyle: 'ponytail', top: 0xe0a020, bottom: 0x2a3a4a, boots: 0x2a4a2a, cap: 0x2a4a6a },
  tiril:  { scale: 0.93, skin: pal.skinA, hair: 0xb05a2a, hairStyle: 'long', top: 0x3a5a3a, bottom: 0x2a2a34, boots: 0x3a2a1a, rolledSleeves: true },
  torunn: { skin: pal.skinA, hair: 0xd0d0cc, hairStyle: 'bun', top: 0x8a6a9a, bottom: 0x4a4a5a, boots: 0x2a2a2a, glasses: true },
  kaja:   { scale: 0.93, skin: pal.skinA, hair: 0xd8b060, hairStyle: 'ponytail', top: 0xb85a6a, bottom: 0x3a4a6a, boots: 0xf0f0f0 },
  karin:  { skin: pal.skinA, hair: 0xc8a050, hairStyle: 'short', top: 0x4a7a6a, bottom: 0x5a4a3a, boots: 0x3a2a1a, apron: 0x8a7a5a },
  yasmin: { skin: pal.skinC, hair: 0x1a1210, hairStyle: 'bun', scarf: 0x2a5a7a, top: 0xf4f4f4, bottom: 0x2a2a3a, boots: 0x2a2a2a },
  sander: { scale: 0.95, skin: 0xd8a07a, hair: 0x1a1410, top: 0x2a5a9a, hood: 0x2a5a9a, bottom: 0x3a4a6a, boots: 0xf0f0f0 },
  even:   { scale: 0.95, skin: pal.skinD, hair: 0x1a1210, top: 0xd0a030, bottom: 0x3a3a42, boots: 0x2a2a2a },
};

// Startplasser i Nyvik (null = skjult til et oppdrag trenger personen). Oppdragene plasserer folk selv.
export const HOMES = {
  hedda: null, mari: null, tiril: null, torunn: null, kaja: null, karin: null, yasmin: null, sander: null, even: null,
};
