// Folket i KRLE 8. trinn, akt III – Pakta. Nyvik i dag, i november i 8. klasse. Akten skal kunne spilles
// alene: alle presenteres på nytt.
// SPRÅKREGEL: Målformen settes på FAMILIEN (se ../../familier.js). Torunn, Tiril og Kaja skriver nynorsk;
// du, familien Stern, Hedda, Sander, Lina, rabbineren og fortelleren skriver bokmål.
// Rabbineren er oppdiktet og har ikke navn fra noen virkelig menighet; familien hans legges til her.
import { FAMILIES as SHARED, BASE_PEOPLE } from '../../familier.js';
export const FAMILIES = { ...SHARED, synagoge: { name: 'Rabbineren i synagogen i byen (oppdiktet)', lang: 'nb' } };

export const PEOPLE = {
  ...BASE_PEOPLE,
  noa:      { name: 'Noa Stern', family: 'stern', title: 'i klassen din' },
  rakel:    { name: 'Rakel Stern', family: 'stern', title: 'mora til Noa – vokste opp i Oslo' },
  erik:     { name: 'Erik Stern', family: 'stern', title: 'faren til Noa' },
  ruth:     { name: 'Ruth', family: 'stern', title: 'bestemora til Noa' },
  torunn:   { name: 'Torunn', family: 'smed', title: 'farmora til Tiril – aktiv i Nyvik kyrkje' },
  tiril:    { name: 'Tiril', family: 'smed', title: 'i klassen din' },
  kaja:     { name: 'Kaja', family: 'nabo_kari', title: 'i klassen din' },
  sander:   { name: 'Sander', family: 'sindre', title: 'i klassen din' },
  lina:     { name: 'Lina Haddad', family: 'haddad', title: 'i klassen din' },
  hedda:    { name: 'Hedda Brekke', family: 'bibliotek', title: 'skolebibliotekar – leder Undringspodden' },
  rabbiner: { name: 'Rabbineren', family: 'synagoge', title: 'leder og lærer i synagogen i byen' },
};

export const IDLE = {
  noa:      ['Spør meg heller enn å gjette. Det er mye hyggeligere.', 'Jeg er jøde, og jeg liker fotball. Begge deler er sant.'],
  rakel:    ['Velkommen! Det er alltid plass til én til rundt bordet.', 'Jeg holder flere av reglene enn Noa. Det er greit for oss begge.'],
  erik:     ['Jeg er ikke jøde selv, men jeg har lært å bake challah. Det er det viktigste.', 'Hos oss har vi to tradisjoner i samme hus.'],
  ruth:     ['Spør i vei. Jeg har levd lenge nok til å ha hørt de fleste spørsmålene.', 'Fortellingene er gamle. Men vi forteller dem på nytt hvert år.'],
  torunn:   ['Eg kjenner att mange av forteljingane. Vi les dei i kyrkja òg.', 'Det er fint å høyre korleis andre held fast på det som er viktig for dei.'],
  tiril:    ['Farmor kan alle salmane utanåt. Eg kan nesten ingen.', 'Eg trudde synagoge og kyrkje var det same. Det er det ikkje.'],
  kaja:     ['Eg et ikkje kjøt, så eg forstår godt at mat kan vere viktig.', 'Kva skal vi ha på avslutninga? Eg stemmer for falafel.'],
  sander:   ['Jeg visste ikke at det fantes så mange måter å være jøde på.', 'Kan jeg spørre om det? Hedda sier det er greit å spørre.'],
  lina:     ['Jeg spiser halal. Det ligner litt på kosher, men ikke helt.', 'Det er fint når noen spør i stedet for å tro de vet.'],
  hedda:    ['Jeg skal ikke fortelle deg hva som er sant. Jeg skal hjelpe deg å spørre godt.', 'Et godt spørsmål åpner en dør. Et dårlig spørsmål lukker den.'],
  rabbiner: ['Velkommen. Spør om det du lurer på.', 'En rabbiner er en lærer, ikke en prest.'],
};

const pal = { skinA: 0xf0c8a8, skinB: 0xe0b090, skinC: 0xc8946c };
export const LOOKS = {
  noa:      { scale: 0.92, skin: pal.skinA, hair: 0x3a2418, hairStyle: 'long', top: 0x2a6a8a, hood: 0x2a6a8a, bottom: 0x2a2a34, boots: 0xf0f0f0 },
  rakel:    { skin: pal.skinA, hair: 0x2a1a12, hairStyle: 'bun', top: 0x6a2a4a, bottom: 0x2a2a34, boots: 0x2a2a2a },
  erik:     { skin: pal.skinB, hair: 0xb89a6a, beard: 0xa88a5a, top: 0x3a5a4a, bottom: 0x3a3a42, boots: 0x3a2a1a, glasses: true },
  ruth:     { scale: 0.94, skin: pal.skinA, hair: 0xc8c4bc, hairStyle: 'bun', top: 0x4a4a6a, dress: 0x3a3a52, boots: 0x2a2a2a, glasses: true },
  torunn:   { scale: 0.95, skin: pal.skinA, hair: 0xd0ccc4, hairStyle: 'short', top: 0x7a3a3a, vest: 0x5a4a6a, bottom: 0x3a3a42, boots: 0x3a2a1a },
  tiril:    { scale: 0.92, skin: pal.skinA, hair: 0xb8601a, hairStyle: 'braids', top: 0x5a8a6a, hood: 0x5a8a6a, bottom: 0x2a3a5a, boots: 0xf0f0f0 },
  kaja:     { scale: 0.93, skin: pal.skinA, hair: 0xd8b060, hairStyle: 'ponytail', top: 0xb85a6a, bottom: 0x3a4a6a, boots: 0xf0f0f0 },
  sander:   { scale: 0.95, skin: 0xd8a07a, hair: 0x1a1410, top: 0x2a5a9a, hood: 0x2a5a9a, bottom: 0x3a4a6a, boots: 0xf0f0f0 },
  lina:     { scale: 0.93, skin: pal.skinC, hair: 0x1a1210, hairStyle: 'ponytail', top: 0x8a6a2a, bottom: 0x2a2a34, boots: 0x2a2a2a },
  hedda:    { skin: pal.skinC, hair: 0x2a1a14, hairStyle: 'bun', top: 0x6a3a6a, bottom: 0x2a2a34, boots: 0x3a2a2a, glasses: true },
  rabbiner: { skin: pal.skinB, hair: 0x3a2a1a, beard: 0x3a2a1a, cap: 0x1a1a2a, top: 0x2a2a30, bottom: 0x2a2a30, boots: 0x1a1a1a, glasses: true },
};

// Startplasser i Nyvik (null = skjult til et oppdrag trenger personen). Noa venter utenfor huset sitt.
export const HOMES = {
  noa: [-23.6, -7.9], rakel: null, erik: null, ruth: null, torunn: null, tiril: null, kaja: null, sander: null, lina: null, hedda: null, rabbiner: null,
};
