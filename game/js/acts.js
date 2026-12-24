// The acts of the game. Everything an act needs is loaded on demand from here:
// its people, its concept book, its quests (one module each) and its time glimpses.
// subject / grade / term place the act in the catalogue (js/catalog.js) used by start.html.
import { ACTS as NAT, ACT_ORDER as NAT_ORDER } from './acts/nat.js';
import { ACTS as KRLE, ACT_ORDER as KRLE_ORDER } from './acts/krle.js';
import { ACTS as NOR, ACT_ORDER as NOR_ORDER } from './acts/nor.js';

const SAF = {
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
    next: 'saf10_rettsstat',
  },
  saf10_rettsstat: {
    id: 'saf10_rettsstat', subject: 'saf', grade: 10, term: 'haust', weeks: [36, 39],
    number: '2', title: 'Akt 2: Rettsstaten', kicker: '10. trinn · Rettssikkerhet og maktfordeling',
    desc: 'Noen har sprayet «Nei til vindkraft» på kommunehuset, og alle «vet» hvem det var. Rettssikkerhet, politiet og påtalemyndigheten, konfliktrådet – og hvordan maktene passer på hverandre.',
    era: 'by', year: 'I dag', place: 'Nyvik',
    dir: 'saf10/rettsstat',
    addon: () => import('./world/rettsstat.js'),
    folk: () => import('../content/saf10/rettsstat/folk.js'),
    codex: () => import('../content/saf10/rettsstat/begreper.js'),
    glimpseText: () => import('../content/saf10/rettsstat/tidsglimt.js'),
    quests: [
      ['brand',       () => import('./quests/saf10/rettsstat/q1_brand.js')],
      ['arrest',      () => import('./quests/saf10/rettsstat/q2_arrestasjonen.js')],
      ['konfliktrad', () => import('./quests/saf10/rettsstat/q3_konfliktradet.js')],
      ['maktene',     () => import('./quests/saf10/rettsstat/q4_maktene.js')],
    ],
    glimpses: {
      glimt_juli22: { x: -26, z: 9, key: 'juli22', open: s => s.q.arrest?.step === 'done' },
      glimt_emk:    { x: 28, z: 6,  key: 'menneskerettigheter', open: s => s.q.konfliktrad?.step === 'done' },
    },
    start: { x: -2.5, z: -6.5, face: [-10, -16] },
    contentFiles: ['folk', 'q1_brand', 'q2_arrestasjonen', 'q3_konfliktradet', 'q4_maktene', 'tidsglimt'],
    next: 'saf10_berekraft',
  },
  saf10_berekraft: {
    id: 'saf10_berekraft', subject: 'saf', grade: 10, term: 'haust', weeks: [42, 46], draft: true,
    number: '3', title: 'Akt 3: Storfjellet', kicker: '10. trinn · Bærekraftig utvikling',
    desc: 'Et vindkraftverk er planlagt på Storfjellet, der reinen til familien Sara kalver og flytter. Sorter konsekvenser i tre sirkler, tell lakselus i fjorden, grav etter beite på vidda – og regn ut ditt eget fotavtrykk.',
    era: 'by', year: 'I dag', place: 'Nyvik',
    dir: 'saf10/berekraft',
    addon: () => import('./world/storfjellet.js'),
    folk: () => import('../content/saf10/berekraft/folk.js'),
    codex: () => import('../content/saf10/berekraft/begreper.js'),
    glimpseText: () => import('../content/saf10/berekraft/tidsglimt.js'),
    quests: [
      ['sirkler', () => import('./quests/saf10/berekraft/q1_tresirkler.js')],
      ['fjorden', () => import('./quests/saf10/berekraft/q2_fjorden.js')],
      ['beiter',  () => import('./quests/saf10/berekraft/q3_lasteberiter.js')],
      ['fotavtrykk', () => import('./quests/saf10/berekraft/q4_fotavtrykket.js')],
    ],
    glimpses: {
      glimt_brundtland: { x: -26, z: 9, key: 'brundtland', open: s => s.q.sirkler?.step === 'done' },
      glimt_alta:       { x: 28, z: 6,  key: 'alta',       open: s => s.q.beiter?.step === 'done' },
    },
    start: { x: 4, z: -18, face: [9, -25] },
    contentFiles: ['folk', 'q1_tresirkler', 'q2_fjorden', 'q3_lasteberiter', 'q4_fotavtrykket', 'tidsglimt'],
    next: 'saf10_sapmi',
  },

  // Akt 4 – Sápmi. Utkast: det samiske innholdet skal gjennomgås av en samisk fagperson før lansering
  // (docs/10trinn-samisk-faktasjekk.md). Rooms of its own: the boarding school (1936), Sametinget, the council hall.
  saf10_sapmi: {
    id: 'saf10_sapmi', subject: 'saf', grade: 10, term: 'haust', weeks: [46, 1], draft: true,
    number: '4', title: 'Akt 4: Sápmi', kicker: '10. trinn · Urfolk, fornorsking og rettigheter',
    desc: 'Klassekameraten Ánde og familien hans driver med rein ved Storfjellet. Hva er et urfolk? Bli med bestemora hans tilbake til internatskolen i 1936, finn rettighetene som verner samene, og argumenter i høringa om vindkraftverket. (Under faglig gjennomgang: det samiske innholdet sjekkes av en samisk fagperson.)',
    era: 'by', year: 'I dag', place: 'Nyvik',
    dir: 'saf10/sapmi',
    addon: () => import('./world/sapmi.js'),
    rooms: { internat: () => import('./world/sapmi_rooms.js'), sameting: () => import('./world/sapmi_rooms.js'), kommunestyre: () => import('./world/sapmi_rooms.js') },
    folk: () => import('../content/saf10/sapmi/folk.js'),
    codex: () => import('../content/saf10/sapmi/begreper.js'),
    glimpseText: () => import('../content/saf10/sapmi/tidsglimt.js'),
    quests: [
      ['urfolk',   () => import('./quests/saf10/sapmi/q1_urfolk.js')],
      ['internat', () => import('./quests/saf10/sapmi/q2_internat.js')],
      ['vern',     () => import('./quests/saf10/sapmi/q3_rettsvern.js')],
      ['hoyring',  () => import('./quests/saf10/sapmi/q4_hoyring.js')],
      ['sak',      () => import('./quests/saf10/sapmi/q5_aktuellsak.js')],
    ],
    glimpses: {
      glimt_samefolkets_dag: { x: -26, z: 9,  key: 'samefolketsdag', open: s => s.q.urfolk?.step === 'done' },
      glimt_kvener:          { x: 28, z: 6,   key: 'kvener',         open: s => s.q.internat?.step === 'done' },
      glimt_alta:            { x: 20, z: -24, key: 'alta',           open: s => s.q.vern?.step === 'done' },
      glimt_fosen:           { x: -33, z: -5, key: 'fosen',         open: s => s.q.hoyring?.step === 'done' },
    },
    start: { x: -6, z: 7, face: [0, 0] },
    contentFiles: ['folk', 'q1_urfolk', 'q2_internat', 'q3_rettsvern', 'q4_hoyring', 'q5_aktuellsak', 'saker', 'tidsglimt'],
    next: null,
  },
};
const SAF_ORDER = ['akt1', 'akt2', 'akt3', 'akt4', 'saf10_velferd', 'saf10_rettsstat', 'saf10_berekraft', 'saf10_sapmi'];

// The game's registry: samfunnsfag plus the other subjects' acts (each act names its subject).
// The start page asks each subject's own registry (see catalog.js); the game looks acts up here.
export const ACTS = { ...SAF, ...NAT, ...KRLE, ...NOR };
export const ACT_ORDER = [...SAF_ORDER, ...NAT_ORDER, ...KRLE_ORDER, ...NOR_ORDER];
