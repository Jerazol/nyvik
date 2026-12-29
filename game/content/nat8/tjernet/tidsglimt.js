// Tidsglimt for naturfag 8. trinn, akt 1 (valgfrie fordypninger ved de blå steinene).
// Tallene står på faktalista (docs/fakta/nat8_tjernet.json) og må faktasjekkes.
export default {
  helmont: {
    year: '1600-tallet', place: 'Brussel',
    slides: [
      ['forteller', 'Steinen lyser. Du står i en hage i Flandern for nesten 400 år siden. En lege og naturforsker, Jan Baptist van Helmont, planter et lite piletre i en stor krukke med tørket jord.'],
      ['forteller', 'Han veier både treet og jorda. I fem år gir han treet bare regnvann. Så veier han alt på nytt.'],
      ['forteller', 'Treet har lagt på seg rundt 74 kilo. Jorda har bare mistet rundt 57 gram! Hvor kom all massen fra?'],
      ['forteller', 'Van Helmont trodde at alt kom fra vannet. I dag vet vi at det meste kom fra karbondioksid i lufta – gjennom fotosyntesen. Vannet var med, men lufta var den store kilden.'],
      ['forteller', 'Forsøket var likevel smart: han målte før og etter, og han holdt jorda lik. Det er derfor vi fortsatt forteller om det.'],
    ],
    q: {
      by: 'forteller', q: 'Hvor kom det meste av massen til piletreet fra?',
      options: ['Fra karbondioksid i lufta, gjennom fotosyntesen', 'Fra jorda i krukka', 'Bare fra vannet', 'Fra sollyset'],
      correct: 0,
      explain: 'Planten bygger sukker av karbondioksid og vann. Det meste av massen i et tre kommer fra karbonet i lufta – ikke fra jorda.',
      why: [null,
        'Jorda mistet bare rundt 57 gram, mens treet la på seg rundt 74 kilo. Jorda kan ikke være hovedkilden.',
        'Vannet er med i fotosyntesen, men det meste av treets tørre masse er karbon. Det karbonet kommer ikke fra vannet.',
        'Lys er energi, ikke stoff. Det driver fotosyntesen, men gir ingen masse til treet.'],
    },
    term: 'fotosyntese',
  },
  potetpest: {
    year: '1845', place: 'Irland',
    slides: [
      ['forteller', 'Steinen lyser. Du står på en potetåker vest i Irland i 1845. Over hele landet dyrker fattige familier nesten bare én potetsort.'],
      ['forteller', 'Potetene er klonar: de settes som knoller, ikke frø, så alle plantene har de samme genene. Det gir store avlinger – så lenge alt går bra.'],
      ['forteller', 'Så kommer tørråten, en sykdom som sprer seg med vind og regn. Bladene blir svarte, og potetene råtner i jorda. Ingen av plantene tåler den.'],
      ['forteller', 'Avlingene slår feil flere år på rad. Rundt en million mennesker dør, og like mange utvandrer, mange av dem til Amerika.'],
      ['forteller', 'Hungersnøden hadde også politiske årsaker: mat ble eksportert fra Irland mens folk sultet. Men mangelen på genetisk mangfold gjorde åkrene ekstra sårbare.'],
      ['forteller', 'I dag tar genbanker vare på tusenvis av sorter av poteter, korn og andre matplanter – i Norden blant annet i et frøhvelv på Svalbard.'],
    ],
    q: {
      by: 'forteller', q: 'Hvorfor tok tørråten nesten alle potetene i Irland?',
      options: [
        'Nesten alle dyrket den samme sorten, så ingen planter hadde gener som tålte sykdommen',
        'Det regnet for lite i Irland',
        'Potetene var plantet for tett',
        'Irene visste ikke hvordan man dyrker poteter',
      ],
      correct: 0,
      explain: 'Når alle plantene er genetisk like, kan én sykdom ta alle. Genetisk mangfold er en forsikring.',
      why: [null,
        'Tørråten sprer seg tvert imot best i fuktig og regnfullt vær.',
        'Tett planting kan gjøre det lettere for smitte, men hovedproblemet var at plantene var like. Ingen av dem tålte sykdommen.',
        'Irske bønder hadde dyrket poteter i over hundre år og fikk store avlinger. Kunnskap var ikke problemet.'],
    },
    term: 'genetisk_mangfold',
  },
  // UTKAST: skal gjennomgås av en samisk fagperson før bruk i klassen (se docs/fakta/nat8_tjernet.json).
  sno: {
    slides: [
      ['ande', 'Bures! Det betyr «hei» på nordsamisk. Familien min driver med rein. Dere teller arter – vi leser snø.'],
      ['ande', 'Om vinteren graver reinen gjennom snøen for å komme til laven. Om det går, avhenger av snølagene. Det kaller vi «guohtun» – beitet, og om reinen når fram til det.'],
      ['ande', 'Løs, grov snø nederst – «seaŋaš» – er lett å grave i. Men kommer det mildvær og regn, og så kulde, blir det et islag over beitet. Da når ikke reinen laven.'],
      ['ande', 'Nordsamisk har mange ord for snø og is, fordi forskjellene betyr noe for dyrene. Reindriftsfolk har lært dette gjennom generasjoner – ved å se, prøve og fortelle videre.'],
      ['ande', 'Det ligner på det dere gjør: å observere abiotiske faktorer og se hvordan de påvirker et økosystem. Forskere samarbeider i dag med reindriftsutøvere for å forstå hvordan et varmere klima endrer snøen.'],
    ],
    q: {
      by: 'forteller', q: 'Hvorfor er et islag i snøen et problem for reinen?',
      options: [
        'Reinen klarer ikke å grave gjennom isen for å komme til laven',
        'Isen gjør at reinen fryser på beina',
        'Laven vokser fortere under isen',
        'Reinen spiser ikke lav om vinteren',
      ],
      correct: 0,
      explain: 'Snølagene er en abiotisk faktor som bestemmer om reinen får mat. Samisk tradisjonskunnskap har ord for de ulike lagene.',
      why: [null,
        'Reinen har tykk pels og tåler sterk kulde godt. Problemet er maten under isen.',
        'Laven vokser svært sakte, og et islag hjelper den ikke. Det viktige er om reinen kan komme til den.',
        'Lav er nettopp den viktigste vintermaten for reinen. Derfor graver den i snøen.'],
    },
    term: 'abiotisk',
  },
};
