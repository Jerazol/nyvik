// Folket i naturfag 8. trinn, akt 1 – Myrtjernet. Nyvik i dag, høsten i 8. klasse.
// Akten skal kunne spilles alene: alle presenteres på nytt.
// SPRÅKREGEL: Målformen settes på FAMILIEN (se ../../familier.js). Ingvild, Vilde, Kaja og Solveig
// skriver nynorsk; du, Sander, Even, Ánde og fortelleren skriver bokmål (Ánde: samiske ord i «»).
import { FAMILIES, BASE_PEOPLE } from '../../familier.js';
export { FAMILIES };

export const PEOPLE = {
  ...BASE_PEOPLE,
  ingvild: { name: 'Ingvild Dale', family: 'dale', title: 'naturfaglæreren din' },
  vilde:   { name: 'Vilde Myren', family: 'natur', title: 'biolog i en miljøorganisasjon' },
  kaja:    { name: 'Kaja', family: 'nabo_kari', title: 'i klassen din – måler alt' },
  sander:  { name: 'Sander', family: 'sindre', title: 'i klassen din' },
  even:    { name: 'Even', family: 'tilflytt', title: 'i klassen din – ny i Nyvik' },
  solveig: { name: 'Solveig Lie', family: 'sigrid', title: 'ordfører' },
  ande:    { name: 'Ánde Sara', family: 'sara', title: 'i klassen din – familien driver med rein' },
};

export const IDLE = {
  ingvild: ['Ein naturfaglærar treng berre to ting: gode spørsmål og støvlar som ikkje lek.', 'Skriv ned det du ser – ikkje det du trur du ser.'],
  vilde:   ['Eit lite tjern kan ha fleire hundre artar. Dei fleste ser du berre med lupe.', 'Pass deg for mosen ved kanten. Han ser fast ut, men det er han ikkje.'],
  kaja:    ['Eg har målt temperaturen tre gonger. For sikkerheits skuld.', 'Dersom vi ikkje skriv det ned, har det ikkje skjedd. Seier Ingvild.'],
  sander:  ['Det er jo bare en dam. Hvorfor kan de ikke bare lage parkering?', 'Jeg fant en frosk! Eller … et blad. Det var et blad.'],
  even:    ['Men hvordan vet vi at det bor noe der nede, hvis vi ikke ser det?', 'Der jeg bodde før, var det asfalt overalt. Her er det myr overalt.'],
  solveig: ['Idrettshallen treng parkering. Men eg vil høyre kva klassen finn ut først.', 'Ein god politikar lyttar til fakta – også når dei er ubeleilege.'],
  ande:    ['Snøen forteller mye, hvis man vet hva man skal se etter.', 'Bestefar sier at reinen vet om isen før vi gjør det.'],
};

const pal = { skinA: 0xf0c8a8, skinB: 0xe0b090, skinC: 0xc8946c, skinD: 0x8a5a3a };
export const LOOKS = {
  ingvild: { skin: pal.skinB, hair: 0x3a2a1c, hairStyle: 'ponytail', top: 0x4a6a5a, hood: 0x4a6a5a, bottom: 0x3a3a34, boots: 0x2a3a2a, glasses: true },
  vilde:   { scale: 0.96, skin: pal.skinA, hair: 0xc89050, hairStyle: 'braids', top: 0x3a6a3a, hood: 0x3a6a3a, bottom: 0x4a4a3a, boots: 0x5a4a2a },
  kaja:    { scale: 0.92, skin: pal.skinA, hair: 0xd8b060, hairStyle: 'long', top: 0x8a4a5a, bottom: 0x3a4a6a, boots: 0x2a3a2a },
  sander:  { scale: 0.94, skin: 0xd8a07a, hair: 0x1a1410, top: 0x2a2a30, bottom: 0x3a4a6a, boots: 0xf0f0f0 },
  even:    { scale: 0.93, skin: pal.skinD, hair: 0x14100c, top: 0xc8a030, bottom: 0x2a2a30, boots: 0x2a3a2a },
  solveig: { skin: pal.skinA, hair: 0x5a3a20, hairStyle: 'bun', top: 0x2a5a4a, dress: 0x2a5a4a, boots: 0x1a1a1a },
  ande:    { scale: 0.93, skin: pal.skinB, hair: 0x2a1c12, top: 0x2a4a3a, hood: 0x2a4a3a, bottom: 0x2a2a30, boots: 0x4a3a2a },
};

// Startplasser (null = skjult til et oppdrag trenger personen). Myrtjernet ligger vest for byen.
export const HOMES = {
  ingvild: [-38.4, 7.4], vilde: [-39.6, 2.4], kaja: [-40.2, 13.8], sander: [-36.0, 2.8], even: [-36.4, 10.0],
  solveig: [-8.4, -12.6], ande: [-49.6, 16.4],
};
