// Norsk act nor10_tentamen (plan: docs/norsk-plan.md). Merged into js/acts/nor.js.
// 10. trinn, akt 4 – Tentamen (uke 44–01): a model analysis, sakprosa (a speech and a personal article),
// the mock exam with an analysis on hovedmål and a short text on sidemål, comparing a story with a translated
// memory, and the fagsamtale with sensor Brit Hauge. Rooms: the exam classroom and the fagsamtale room
// (world/nor_tentamen.js) and the Skuleavisa office (world/nor_skuleavisa.js, shared). Stands alone: the
// first quest recaps the autumn. Five texts written for the game (content/nor/tekster/nor10_tentamen_*).
export const ACTS = {
  nor10_tentamen: {
    id: 'nor10_tentamen', subject: 'nor', grade: 10, term: 'haust', weeks: [44, 1], draft: true,
    number: '4', title: 'Akt 4: Tentamen', kicker: '10. trinn · Analyse, sammenligning og fagsamtale',
    desc: 'Det er tentamen i norsk. Viken viser deg en modellanalyse, ordføreren og Even lærer deg å lese sakprosa, og så skriver du selv – en analyse på hovedmål og en kort tekst på sidemål. Ánde har oversatt et minne fra bestemora si, og til slutt har du fagsamtale med sensor Brit Hauge.',
    era: 'by', year: 'To år etter', place: 'Nyvik skole',
    dir: 'nor10/tentamen',
    addon: () => import('../../world/nor_skuleavisa.js'),
    rooms: {
      eksamen: () => import('../../world/nor_tentamen.js'),
      samtale: () => import('../../world/nor_tentamen.js'),
      skuleavisa: () => import('../../world/nor_skuleavisa.js'),
    },
    folk: () => import('../../../content/nor10/tentamen/folk.js'),
    codex: () => import('../../../content/nor10/tentamen/begreper.js'),
    glimpseText: () => import('../../../content/nor10/tentamen/tidsglimt.js'),
    quests: [
      ['modell',     () => import('../../quests/nor10/tentamen/q1_modell.js')],
      ['talen',      () => import('../../quests/nor10/tentamen/q2_tale.js')],
      ['provedag',   () => import('../../quests/nor10/tentamen/q3_provedag.js')],
      ['sammenlign', () => import('../../quests/nor10/tentamen/q4_sammenlign.js')],
      ['fagsamtale', () => import('../../quests/nor10/tentamen/q5_fagsamtale.js')],
    ],
    glimpses: {
      glimt_fortellermater: { x: 3.2, z: -22.6, key: 'fortellermater', open: s => s.q.modell?.step === 'done' },
      glimt_vurdering:      { x: 12.6, z: -22.4, key: 'vurdering', open: s => s.q.provedag?.step === 'done' },
      glimt_oversette:      { x: 8.4, z: -18.6, key: 'oversette', open: s => s.q.sammenlign?.step === 'done' },
    },
    start: { x: 6.6, z: -21.4, face: [7.43, -27.73] },
    contentFiles: ['folk', 'begreper', 'tekster', 'q1_modell', 'q2_tale', 'q3_provedag', 'q4_sammenlign', 'q5_fagsamtale', 'tidsglimt'],
    next: null,
  },
};
export const ORDER = ['nor10_tentamen'];
