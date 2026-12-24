// Naturfag act nat10_jorda (plan: docs/naturfag-plan.md). Merged into js/acts/nat.js.
// 10. trinn, akt 1 – Jorda: the universe, the seasons, the Earth's inside and plate tectonics, told
// through Nyvik's own rocks. Places: today's Nyvik, Storfjellet at night and two time hops on the same
// plateau (world/jorda_nyvik.js), the school's naturfag room and the library's exhibition room.
export const ACTS = {
  nat10_jorda: {
    id: 'nat10_jorda', subject: 'nat', grade: 10, term: 'haust', weeks: [34, 39], draft: true,
    number: '1', title: 'Akt 1: Jorda', kicker: '10. trinn · Universet og jorda',
    desc: 'Klassen skal lage det første rommet i en utstilling på biblioteket: «Kvar kjem Nyvik frå?». Se stjernene fra Storfjellet, bygg en stjerne, finn episenteret etter et jordskjelv, legg Wegeners puslespill – og reis tilbake til da fjellene ble til og isen gravde fjorden.',
    era: 'by', year: 'I dag', place: 'Nyvik og Storfjellet',
    dir: 'nat10/jorda',
    addon: () => import('../../world/jorda_nyvik.js'),
    rooms: {
      naturfagrom: () => import('../../world/nat_rooms.js'),
      utstilling: () => import('../../world/nat10_rooms.js'),
    },
    folk: () => import('../../../content/nat10/jorda/folk.js'),
    codex: () => import('../../../content/nat10/jorda/begreper.js'),
    glimpseText: () => import('../../../content/nat10/jorda/tidsglimt.js'),
    quests: [
      ['stjerne', () => import('../../quests/nat10/jorda/q1_stjernekvelden.js')],
      ['stov',    () => import('../../quests/nat10/jorda/q2_stjernestov.js')],
      ['arstid',  () => import('../../quests/nat10/jorda/q3_arstidene.js')],
      ['skjelv',  () => import('../../quests/nat10/jorda/q4_jordskjelvet.js')],
      ['pusle',   () => import('../../quests/nat10/jorda/q5_puslespillet.js')],
      ['plater',  () => import('../../quests/nat10/jorda/q6_platene.js')],
      ['steinen', () => import('../../quests/nat10/jorda/q7_steinen.js')],
    ],
    glimpses: {
      glimt_lemaitre: { x: -10, z: 26, key: 'lemaitre', open: s => s.q.stjerne?.step === 'done' },
      glimt_wegener:  { x: -16, z: 27, key: 'wegener',  open: s => s.q.pusle?.step === 'done' },
      glimt_tharp:    { x: 15, z: 29.5, key: 'tharp',   open: s => s.q.plater?.step === 'done' },
      glimt_kaledon:  { x: 27, z: 27.5, key: 'kaledon', open: s => ['bibliotek', 'stasjonar', 'montre', 'done'].includes(s.q.steinen?.step) },
    },
    start: { x: -1.0, z: 12.5, face: [-3.4, 18.4] },
    contentFiles: ['folk', 'q1_stjernekvelden', 'q2_stjernestov', 'q3_arstidene', 'q4_jordskjelvet', 'q5_puslespillet', 'q6_platene', 'q7_steinen', 'tidsglimt'],
    next: 'nat10_arven',
  },
};
export const ORDER = ['nat10_jorda'];
