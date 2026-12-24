// Naturfag acts (plan: docs/naturfag-plan.md). Each act has subject 'nat' and is placed on the start
// page by its grade and term (see ../catalog.js). js/acts.js merges this list into the game's registry.
// The other acts each have their own registry file in ./nat/ (same shape), merged below.
import * as F8 from './nat/nat8_forskar.js';
import * as J10 from './nat/nat10_jorda.js';
import * as A10 from './nat/nat10_arven.js';
import * as E10 from './nat/nat10_evolusjon.js';
const PARTS = [F8, J10, A10, E10];

export const ACTS = {
  nat8_tjernet: {
    id: 'nat8_tjernet', subject: 'nat', grade: 8, term: 'haust', weeks: [36, 42], draft: true,
    number: '1', title: 'Akt 1: Myrtjernet', kicker: '8. trinn · Levende natur',
    desc: 'Kommunen vil fylle igjen Myrtjernet og lage parkeringsplass. Før noen bestemmer noe, skal klassen finne ut hva som lever der: feltarbeid, næringsnett, fotosyntese og celleånding, konkurranse og mangfold – og til slutt skal ordføreren bestemme seg.',
    era: 'by', year: 'I dag', place: 'Myrtjernet, Nyvik',
    dir: 'nat8/tjernet',
    // the pond is part of the terrain: a bowl, a flat bog around it and no trees inside
    ponds: [{ x: -46, z: 6, r: 7.5, depth: 1.5 }],
    addon: () => import('../world/myrtjernet.js'),
    rooms: { naturfagrom: () => import('../world/nat_rooms.js') },
    folk: () => import('../../content/nat8/tjernet/folk.js'),
    codex: () => import('../../content/nat8/tjernet/begreper.js'),
    glimpseText: () => import('../../content/nat8/tjernet/tidsglimt.js'),
    quests: [
      ['feltarbeid', () => import('../quests/nat8/tjernet/q1_feltarbeid.js')],
      ['nett',       () => import('../quests/nat8/tjernet/q2_naeringsnett.js')],
      ['bobler',     () => import('../quests/nat8/tjernet/q3_bobler.js')],
      ['pusten',     () => import('../quests/nat8/tjernet/q4_pusten.js')],
      ['kampen',     () => import('../quests/nat8/tjernet/q5_kampen.js')],
      ['mangfald',   () => import('../quests/nat8/tjernet/q6_mangfald.js')],
      ['tjernmotet', () => import('../quests/nat8/tjernet/q7_tjernmotet.js')],
    ],
    glimpses: {
      glimt_helmont: { x: -36, z: -3, key: 'helmont', open: s => s.q.bobler?.step === 'done' },
      glimt_potet:   { x: -41.5, z: 18.5, key: 'potetpest', open: s => s.q.mangfald?.step === 'done' },
      // draft: to be reviewed by a Sami consultant before use in class (docs/fakta/nat8_tjernet.json)
      glimt_sno:     { x: -47.6, z: 18.4, key: 'sno', open: s => s.q.feltarbeid?.step === 'done' },
    },
    start: { x: -29.5, z: 7.5, face: [-46, 6] },
    contentFiles: ['folk', 'q1_feltarbeid', 'q2_naeringsnett', 'q3_bobler', 'q4_pusten', 'q5_kampen', 'q6_mangfald', 'q7_tjernmotet', 'tidsglimt'],
    next: 'nat8_forskar',
  },
};
Object.assign(ACTS, ...PARTS.map(p => p.ACTS));
export const ACT_ORDER = ['nat8_tjernet', ...PARTS.flatMap(p => p.ORDER)];
