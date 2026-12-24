// Norsk act nor10_malstriden (plan: docs/norsk-plan.md). Merged into js/acts/nor.js.
// 10. trinn, akt 3 – Målstriden (uke 41–44): dialects and attitudes to them, why Norway has two written
// standards, official and minority languages, claim/argument/counter-argument, etos/patos/logos, a letter to
// the editor by the five-paragraph model, and a fictional public meeting about which written standard Nyvik
// should have – the outcome depends on the pupil's arguments. Rooms: the Skuleavisa office (shared), the council
// hall from samfunnsfag 10 akt 4 (read-only reuse) and two time-hop rooms behind the law stone (1840s, 1951).
export const ACTS = {
  nor10_malstriden: {
    id: 'nor10_malstriden', subject: 'nor', grade: 10, term: 'haust', weeks: [41, 44], draft: true,
    number: '3', title: 'Akt 3: Målstriden', kicker: '10. trinn · Språk, identitet og argumentasjon',
    desc: 'Kommunestyret i Nyvik skal bestemme om kommunen skal skrive nynorsk, bokmål eller være nøytral, og Skuleavisa lager temanummer. Du lager et dialektkart, reiser med lovsteinen til en ordsamler i 1840-åra og til oldemor Gudruns klasserom i 1951, skriver et leserinnlegg – og står på talerstolen på folkemøtet. Saken er oppdiktet, men argumentene er ekte.',
    era: 'by', year: 'To år etter', place: 'Skuleavisa og kommunestyresalen i Nyvik',
    dir: 'nor10/malstriden',
    addon: () => import('../../world/nor_malstriden.js'),
    rooms: {
      skuleavisa: () => import('../../world/nor_skuleavisa.js'),
      kommunestyre: () => import('../../world/sapmi_rooms.js'),
      stue1840: () => import('../../world/nor_malstriden_rom.js'),
      klasse1950: () => import('../../world/nor_malstriden_rom.js'),
    },
    folk: () => import('../../../content/nor10/malstriden/folk.js'),
    codex: () => import('../../../content/nor10/malstriden/begreper.js'),
    glimpseText: () => import('../../../content/nor10/malstriden/tidsglimt.js'),
    quests: [
      ['dialekter', () => import('../../quests/nor10/malstriden/q1_dialekter.js')],
      ['historie',  () => import('../../quests/nor10/malstriden/q2_historie.js')],
      ['argument',  () => import('../../quests/nor10/malstriden/q3_argument.js')],
      ['innlegg',   () => import('../../quests/nor10/malstriden/q4_innlegg.js')],
      ['folkemote', () => import('../../quests/nor10/malstriden/q5_folkemote.js')],
    ],
    glimpses: {
      glimt_ungdom:     { x: 3.4, z: -23.0, key: 'ungdomsspraak', open: s => s.q.dialekter?.step === 'done' },
      glimt_aasen:      { x: -6.2, z: -6.8, key: 'aasen_knudsen', open: s => s.q.historie?.step === 'done' },
      glimt_jamstilling: { x: -0.4, z: -11.8, key: 'jamstilling', open: s => s.q.historie?.step === 'done' },
      glimt_minoritet:  { x: -4.6, z: 6.0, key: 'minoritetsspraak', open: s => s.q.historie?.step === 'done' },
    },
    start: { x: 6.6, z: -21.4, face: [7.43, -27.73] },
    contentFiles: ['folk', 'begreper', 'tekster', 'q1_dialekter', 'q2_historie', 'q3_argument', 'q4_innlegg', 'q5_folkemote', 'tidsglimt'],
    next: 'nor10_tentamen',
  },
};
export const ORDER = ['nor10_malstriden'];
