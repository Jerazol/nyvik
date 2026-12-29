// Folket i 10. trinn, akt 4 – Sápmi. Nyvik i dag, og internatskolen i 1936 (Birets minne).
// Akten skal kunne spilles uten 8. trinn og uten de andre 10.-trinnsaktene: alle presenteres på nytt.
// SPRÅKREGEL: Målformen settes på FAMILIEN (se ../../familier.js).
// Familien Sara er nordsamisk. Når de snakker norsk, skriver de bokmål. Samiske ord står i begrepsboka,
// og alle samiske ord og navn skal sjekkes av en samisk fagperson (docs/10trinn-samisk-faktasjekk.md, 1.1–1.4).
// Ingen i akten har på seg kofte (gákti): det skal bare vises ved rette anledninger og etter samisk råd (5.1).
import { FAMILIES, BASE_PEOPLE } from '../../familier.js';
export { FAMILIES };

export const PEOPLE = {
  ...BASE_PEOPLE,
  // i dag
  ande:     { name: 'Ánde Sara', family: 'sara', title: 'i klassen din' },
  elle:     { name: 'Elle Sara', family: 'sara', title: 'reindriftsutøver, mora til Ánde' },
  biret:    { name: 'Biret Sara', family: 'sara', title: 'bestemora til Ánde, 98 år' },
  solveig:  { name: 'Solveig Lie', family: 'sigrid', title: 'ordfører' },
  terje:    { name: 'Terje Holm', family: 'kraft', title: 'prosjektleder i kraftselskapet' },
  vilde:    { name: 'Vilde Myren', family: 'natur', title: 'naturvernorganisasjonen' },
  even:     { name: 'Even', family: 'tilflytt', title: 'i klassen din' },
  ristin:   { name: 'Ristin', family: 'sametinget', title: 'sametingsrepresentant' },
  redaktor: { name: 'Bente Moen', family: 'redaksjon', title: 'redaktør i Nyvik Tidende' },
  // 1936 (Birets minne)
  biret_ung: { name: 'Biret', family: 'sara', title: '8 år' },
  dahl:     { name: 'Frøken Dahl', family: 'internat', title: 'lærerinne ved internatskolen' },
};

export const IDLE = {
  ande:     ['Telefonen piper. Én av simlene med GPS-halsbånd har gått over veien igjen.', 'Vi har snøscooter, firehjuling og drone. Reindrift i dag er ikke som i gamle bilder.'],
  elle:     ['Sommeren og kalvinga er travel tid. Da må flokken få ro.', 'Vi er ikke enige om alt i familien heller. Det er lov.'],
  biret:    ['Jeg har sett mye forandre seg i Nyvik. Noe til det bedre.', 'Ánde lærer samisk på skolen nå. Det gjør meg glad.'],
  solveig:  ['Kommunen treng nye inntekter. Men vi må gjere dette rett.', 'Som ordførar må eg lytte til alle sider.'],
  terje:    ['Vi vil ha en god dialog med alle som bruker området.', 'Norge trenger mer fornybar strøm. Spørsmålet er hvor.'],
  vilde:    ['Fjellet er heim for fuglar og dyr – ikkje berre ein stad for turbinar.', 'Fornybar energi er bra. Men naturen er òg ein ressurs.'],
  even:     ['Hvis kraftverket kommer, blir det jobber. Jeg vil gjerne bo i Nyvik når jeg blir voksen.'],
  ristin:   ['Sametinget er valgt av samene selv. Vi snakker samenes sak.'],
  redaktor: ['En god sak har minst to kilder. Helst flere.', 'Guro var hos oss i praksis en gang. Hun lærte fort å sjekke kildene.'],
  biret_ung: ['…'],
  dahl:     ['Her snakker vi norsk. Det er reglene.'],
};

const pal = { skinA: 0xf0c8a8, skinB: 0xe0b090, skinC: 0xc8946c, skinD: 0x8a5a3a };
export const LOOKS = {
  ande:     { scale: 0.99, skin: pal.skinB, hair: 0x2a1c12, top: 0x2a4a3a, hood: 0x2a4a3a, bottom: 0x2a2a30, boots: 0x4a3a2a },
  elle:     { skin: pal.skinB, hair: 0x3a2a1a, hairStyle: 'ponytail', top: 0x5a6a3a, bottom: 0x2a2a30, boots: 0x2a2a2a, vest: 0x8a3a2a },
  biret:    { scale: 0.84, skin: pal.skinB, hair: 0xe0e0e0, hairStyle: 'bun', top: 0x4a5a7a, dress: 0x3a3a48, boots: 0x2a2a2a, glasses: true },
  solveig:  { skin: pal.skinA, hair: 0x5a3a20, hairStyle: 'bun', top: 0x2a5a4a, dress: 0x2a5a4a, boots: 0x1a1a1a },
  terje:    { width: 1.05, skin: pal.skinA, hair: 0x8a6a4a, top: 0x3a4a6a, bottom: 0x2a2a30, boots: 0x1a1a1a, glasses: true },
  vilde:    { skin: pal.skinA, hair: 0xb8801a, hairStyle: 'braids', top: 0x3a7a4a, hood: 0x3a7a4a, bottom: 0x3a3a2a, boots: 0x4a3a2a },
  even:     { scale: 0.98, skin: pal.skinD, hair: 0x14100c, top: 0xc8a030, bottom: 0x2a2a30, boots: 0xf0f0f0 },
  ristin:   { skin: pal.skinB, hair: 0x2a1a10, hairStyle: 'long', top: 0x1a3a6a, dress: 0x1a3a6a, boots: 0x1a1a1a },
  redaktor: { skin: pal.skinA, hair: 0x6a6a6a, hairStyle: 'bun', top: 0x3a3a42, bottom: 0x2a2a30, boots: 0x1a1a1a, glasses: true },
  biret_ung: { scale: 0.6, headScale: 1.12, skin: pal.skinB, hair: 0x2a1a10, hairStyle: 'braids', top: 0x6a6a7a, dress: 0x4a4a58, boots: 0x3a2a1a },
  dahl:     { skin: pal.skinA, hair: 0x6a4a2a, hairStyle: 'bun', top: 0x2a2a30, dress: 0x2a2a30, boots: 0x1a1a1a },
};

// Startplasser (null = skjult til et oppdrag trenger personen; { sit, face } = sitter der, vendt mot face)
export const HOMES = {
  ande: [-3.5, 4.81, { sit: 0.52, face: [0, 0] }], elle: null, biret: null, solveig: [-8.4, -12.6], terje: null, vilde: null, even: [6.2, -24.8],
  ristin: null, redaktor: null, biret_ung: null, dahl: null,
};
