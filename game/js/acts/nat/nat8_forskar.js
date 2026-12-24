// Naturfag act nat8_forskar (plan: docs/naturfag-plan.md). Merged into js/acts/nat.js.
// 8. trinn, akt 2 – Forskarlaget: from rumour to hypothesis, safety in the lab, the pulse experiment,
// the lab report, the pupil's own experiment and the science fair. Rooms: the naturfag room
// (world/nat_rooms.js, with this act's props added by the quests), the gym and the school hall
// (world/forskar_rooms.js). Myrtjernet (world/myrtjernet.js) is where the rumour is tested.
export const ACTS = {
  nat8_forskar: {
    id: 'nat8_forskar', subject: 'nat', grade: 8, term: 'haust', weeks: [43, 51], draft: true,
    number: '2', title: 'Akt 2: Forskarlaget', kicker: '8. trinn · Å være forsker',
    desc: 'Et rykte i klassechatten sier at vannet i Myrtjernet gjør deg syk. Hvordan kan vi vite det? Klassen lærer å lage hypoteser, å være trygge på labben, å måle, å skrive labrapport – og tester ryktet med sitt eget forsøk. Til slutt: forskermessa.',
    era: 'by', year: 'I dag', place: 'Nyvik skole',
    dir: 'nat8/forskar',
    ponds: [{ x: -46, z: 6, r: 7.5, depth: 1.5 }],
    addon: () => import('../../world/myrtjernet.js'),
    rooms: {
      naturfagrom: () => import('../../world/nat_rooms.js'),
      gymsal: () => import('../../world/forskar_rooms.js'),
      aula: () => import('../../world/forskar_rooms.js'),
    },
    folk: () => import('../../../content/nat8/forskar/folk.js'),
    codex: () => import('../../../content/nat8/forskar/begreper.js'),
    glimpseText: () => import('../../../content/nat8/forskar/tidsglimt.js'),
    quests: [
      ['vite',     () => import('../../quests/nat8/forskar/q1_vite.js')],
      ['labben',   () => import('../../quests/nat8/forskar/q2_labben.js')],
      ['pulsen',   () => import('../../quests/nat8/forskar/q3_pulsen.js')],
      ['rapporten', () => import('../../quests/nat8/forskar/q4_rapporten.js')],
      ['forsok',   () => import('../../quests/nat8/forskar/q5_forsok.js')],
      ['messa',    () => import('../../quests/nat8/forskar/q6_messa.js')],
    ],
    glimpses: {
      glimt_fullmane:   { x: 2.5, z: -21, key: 'fullmane', open: s => s.q.vite?.step === 'done' },
      glimt_semmelweis: { x: 20, z: -22, key: 'semmelweis', open: s => s.q.labben?.step === 'done' },
      glimt_forskning:  { x: 17, z: -18, key: 'forskning', open: s => s.q.rapporten?.step === 'done' },
    },
    start: { x: 9, z: -19.5, face: [6.8, -25.4] },
    contentFiles: ['folk', 'q1_vite', 'q2_labben', 'q3_pulsen', 'q4_rapporten', 'q5_forsok', 'q6_messa', 'tidsglimt'],
    next: null,
  },
};
export const ORDER = ['nat8_forskar'];
