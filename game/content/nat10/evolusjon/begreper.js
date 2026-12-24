// Begrepsboka for naturfag 10. trinn, akt 3 – Slektstreet, og målene for perioden uke 47–50.
// Fakta og kilder for denne akten står i docs/fakta/nat10_evolusjon.json (åpen / fiksjon).
export const GOALS = [
  'Forklare hovedtrekkene i evolusjonsteorien: variasjon, arv, naturlig utvalg og tilpasning',
  'Bruke homologe organer og DNA som bevis for at artene er i slekt og har felles stamformer',
  'Fortelle hvordan forskere som Linné, Lamarck, Lyell, Darwin, Wallace og Mendel bygde på hverandre',
  'Forklare hvorfor Lamarcks forklaring ikke stemmer med det vi vet om arv',
  'Lage og endre et enkelt program som simulerer naturlig utvalg, og forklare hva modellen ikke tar med',
  'Forklare hvordan isolasjon kan føre til at én art blir til to (artsdannelse)',
  'Forklare hvorfor tap av en bestand kan være tap av biologisk mangfold',
  'Lese og lage et slektstre ut fra felles egenskaper og DNA-likhet',
];

export default {
  evolusjon:    { term: 'Evolusjon', def: 'At arter forandrer seg over mange generasjoner. Alt levende på jorda har utviklet seg fra felles stamformer gjennom milliarder av år.' },
  variasjon:    { term: 'Variasjon', def: 'Forskjeller mellom individer av samme art: i farge, størrelse, atferd og gener. Uten variasjon har det naturlige utvalget ingenting å velge mellom.' },
  naturlig_utvalg: { term: 'Naturlig utvalg', def: 'Individer med egenskaper som passer godt til miljøet, overlever og får flere avkom enn de andre. Når egenskapene arves, blir de vanligere i neste generasjon.' },
  tilpasning:   { term: 'Tilpasning', def: 'En arvelig egenskap som gjør at en organisme klarer seg bedre der den lever – for eksempel hvit vinterpels i et snødekt landskap. Tilpasninger oppstår over mange generasjoner, ikke i løpet av ett liv.' },
  mutasjon:     { term: 'Mutasjon', def: 'En tilfeldig endring i arvestoffet (DNA). De fleste mutasjoner har liten eller ingen virkning, noen er skadelige, og noen få er nyttige. Mutasjoner gir ny variasjon.' },
  art:          { term: 'Art', def: 'En gruppe organismer som kan formere seg med hverandre og få avkom som selv kan få avkom. Grensene mellom arter er ikke alltid skarpe.' },
  artsdannelse: { term: 'Artsdannelse', def: 'Når én art blir til to. Det skjer ofte når to bestander blir isolert fra hverandre og utvikler seg i hver sin retning til de ikke lenger kan få avkom sammen.' },
  isolasjon:    { term: 'Isolasjon', def: 'Når to bestander av samme art ikke lenger møtes og parrer seg, for eksempel fordi et fjell, et hav eller en landheving skiller dem. Da kan de utvikle seg hver for seg.' },
  homologe_organer: { term: 'Homologe organer', def: 'Organer som er bygd av de samme delene fordi artene har arvet dem fra en felles stamform – selv om de brukes til ulike ting. Armen din, flaggermusvingen og hvalens luffe er homologe.' },
  felles_stamform: { term: 'Felles stamform', def: 'En art som levde for lenge siden, og som to eller flere nålevende arter stammer fra. Mennesket og sjimpansen har en felles stamform som levde for rundt 6–7 millioner år siden.' },
  slektstre:    { term: 'Slektstre', def: 'En tegning som viser hvordan arter er i slekt. Hvert forgreiningspunkt er en felles stamform. Jo nærmere to arter sitter i treet, jo nærmere er de i slekt.' },
  biologisk_mangfold: { term: 'Biologisk mangfold', def: 'All variasjon i naturen: mangfoldet av økosystemer, av arter og av gener innenfor artene. To bestander av samme art som er ulike, er også en del av mangfoldet.' },
  modell:       { term: 'Modell', def: 'En forenklet beskrivelse av noe i virkeligheten. En modell hjelper oss å forstå og forutsi – men den tar aldri med alt.' },
  simulering:   { term: 'Simulering', def: 'Et dataprogram som etterligner noe i virkeligheten, for eksempel en bestand gjennom mange generasjoner. Du kan endre én ting om gangen og se hva som skjer. En simulering er en modell, ikke virkeligheten.' },
};
