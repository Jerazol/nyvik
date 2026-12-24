// KRLE acts (plan: docs/krle-plan.md). Each act has subject 'krle' and its own registry file in ./krle/
// (exports ACTS and ORDER, same fields as js/acts.js). js/acts.js merges this list into the game's registry.
import * as P0 from './krle/krle8_undring.js';
import * as P1 from './krle/krle8_identitet.js';
import * as P2 from './krle/krle8_jodedom.js';
import * as P3 from './krle/krle8_minnet.js';
import * as P4 from './krle/krle10_urfolk.js';
import * as P5 from './krle/krle10_hinduisme.js';
import * as P6 from './krle/krle10_sammenligning.js';
const PARTS = [P0, P1, P2, P3, P4, P5, P6];
export const ACTS = Object.assign({}, ...PARTS.map(p => p.ACTS));
export const ACT_ORDER = PARTS.flatMap(p => p.ORDER);
