// KRLE act krle10_urfolk (plan: docs/krle-plan.md). Merged into js/acts/krle.js.
// 10. trinn, akt 1 – Det hellige landskapet (weeks 34–39): Indigenous peoples and Indigenous religions,
// typical features, holy places, the Christianisation of Sápmi and Læstadianism, sources and the power to
// define. Places: today's Nyvik, the school library (world/krle_rooms.js) where season two of Undringspodden
// starts, Storfjellet with the Sara family (world/storfjellet.js via world/krle_urfolk.js), the travelling
// exhibition «Sápmi i dag» and Biret's kitchen (world/krle_urfolk_rooms.js).
// UTKAST: Sami religion is shown only through the museum, sources and today's people speaking about their own
// lives (no sieidi is shown, no ritual is reconstructed). Everything must be reviewed by a Sami consultant.
export const ACTS = {
  krle10_urfolk: {
    id: 'krle10_urfolk', subject: 'krle', grade: 10, term: 'haust', weeks: [34, 39], draft: true,
    number: '1', title: 'Akt 1: Det hellige landskapet', kicker: '10. trinn · Urfolk og urfolksreligioner',
    desc: 'Andre sesong av Undringspodden. Finn urfolk på verdenskartet, gå på Storfjellet med Ánde og mora hans, Elle, og hør hva besteforeldrene deres fortalte om landet. Se en samisk tromme bak glass, drikk kaffe hos Biret og spør hvem som skrev kildene. (Utkast – det samiske innholdet skal gjennomgås av en samisk fagperson.)',
    era: 'by', year: 'I dag', place: 'Nyvik og Storfjellet', podcast: true,
    dir: 'krle10/urfolk',
    addon: () => import('../../world/krle_urfolk.js'),
    rooms: {
      skolebibliotek: () => import('../../world/krle_rooms.js'),
      museum: () => import('../../world/krle_urfolk_rooms.js'),
      kjokken: () => import('../../world/krle_urfolk_rooms.js'),
    },
    folk: () => import('../../../content/krle10/urfolk/folk.js'),
    codex: () => import('../../../content/krle10/urfolk/begreper.js'),
    glimpseText: () => import('../../../content/krle10/urfolk/tidsglimt.js'),
    quests: [
      ['kart',       () => import('../../quests/krle10/urfolk/q1_kartet.js')],
      ['kjennetegn', () => import('../../quests/krle10/urfolk/q2_kjennetegn.js')],
      ['stedet',     () => import('../../quests/krle10/urfolk/q3_stedet.js')],
      ['trommene',   () => import('../../quests/krle10/urfolk/q4_trommene.js')],
      ['kilder',     () => import('../../quests/krle10/urfolk/q5_kilder.js')],
      ['utstilling', () => import('../../quests/krle10/urfolk/q6_utstilling.js')],
    ],
    glimpses: {
      glimt_urfolksdagen: { x: 20, z: -24, key: 'urfolksdagen', open: s => !!s.q.kjennetegn },
      glimt_tromme:       { x: 28, z: 6,   key: 'tromme',       open: s => ['vegg', 'biret', 'kjokken', 'done'].includes(s.q.trommene?.step) },
      glimt_laestadius:   { x: -26, z: 9,  key: 'laestadius',   open: s => s.q.trommene?.step === 'done' },
      glimt_dreaming:     { x: 2.5, z: -21, key: 'dreaming',    open: s => !!s.q.kilder },
    },
    start: { x: 10.0, z: -22.0, face: [12, -31] },
    contentFiles: ['folk', 'begreper', 'q1_kartet', 'q2_kjennetegn', 'q3_stedet', 'q4_trommene', 'q5_kilder', 'q6_utstilling', 'tidsglimt'],
    next: 'krle10_hinduisme',
  },
};
export const ORDER = ['krle10_urfolk'];
