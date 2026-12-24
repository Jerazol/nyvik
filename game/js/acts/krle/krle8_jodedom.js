// KRLE act krle8_jodedom (plan: docs/krle-plan.md). Merged into js/acts/krle.js.
// 8. trinn, akt III – Pakta (weeks 45–48): Judaism – practice in the home and the synagogue, Abraham and the
// covenant, Tanakh, the Jewish year, and the many ways of being Jewish. Mechanic «Spør, ikke gjett»: questions
// that guess or stereotype get a polite correction and are listed in the summary. Places: today's Nyvik with the
// Stern house (world/krle_jodedom.js), the Stern home and the school library (world/krle_rooms.js), and a
// synagogue in the city (world/krle_jodedom_rooms.js). No 1942 family story here: history is in Akt IV.
export const ACTS = {
  krle8_jodedom: {
    id: 'krle8_jodedom', subject: 'krle', grade: 8, term: 'haust', weeks: [45, 46, 47, 48], draft: true,
    number: 'III', title: 'Akt III: Pakta', kicker: '8. trinn · Jødedom',
    desc: 'Undringspodden lager en serie om jødedom. Vær med på shabbatmiddag hos familien Stern, hør Ruth fortelle om Abraham og pakten, besøk synagogen i byen – og lær å spørre i stedet for å gjette.',
    era: 'by', year: 'I dag', place: 'Nyvik og byen', podcast: true,
    dir: 'krle8/jodedom',
    addon: () => import('../../world/krle_jodedom.js'),
    rooms: {
      skolebibliotek: () => import('../../world/krle_rooms.js'),
      heim: () => import('../../world/krle_rooms.js'),
      synagoge: () => import('../../world/krle_jodedom_rooms.js'),
    },
    folk: () => import('../../../content/krle8/jodedom/folk.js'),
    codex: () => import('../../../content/krle8/jodedom/begreper.js'),
    glimpseText: () => import('../../../content/krle8/jodedom/tidsglimt.js'),
    quests: [
      ['shabbat',     () => import('../../quests/krle8/jodedom/q1_shabbat.js')],
      ['pakten',      () => import('../../quests/krle8/jodedom/q2_pakten.js')],
      ['synagogen',   () => import('../../quests/krle8/jodedom/q3_synagogen.js')],
      ['aaret',       () => import('../../quests/krle8/jodedom/q4_aaret.js')],
      ['mangemaater', () => import('../../quests/krle8/jodedom/q5_mangemaater.js')],
    ],
    glimpses: {
      glimt_hebraisk: { x: -20, z: -2, key: 'hebraisk', open: s => s.q.pakten?.step === 'done' },
      glimt_regel:    { x: 12, z: 16, key: 'regel',    open: s => s.q.synagogen?.step === 'done' },
      glimt_verden:   { x: 14, z: -20, key: 'verden',   open: s => s.q.aaret?.step === 'done' },
    },
    start: { x: -21, z: -4, face: [-25, -9] },
    contentFiles: ['folk', 'begreper', 'q1_shabbat', 'q2_pakten', 'q3_synagogen', 'q4_aaret', 'q5_mangemaater', 'tidsglimt'],
    next: 'krle8_minnet',
  },
};
export const ORDER = ['krle8_jodedom'];
