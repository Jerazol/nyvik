// Norsk act nor10_overflaten (plan: docs/norsk-plan.md). Merged into js/acts/nor.js.
// 10. trinn, akt 1 – Under overflaten (uke 34–39): theme and motif, «show, don't tell», inner and outer
// conflict, the turning point, direct and indirect characterisation, evidence with real quotes and
// exam-style short answers. The class runs Skuleavisa; the editorial office is world/nor_skuleavisa.js
// (shared with the other 10th-grade norsk acts). Three stories written for the game (content/nor/tekster).
export const ACTS = {
  nor10_overflaten: {
    id: 'nor10_overflaten', subject: 'nor', grade: 10, term: 'haust', weeks: [34, 39], draft: true,
    number: '1', title: 'Akt 1: Under overflaten', kicker: '10. trinn · Tema, konflikt og tekstbelegg',
    desc: 'To år etter 8. klasse er du med i redaksjonen i Skuleavisa. Tiril har skrevet to noveller, og Sander skjønner ikke helt hva de handler om. Du lærer å se under overflaten: motiv og tema, vis og fortell, konflikt og vendepunkt – og å bevise det du mener med sitater.',
    era: 'by', year: 'To år etter', place: 'Skuleavisa på Nyvik skole',
    dir: 'nor10/overflaten',
    addon: () => import('../../world/nor_skuleavisa.js'),
    rooms: { skuleavisa: () => import('../../world/nor_skuleavisa.js') },
    folk: () => import('../../../content/nor10/overflaten/folk.js'),
    codex: () => import('../../../content/nor10/overflaten/begreper.js'),
    glimpseText: () => import('../../../content/nor10/overflaten/tidsglimt.js'),
    quests: [
      ['tema',     () => import('../../quests/nor10/overflaten/q1_tema.js')],
      ['vis',      () => import('../../quests/nor10/overflaten/q2_vis.js')],
      ['konflikt', () => import('../../quests/nor10/overflaten/q3_konflikt.js')],
      ['belegg',   () => import('../../quests/nor10/overflaten/q4_belegg.js')],
      ['kortsvar', () => import('../../quests/nor10/overflaten/q5_kortsvar.js')],
    ],
    glimpses: {
      glimt_novella: { x: 3.2, z: -22.6, key: 'novella', open: s => s.q.tema?.step === 'done' },
      glimt_unge:    { x: 12.6, z: -22.4, key: 'unge', open: s => s.q.konflikt?.step === 'done' },
    },
    start: { x: 6.6, z: -21.4, face: [7.43, -27.73] },
    contentFiles: ['folk', 'begreper', 'tekster', 'q1_tema', 'q2_vis', 'q3_konflikt', 'q4_belegg', 'q5_kortsvar', 'tidsglimt'],
    next: 'nor10_smia',
  },
};
export const ORDER = ['nor10_overflaten'];
