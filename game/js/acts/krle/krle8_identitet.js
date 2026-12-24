// KRLE act krle8_identitet (plan: docs/krle-plan.md). Merged into js/acts/krle.js.
// 8. trinn, akt II – Hvem er jeg? (weeks 38–44, test in week 43/44): existential questions, identity over
// time, heredity and environment, religious and non-religious answers, inside and outside perspectives.
// Places: today's Nyvik – the school library (world/krle_rooms.js) with Hedda's question box, the boat shed,
// the smed family's portrait wall at the bicycle workshop, Karin's garden, the pharmacy and Torunn's living
// room (the shared home room) – built by world/krle_identitet.js. podcast: true shows the phone's «Opptak».
export const ACTS = {
  krle8_identitet: {
    id: 'krle8_identitet', subject: 'krle', grade: 8, term: 'haust', weeks: [38, 44], draft: true,
    number: 'II', title: 'Akt II: Hvem er jeg?', kicker: '8. trinn · Eksistensielle spørsmål og identitet',
    desc: 'Undringspodden spør: Er du den samme hele livet? Les lappene i Undringsposten, skift alle plankene i en gammel båt, finn ut hva som er arv og hva som er miljø – og spør fire mennesker hva som gir livet mening.',
    era: 'by', year: 'I dag', place: 'Nyvik', podcast: true,
    dir: 'krle8/identitet',
    addon: () => import('../../world/krle_identitet.js'),
    rooms: {
      skolebibliotek: () => import('../../world/krle_rooms.js'),
      heim: () => import('../../world/krle_rooms.js'),
    },
    folk: () => import('../../../content/krle8/identitet/folk.js'),
    codex: () => import('../../../content/krle8/identitet/begreper.js'),
    glimpseText: () => import('../../../content/krle8/identitet/tidsglimt.js'),
    quests: [
      ['posten',   () => import('../../quests/krle8/identitet/q1_posten.js')],
      ['skip',     () => import('../../quests/krle8/identitet/q2_skip.js')],
      ['arv',      () => import('../../quests/krle8/identitet/q3_arv.js')],
      ['svar',     () => import('../../quests/krle8/identitet/q4_svar.js')],
      ['episoden', () => import('../../quests/krle8/identitet/q5_episoden.js')],
    ],
    glimpses: {
      glimt_eksistens: { x: -8, z: -24, key: 'eksistens', open: s => s.q.skip?.step === 'done' },
      glimt_tvilling:  { x: 20, z: 2, key: 'tvilling', open: s => s.q.arv?.step === 'done' },
    },
    start: { x: 5.6, z: -22.5, face: [7.4, -27.7] },
    contentFiles: ['folk', 'begreper', 'q1_posten', 'q2_skip', 'q3_arv', 'q4_svar', 'q5_episoden', 'tidsglimt'],
    next: 'krle8_jodedom',
  },
};
export const ORDER = ['krle8_identitet'];
