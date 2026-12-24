// Det uferdige manuset «Lykta» (rundt 1920), funnet i arkivet til Nyvik bibliotek. Oppdiktet, skrevet for
// spillet. Forfatteren (Astrid, oldemor Gudruns bestemor) avsløres først i akt 4.
// Rettskriving: riksmål slik en privatperson kunne skrive rundt 1920 – små forbokstaver i substantiver
// (store forbokstaver ble avskaffet i 1887), men fortsatt «aa» (offisielt «å» fra 1917, men mange fortsatte
// med «aa»), «hvad», «efter», «sne», «blev», «noget», «nu». Derfor lang: 'gammel', så språksjekken hopper
// over teksten. Skrivemåten står på faktalista (n8n-1-15 og n8n-2-…).
//
// Eksporter (stabile – akt 1, 3 og 4 bruker dem):
//   default     – første side (akt 1 leser den i Leseren): { id, title, byline, by, lang, …, pages }
//   SIDER       – de åtte løse arkene akt 2 finner i arkivet, i riktig rekkefølge: [{ n, kort, del, tekst }]
//                 (kort: én linje til Rekkefølge-oppgaven)
//                 (del: 'innledning' | 'hoveddel' | 'høydepunkt' | 'avslutning'); siste side mangler.
//   STORMSIDE   – arket om stormen (side 6) som egen tekst for Leseren (akt 2, oppdrag 4)
//   HOVEDPERSON – navnet på piken i fortellingen
export const HOVEDPERSON = 'Hanna';

export default {
  id: 'nor8_lykta', title: 'Lykta', byline: 'Uten navn · Første kapitel', by: 'forteller', lang: 'gammel',
  genre: 'Manuskript (uferdig)', kind: 'skjønnlitteratur', standard: 'gammel', words: 110, aims: [1],
  pages: [
    [
      { p: [['s1', 'Det var en sen høstkveld, og sneen var kommet tidlig det aar.'], ['s2', 'Ved naustet stod en pike med en lykt i haanden og saa ut over fjorden.'], ['s3', 'Hun hadde ventet i tre timer nu, og hvad hun ventet paa, visste hun ikke selv lenger.']] },
      { p: [['s4', 'Lyset fra lykten dirret i vinden.'], ['s5', '«Gaa hjem, barn,» ropte en stemme fra veien. «Han kommer ikke iaften.»'], ['s6', 'Men hun blev staaende.'], ['s7', 'Efter en stund saa hun noget ute paa vandet, et svakt lys, som svarte hendes eget.']] },
      { p: [['s8', '[Her mangler det sider.]']] },
    ],
  ],
};

// De åtte arkene i riktig rekkefølge. Arkene har ikke sidetall – eleven må lese seg fram til rekkefølgen.
export const SIDER = [
  { n: 1, kort: 'Det var en sen høstkveld, og sneen var kommet tidlig det aar.', del: 'innledning', tekst: 'Det var en sen høstkveld, og sneen var kommet tidlig det aar. Ved naustet stod en pike med en lykt i haanden og saa ut over fjorden.' },
  { n: 2, kort: 'Hanna var tolv aar. Far hendes var fisker og eide en liten baat.', del: 'innledning', tekst: 'Hanna var tolv aar. Far hendes var fisker og eide en liten baat, «Svanen». Om morgenen hadde han ropt til hende at han skulde være hjemme før mørket.' },
  { n: 3, kort: 'Utpaa eftermiddagen snudde været. Ingen baater kom inn.', del: 'hoveddel', tekst: 'Utpaa eftermiddagen snudde været. Vinden kom fra havet, og bølgene slog over brygga. Ingen baater gik ut, og ingen kom inn.' },
  { n: 4, kort: 'Da det blev mørkt, saa Hanna et svakt lys langt ute paa fjorden.', del: 'hoveddel', tekst: 'Da det blev mørkt, saa Hanna et svakt lys langt ute paa fjorden. Det kom og gik bak bølgene. Var det Svanen?' },
  { n: 5, kort: 'Hun løp op til gamle Mons og bad ham ro ut, men han vilde ikke.', del: 'hoveddel', tekst: 'Hun løp op til gamle Mons og bad ham ro ut. «Ingen ror ut i dette været,» sa han. «Skjærene ved odden tar hver baat som kommer for nær.»' },
  { n: 6, kort: 'Hanna klatret ut paa odden og svingte lykten frem og tilbake.', del: 'høydepunkt', tekst: 'Da klatret Hanna ut paa odden med lykten. Vinden rev i skjørtet, og bølgene slog helt op til føttene hendes. Hun løftet lykten saa høit hun kunde og svingte den frem og tilbake, saa far skulde se hvor skjærene laa.' },
  { n: 7, kort: 'Lyset ute paa fjorden snudde og kom nærmere, utenom skjærene.', del: 'avslutning', tekst: 'Lyset ute paa fjorden snudde. Det kom nærmere, langsomt, utenom skjærene. Hanna stod stille. Hun turde ikke puste.' },
  { n: 8, kort: 'Baaten gled inn mot naustet. Da hun saa hvem det var, …', del: 'avslutning', tekst: 'Baaten gled inn mot naustet. En skikkelse reiste sig i baugen, og Hanna holdt lykten frem. Da hun saa hvem det var, [Arket slutter her. Den siste siden mangler.]' },
];

// Arket om stormen (side 6) med litt mer av teksten rundt, som egen tekst for Leseren.
export const STORMSIDE = {
  id: 'nor8_lykta_storm', title: 'Lykta', byline: 'Uten navn · et løst ark', by: 'forteller', lang: 'gammel',
  genre: 'Manuskript (uferdig)', kind: 'skjønnlitteratur', standard: 'gammel', words: 120, aims: [1],
  pages: [
    [
      { p: [['t1', 'Da klatret Hanna ut paa odden med lykten.'], ['t2', 'Vinden rev i skjørtet, og bølgene slog helt op til føttene hendes.'], ['t3', 'Hun var saa redd at knærne skalv, men hun tenkte bare paa én ting: Far maa se lyset.']] },
      { p: [['t4', 'Hun løftet lykten saa høit hun kunde og svingte den frem og tilbake, frem og tilbake.'], ['t5', 'Regnet pisket hende i ansiktet.'], ['t6', '«Se hit,» hvisket hun. «Se hit, far.»']] },
      { p: [['t7', 'Lyset ute paa fjorden blev borte.'], ['t8', 'Saa kom det tilbake – nærmere nu.']] },
    ],
  ],
};
