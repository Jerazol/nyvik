// KRLE act krle10_sammenligning (plan: docs/krle-plan.md). Merged into js/acts/krle.js.
// 10. trinn, akt 3 – Lysfestene (weeks 47–01): comparing Hinduism with a religion or life stance the pupil
// chooses freely (Christianity is suggested first), interviews with insiders, the light festival on
// Brønntorget, the Advent service in Nyvik kyrkje (watch, ask or wait – never take part), and a presentation.
// Places: the school library and the living room (world/krle_rooms.js), Nyvik kyrkje outside and inside
// (world/krle_kyrkje.js) and the festival stalls (world/krle_lysfest.js, the addon).
export const ACTS = {
  krle10_sammenligning: {
    id: 'krle10_sammenligning', subject: 'krle', grade: 10, term: 'haust', weeks: [47, 1], draft: true,
    number: '3', title: 'Akt 3: Lysfestene', kicker: '10. trinn · Hinduismen sammenlignet med en annen tradisjon',
    desc: 'Desember i Nyvik. Sammenlign hinduismen med kristendom, jødedom, livssynshumanisme eller samisk religion – du velger selv. Intervju dem som lever med tradisjonen, gå på lysfesten på Brønntorget, sitt i Nyvik kyrkje på adventsgudstjenesten, og lag årets siste episode av Undringspodden.',
    era: 'by', year: 'I dag', place: 'Nyvik i advent', podcast: true,
    dir: 'krle10/sammenligning',
    addon: () => import('../../world/krle_lysfest.js'),
    rooms: {
      skolebibliotek: () => import('../../world/krle_rooms.js'),
      heim: () => import('../../world/krle_rooms.js'),
      kyrkje: () => import('../../world/krle_kyrkje.js'),
    },
    folk: () => import('../../../content/krle10/sammenligning/folk.js'),
    codex: () => import('../../../content/krle10/sammenligning/begreper.js'),
    glimpseText: () => import('../../../content/krle10/sammenligning/tidsglimt.js'),
    quests: [
      ['velg',          () => import('../../quests/krle10/sammenligning/q1_velg.js')],
      ['intervju',      () => import('../../quests/krle10/sammenligning/q2_intervju.js')],
      ['lys',           () => import('../../quests/krle10/sammenligning/q3_lys.js')],
      ['presentasjon',  () => import('../../quests/krle10/sammenligning/q4_presentasjon.js')],
    ],
    glimpses: {
      glimt_advent:    { x: -22.5, z: 6.5, key: 'advent',    open: s => !!s.q.intervju },
      glimt_humanisme: { x: -9.5, z: 12.5, key: 'humanisme', open: s => !!s.q.intervju },
      glimt_lucia:     { x: 8.5, z: 3.5, key: 'lucia',       open: s => !!s.q.lys },
    },
    start: { x: 10.0, z: -22.0, face: [12, -31] },
    contentFiles: ['folk', 'begreper', 'q1_velg', 'q2_intervju', 'q3_lys', 'q4_presentasjon', 'tidsglimt'],
    next: null,
  },
};
export const ORDER = ['krle10_sammenligning'];
