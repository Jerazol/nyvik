// KRLE act krle10_hinduisme (plan: docs/krle-plan.md). Merged into js/acts/krle.js.
// 10. trinn, akt 2 – Mange veier (weeks 43–46): Hinduism – Deepavali, one reality and many gods, the three
// paths, samsara, karma and moksha, caste, the texts, the temple and Hinduism today. Places: today's Nyvik
// with the Sivakumar house, a yoga studio and a food handout (world/krle_hinduisme.js), the Sivakumar home
// and the school library (world/krle_rooms.js), and a Tamil temple (kovil) in the city
// (world/krle_hinduisme_rom.js). podcast: true shows the phone's «Opptak» app.
export const ACTS = {
  krle10_hinduisme: {
    id: 'krle10_hinduisme', subject: 'krle', grade: 10, term: 'haust', weeks: [43, 46], draft: true,
    number: '2', title: 'Akt 2: Mange veier', kicker: '10. trinn · Hinduisme',
    desc: 'Det er Deepavali hos familien Sivakumar. Sett fram lys, tegn en kolam og hør to fortellinger om festen. Bli med paati til husalteret og Kumaran på matutdelinga, tegn samsara-hjulet, diskuter kastesystemet, besøk et tamilsk tempel – og lag podkastepisoden «Mange veier».',
    era: 'by', year: 'I dag', place: 'Nyvik og et tamilsk tempel', podcast: true,
    dir: 'krle10/hinduisme',
    addon: () => import('../../world/krle_hinduisme.js'),
    rooms: {
      skolebibliotek: () => import('../../world/krle_rooms.js'),
      heim: () => import('../../world/krle_rooms.js'),
      kovil: () => import('../../world/krle_hinduisme_rom.js'),
    },
    folk: () => import('../../../content/krle10/hinduisme/folk.js'),
    codex: () => import('../../../content/krle10/hinduisme/begreper.js'),
    glimpseText: () => import('../../../content/krle10/hinduisme/tidsglimt.js'),
    quests: [
      ['deepavali', () => import('../../quests/krle10/hinduisme/q1_deepavali.js')],
      ['eng',       () => import('../../quests/krle10/hinduisme/q2_en_og_mange.js')],
      ['veier',     () => import('../../quests/krle10/hinduisme/q3_tre_veier.js')],
      ['hjulet',    () => import('../../quests/krle10/hinduisme/q4_hjulet.js')],
      ['templet',   () => import('../../quests/krle10/hinduisme/q5_templet.js')],
      ['idag',      () => import('../../quests/krle10/hinduisme/q6_idag.js')],
    ],
    glimpses: {
      glimt_norge:    { x: -10, z: 9,   key: 'norge',    open: s => s.quest >= 1 },
      glimt_ganges:   { x: 20,  z: -24, key: 'ganges',   open: s => s.quest >= 3 },
      glimt_gandhi:   { x: 2.5, z: -21, key: 'gandhi',   open: s => s.quest >= 4 },
      glimt_ambedkar: { x: -8,  z: -24, key: 'ambedkar', open: s => s.quest >= 4 },
    },
    start: { x: -14.5, z: 13.5, face: [-18.5, 15.9] },
    contentFiles: ['folk', 'begreper', 'q1_deepavali', 'q2_en_og_mange', 'q3_tre_veier', 'q4_hjulet', 'q5_templet', 'q6_idag', 'tidsglimt'],
    next: 'krle10_sammenligning',
  },
};
export const ORDER = ['krle10_hinduisme'];
