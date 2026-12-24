// Norsk act nor8_verkstedet (plan: docs/norsk-plan.md, 8. trinn akt 3). Merged into js/acts/nor.js.
// 8. trinn, akt 3 – Skriveverkstedet (uke 43–46): the four narrative modes as «lenses» (handlingsreferat,
// tankereferat, replikk, skildring), dialogue punctuation, three kinds of openings (kronologisk, in medias res,
// retrospektiv), the pupil's own story (250–500 words, checked honestly and self-marked) and peer response
// («to stjerner og et ønske»). The library's back room is the workshop; the manuscript «Lykta» becomes a story
// world the pupil can step into (world/nor_verkstedet.js).
export const ACTS = {
  nor8_verkstedet: {
    id: 'nor8_verkstedet', subject: 'nor', grade: 8, term: 'haust', weeks: [43, 46], draft: true,
    number: '3', title: 'Akt 3: Skriveverkstedet', kicker: '8. trinn · Fortellerteknikk og egen fortelling',
    desc: 'Skriveklubben skal skrive til Nyvik-boka. I bakrommet på biblioteket lærer Ragna deg å se med fire linser: handling, tanker, replikker og skildring. Du går inn i det gamle manuset «Lykta», prøver tre måter å begynne på, skriver din egen fortelling og gir respons på andres.',
    era: 'by', year: 'I dag', place: 'Skriveverkstedet på Nyvik bibliotek',
    dir: 'nor8/verkstedet',
    addon: () => import('../../world/nor_verkstedet.js'),
    rooms: { verksted: () => import('../../world/nor_verkstedet.js'), fortelling: () => import('../../world/nor_verkstedet.js') },
    folk: () => import('../../../content/nor8/verkstedet/folk.js'),
    codex: () => import('../../../content/nor8/verkstedet/begreper.js'),
    glimpseText: () => import('../../../content/nor8/verkstedet/tidsglimt.js'),
    quests: [
      ['linser', () => import('../../quests/nor8/verkstedet/q1_linser.js')],
      ['fire',   () => import('../../quests/nor8/verkstedet/q2_fire.js')],
      ['apning', () => import('../../quests/nor8/verkstedet/q3_apning.js')],
      ['okta',   () => import('../../quests/nor8/verkstedet/q4_okta.js')],
      ['andre',  () => import('../../quests/nor8/verkstedet/q5_andre.js')],
    ],
    glimpses: {
      glimt_vis:        { x: -0.8, z: -7.2, key: 'vis', open: s => s.q.fire?.step === 'done' },
      glimt_tankestrek: { x: 0.8, z: 18.2, key: 'tankestrek', open: s => s.q.apning?.step === 'done' },
    },
    start: { x: 1.5, z: 13.5, face: [-2.9, 18.7] },
    contentFiles: ['folk', 'begreper', 'tekster', 'q1_linser', 'q2_fire', 'q3_apning', 'q4_okta', 'q5_andre', 'tidsglimt'],
    next: 'nor8_sistesiden',
  },
};
export const ORDER = ['nor8_verkstedet'];
