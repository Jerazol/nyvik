// Naturfag act nat10_arven (plan: docs/naturfag-plan.md, «10. trinn · Akt 2»). Merged into js/acts/nat.js.
// Genetics without stigma (plan 5.5): peas, rabbits, snapdragons and fictional traits; the only real
// human example is red-green colour blindness, and no named person has a hereditary disease.
export const ACTS = {
  nat10_arven: {
    id: 'nat10_arven', subject: 'nat', grade: 10, term: 'haust', weeks: [41, 46], draft: true,
    number: '2', title: 'Akt 2: Arven', kicker: '10. trinn · Arv og gen',
    desc: 'Hvorfor ligner vi på foreldrene våre – men ikke helt? Zoom fra plante til DNA, kryss erter i oldemors drivhus, spå hvilke kaninunger Tiril får, følg et anlegg gjennom tre generasjoner og møt en genforsker på video. Til slutt lager du montren om arv på biblioteket.',
    era: 'by', year: 'I dag', place: 'Nyvik',
    dir: 'nat10/arven',
    addon: () => import('../../world/arven_by.js'),
    rooms: {
      utstilling: () => import('../../world/nat10_rooms.js'),
      naturfagrom: () => import('../../world/nat_rooms.js'),
      drivhus: () => import('../../world/arven_rooms.js'),
    },
    folk: () => import('../../../content/nat10/arven/folk.js'),
    codex: () => import('../../../content/nat10/arven/begreper.js'),
    glimpseText: () => import('../../../content/nat10/arven/tidsglimt.js'),
    quests: [
      ['oppskrifta',   () => import('../../quests/nat10/arven/q1_oppskrifta.js')],
      ['erter',        () => import('../../quests/nat10/arven/q2_erter.js')],
      ['generasjonar', () => import('../../quests/nat10/arven/q3_generasjonar.js')],
      ['miljo',        () => import('../../quests/nat10/arven/q4_miljo.js')],
      ['genlaben',     () => import('../../quests/nat10/arven/q5_genlaben.js')],
      ['arverommet',   () => import('../../quests/nat10/arven/q6_arverommet.js')],
    ],
    glimpses: {
      glimt_franklin: { x: 3.5, z: -24.5, key: 'franklin', open: s => s.q.oppskrifta?.step === 'done' },
      glimt_mendel:   { x: -27.5, z: 25.5, key: 'mendel', open: s => s.q.erter?.step === 'done' },
      glimt_dolly:    { x: -1.5, z: 27.5, key: 'dolly', open: s => s.q.genlaben?.step === 'done' },
      glimt_lova:     { x: -14.5, z: -19.5, key: 'genteknologiloven', open: s => s.q.genlaben?.step === 'done' },
    },
    start: { x: 6, z: -20, face: [12, -31] },
    contentFiles: ['folk', 'q1_oppskrifta', 'q2_erter', 'q3_generasjonar', 'q4_miljo', 'q5_genlaben', 'q6_arverommet', 'tidsglimt'],
    next: 'nat10_evolusjon',
  },
};
export const ORDER = ['nat10_arven'];
