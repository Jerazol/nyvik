// Norsk act nor8_sistesiden (plan: docs/norsk-plan.md). Merged into js/acts/nor.js.
// 8. trinn, akt 4 – Den siste siden (uke 47–51): open and closed endings, writing and justifying the last
// page of «Lykta», revision, a book talk with a slide (a multimodal text) and the reopening of the library.
// Nyvik in December: the renovated library hall (world/nor_sistesiden_rom.js, room «festsal»); the law stone
// takes the pupil into the story world of «Lykta» one last time to see the ending they wrote
// (world/nor_sistesiden.js on top of Akt 2's world/nor_manuset.js). Stands alone: Q1 recaps the manuscript,
// and Q3 falls back to the last page or a ready-made draft if nothing was saved from Akt 3.
export const ACTS = {
  nor8_sistesiden: {
    id: 'nor8_sistesiden', subject: 'nor', grade: 8, term: 'haust', weeks: [47, 51], draft: true,
    number: '4', title: 'Akt 4: Den siste siden', kicker: '8. trinn · Slutter, revisjon og bokprat',
    desc: 'Biblioteket er pusset opp og skal åpne før jul. Men manuset «Lykta» mangler fortsatt den siste siden. Du lærer forskjellen på åpne og lukkede slutter, skriver slutten selv, reviderer teksten din og planlegger en bokprat med lysbilde – og får vite hvem som egentlig skrev «Lykta».',
    era: 'by', year: 'I dag', place: 'Nyvik bibliotek, like før gjenåpningen',
    dir: 'nor8/sistesiden',
    addon: () => import('../../world/nor_sistesiden.js'),
    rooms: { festsal: () => import('../../world/nor_sistesiden_rom.js') },
    folk: () => import('../../../content/nor8/sistesiden/folk.js'),
    codex: () => import('../../../content/nor8/sistesiden/begreper.js'),
    glimpseText: () => import('../../../content/nor8/sistesiden/tidsglimt.js'),
    quests: [
      ['slutten',    () => import('../../quests/nor8/sistesiden/q1_slutten.js')],
      ['sistesiden', () => import('../../quests/nor8/sistesiden/q2_sistesiden.js')],
      ['revider',    () => import('../../quests/nor8/sistesiden/q3_revider.js')],
      ['bokprat',    () => import('../../quests/nor8/sistesiden/q4_bokprat.js')],
      ['festen',     () => import('../../quests/nor8/sistesiden/q5_festen.js')],
    ],
    glimpses: {
      glimt_astrid: { x: -0.8, z: -7.2, key: 'astrid', open: s => s.q.sistesiden?.step === 'done' },
      glimt_manus:  { x: -9, z: 13, key: 'manus', open: s => s.q.revider?.step === 'done' },
    },
    start: { x: 1.5, z: 13.5, face: [-2.9, 18.7] },
    contentFiles: ['folk', 'begreper', 'tekster', 'q1_slutten', 'q2_sistesiden', 'q3_revider', 'q4_bokprat', 'q5_festen', 'tidsglimt'],
    next: null,
  },
};
export const ORDER = ['nor8_sistesiden'];
