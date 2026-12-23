// Begrepsboka for naturfag 8. trinn, akt 1 – Myrtjernet, og målene for perioden uke 36–42.
// Fakta og kilder for denne akten står i docs/fakta/nat8_tjernet.json (åpen / fiksjon).
export const GOALS = [
  'Gjøre feltarbeid: måle abiotiske faktorer og registrere hva som lever i et område',
  'Forklare hva et økosystem er, og skille mellom biotiske og abiotiske faktorer',
  'Lage og forklare næringskjeder og næringsnett med produsenter, konsumenter og nedbrytere',
  'Forklare at et næringsnett er en modell – og hva modellen ikke viser',
  'Gjøre et forsøk der du bare endrer én variabel, og vise resultatet i en tabell og en graf',
  'Forklare fotosyntesen med en ordlikning',
  'Forklare celleåndingen og hvordan den henger sammen med fotosyntesen i karbonkretsløpet',
  'Gi eksempler på konkurranse og andre måter organismer påvirker hverandre på, og forklare hva en fremmed art er',
  'Forklare biologisk og genetisk mangfold, og bruke fakta i en anbefaling om hvordan naturen skal forvaltes',
];

export default {
  okosystem:   { term: 'Økosystem', def: 'Alt som lever i et område, sammen med det ikke-levende som påvirker dem (lys, vann, temperatur, jord). Et tjern, en skog og en fjord er økosystemer.' },
  biotisk:     { term: 'Biotisk faktor', def: 'Noe levende – eller noe som har levd – som påvirker et økosystem: planter, dyr, sopp, bakterier, og også døde blader og døde dyr.' },
  abiotisk:    { term: 'Abiotisk faktor', def: 'Noe ikke-levende som påvirker et økosystem: lys, temperatur, vann, surhet (pH), vind og jordsmonn.' },
  ruteanalyse: { term: 'Ruteanalyse', def: 'En måte å undersøke natur på: du merker av en rute (for eksempel 1 × 1 meter) og registrerer alt som lever og kan måles inne i ruta. Flere ruter gjør det mulig å sammenligne.' },
  produsent:   { term: 'Produsent', def: 'En organisme som lager sin egen næring ved hjelp av lys (fotosyntese). Planter og alger er produsenter. De står først i en næringskjede.' },
  konsument:   { term: 'Konsument', def: 'En organisme som får næring ved å spise andre organismer. Planteetere er førstekonsumenter, de som spiser dem er andrekonsumenter, og så videre.' },
  nedbryter:   { term: 'Nedbryter', def: 'Bakterier, sopp og små dyr som bryter ned døde planter og dyr. Da blir næringsstoffene ført tilbake til jord og vann, så produsentene kan bruke dem igjen.' },
  naeringskjede: { term: 'Næringskjede', def: 'En rekke som viser hvem som spises av hvem. Pila peker fra den som blir spist, til den som spiser – den viser hvilken vei energien går.' },
  naeringsnett: { term: 'Næringsnett', def: 'Mange næringskjeder satt sammen. De fleste arter spiser mer enn én art, og blir spist av flere. Et nett viser at det henger sammen.' },
  modell:      { term: 'Modell', def: 'En forenklet beskrivelse av noe i virkeligheten, som et kart, en tegning eller et næringsnett. En modell hjelper oss å forstå og forutsi – men den viser aldri alt.' },
  fotosyntese: { term: 'Fotosyntese', def: 'Prosessen der planter og alger bruker lysenergi til å lage sukker (glukose) av karbondioksid og vann. Oksygen blir et avfallsstoff. Ordlikning: karbondioksid + vann + lysenergi → glukose + oksygen.' },
  variabel:    { term: 'Variabel', def: 'Noe som kan endre seg i et forsøk. Den uavhengige variabelen er den du endrer selv. Den avhengige variabelen er den du måler. Alt annet holder du likt (kontrollerte variabler).' },
  celleanding: { term: 'Celleånding', def: 'Prosessen der cellene bryter ned sukker (glukose) med oksygen og får energi. Karbondioksid og vann blir til overs. Skjer i alle levende celler – også i planter, hele døgnet. Ordlikning: glukose + oksygen → karbondioksid + vann + energi.' },
  karbonkretslop: { term: 'Karbonkretsløp', def: 'Veien karbonet går i naturen: fra karbondioksid i lufta, inn i plantene gjennom fotosyntesen, videre til dyr som spiser dem, og tilbake til lufta gjennom celleånding og nedbrytere. Karbonet går rundt – energien fra sola gjør det ikke.' },
  konkurranse: { term: 'Konkurranse', def: 'Når organismer trenger det samme (lys, vann, næring, plass, mat) og det ikke er nok til alle. Det kan skje innenfor en art (karse mot karse) eller mellom arter (vasspest mot norske vannplanter).' },
  fremmed_art: { term: 'Fremmed art', def: 'En art som mennesker har flyttet – med vilje eller ved et uhell – til et område der den ikke fantes naturlig. Noen fremmede arter sprer seg fort og utkonkurrerer artene som var der fra før.' },
  biologisk_mangfold: { term: 'Biologisk mangfold', def: 'All variasjon i naturen: mangfoldet av økosystemer, av arter og av gener innenfor artene. En blandingsskog har et større biologisk mangfold enn en granplantasje.' },
  genetisk_mangfold: { term: 'Genetisk mangfold', def: 'Variasjonen i gener mellom individer av samme art. Stort genetisk mangfold gjør at noen individer tåler en ny sykdom eller et nytt klima, så arten kan overleve.' },
};
