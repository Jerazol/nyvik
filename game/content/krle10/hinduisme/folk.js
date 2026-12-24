// Folket i KRLE 10. trinn, akt 2 – Mange veier. Nyvik i dag, høsten i 10. klasse. Akten skal kunne spilles
// alene: alle presenteres på nytt.
// SPRÅKREGEL: Målformen settes på FAMILIEN (se ../../familier.js). Kaja skriver nynorsk; du, Abi, Kumaran,
// paati, Mats, presten, Sander, Petter, Hedda og fortelleren skriver bokmål. Tamilske ord og ord fra
// sanskrit står i ⟨…⟩ der språksjekken ellers kunne snuble i dem, og forklares i Begrepsboka.
import { FAMILIES as ALL, BASE_PEOPLE } from '../../familier.js';
// Templets prest er ny og har få replikker; familien hans ligger her til den kommer inn i familier.js.
export const FAMILIES = { ...ALL, kovil: ALL.kovil ?? { name: 'Presten i det tamilske templet', lang: 'nb' } };

export const PEOPLE = {
  ...BASE_PEOPLE,
  abi:     { name: 'Abi Sivakumar', family: 'sivakumar', title: 'i klassen din' },
  kumaran: { name: 'Kumaran Sivakumar', family: 'sivakumar', title: 'faren til Abi, ingeniør' },
  paati:   { name: 'Paati', family: 'sivakumar', title: 'bestemora til Abi, på besøk' },
  mats:    { name: 'Mats', family: 'yoga', title: 'yogalærer i Nyvik' },
  prest:   { name: 'Presten', family: 'kovil', title: 'prest i templet' },
  sander:  { name: 'Sander', family: 'sindre', title: 'i klassen din' },
  kaja:    { name: 'Kaja', family: 'nabo_kari', title: 'i klassen din, nabo' },
  petter:  { name: 'Petter', family: 'nabo_per', title: 'i klassen din, nabo' },
  hedda:   { name: 'Hedda Brekke', family: 'bibliotek', title: 'skolebibliotekar – leder Undringspodden' },
};

export const IDLE = {
  abi:     ['Jeg gjør noe av det paati gjør. Ikke alt. Og det er helt greit for henne – nesten.', 'Spør meg gjerne. Bare ikke spør om jeg kan alle gudene. Det kan ingen.'],
  kumaran: ['For meg handler det mest om å gjøre plikta mi godt – uten å tenke på hva jeg får igjen.', 'Jeg er ingeniør. Jeg liker spørsmål som har svar. Men de viktigste har det ikke alltid.'],
  paati:   ['Murugan passer på oss. Det har han alltid gjort.', 'Kolamen ønsker gjestene velkommen. Og maurene får litt rismel til frokost.'],
  mats:    ['Pust inn. Pust ut. Det er ikke mer mystisk enn det – eller er det?', 'Jeg har lært mye av lærere fra India. Det vil jeg ikke glemme.'],
  prest:   ['Velkommen. Du kan se og spørre så mye du vil.'],
  sander:  ['Jeg trodde hinduisme var én ting. Det er minst hundre.', 'Kastesystemet – er det religion eller bare urettferdighet? Jeg vet ikke.'],
  kaja:    ['Lysa på trappa dykkar er så fine!', 'Eg veit lite om dette, men eg vil gjerne lære.'],
  petter:  ['Søtsaker på døra? Jeg flytter inn hos dere.', 'Mamma spurte om vi skulle tenne lys også. For å være med.'],
  hedda:   ['Jeg skal ikke fortelle deg hva som er sant. Jeg skal hjelpe deg å spørre godt.', 'Episode to i år. Dere har blitt flinke til å intervjue.'],
};

const skin = { a: 0x8a5a3a, b: 0x9a6a48, c: 0xf0c8a8, d: 0xe0b090 };
export const LOOKS = {
  abi:     { scale: 0.96, skin: skin.b, hair: 0x14100c, hairStyle: 'braids', ribbon: 0xe8a020, top: 0x6a3a8a, hood: 0x6a3a8a, bottom: 0x2a2a34, boots: 0xf0f0f0, eyes: 0x3a2a1a },
  kumaran: { body: 'm', skin: skin.a, hair: 0x1a1410, top: 0xdde6f0, bottom: 0x3a3a44, boots: 0x2a1a12, glasses: true, eyes: 0x3a2a1a },
  paati:   { scale: 0.9, skin: skin.a, hair: 0xb8b4ac, hairStyle: 'bun', top: 0x1a7a5a, dress: 0x1a7a5a, apron: 0xd8a830, boots: 0x6a4a2a, eyes: 0x3a2a1a },
  mats:    { body: 'm', skin: skin.c, hair: 0xa87a40, beard: 0xa87a40, top: 0x3a8a8a, bottom: 0x2a2a30, boots: 0xe8e8e8 },
  prest:   { body: 'm', skin: skin.a, hair: 0x1a1410, top: 0xf4f0e0, dress: 0xf4f0e0, belt: 0xd8a830, boots: 0x6a4a2a, eyes: 0x3a2a1a },
  sander:  { scale: 0.98, skin: 0xd8a07a, hair: 0x1a1410, top: 0x2a5a9a, hood: 0x2a5a9a, bottom: 0x3a4a6a, boots: 0xf0f0f0 },
  kaja:    { scale: 0.96, skin: skin.c, hair: 0xd8b060, hairStyle: 'ponytail', top: 0xb85a6a, bottom: 0x3a4a6a, boots: 0xf0f0f0 },
  petter:  { scale: 0.98, skin: skin.d, hair: 0x9a7a50, top: 0x6a7a5a, hood: 0x6a7a5a, bottom: 0x3a3a42, boots: 0x2a2a2a, glasses: true },
  hedda:   { skin: 0xc8946c, hair: 0x2a1a14, hairStyle: 'bun', top: 0x6a3a6a, bottom: 0x2a2a34, boots: 0x3a2a2a, glasses: true },
};

// Alle plasseres av oppdragene (js/quests/krle10/hinduisme/felles.js); ingen står fast i byen.
export const HOMES = { abi: null, kumaran: null, paati: null, mats: null, prest: null, sander: null, kaja: null, petter: null, hedda: null };
