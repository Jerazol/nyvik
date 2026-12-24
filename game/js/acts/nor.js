// Norsk acts (plan: docs/norsk-plan.md). Each act has subject 'nor' and its own registry file in ./nor/
// (exports ACTS and ORDER, same fields as js/acts.js). js/acts.js merges this list into the game's registry.
import * as P0 from './nor/nor8_biblioteket.js';
import * as P1 from './nor/nor8_manuset.js';
import * as P2 from './nor/nor8_verkstedet.js';
import * as P3 from './nor/nor8_sistesiden.js';
import * as P4 from './nor/nor10_overflaten.js';
import * as P5 from './nor/nor10_smia.js';
import * as P6 from './nor/nor10_malstriden.js';
import * as P7 from './nor/nor10_tentamen.js';
const PARTS = [P0, P1, P2, P3, P4, P5, P6, P7];
export const ACTS = Object.assign({}, ...PARTS.map(p => p.ACTS));
export const ACT_ORDER = PARTS.flatMap(p => p.ORDER);
