// Tidsglimt for 10. trinn, akt 2 – Rettsstaten. Valgfrie fordypninger.
// «juli22» handler om et vondt tema: ingen bilder, ingen navn på gjerningsmannen, og en innledning
// som sier hva glimtet handler om. Lærere bør se gjennom teksten før bruk i klassen.
// Kilder: docs/fakta/saf10_rettsstat.json
export default {
  juli22: {
    year: '2012', place: 'Oslo tingrett',
    slides: [
      ['forteller', 'Dette tidsglimtet handler om terrorangrepene 22. juli 2011, da 77 mennesker ble drept i regjeringskvartalet i Oslo og på Utøya. Det kan være tungt å lese. Snakk gjerne med en voksen om det.'],
      ['forteller', 'Våren 2012 står gjerningsmannen tiltalt i Oslo tingrett. Hele Norge og presse fra hele verden følger saken.'],
      ['forteller', 'Mange var sinte og i dyp sorg. Likevel fikk han det samme som alle andre tiltalte: forsvarere, en åpen rettssak og dommere som skulle avgjøre saken etter loven og bevisene.'],
      ['forteller', 'I august 2012 ble han dømt til forvaring i 21 år. Forvaring er en straff som kan forlenges så lenge den dømte regnes som farlig for andre.'],
      ['forteller', 'Mange mente etterpå at rettssaken viste styrken i rettsstaten: Også den som har gjort det aller verste, skal dømmes etter loven – ikke etter sinne.'],
    ],
    q: {
      by: 'forteller', q: 'Hvorfor fikk også gjerningsmannen forsvarere og en åpen rettssak?',
      options: ['Fordi rettssikkerheten skal gjelde for alle – også for dem som har gjort det verste', 'Fordi han var kjent', 'Fordi han krevde det selv', 'Fordi dommerne syntes synd på ham'],
      correct: 0, explain: 'Rettsstaten viser seg når det er vanskeligst. Hvis noen kunne dømmes uten en rettferdig rettssak, kunne det skje med hvem som helst.',
      why: [null,
        'Hvem du er, skal ikke spille noen rolle i retten. Alle tiltalte har de samme rettighetene.',
        'Retten til forsvarer og en åpen rettssak gjelder alle, enten man krever det eller ikke.',
        'Dommerne skal dømme etter lov og bevis, ikke etter følelser. Rettighetene gjelder uansett.'],
    },
    term: 'juli22',
  },
  menneskerettigheter: {
    year: '1948', place: 'Paris – FNs generalforsamling',
    slides: [
      ['forteller', '10. desember 1948, i Paris. Verden har nettopp vært gjennom andre verdenskrig. FN vedtar Verdenserklæringen om menneskerettighetene.'],
      ['forteller', 'Erklæringen slår fast at alle mennesker er født frie og like i verdighet og rettigheter – uansett hvor de bor.'],
      ['forteller', 'I 1950 lager landene i Europarådet Den europeiske menneskerettskonvensjonen, EMK. Den har sin egen domstol i Strasbourg.'],
      ['forteller', 'I 1999 ble EMK en del av norsk lov. Og i 2014, da Grunnloven fylte 200 år, fikk den et eget kapittel om menneskerettigheter.'],
    ],
    q: {
      by: 'forteller', q: 'Hvor kan man klage hvis man mener Norge har brutt EMK – etter at saken har vært gjennom norske domstoler?',
      options: ['Den europeiske menneskerettsdomstolen i Strasbourg', 'Stortinget', 'FNs sikkerhetsråd', 'Konfliktrådet'],
      correct: 0, explain: 'Den europeiske menneskerettsdomstolen (EMD) behandler klager mot landene som har sluttet seg til EMK. Norge har tapt flere saker der, blant annet om barnevern.',
      why: [null,
        'Stortinget lager lover, men behandler ikke klager i enkeltsaker. Klagen må gå til en domstol.',
        'Sikkerhetsrådet arbeider med krig og fred i verden. EMK har sin egen domstol.',
        'Konfliktrådet mekler i konflikter i Norge. Det har ingenting med EMK å gjøre.'],
    },
    term: 'menneskerettigheter',
  },
};
