// KRLE act krle8_minnet (plan: docs/krle-plan.md). Merged into js/acts/krle.js.
// 8. trinn, akt IV – Minnet (weeks 47–51): Jewish history in Norway, antisemitism and the Holocaust.
// LOCKED until the teacher opens it (locked: true, see js/core/laas.js): the teacher reads the act first.
// readFirst: true adds «les før bruk» on the start page. Rules for this act: no score, timer or bonus in q2–q3;
// death and violence are told soberly and never shown; the stumbling stones carry no names (the teacher's
// page links to the real register); the Stern family speaks only about life today – history is told with real,
// documented events (docs/fakta/krle8_minnet.json). Places: Nyvik, a street in the city (world/krle_minnet.js),
// the assembly hall of 1814/1851 and a museum (world/krle_minnet_rooms.js), and the school library at Hanukkah.
export const ACTS = {
  krle8_minnet: {
    id: 'krle8_minnet', subject: 'krle', grade: 8, term: 'haust', weeks: [47, 48, 49, 50, 51], draft: true,
    locked: true, readFirst: true, noScore: true,
    number: 'IV', title: 'Akt IV: Minnet', kicker: '8. trinn · Jøder i Norge',
    desc: 'Les før bruk: Akten handler om antisemittisme og Holocaust. Følg jødeparagrafen fra 1814 til 1851, gå til snublesteinene sammen med Ruth, undersøk kildene i museet – og tenn hanukkalysene med Noa.',
    era: 'by', year: '1814 · 1851 · i dag', place: 'Nyvik, Eidsvoll og byen', podcast: true,
    dir: 'krle8/minnet',
    addon: () => import('../../world/krle_minnet.js'),
    rooms: {
      skolebibliotek: () => import('../../world/krle_rooms.js'),
      riksforsamling: () => import('../../world/krle_minnet_rooms.js'),
      museum: () => import('../../world/krle_minnet_rooms.js'),
    },
    folk: () => import('../../../content/krle8/minnet/folk.js'),
    codex: () => import('../../../content/krle8/minnet/begreper.js'),
    glimpseText: () => import('../../../content/krle8/minnet/tidsglimt.js'),
    quests: [
      ['paragrafen',     () => import('../../quests/krle8/minnet/q1_paragrafen.js')],
      ['snublesteinene', () => import('../../quests/krle8/minnet/q2_snublesteinene.js')],
      ['kildene',        () => import('../../quests/krle8/minnet/q3_kildene.js')],
      ['lysene',         () => import('../../quests/krle8/minnet/q4_lysene.js')],
    ],
    glimpses: {
      glimt_wergeland:    { x: -20, z: -2, key: 'wergeland',    open: s => s.q.paragrafen?.step === 'done' },
      glimt_unnskyldning: { x: 12, z: 16, key: 'unnskyldning', open: s => s.q.kildene?.step === 'done' },
      glimt_minoritet:    { x: 14, z: -20, key: 'minoritet',   open: s => s.q.kildene?.step === 'done' },
    },
    start: { x: -21, z: -4, face: [-25, -9] },
    contentFiles: ['folk', 'begreper', 'q1_paragrafen', 'q2_snublesteinene', 'q3_kildene', 'q4_lysene', 'tidsglimt'],
    next: null,
  },
};
export const ORDER = ['krle8_minnet'];
