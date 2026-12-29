// Tidsglimt for KRLE 8. trinn, akt II – Hvem er jeg? (valgfrie fordypninger ved de blå steinene).
// Årstall og opplysninger står på faktalista (docs/fakta/krle8_identitet.json) og må faktasjekkes.
export default {
  eksistens: {
    year: '1945', place: 'Paris',
    pics: ['img/k8i_sartre.svg'],
    slides: [
      ['forteller', 'Steinen lyser. Du står i en fullsatt sal i Paris høsten 1945. Krigen er nettopp over, og folk er slitne og fulle av spørsmål.'],
      ['forteller', 'En liten mann med briller holder foredrag. Han heter Jean-Paul Sartre, og han er en av de mest kjente eksistensialistene.'],
      ['forteller', 'Sartre sier at mennesket ikke har en ferdig natur fra starten av. Først finnes vi – så skaper vi oss selv gjennom det vi velger å gjøre.'],
      ['forteller', 'Det er en frihet, men også et tungt ansvar. Han sier at mennesket er «dømt til å være fritt»: Vi kan ikke la være å velge.'],
      ['forteller', 'Ikke alle var enige. Mange religiøse mente at mennesket er skapt av Gud med en hensikt. Andre eksistensialister, som dansken Søren Kierkegaard hundre år tidligere, var selv kristne.'],
    ],
    q: {
      by: 'forteller', q: 'Hva mente Sartre med at mennesket er «dømt til å være fritt»?',
      options: [
        'At vi alltid må velge selv, og må ta ansvar for valgene våre',
        'At alle mennesker skal i fengsel',
        'At frihet er farlig og bør forbys',
        'At valgene våre er bestemt av gener',
      ],
      correct: 0,
      explain: 'For Sartre er selv det å la være å velge et valg. Derfor kan vi ikke skyve ansvaret over på andre.',
      why: [null,
        '«Dømt» er brukt som et bilde her. Sartre snakket ikke om straff, men om at vi ikke kan slippe unna å velge.',
        'Sartre mente frihet var noe vi ikke kan bli kvitt, selv om vi skulle ønske det. Den kan ikke forbys bort.',
        'Sartre mente det motsatte: at ingen natur eller gener bestemmer hvem vi blir, men det vi velger å gjøre.'],
    },
    term: 'eksistensialisme',
  },
  tvilling: {
    year: 'Fra 1900-tallet', place: 'Forskning i mange land',
    pics: ['img/k8i_tvilling.svg'],
    slides: [
      ['forteller', 'Steinen lyser. Du ser to jenter som er helt like. De er eneggede tvillinger: De har nesten nøyaktig de samme genene.'],
      ['forteller', 'Toeggede tvillinger er like mye i slekt som vanlige søsken. Ved å sammenligne eneggede og toeggede tvillinger kan forskere anslå hvor mye genene betyr for en egenskap.'],
      ['forteller', 'Noen tvillinger er vokst opp hver for seg. Hvis de likevel ligner mye, peker det mot arv. Hvis de er ulike, peker det mot miljø.'],
      ['forteller', 'Resultatet er nesten alltid det samme: Både arv og miljø betyr noe – for høyde, for helse, for personlighet. Ingen egenskap er bare det ene.'],
      ['forteller', 'Og selv eneggede tvillinger er to forskjellige mennesker, med hver sine minner, valg og venner.'],
    ],
    q: {
      by: 'forteller', q: 'Hvorfor sammenligner forskere eneggede og toeggede tvillinger?',
      options: [
        'For å finne ut hvor mye arv og hvor mye miljø betyr for en egenskap',
        'For å finne ut hvem som er eldst',
        'For å bevise at genene bestemmer alt',
        'For å lære tvillinger å bli mer ulike',
      ],
      correct: 0,
      explain: 'Eneggede tvillinger har nesten like gener, toeggede har omtrent halvparten felles. Forskjellen mellom gruppene sier noe om arv og miljø.',
      why: [null,
        'Det står på fødselsattesten. Forskerne er ute etter noe mye større: hva som former oss.',
        'Forskningen har vist det motsatte. Nesten alltid betyr både arv og miljø noe.',
        'Forskerne prøver ikke å forandre tvillingene. De sammenligner dem for å lære noe om arv og miljø.'],
    },
    term: 'tvillinger',
  },
};
