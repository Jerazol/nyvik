// KRLE act krle8_undring (plan: docs/krle-plan.md). Merged into js/acts/krle.js.
// 8. trinn, akt I – Undringa (weeks 36–37): wonder, philosophical questions, Socrates and the Socratic
// method, critical thinking. Places: today's Nyvik, the school library (world/krle_rooms.js) where the
// class makes the podcast «Undringspodden», and the agora in Athens around 400 and in 399 BCE
// (world/krle_athen.js), reached through the law stone. podcast: true shows the phone's «Opptak» app.
export const ACTS = {
  krle8_undring: {
    id: 'krle8_undring', subject: 'krle', grade: 8, term: 'haust', weeks: [36, 37], draft: true,
    number: 'I', title: 'Akt I: Undringa', kicker: '8. trinn · Filosofi og undring',
    desc: 'Klassen lager podkast: «Undringspodden – Nyvik tenker, tror og tviler». Pass på en femåring som spør hvorfor om alt, møt Sokrates på torget i Athen, spør tilbake når noen er skråsikre – og vær til stede når Sokrates blir dømt.',
    era: 'by', year: 'I dag', place: 'Nyvik og Athen', podcast: true,
    dir: 'krle8/undring',
    addon: () => import('../../world/krle_athen.js'),
    rooms: {
      skolebibliotek: () => import('../../world/krle_rooms.js'),
      heim: () => import('../../world/krle_rooms.js'),
    },
    folk: () => import('../../../content/krle8/undring/folk.js'),
    codex: () => import('../../../content/krle8/undring/begreper.js'),
    glimpseText: () => import('../../../content/krle8/undring/tidsglimt.js'),
    quests: [
      ['hvorfor',  () => import('../../quests/krle8/undring/q1_hvorfor.js')],
      ['torget',   () => import('../../quests/krle8/undring/q2_torget.js')],
      ['spor',     () => import('../../quests/krle8/undring/q3_sportilbake.js')],
      ['rettssak', () => import('../../quests/krle8/undring/q4_rettssaken.js')],
    ],
    glimpses: {
      glimt_filosofer: { x: 18, z: -26, key: 'filosofer', open: s => ['horos', 'done'].includes(s.q.torget?.step) },
      glimt_hule:      { x: -892, z: 20, key: 'hule',     open: s => ['lysis', 'horos', 'done'].includes(s.q.torget?.step) },
    },
    start: { x: 2.0, z: 27.0, face: [4.4, 34.6] },
    contentFiles: ['folk', 'begreper', 'q1_hvorfor', 'q2_torget', 'q3_sportilbake', 'q4_rettssaken', 'tidsglimt'],
    next: 'krle8_identitet',
  },
};
export const ORDER = ['krle8_undring'];
