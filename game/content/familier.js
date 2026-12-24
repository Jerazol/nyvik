// Familiene i Nyvik – felles for alle akter.
//
// SPRÅKREGEL: Målformen (nb = bokmål, nn = nynorsk) settes på FAMILIEN. Alle i samme familie
// skriver likt, også etterkommerne deres hundrevis av år senere. Ingen person bytter målform.
// Spilleren hører alltid til vertsfamilien (heim), så spillerens replikker og fortelleren er på bokmål.
export const FAMILIES = {
  forteller: { name: '', lang: 'nb' },
  heim:      { name: 'Vertsfamilien din (Gyda og Embla i leiren, Gunhild og Ylva i bygda, Ingrid og Gudrun i 1945 – og Guro og oldemor Gudrun i vår tid)', lang: 'nb' },
  smed:      { name: 'Smedfamilien (Tor i leiren, Ivar, Tuva og Jon i bygda – og Tiril og Eirik i vår tid)', lang: 'nn' },
  sigrid:    { name: 'Sigrids slekt (Siri i leiren, Sigrid og Solrun – og Signe og Solveig i vår tid)', lang: 'nn' },
  kremmer:   { name: 'Kremmerfamilien (Edvard – og Elias i vår tid)', lang: 'nb' },
  vakt:      { name: 'Vaktfamilien (Aslak i leiren, Halvor – og politibetjent Hallgeir i vår tid)', lang: 'nn' },
  sindre:    { name: 'Sindres slekt (Sindre – og Sander i vår tid)', lang: 'nb' },
  fiskar:    { name: 'Fiskarfamilien (Mira i leiren, Maja – og Mari i vår tid)', lang: 'nn' },
  tilflytt:  { name: 'Tilflytterne (Amir i leiren, Arvid og Eilif – og Even i vår tid)', lang: 'nb' },
  nabo_kari: { name: 'Karis slekt (Kari – og Kaja i vår tid)', lang: 'nn' },
  nabo_per:  { name: 'Pers slekt (Per – og Petter i vår tid)', lang: 'nb' },
  brand:     { name: 'Brand', lang: 'nb' },
  // nye familier i vår tid
  haugen:    { name: 'Stortingspresident Ragnhild Haugen', lang: 'nb' },
  strand:    { name: 'Stortingsrepresentant Ola Strand', lang: 'nb' },
  hovde:     { name: 'Statsråd Marit Hovde', lang: 'nn' },
  lien:      { name: 'Statsminister Knut Lien', lang: 'nb' },
  rod:       { name: 'Dommer Aslaug Rød', lang: 'nn' },
  moe:       { name: 'Aktor Henrik Moe', lang: 'nb' },
  berg:      { name: 'Forsvarer Nora Berg', lang: 'nb' },
  viken:     { name: 'Lærer Anders Viken', lang: 'nb' },
  ukjent:    { name: 'Ukjent profil', lang: 'nb' },
  // 10. trinn
  sara:      { name: 'Familien Sara, nordsamisk reindriftsfamilie (Ánde – og senere Elle og Biret). Samiske ord i kursiv, se docs/10trinn-samisk-faktasjekk.md', lang: 'nb' },
  kraft:     { name: 'Prosjektleder Terje Holm i kraftselskapet', lang: 'nb' },
  natur:     { name: 'Vilde Myren i ein miljøorganisasjon', lang: 'nn' },
  konflikt:  { name: 'Konfliktrådet (megler Randi Aas)', lang: 'nb' },
  // 10. trinn, akt 4 – Sápmi
  sametinget: { name: 'Sametingsrepresentant Ristin', lang: 'nb' },
  redaksjon: { name: 'Redaktør Bente Moen i Nyvik Tidende', lang: 'nb' },
  internat:  { name: 'Lærerinne Dahl ved internatskolen (1936)', lang: 'nb' },
  // Naturfag (docs/naturfag-plan.md)
  dale:      { name: 'Naturfaglærar Ingvild Dale', lang: 'nn' },
  // KRLE (docs/krle-plan.md)
  bibliotek: { name: 'Skolebibliotekar Hedda Brekke, som leier podkastverkstedet', lang: 'nb' },
  stern:     { name: 'Familien Stern (Noa, mora Rakel, faren Erik og bestemor Ruth)', lang: 'nb' },
  haddad:    { name: 'Farmasøyt Yasmin Haddad', lang: 'nb' },
  sivakumar: { name: 'Familien Sivakumar (Abi, faren Kumaran og paati)', lang: 'nb' },
  kyrkja:    { name: 'Sokneprest Marit Aune i Nyvik kyrkje', lang: 'nn' },
  athen:     { name: 'Athen i år 399 f.Kr. (Sokrates, Kriton og Lysis)', lang: 'nb' },
  yoga:      { name: 'Yogalærer Mats', lang: 'nb' },
  synagoge:  { name: 'Rabbineren i synagogen i byen (oppdiktet)', lang: 'nb' },
  kovil:     { name: 'Presten i det tamilske templet', lang: 'nb' },
  museum:    { name: 'Museumsformidlere (oppdiktet; hver akt gir sin egen beskrivelse)', lang: 'nb' },
  eidsvoll:  { name: 'Riksforsamlingen på Eidsvoll 1814 (navnløse representanter)', lang: 'nb' },
  storting1851: { name: 'Stortinget i 1851 (navnløse representanter med typiske synspunkter fra debattene)', lang: 'nb' },
  // Norsk (docs/norsk-plan.md)
  lunde:     { name: 'Bibliotekar Ragna Lunde ved Nyvik bibliotek', lang: 'nn' },
  aasen:     { name: 'Kommunestyrerepresentant Bjørn Aasen', lang: 'nb' },
  ordsamlar: { name: 'Ordsamlaren Sjur (1840-åra, oppdikta)', lang: 'nn' },
  hauge:     { name: 'Sensor Brit Hauge', lang: 'nn' },
  lab:       { name: 'Forsker Nadia Rahimi ved et universitetslaboratorium', lang: 'nb' },
  geo:       { name: 'Geolog Kristian Nes', lang: 'nb' },
};

// Alltid med: fortelleren og spilleren.
export const BASE_PEOPLE = {
  forteller: { name: '', family: 'forteller' },
  du:        { name: 'Du', family: 'heim' },
};
