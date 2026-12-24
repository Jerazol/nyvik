// Begrepsboka for naturfag 10. trinn, akt 2 – Arven, og målene for perioden uke 41–46.
// Fakta og kilder for denne akten står i docs/fakta/nat10_arven.json (åpen / fiksjon).
export const GOALS = [
  'Forklare sammenhengen mellom organisme, celle, kromosom, gen og DNA',
  'Sammenligne plantecelle, dyrecelle og bakteriecelle',
  'Forklare hvordan baseparene i DNA passer sammen (A–T og C–G)',
  'Bruke krysningsskjema til å forutsi avkom, og skille mellom genotype og fenotype',
  'Forklare dominant og recessiv arv, homozygot og heterozygot',
  'Lese et arveskjema og finne ut hvor fenotypen skjuler genotypen',
  'Forklare kjønnsbunden arv med rød-grønn fargeblindhet som eksempel, og intermediær arv',
  'Forklare hva mutasjoner er, og drøfte hvordan arv og miljø virker sammen',
  'Drøfte fordeler og risiko ved genteknologi, og vurdere kilder om gentester',
];

export default {
  dna:         { term: 'DNA', def: 'Molekylet som bærer arvestoffet. Det er formet som en vridd stige (en dobbelheliks). Trinnene er basepar: A passer med T, og C passer med G. Rekkefølgen av basene er oppskriften.' },
  gen:         { term: 'Gen', def: 'En bit av DNA-et som er oppskriften på ett protein (eller en del av det). Gener påvirker egenskaper, som fargen på erter eller pelsen til en kanin.' },
  kromosom:    { term: 'Kromosom', def: 'En lang, tett pakket DNA-tråd. Kromosomene ligger i cellekjernen. Mennesker har 46 kromosomer i hver vanlig celle, i 23 par – ett av hvert par fra mor og ett fra far.' },
  celle:       { term: 'Celle', def: 'Den minste levende enheten. Alle organismer er bygd av én eller mange celler. Planteceller har cellevegg og grønnkorn; dyreceller har det ikke. Bakterier har ingen cellekjerne.' },
  cellekjerne: { term: 'Cellekjerne', def: 'Et rom inne i cellen der kromosomene ligger. Planter, dyr og sopp har cellekjerne. Bakterier har ikke: DNA-et deres ligger fritt i cellen.' },
  genotype:    { term: 'Genotype', def: 'Hvilke genvarianter (alleler) et individ har for en egenskap, for eksempel Gg. Genotypen kan du ikke alltid se.' },
  fenotype:    { term: 'Fenotype', def: 'Egenskapen du kan se eller måle, for eksempel gul eller grønn ert. Fenotypen kommer av genotypen – og ofte også av miljøet.' },
  dominant:    { term: 'Dominant', def: 'En genvariant som synes selv om individet bare har én av den. Skrives med stor bokstav (G). Gg gir samme fenotype som GG.' },
  recessiv:    { term: 'Recessiv', def: 'En genvariant som bare synes når individet har to av den (gg). Den kan «gjemme seg» i generasjoner hos individer som er bærere (Gg).' },
  homozygot:   { term: 'Homozygot', def: 'Har to like genvarianter for en egenskap: GG eller gg.' },
  heterozygot: { term: 'Heterozygot', def: 'Har to ulike genvarianter for en egenskap: Gg. Et heterozygot individ kan være bærer av en recessiv variant uten at det synes.' },
  krysningsskjema: { term: 'Krysningsskjema', def: 'Et rutenett som viser hvilke kjønnsceller foreldrene kan lage, og hvilke genotyper avkommet kan få. Det viser sannsynligheter – ikke nøyaktig hva som skjer i ett kull.' },
  arveskjema:  { term: 'Arveskjema', def: 'En tegning av en familie over flere generasjoner som viser hvem som har en egenskap. Firkant = hann, sirkel = hunn, fylt figur = har egenskapen.' },
  kjonnsbunden: { term: 'Kjønnsbunden arv', def: 'Arv av gener som ligger på kjønnskromosomene, oftest X-kromosomet. Gutter har bare ett X, så en recessiv variant på X synes oftere hos gutter. Eksempel: rød-grønn fargeblindhet.' },
  intermediar: { term: 'Intermediær arv', def: 'Når ingen av genvariantene er dominant, får den heterozygote en blanding av de to fenotypene. Rød × hvit løvemunn gir rosa blomster.' },
  mutasjon:    { term: 'Mutasjon', def: 'En endring i DNA-et – som en skrivefeil i oppskriften. De fleste er uten betydning, noen er skadelige, og noen få er nyttige. Mutasjoner gir ny variasjon.' },
  klon:        { term: 'Klon', def: 'Et individ med nøyaktig de samme genene som et annet. Eneggede tvillinger er naturlige kloner; poteter fra samme knoll og sauen Dolly er også kloner.' },
  genteknologi: { term: 'Genteknologi', def: 'Metoder for å lese, endre eller flytte gener, for eksempel gentester, genredigering med CRISPR og kloning.' },
  genmodifisering: { term: 'Genmodifisering', def: 'Å endre arvestoffet i en organisme med genteknologi, for eksempel å sette inn et gen fra en annen art. I Norge reguleres det av genteknologiloven.' },
  epigenetikk: { term: 'Epigenetikk', def: 'Ordet betyr «over genetikken». Det handler om hvordan miljøet kan slå gener av og på uten å endre selve DNA-et. Et ungt fagfelt der mye fortsatt er uavklart.' },
};
