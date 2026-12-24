// Norsk act nor8_manuset (plan: docs/norsk-plan.md). Merged into js/acts/nor.js.
// 8. trinn, akt 2 – Manuset (uke 41–42): fiction and non-fiction, genre traits, the structure of a story
// (innledning – hoveddel – høydepunkt – avslutning, the tension curve) and person, place and problem.
// The writing club works in the library's archive cellar (world/nor_manuset_rom.js) while the library is
// painted; the law stone takes the pupil into the story world of the manuscript «Lykta», Nyvik around 1920
// (world/nor_manuset.js). Ends with the pupil's own story plan, kept for Act 3.
export const ACTS = {
  nor8_manuset: {
    id: 'nor8_manuset', subject: 'nor', grade: 8, term: 'haust', weeks: [41, 42], draft: true,
    number: '2', title: 'Akt 2: Manuset', kicker: '8. trinn · Skjønnlitteratur, sakprosa og oppbygning',
    desc: 'Skriveklubben har flyttet ned i arkivkjelleren, og arkene i det gamle manuset «Lykta» ligger spredt over gulvet. Du skiller skjønnlitteratur fra sakprosa, legger fortellingen i rekkefølge på spenningskurven – og går gjennom lovsteinen inn i fortellingen, til en stormkveld i Nyvik rundt 1920.',
    era: 'by', year: 'I dag', place: 'arkivkjelleren under Nyvik bibliotek',
    dir: 'nor8/manuset',
    addon: () => import('../../world/nor_manuset.js'),
    rooms: { arkiv: () => import('../../world/nor_manuset_rom.js') },
    folk: () => import('../../../content/nor8/manuset/folk.js'),
    codex: () => import('../../../content/nor8/manuset/begreper.js'),
    glimpseText: () => import('../../../content/nor8/manuset/tidsglimt.js'),
    quests: [
      ['skjonn',     () => import('../../quests/nor8/manuset/q1_skjonn.js')],
      ['sidene',     () => import('../../quests/nor8/manuset/q2_sidene.js')],
      ['personsted', () => import('../../quests/nor8/manuset/q3_personsted.js')],
      ['tostormer',  () => import('../../quests/nor8/manuset/q4_tostormer.js')],
    ],
    glimpses: {
      glimt_eventyr:      { x: -0.8, z: -7.2, key: 'eventyr', open: s => s.q.skjonn?.step === 'done' },
      glimt_rettskriving: { x: -9, z: 13, key: 'rettskriving', open: s => s.q.sidene?.step === 'done' },
    },
    start: { x: 1.5, z: 13.5, face: [-2.9, 18.7] },
    contentFiles: ['folk', 'begreper', 'tekster', 'q1_skjonn', 'q2_sidene', 'q3_personsted', 'q4_tostormer', 'tidsglimt'],
    next: 'nor8_verkstedet',
  },
};
export const ORDER = ['nor8_manuset'];
