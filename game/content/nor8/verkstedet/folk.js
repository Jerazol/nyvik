// Folket i norsk 8. trinn, akt 3 – Skriveverkstedet. Nyvik i dag, seinhøsten i 8. klasse. Biblioteket er
// fortsatt stengt for oppussing, men skriveklubben får bruke bakrommet. Akten skal kunne spilles alene.
// SPRÅKREGEL: Målformen settes på FAMILIEN (se ../../familier.js). Ragna og Tiril skriver nynorsk; du,
// Viken, Petter, Even, jenta i «Lykta» og fortelleren skriver bokmål – også i tekstene de har skrevet.
import { FAMILIES, BASE_PEOPLE } from '../../familier.js';
export { FAMILIES };

export const PEOPLE = {
  ...BASE_PEOPLE,
  ragna:  { name: 'Ragna Lunde', family: 'lunde', title: 'bibliotekar ved Nyvik bibliotek' },
  viken:  { name: 'Anders Viken', family: 'viken', title: 'norsklæreren din' },
  tiril:  { name: 'Tiril', family: 'smed', title: 'i klassen din – skriver noveller' },
  petter: { name: 'Petter', family: 'nabo_per', title: 'i klassen din – liker best å skrive replikker' },
  even:   { name: 'Even', family: 'tilflytt', title: 'i klassen din – ny i Nyvik' },
  jenta:  { name: 'Jenta med lykta', family: 'forteller', title: 'hovedpersonen i manuset «Lykta»' },
};

export const IDLE = {
  ragna:  ['Ei god forteljing viser meir enn ho seier.', 'Skriv først, rett etterpå. Ingen skriv ferdig på første forsøk.'],
  viken:  ['Ny replikk, ny linje. Det er en regel som gjør teksten lettere å lese.', 'Prøv å lese teksten din høyt for deg selv.'],
  tiril:  ['Eg byrjar alltid midt i noko. Det er mykje meir spennande.', 'Skildring er det vanskelegaste. Eg gløymer alltid lukta.'],
  petter: ['Jeg skriver bare replikker. Folk prater jo hele tiden!', 'Avsnitt? Er ikke det bare for å fylle sider?'],
  even:   ['Der jeg bodde før, hadde vi aldri skriveklubb.', 'Jeg liker når en fortelling starter på slutten.'],
  jenta:  ['Han kommer. Jeg vet at han kommer.', 'Lyset der ute – ser du det også?'],
};

const pal = { skinA: 0xf0c8a8, skinB: 0xe0b090, skinD: 0x8a5a3a };
export const LOOKS = {
  ragna:  { skin: pal.skinA, hair: 0xb8a070, hairStyle: 'bun', top: 0x3a6a5a, vest: 0xc8a060, bottom: 0x3a3a42, boots: 0x3a2818, glasses: true },
  viken:  { width: 1.1, skin: pal.skinB, hair: 0x6a6a6a, beard: 0x6a6a6a, top: 0x6a5a4a, vest: 0x4a3a2a, bottom: 0x3a3a42, boots: 0x2a1a10 },
  tiril:  { scale: 0.93, skin: pal.skinA, hair: 0xb8601a, hairStyle: 'long', top: 0x5a3a6a, bottom: 0x2a3a5a, boots: 0x2a2a2a },
  petter: { scale: 0.95, skin: pal.skinB, hair: 0x9a7a50, top: 0x5a6a4a, hood: 0x5a6a4a, bottom: 0x3a3a42, boots: 0x2a2a2a, glasses: true },
  even:   { scale: 0.93, skin: pal.skinD, hair: 0x14100c, top: 0xc8a030, bottom: 0x2a2a30, boots: 0x2a3a2a },
  jenta:  { scale: 0.86, skin: pal.skinA, hair: 0x6a4a2a, hairStyle: 'braids', dress: 0x4a3a4a, apron: 0xd8d0b8, top: 0x4a3a4a, boots: 0x2a1a10 },
};

// Startplasser (null = skjult til et oppdrag trenger personen). Oppdragene plasserer folk.
export const HOMES = { ragna: null, viken: null, tiril: null, petter: null, even: null, jenta: null };
