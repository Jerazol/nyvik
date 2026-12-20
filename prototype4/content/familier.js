// Familiene i Nyvik – felles for alle akter.
//
// SPRÅKREGEL: Målformen (nb = bokmål, nn = nynorsk) settes på FAMILIEN. Alle i samme familie
// skriver likt, også etterkommerne deres hundrevis av år senere. Ingen person bytter målform.
// Spilleren hører alltid til vertsfamilien (heim), så spillerens replikker og fortelleren er på bokmål.
export const FAMILIES = {
  forteller: { name: '', lang: 'nb' },
  heim:      { name: 'Vertsfamilien din (Gunhild, Ylva – og Guro i vår tid)', lang: 'nb' },
  smed:      { name: 'Smedfamilien (Ivar, Tuva, Jon – og Tiril og Eirik i vår tid)', lang: 'nn' },
  sigrid:    { name: 'Sigrids slekt (Sigrid, Solrun – og Signe og Solveig i vår tid)', lang: 'nn' },
  kremmer:   { name: 'Kremmerfamilien (Edvard – og Elias i vår tid)', lang: 'nb' },
  vakt:      { name: 'Vaktfamilien (Halvor – og politibetjent Hallgeir i vår tid)', lang: 'nn' },
  sindre:    { name: 'Sindres slekt (Sindre – og Sander i vår tid)', lang: 'nb' },
  fiskar:    { name: 'Fiskarfamilien (Maja – og Mari i vår tid)', lang: 'nn' },
  tilflytt:  { name: 'Tilflytterne (Arvid, Eilif – og Even i vår tid)', lang: 'nb' },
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
};

// Alltid med: fortelleren og spilleren.
export const BASE_PEOPLE = {
  forteller: { name: '', family: 'forteller' },
  du:        { name: 'Du', family: 'heim' },
};
