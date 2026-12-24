// Tekstene i akten, samlet her slik at språksjekken (?sjekk=1 og testene) leser dem med forfatterens
// målform («by»). Selve tekstene ligger i content/nor/tekster/. Astrids dagbok har lang: 'gammel' (gammel
// rettskriving) og blir hoppet over.
import bussen, { SLUTT_A, SLUTT_B } from '../../nor/tekster/nor8_sistesiden_bussen.js';
import astrid from '../../nor/tekster/nor8_sistesiden_astrid.js';
export default { bussen, sluttA: SLUTT_A, sluttB: SLUTT_B, astrid };
