// Tekstene i akten, samlet her slik at språksjekken (?sjekk=1 og testene) leser dem med forfatterens
// målform («by»). Selve tekstene ligger i content/nor/tekster/. «Lykta» og avisnotisen fra 1920 har
// lang: 'gammel' (gammel rettskriving) og blir hoppet over.
import lykta, { STORMSIDE } from '../../nor/tekster/nor8_lykta.js';
import avis from '../../nor/tekster/nor8_manuset_avis.js';
export default { lykta, storm: STORMSIDE, avis };
