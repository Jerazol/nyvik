// Norsk act nor8_biblioteket (plan: docs/norsk-plan.md). Merged into js/acts/nor.js.
// 8. trinn, akt 1 – Biblioteket (uke 36–39): reading before, during and after (førlesing, keywords,
// VØL, summary, mind map), choosing a way of reading for each text, and planning a short talk about a
// hobby. Nyvik bibliotek is closed for renovation, but the writing club meets inside
// (world/nor_rooms.js); the bokbuss stands in the street (world/nor_by.js). Ends with the manuscript «Lykta».
export const ACTS = {
  nor8_biblioteket: {
    id: 'nor8_biblioteket', subject: 'nor', grade: 8, term: 'haust', weeks: [36, 39], draft: true,
    number: '1', title: 'Akt 1: Biblioteket', kicker: '8. trinn · Lesing og lesestrategier',
    desc: 'Nyvik bibliotek er stengt for oppussing, men den nye bibliotekaren, Ragna, starter en skriveklubb for 8. trinn. Du lærer å lese før, under og etter, å velge riktig lesemåte og å planlegge en kort tale – og i arkivet finner du et gammelt manus uten navn.',
    era: 'by', year: 'I dag', place: 'Nyvik bibliotek',
    dir: 'nor8/biblioteket',
    addon: () => import('../../world/nor_by.js'),
    rooms: { bibliotek: () => import('../../world/nor_rooms.js') },
    folk: () => import('../../../content/nor8/biblioteket/folk.js'),
    codex: () => import('../../../content/nor8/biblioteket/begreper.js'),
    glimpseText: () => import('../../../content/nor8/biblioteket/tidsglimt.js'),
    quests: [
      ['forsteblikk',  () => import('../../quests/nor8/biblioteket/q1_forsteblikk.js')],
      ['midt',         () => import('../../quests/nor8/biblioteket/q2_midt.js')],
      ['etterpa',      () => import('../../quests/nor8/biblioteket/q3_etterpa.js')],
      ['verktoy',      () => import('../../quests/nor8/biblioteket/q4_verktoy.js')],
      ['hobbykvelden', () => import('../../quests/nor8/biblioteket/q5_hobbykvelden.js')],
    ],
    glimpses: {
      glimt_runer:   { x: -0.8, z: -7.2, key: 'runer', open: s => s.q.forsteblikk?.step === 'done' },
      glimt_bokbuss: { x: 0.8, z: 18.2, key: 'bokbuss', open: s => s.q.midt?.step === 'done' },
      glimt_hjernen: { x: -9, z: 13, key: 'hjernen', open: s => s.q.etterpa?.step === 'done' },
    },
    start: { x: 1.5, z: 13.5, face: [-2.9, 18.7] },
    contentFiles: ['folk', 'begreper', 'tekster', 'q1_forsteblikk', 'q2_midt', 'q3_etterpa', 'q4_verktoy', 'q5_hobbykvelden', 'tidsglimt'],
    next: 'nor8_manuset',
  },
};
export const ORDER = ['nor8_biblioteket'];
