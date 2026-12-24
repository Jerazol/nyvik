// Norsk act nor10_smia (plan: docs/norsk-plan.md). Merged into js/acts/nor.js.
// 10. trinn, akt 2 – Smia (uke 38–42): nynorsk grammar before the short test, learnt by doing. Bestefar Olav
// (Tiril's grandfather) has turned the old bicycle workshop on the square into «Smia», a workshop and shop,
// and every grammar step makes a real text for it: price signs (nouns), shelf labels (adjectives), weak verbs
// in four «moulds», a notice full of bokmål forms to fix, the kommune's notice translated for the web page,
// and revision stations before the test. The town part is world/nor_smia_by.js, the inside world/nor_smia_rom.js.
export const ACTS = {
  nor10_smia: {
    id: 'nor10_smia', subject: 'nor', grade: 10, term: 'haust', weeks: [38, 42], draft: true,
    number: '2', title: 'Akt 2: Smia', kicker: '10. trinn · Nynorsk grammatikk',
    desc: 'Tirils bestefar Olav har gjort det gamle sykkelverkstedet om til Smia – verksted og butikk – og alle skiltene skal være på nynorsk. Du smir substantiv, bøyer adjektiv, støper svake verb, finner bokmålsformer i et oppslag og oversetter en kunngjøring fra kommunen. Til slutt: stasjoner før kortprøven.',
    era: 'by', year: 'To år etter', place: 'Smia på torget',
    dir: 'nor10/smia',
    addon: () => import('../../world/nor_smia_by.js'),
    rooms: { smia: () => import('../../world/nor_smia_rom.js') },
    folk: () => import('../../../content/nor10/smia/folk.js'),
    codex: () => import('../../../content/nor10/smia/begreper.js'),
    glimpseText: () => import('../../../content/nor10/smia/tidsglimt.js'),
    quests: [
      ['substantiv', () => import('../../quests/nor10/smia/q1_substantiv.js')],
      ['adjektiv',   () => import('../../quests/nor10/smia/q2_adjektiv.js')],
      ['verb',       () => import('../../quests/nor10/smia/q3_verb.js')],
      ['detektiv',   () => import('../../quests/nor10/smia/q4_detektiv.js')],
      ['omsetjar',   () => import('../../quests/nor10/smia/q5_omsetjar.js')],
      ['kortprova',  () => import('../../quests/nor10/smia/q6_kortprova.js')],
    ],
    glimpses: {
      glimt_ho:   { x: 6.6, z: -8.8, key: 'ho', open: s => s.q.substantiv?.step === 'done' },
      glimt_smed: { x: 7.4, z: 0.6, key: 'smed', open: s => s.q.verb?.step === 'done' },
    },
    start: { x: 7.2, z: -2.2, face: [11.0, -5.2] },
    contentFiles: ['folk', 'begreper', 'tekster', 'q1_substantiv', 'q2_adjektiv', 'q3_verb', 'q4_detektiv', 'q5_omsetjar', 'q6_kortprova', 'tidsglimt'],
    next: 'nor10_malstriden',
  },
};
export const ORDER = ['nor10_smia'];
