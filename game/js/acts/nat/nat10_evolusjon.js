// Naturfag act nat10_evolusjon (plan: docs/naturfag-plan.md). Merged into js/acts/nat.js.
// 10. trinn, Akt 3 «Slektstreet»: evolution. The library's exhibition room (world/nat10_rooms.js,
// section «slekt»), Storfjellet in early winter, and the law stone's hop to just after the ice.
export const ACTS = {
  nat10_evolusjon: {
    id: 'nat10_evolusjon', subject: 'nat', grade: 10, term: 'haust', weeks: [47, 50], draft: true,
    number: '3', title: 'Akt 3: Slektstreet', kicker: '10. trinn · Evolusjon',
    desc: 'Biblioteket lager en utstilling, og klassen skal lage det siste rommet: «Alt levande er i slekt». Fargelegg like bein, legg forskerne på en tidslinje, programmer en simulering av fjellharer på Storfjellet, reis tilbake til istida og se én art bli til to – og bygg livets tre før åpningskvelden.',
    era: 'by', year: 'I dag', place: 'Nyvik',
    dir: 'nat10/evolusjon',
    addon: () => import('../../world/evo_world.js'),
    rooms: { utstilling: () => import('../../world/nat10_rooms.js') },
    folk: () => import('../../../content/nat10/evolusjon/folk.js'),
    codex: () => import('../../../content/nat10/evolusjon/begreper.js'),
    glimpseText: () => import('../../../content/nat10/evolusjon/tidsglimt.js'),
    quests: [
      ['bein',      () => import('../../quests/nat10/evolusjon/q1_like_bein.js')],
      ['notatbok',  () => import('../../quests/nat10/evolusjon/q2_notatboka.js')],
      ['seleksjon', () => import('../../quests/nat10/evolusjon/q3_seleksjonsspillet.js')],
      ['isolert',   () => import('../../quests/nat10/evolusjon/q4_isolert.js')],
      ['livetstre', () => import('../../quests/nat10/evolusjon/q5_livets_tre.js')],
    ],
    glimpses: {
      glimt_darwin:      { x: -26, z: 9,   key: 'darwin',      open: s => s.q.notatbok?.step === 'done' },
      glimt_bjorkemalar: { x: 28, z: 6,    key: 'bjorkemalar', open: s => s.q.seleksjon?.step === 'done' },
      glimt_roya:        { x: 20, z: -24,  key: 'roya',        open: s => s.q.isolert?.step === 'done' },
    },
    start: { x: -1.6, z: 14.6, face: [-4.4, 19.6] },
    contentFiles: ['folk', 'q1_like_bein', 'q2_notatboka', 'q3_seleksjonsspillet', 'q4_isolert', 'q5_livets_tre', 'tidsglimt'],
    next: null,
  },
};
export const ORDER = ['nat10_evolusjon'];
