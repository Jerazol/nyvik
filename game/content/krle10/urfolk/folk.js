// Folket i KRLE 10. trinn, akt 1 – Det hellige landskapet. Nyvik i dag, to år etter 8. trinn, de første
// ukene i 10. klasse. Akten skal kunne spilles alene: alle presenteres på nytt.
// UTKAST: alt som handler om samisk religion og om familien Sara skal gjennomgås av en samisk fagperson
// (docs/10trinn-samisk-faktasjekk.md, avsnitt 8, og docs/fakta/krle10_urfolk.json).
// SPRÅKREGEL: Målformen settes på FAMILIEN (se ../../familier.js). Kaja og Tiril skriver nynorsk; du, Hedda,
// Ánde, Elle, Biret, Inga, Sander, Even og fortelleren skriver bokmål. Nordsamiske ord står i ⟨…⟩.
// Museumsverten Inga hører til en egen familie (ikke familien Sara), lagt til her til den kommer inn i
// den felles lista i familier.js.
import { FAMILIES as SHARED, BASE_PEOPLE } from '../../familier.js';
export const FAMILIES = { ...SHARED, museum: SHARED.museum ?? { name: 'Museumsvert Inga ved vandreutstillingen «Sápmi i dag»', lang: 'nb' } };

export const PEOPLE = {
  ...BASE_PEOPLE,
  hedda:  { name: 'Hedda Brekke', family: 'bibliotek', title: 'skolebibliotekar – leder Undringspodden' },
  ande:   { name: 'Ánde Sara', family: 'sara', title: 'i klassen din' },
  elle:   { name: 'Elle Sara', family: 'sara', title: 'reindriftsutøver, mora til Ánde' },
  biret:  { name: 'Biret Sara', family: 'sara', title: 'bestemora til Ánde, 98 år' },
  inga:   { name: 'Inga', family: 'museum', title: 'museumsvert, sørsamisk' },
  kaja:   { name: 'Kaja', family: 'nabo_kari', title: 'i klassen din' },
  tiril:  { name: 'Tiril', family: 'smed', title: 'i klassen din' },
  sander: { name: 'Sander', family: 'sindre', title: 'i klassen din' },
  even:   { name: 'Even', family: 'tilflytt', title: 'i klassen din' },
};

export const IDLE = {
  hedda:  ['Andre sesong av Undringspodden! Dere har vokst, og det har spørsmålene også.', 'Et godt intervju begynner med å lytte.'],
  ande:   ['Folk tror vi bare driver med rein. Jeg spiller fotball og gamer, jeg også.', 'Ikke alle samer er like. Ikke alle i familien min er enige heller.'],
  elle:   ['Reindrift er en jobb med budsjett, GPS og lange dager.', 'Jeg kan fortelle hva familien min sier. Ikke hva alle samer mener.'],
  biret:  ['Jeg har levd lenge nok til å se mye forandre seg.', 'Kaffen er klar. Sett deg.'],
  inga:   ['Utstillingen er laget sammen med samiske museer. Spør gjerne.', 'Gjenstandene her har en historie – og noen av dem har eiere som vil ha dem hjem.'],
  kaja:   ['Eg trudde «naturreligion» var eitt ord for ein ting. Det er det visst ikkje.', 'Kven skreiv kjeldene? Det er alltid det første eg spør om no.'],
  tiril:  ['Farmor seier at kyrkja òg er ein heilag stad. Det er interessant å samanlikne.', 'Eg likar at vi skal lytte meir enn vi skal forklare.'],
  sander: ['Jeg vet ikke hva jeg tror. Men jeg vil vite hva andre tror – og hvorfor.', 'Turistbrosjyren med «sjamantrommer» var ganske drøy.'],
  even:   ['Jeg flyttet hit fra byen. Her har stedene navn med historier i.', 'Det er rart hvor lite jeg visste om samene før.'],
};

const pal = { skinA: 0xf0c8a8, skinB: 0xe0b090, skinC: 0xc8946c };
export const LOOKS = {
  hedda:  { skin: pal.skinC, hair: 0x2a1a14, hairStyle: 'bun', top: 0x6a3a6a, bottom: 0x2a2a34, boots: 0x3a2a2a, glasses: true },
  ande:   { scale: 0.99, skin: pal.skinB, hair: 0x2a1c12, top: 0x2a4a3a, hood: 0x2a4a3a, bottom: 0x2a2a30, boots: 0x4a3a2a },
  elle:   { skin: pal.skinB, hair: 0x3a2a1a, hairStyle: 'ponytail', top: 0x5a6a3a, bottom: 0x2a2a30, boots: 0x2a2a2a, vest: 0x8a3a2a },
  biret:  { scale: 0.84, skin: pal.skinB, hair: 0xe0e0e0, hairStyle: 'bun', top: 0x4a5a7a, dress: 0x3a3a48, boots: 0x2a2a2a, glasses: true },
  inga:   { skin: pal.skinA, hair: 0x6a4a2a, hairStyle: 'long', top: 0x2a5a8a, bottom: 0x2a2a34, boots: 0x2a2a2a },
  kaja:   { scale: 0.98, skin: pal.skinA, hair: 0xd8b060, hairStyle: 'ponytail', top: 0xb85a6a, bottom: 0x3a4a6a, boots: 0xf0f0f0 },
  tiril:  { scale: 0.98, skin: pal.skinA, hair: 0xa8542a, hairStyle: 'braids', top: 0x3a6a5a, bottom: 0x2a2a34, boots: 0x3a2a1a },
  sander: { scale: 1.0, skin: 0xd8a07a, hair: 0x1a1410, top: 0x2a5a9a, hood: 0x2a5a9a, bottom: 0x3a4a6a, boots: 0xf0f0f0 },
  even:   { scale: 1.0, skin: pal.skinA, hair: 0x6a4a2a, top: 0x8a6a3a, bottom: 0x2a3a5a, boots: 0x2a2a2a },
};

// Startplasser i Nyvik (null = skjult til et oppdrag trenger personen). Hedda venter ved skoledøra.
export const HOMES = {
  hedda: null, ande: null, elle: null, biret: null, inga: null, kaja: null, tiril: null, sander: null, even: null,
};
