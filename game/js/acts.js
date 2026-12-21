// The acts of the game. Everything an act needs is loaded on demand from here:
// its people, its concept book, its quests (one module each) and its time glimpses.
// subject / grade / term place the act in the catalogue (js/catalog.js) used by start.html.
export const ACTS = {
  akt1: {
    id: 'akt1', subject: 'saf', grade: 8, term: 'haust', number: 'I', title: 'Akt I: Flokken', kicker: 'Identitet og fellesskap',
    desc: 'Du våkner i en leir ved fjorden uten å huske hvem du er. Identitet, byggesteinene i identiteten, og hvorfor mennesker er flokkdyr – før stormen kommer.',
    era: 'leir', year: 'Flokken', place: 'leiren ved fjorden',
    folk: () => import('../content/akt1/folk.js'),
    codex: () => import('../content/akt1/begreper.js'),
    glimpseText: () => import('../content/akt1/tidsglimt.js'),
    quests: [
      ['identitet', () => import('./quests/akt1/q1_identitet.js')],
      ['minner',    () => import('./quests/akt1/q2_minner.js')],
      ['stormen',   () => import('./quests/akt1/q3_stormen.js')],
      ['flokken',   () => import('./quests/akt1/q4_flokken.js')],
    ],
    glimpses: {
      glimt_istid: { x: -12, z: 22, key: 'istid', open: s => s.q.identitet?.step === 'done' },
      glimt_behov: { x: 20, z: -1, key: 'behov', open: s => s.q.stormen?.step === 'done' },
    },
    start: { x: -27, z: -2, face: [0, 0] },
    contentFiles: ['folk', 'q1_identitet', 'q2_minner', 'q3_stormen', 'q4_flokken', 'tidsglimt'],
    next: 'akt2',
  },
  akt2: {
    id: 'akt2', subject: 'saf', grade: 8, term: 'haust', number: 'II', title: 'Akt II: Bygda', kicker: 'Sammen i samfunn',
    desc: 'Flokken har blitt en bygd. Roller, normer, kjønnsroller, gruppepress, rollekonflikt, sosialisering, verdier og sanksjoner – og Høstfesten til slutt.',
    era: 'bygd', year: 'Bygda', place: 'Nyvik',
    folk: () => import('../content/akt2/folk.js'),
    codex: () => import('../content/akt2/begreper.js'),
    glimpseText: () => import('../content/akt2/tidsglimt.js'),
    quests: [
      ['roller',   () => import('./quests/akt2/q1_roller.js')],
      ['normer',   () => import('./quests/akt2/q2_normer.js')],
      ['kjonn',    () => import('./quests/akt2/q3_kjonnsroller.js')],
      ['press',    () => import('./quests/akt2/q4_gruppepress.js')],
      ['konflikt', () => import('./quests/akt2/q5_rollekonflikt.js')],
      ['sosial',   () => import('./quests/akt2/q6_sosialisering.js')],
      ['verdier',  () => import('./quests/akt2/q7_verdier.js')],
      ['festen',   () => import('./quests/akt2/q8_hostfesten.js')],
    ],
    // Time glimpses: stone id → where it stands, which text, and when it opens
    glimpses: {
      glimt_normer:  { x: -26, z: 9, key: 'normer',  open: s => s.q.normer?.step === 'done' },
      glimt_kvinner: { x: 28, z: 6,  key: 'kvinner', open: s => s.q.kjonn?.step === 'done' },
    },
    start: { x: -5.5, z: 8.6, face: [-12.2, 9.6] },
    contentFiles: ['folk', 'q1_roller', 'q2_normer', 'q3_kjonnsroller', 'q4_gruppepress', 'q5_rollekonflikt', 'q6_sosialisering', 'q7_verdier', 'q8_hostfesten', 'tidsglimt'],
    next: 'akt3',
  },
  akt3: {
    id: 'akt3', subject: 'saf', grade: 8, term: 'haust', number: 'III', title: 'Akt III: Tinget', kicker: 'Hvordan styres Norge',
    desc: 'Brand vil bestemme alt. Demokrati og diktatur, monarki og republikk, maktfordeling – og et tidshopp til Stortinget, regjeringen og domstolene i dag.',
    era: 'bygd', year: 'Tinget', place: 'Nyvik',
    addon: () => import('./world/tinget.js'),
    folk: () => import('../content/akt3/folk.js'),
    codex: () => import('../content/akt3/begreper.js'),
    glimpseText: () => import('../content/akt3/tidsglimt.js'),
    quests: [
      ['brand',    () => import('./quests/akt3/q1_diktatur.js')],
      ['tinget',   () => import('./quests/akt3/q2_demokrati.js')],
      ['arv',      () => import('./quests/akt3/q3_monarki.js')],
      ['nokler',   () => import('./quests/akt3/q4_maktfordeling.js')],
      ['storting', () => import('./quests/akt3/q5_storting.js')],
      ['retten',   () => import('./quests/akt3/q6_domstolene.js')],
    ],
    glimpses: {
      glimt_eidsvoll:    { x: -26, z: 9, key: 'eidsvoll',    open: s => s.q.arv?.step === 'done' },
      glimt_montesquieu: { x: 28, z: 6,  key: 'montesquieu', open: s => s.q.nokler?.step === 'done' },
      glimt_sameting:    { interior: 'storting', x: -7, z: 7, key: 'sameting', open: s => !!s.q.storting?.voted },
      glimt_budsjett:    { interior: 'storting', x: 7, z: 7,  key: 'budsjett', open: s => !!s.q.storting?.voted },
    },
    start: { x: 0, z: 5.5, face: [0, -3] },
    contentFiles: ['folk', 'q1_diktatur', 'q2_demokrati', 'q3_monarki', 'q4_maktfordeling', 'q5_storting', 'q6_domstolene', 'tidsglimt'],
    next: 'akt4',
  },
  akt4: {
    id: 'akt4', subject: 'saf', grade: 8, term: 'haust', number: 'IV', title: 'Akt IV: Nettet', kicker: 'Kildekritikk og digital bevissthet',
    desc: 'Nyvik i dag. Et rykte sprer seg på nettet. Kildekritikk, fakta og meninger, digitale spor og personvern – med mobilen i hånda.',
    era: 'by', year: 'I dag', place: 'Nyvik',
    folk: () => import('../content/akt4/folk.js'),
    codex: () => import('../content/akt4/begreper.js'),
    glimpseText: () => import('../content/akt4/tidsglimt.js'),
    quests: [
      ['ryktet',  () => import('./quests/akt4/q1_ryktet.js')],
      ['meninger', () => import('./quests/akt4/q2_fakta.js')],
      ['spor',    () => import('./quests/akt4/q3_spor.js')],
      ['bildet',  () => import('./quests/akt4/q4_personvern.js')],
      ['avisa',   () => import('./quests/akt4/q5_avisa.js')],
    ],
    glimpses: {
      glimt_algoritme: { x: -26, z: 9, key: 'algoritme', open: s => s.q.meninger?.step === 'done' },
      glimt_glemt:     { x: 28, z: 6,  key: 'glemt',     open: s => s.q.spor?.step === 'done' },
      glimt_faktasjekk: { x: 20, z: -24, key: 'faktasjekk', open: s => s.q.ryktet?.step === 'done' },
    },
    start: { x: -6, z: 7, face: [0, 0] },
    contentFiles: ['folk', 'q1_ryktet', 'q2_fakta', 'q3_spor', 'q4_personvern', 'q5_avisa', 'tidsglimt'],
    next: null,
  },

  // ------------------------------------------------------------ 10. trinn
  // Every 10th-grade act stands alone: it needs no 8th-grade save (see docs/10trinn-plan.md).
  // Content lives in content/<dir>/ instead of content/<id>/.
  saf10_velferd: {
    id: 'saf10_velferd', subject: 'saf', grade: 10, term: 'haust', weeks: [34, 41],
    number: '1', title: 'Akt 1: Fellesskapet', kicker: '10. trinn · Velferdsstaten',
    desc: 'Nyvik i dag – og i 1945. Finn velferdsstaten i hverdagen din, bli med oldemor Gudrun tilbake til gjenreisingen, styr kommunen for en dag, møt eldrebølgen – og øv til prøven.',
    era: 'by', year: 'I dag', place: 'Nyvik',
    dir: 'saf10/velferd',
    addon: () => import('./world/velferd.js'),
    folk: () => import('../content/saf10/velferd/folk.js'),
    codex: () => import('../content/saf10/velferd/begreper.js'),
    glimpseText: () => import('../content/saf10/velferd/tidsglimt.js'),
    quests: [
      ['jakten', () => import('./quests/saf10/velferd/q1_hverdagsjakten.js')],
      ['1945',   () => import('./quests/saf10/velferd/q2_gudrun1945.js')],
      ['spleis', () => import('./quests/saf10/velferd/q3_spleiselaget.js')],
      ['eldre',  () => import('./quests/saf10/velferd/q4_eldrebolgen.js')],
      ['proven', () => import('./quests/saf10/velferd/q5_proven.js')],
    ],
    glimpses: {
      glimt_gerhardsen: { x: -26, z: 9,   key: 'gerhardsen', open: s => s.q['1945']?.step === 'done' },
      glimt_oljefondet: { x: 28, z: 6,    key: 'oljefondet', open: s => s.q.spleis?.step === 'done' },
      glimt_verden:     { x: 20, z: -24,  key: 'verden',     open: s => s.q.eldre?.step === 'done' },
    },
    start: { x: -6, z: 7, face: [0, 0] },
    contentFiles: ['folk', 'q1_hverdagsjakten', 'q2_gudrun1945', 'q3_spleiselaget', 'q4_eldrebolgen', 'q5_proven', 'tidsglimt'],
    next: null,
  },
};
export const ACT_ORDER = ['akt1', 'akt2', 'akt3', 'akt4', 'saf10_velferd'];
