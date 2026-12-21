// Begrepsboka for 10. trinn, akt 4 – Sápmi, og målene for perioden uke 46–01.
// Fakta er sjekket mot SNL, Lovdata, regjeringen.no og domstol.no – se docs/fakta/saf10_sapmi.json.
// De nordsamiske ordene (merket «Nordsamisk») er enkle, vanlige ord, men ALLE skal gjennom språkgjennomgang
// av en samisk fagperson før akten slippes (docs/10trinn-samisk-faktasjekk.md, 1.x).
export const GOALS = [
  'Forklare hva et urfolk er, og hvorfor samene er urfolk i Norge',
  'Gjøre rede for fornorskingspolitikken og følgene den fikk for samer, kvener og skogfinner',
  'Beskrive urfolks rettsvern i Norge: Grunnloven § 108, ILO 169, sameloven, Sametinget og konsultasjonsplikten',
  'Drøfte en interessekonflikt fra ulike parters ståsted (rollespill: høringa om Storfjellet)',
  'Presentere en aktuell sak om samiske forhold og vurdere kildene kritisk',
];

export default {
  urfolk:              { term: 'Urfolk', def: 'Et folk som stammer fra dem som bodde i et område før dagens statsgrenser ble trukket, og som har beholdt noe av sitt eget språk, sin kultur og sine samfunnsordninger. Folket ser selv på seg som et eget folk. Samene er urfolk i Norge, Sverige, Finland og Russland.' },
  nasjonal_minoritet:  { term: 'Nasjonal minoritet', def: 'En gruppe med lang tilknytning til landet. I Norge er det kvener/norskfinner, skogfinner, jøder, rom og romanifolk/tatere. Samene er ikke en nasjonal minoritet, men et urfolk.' },
  reindrift:           { term: 'Reindrift', def: 'En næring der familier eier og gjeter rein og flytter med flokken mellom beiter gjennom året. I dag brukes også snøscooter, GPS og mobil. Bare en liten del av samene driver med reindrift.' },
  siida:               { term: 'Siida (nordsamisk)', def: 'Et fellesskap av familier som driver reindrift sammen i et område. Ordet er nordsamisk. (Til språkgjennomgang.)' },
  fornorsking:         { term: 'Fornorskingspolitikken', def: 'Statens politikk i omkring hundre år, fra cirka 1850, for å få samer, kvener og skogfinner til å gå over til norsk språk og kultur. Skolen var et viktig redskap.' },
  internatskole:       { term: 'Internatskole', def: 'En skole der elevene bodde borte fra familien gjennom skoleåret. I Finnmark ble det bygd mange skoleinternater på 1900-tallet. Undervisningen skulle foregå på norsk, og erfaringene var svært forskjellige fra sted til sted.' },
  revitalisering:      { term: 'Revitalisering', def: 'Å gi nytt liv til et språk eller en kultur som har vært svekket. Mange samer har tatt tilbake språket som foreldre eller besteforeldre mistet.' },
  sannhetskommisjonen: { term: 'Sannhets- og forsoningskommisjonen', def: 'En kommisjon Stortinget opprettet i 2018 for å granske fornorskingspolitikken og uretten mot samer, kvener/norskfinner og skogfinner. Rapporten ble levert til Stortinget i juni 2023.' },
  grunnloven108:       { term: 'Grunnloven § 108', def: 'Paragrafen sier at staten skal legge til rette for at samene, som urfolk, kan sikre og utvikle språket, kulturen og samfunnslivet sitt. Den kom inn i Grunnloven i 1988 (som § 110 a).' },
  ilo169:              { term: 'ILO-konvensjon 169', def: 'En internasjonal avtale om urfolks rettigheter. Norge var det første landet som ratifiserte den, i 1990. Urfolk skal ha innflytelse i saker som angår dem.' },
  sameloven:           { term: 'Sameloven', def: 'Loven fra 1987 om Sametinget og andre samiske rettsforhold. Den sier blant annet at samisk og norsk er likeverdige språk, og den har regler om konsultasjoner.' },
  sametinget:          { term: 'Sametinget', def: 'Samenes folkevalgte organ i Norge, åpnet i 1989 og med hovedsete i Karasjok. Det har 39 representanter og velges hvert fjerde år. Sametinget lager ikke lover, men gir råd, fordeler midler og konsulteres i saker som angår samene.' },
  konsultasjonsplikt:  { term: 'Konsultasjonsplikt', def: 'Staten, fylkeskommunene og kommunene skal rådføre seg med Sametinget og andre samiske interesser før de bestemmer noe som kan påvirke samene direkte. Siden 2021 står plikten i sameloven. Den gir rett til å bli hørt, men ikke vetorett.' },
  interessekonflikt:   { term: 'Interessekonflikt', def: 'Når grupper vil ha ulike ting fra det samme – for eksempel bruke det samme fjellet til reinbeite, vindkraft eller friluftsliv.' },
  horing:              { term: 'Høring', def: 'Når myndighetene spør partene og innbyggerne hva de mener om en sak før de bestemmer seg.' },
  drofting:            { term: 'Drøfting', def: 'Å se på en sak fra flere sider: Hva taler for, og hva taler mot? Til slutt kommer du fram til din egen mening og begrunner den.' },
  kildekritikk:        { term: 'Kildekritikk', def: 'Å vurdere hvor troverdig en kilde er: Hvem står bak? Når ble den laget? Hvor kommer opplysningene fra? Hvorfor ble den laget?' },
  samefolketsdag:      { term: 'Samefolkets dag', def: 'Samenes nasjonaldag, 6. februar. Den minner om det første store samiske landsmøtet i Trondheim i 1917.' },
  alta:                { term: 'Alta-saken', def: 'En stor konflikt (1979–1982) om utbyggingen av Altaelva. Demningen ble bygd, men saken førte til sameloven, Grunnloven § 110 a (nå § 108) og Sametinget.' },
  fosen:               { term: 'Fosen-dommen', def: 'Høyesterett kom 11. oktober 2021 fram til at vindkraftverkene på Storheia og Roan på Fosen krenket reindriftssamenes rett til kulturutøvelse etter FNs konvensjon om sivile og politiske rettigheter, artikkel 27.' },
  // Nordsamiske ord – alle til språkgjennomgang
  sapmi:  { term: 'Sápmi (nordsamisk)', def: 'Det samiske området, som strekker seg over Norge, Sverige, Finland og Russland. (Til språkgjennomgang.)' },
  bures:  { term: 'Bures! (nordsamisk)', def: 'En vanlig hilsen, omtrent som «hei». (Til språkgjennomgang.)' },
  giitu:  { term: 'Giitu (nordsamisk)', def: 'Takk. (Til språkgjennomgang.)' },
  ahkku:  { term: 'Áhkku (nordsamisk)', def: 'Bestemor. (Til språkgjennomgang.)' },
  boazu:  { term: 'Boazu (nordsamisk)', def: 'Rein. (Til språkgjennomgang.)' },
  lavvu:  { term: 'Lávvu (nordsamisk)', def: 'Et lett, kjegleformet telt som kan tas med på flyttingen. På norsk ofte skrevet «lavvo». (Til språkgjennomgang.)' },
  goahti: { term: 'Goahti (nordsamisk)', def: 'En gamme: en hytte av torv eller tre. På norsk «gamme». (Til språkgjennomgang.)' },
};
