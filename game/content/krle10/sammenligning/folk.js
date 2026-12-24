// Folket i KRLE 10. trinn, akt 3 – Lysfestene. Nyvik i desember, 10. klasse. Akten skal kunne spilles alene:
// alle presenteres på nytt. Innsiderne kjenner vi fra de andre aktene (Torunn og Karin fra 8. trinn,
// familien Stern fra akt III–IV, Abi fra akt 2, Ánde fra akt 1).
// SPRÅKREGEL: Målformen settes på FAMILIEN (se ../../familier.js). Torunn og Tiril (smed), Karin og Kaja
// (nabo_kari) og sokneprest Marit Aune (kyrkja) skriver nynorsk; du, Hedda, Noa, Rakel, Abi, Kumaran,
// Ánde, Sander og fortelleren skriver bokmål.
import { FAMILIES, BASE_PEOPLE } from '../../familier.js';
export { FAMILIES };

export const PEOPLE = {
  ...BASE_PEOPLE,
  hedda:   { name: 'Hedda Brekke', family: 'bibliotek', title: 'skolebibliotekar – leder Undringspodden' },
  torunn:  { name: 'Torunn', family: 'smed', title: 'farmora til Tiril – med i Nyvik kyrkje' },
  marit:   { name: 'Marit Aune', family: 'kyrkja', title: 'sokneprest i Nyvik kyrkje' },
  karin:   { name: 'Karin', family: 'nabo_kari', title: 'mora til Kaja – livssynshumanist og seremonileiar' },
  rakel:   { name: 'Rakel Stern', family: 'stern', title: 'mora til Noa' },
  noa:     { name: 'Noa Stern', family: 'stern', title: 'i klassen din' },
  abi:     { name: 'Abi Sivakumar', family: 'sivakumar', title: 'i klassen din' },
  kumaran: { name: 'Kumaran Sivakumar', family: 'sivakumar', title: 'faren til Abi' },
  ande:    { name: 'Ánde Sara', family: 'sara', title: 'i klassen din' },
  tiril:   { name: 'Tiril', family: 'smed', title: 'i klassen din' },
  kaja:    { name: 'Kaja', family: 'nabo_kari', title: 'i klassen din' },
  sander:  { name: 'Sander', family: 'sindre', title: 'i klassen din' },
};

export const IDLE = {
  hedda:   ['Siste episode i år! Hva vil du sammenligne?', 'En god sammenligning viser både likheter og ulikheter.'],
  torunn:  ['Adventstida er ei ventetid for meg. Eg tenner eitt lys til kvar søndag.', 'Barnebarna mine trur ikkje alle det same som eg. Det er heilt i orden.'],
  marit:   ['Kyrkjedøra står open. Alle er velkomne inn, også dei som berre vil sjå.', 'Eg kan fortelje kva advent betyr for meg – ikkje kva du skal tru.'],
  karin:   ['Eg trur ikkje på nokon gud, men eg treng òg lys i mørketida.', 'Vintersolkverv er ein fin grunn til å samlast.'],
  rakel:   ['Hanukka handler om et lys som varte lenger enn noen trodde.', 'Hjemme hos oss gjør vi det på vår måte. Andre jøder gjør det annerledes.'],
  noa:     ['Folk tror Hanukka er «jødisk jul». Det er det ikke!', 'Jeg liker å tenne lysene, og jeg liker smultringene enda bedre.'],
  abi:     ['Vi feiret Deepavali i oktober, men jeg tar med lampene på lysfesten.', 'Paati sier at lyset vinner over mørket. Jeg tenker mest på familien.'],
  kumaran: ['Oljelampene heter ⟨vilakku⟩ hjemme hos oss. Mange sier diya.', 'Tenk at Nyvik har en lysfest med fire tradisjoner!'],
  ande:    ['Jeg er ikke ekspert på alle samer. Bare på familien min, og knapt det.', 'Mørketida er lang der besteforeldrene mine bor.'],
  tiril:   ['Eg skal gå i luciatoget i morgon. Eg er litt nervøs.', 'Farmor er meir kristen enn meg. Vi pratar om det, og det går fint.'],
  kaja:    ['Mamma held tale ved solkvervbålet. Ho øver på kjøkenet.', 'Eg likar at alle bodane er så ulike.'],
  sander:  ['Er jula kristen eller norsk? Jeg vet ikke, men jeg elsker ribbe.', 'Jeg vet ikke hva jeg tror. Men jeg vil vite hva andre tror.'],
};

const pal = { skinA: 0xf0c8a8, skinB: 0xe0b090, skinC: 0xc8946c, skinD: 0x9a6a4a };
export const LOOKS = {
  hedda:   { skin: pal.skinC, hair: 0x2a1a14, hairStyle: 'bun', top: 0x6a3a6a, bottom: 0x2a2a34, boots: 0x3a2a2a, glasses: true },
  torunn:  { scale: 0.95, skin: pal.skinA, hair: 0xd0ccc4, hairStyle: 'short', top: 0x7a3a3a, vest: 0x5a4a6a, bottom: 0x3a3a42, boots: 0x3a2a1a },
  marit:   { skin: pal.skinA, hair: 0x8a6a4a, hairStyle: 'bun', top: 0x1a1a22, bottom: 0x1a1a22, boots: 0x1a1a1a },
  karin:   { skin: pal.skinA, hair: 0xc8a050, hairStyle: 'short', top: 0x4a7a6a, bottom: 0x5a4a3a, boots: 0x3a2a1a },
  rakel:   { skin: pal.skinA, hair: 0x2a1a12, hairStyle: 'bun', top: 0x6a2a4a, bottom: 0x2a2a34, boots: 0x2a2a2a },
  noa:     { scale: 0.97, skin: pal.skinA, hair: 0x3a2418, hairStyle: 'long', top: 0x2a6a8a, hood: 0x2a6a8a, bottom: 0x2a2a34, boots: 0xf0f0f0 },
  abi:     { scale: 0.96, skin: 0x9a6a48, hair: 0x14100c, hairStyle: 'braids', ribbon: 0xe8a020, top: 0x6a3a8a, hood: 0x6a3a8a, bottom: 0x2a2a34, boots: 0xf0f0f0, eyes: 0x3a2a1a },
  kumaran: { body: 'm', skin: 0x8a5a3a, hair: 0x1a1410, top: 0xdde6f0, bottom: 0x3a3a44, boots: 0x2a1a12, glasses: true, eyes: 0x3a2a1a },
  ande:    { scale: 0.99, skin: pal.skinB, hair: 0x2a1c12, top: 0x2a4a3a, hood: 0x2a4a3a, bottom: 0x2a2a30, boots: 0x4a3a2a },
  tiril:   { scale: 0.98, skin: pal.skinA, hair: 0xa8542a, hairStyle: 'braids', top: 0x3a6a5a, bottom: 0x2a2a34, boots: 0x3a2a1a },
  kaja:    { scale: 0.98, skin: pal.skinA, hair: 0xd8b060, hairStyle: 'ponytail', top: 0xb85a6a, bottom: 0x3a4a6a, boots: 0xf0f0f0 },
  sander:  { scale: 1.0, skin: 0xd8a07a, hair: 0x1a1410, top: 0x2a5a9a, hood: 0x2a5a9a, bottom: 0x3a4a6a, boots: 0xf0f0f0 },
};

// Alle er skjult til et oppdrag trenger dem (oppdragene setter dem ut).
export const HOMES = Object.fromEntries(Object.keys(LOOKS).map(id => [id, null]));
