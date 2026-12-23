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
    },
    term: 'fotosyntese',
  },
};
