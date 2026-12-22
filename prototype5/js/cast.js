// The people in the walkaround. The same looks are used by every style.
// Gunhild, Ingrid and Liv are one family (nynorsk); Ivar and Tor are another (bokmål).
export const LOOKS = {
  ingrid: { body: 'f', scale: 0.93, skin: 0xf0c8a8, eyes: 0x4a78b0, hair: 0x9a6230, hairStyle: 'braids', ribbon: 0xc83a3a,
            top: 0xeee6d6, dress: 0x3b5f8a, apron: 0xf3ede0, boots: 0x3a2818, socks: 0xe8e0d0 },
  tor:    { body: 'm', scale: 0.94, skin: 0xe6b896, eyes: 0x5a7a4a, hair: 0xc8a060, hairStyle: 'short', cap: 0x4a4038,
            top: 0xdcd2c0, vest: 0x7a2e24, bottom: 0x4a4636, boots: 0x3a2818 },
  ivar:   { body: 'm', scale: 1.04, build: 1.25, skin: 0xd09a74, eyes: 0x5a3a22, hair: 0x3a2416, hairStyle: 'short', beard: 0x3a2416,
            top: 0x8a8272, rolledSleeves: true, apron: 0x5a3a22, leatherApron: true, bottom: 0x3a3530, boots: 0x2a1c12 },
  gunhild:{ body: 'f', scale: 0.96, skin: 0xeac2aa, eyes: 0x6a8aa8, hair: 0xbab2aa, hairStyle: 'bun', scarf: 0x8a2a2a, old: true,
            top: 0x3a3540, dress: 0x2e2a30, apron: 0x7a7a8a, boots: 0x2a1c12 },
  liv:    { body: 'f', child: true, scale: 0.68, skin: 0xf2cdb0, eyes: 0x4a78b0, hair: 0xe0c070, hairStyle: 'ponytail',
            top: 0xf0e8d8, dress: 0xc85a4a, boots: 0x4a2a18, socks: 0xeae4d6 },
  edvard: { body: 'm', scale: 1.0, skin: 0x9a6a4a, eyes: 0x3a2618, hair: 0x1e1612, hairStyle: 'short', hat: 0x2a2622,
            top: 0x2a3440, vest: 0x5a4a32, bottom: 0x2a2a2a, belt: 0x2a1a10, boots: 0x1a120c },
};
export const PLAYER_LOOK = { body: 'm', scale: 0.92, skin: 0xeec4a2, eyes: 0x6a5a3a, hair: 0x6a4428, hairStyle: 'short',
  top: 0x6a7a4a, bottom: 0x5a4a38, belt: 0x3a2a1a, boots: 0x3a2818 };

export const PEOPLE = {
  ingrid: { name: 'Ingrid', title: 'Gunhild sitt barnebarn' },
  tor: { name: 'Tor', title: 'smedens sønn' },
  ivar: { name: 'Ivar', title: 'smeden' },
  gunhild: { name: 'Gunhild', title: 'bestemora i bygda' },
  liv: { name: 'Liv', title: 'Ingrid si vesle syster' },
  edvard: { name: 'Edvard', title: 'handelsmann på besøk' },
};
export const LINES = {
  ingrid: ['Hei! Vi står berre og pratar litt.', 'Bestemor seier eg må hente vatn snart.', 'Har du sett kor fin fjorden er i dag?'],
  tor: ['Far sier jeg skal bli smed, jeg også.', 'Hei! Er du ny her i bygda?', 'Ingrid tror ikke jeg klarer å bære to bøtter samtidig.'],
  ivar: ['Jernet må være glødende før du slår.', 'Står du der og ser på? Hent heller mer ved!', 'En god hestesko tar tid.'],
  gunhild: ['God dag! Liv, gå ikkje så langt frå meg.', 'Eg har budd her i bygda heile livet.', 'Det blir regn i kveld, kjenner eg.'],
  liv: ['Eg kan springe fortare enn deg!', 'Bestemor, kan vi gå ned til båten?', 'Hei hei!'],
  edvard: ['Jeg har reist langt med varer til bygda.', 'Kaffe og salt – det er det folk vil ha.', 'For en vakker plass dere bor på.'],
};
// where they stand; walk loops are lists of points
export const PLACES = {
  ingrid: { at: [-0.8, 5.2] }, tor: { at: [0.9, 4.0] },
  ivar: { forge: true },
  gunhild: { loop: [[-8, 2], [-12, 9], [-4, 13], [3, 10], [4, 3], [-2, -2]] },
  liv: { follow: 'gunhild' },
  edvard: { loop: [[3, 22], [4, 30], [3, 40], [4, 30], [5, 18], [0, 8]] },
};
