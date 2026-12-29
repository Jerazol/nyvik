// Tidsglimt for norsk 8. trinn, akt 2 (valgfrie fordypninger ved de blå steinene).
// Årstall og påstander står på faktalista (docs/fakta/nor8_manuset.json) og må faktasjekkes.
export default {
  eventyr: {
    year: '1840-åra', place: 'en gård i Norge',
    slides: [
      ['forteller', 'Steinen lyser, og du sitter ved en åpen grue på en gård. Det er mørkt ute, og folk sitter tett. En gammel kvinne forteller.'],
      ['forteller', '«Det var en gang …» Historien om gutten som kappåt med trollet har hun hørt av sin egen bestemor. Den har aldri stått i en bok.'],
      ['forteller', 'I tusenvis av år ble eventyr og sagn fortalt muntlig. Hver forteller endret litt – historiene levde og forandret seg.'],
      ['forteller', 'På 1800-tallet reiste samlere rundt og skrev ned eventyr og sagn. Peter Christen Asbjørnsen og Jørgen Moe er de mest kjente i Norge.'],
      ['forteller', 'Eventyr har faste sjangertrekk: «Det var en gang», tretall, gode og onde, og en slutt der det gode vinner. Sagn later som de handler om ekte steder og folk.'],
    ],
    q: { by: 'forteller', q: 'Hvordan levde eventyrene før de ble skrevet ned?', options: ['De ble fortalt muntlig fra generasjon til generasjon', 'De sto i aviser', 'De ble lest opp på radio', 'De fantes bare i kirkebøker'], correct: 0,
      explain: 'Eventyrene ble fortalt muntlig lenge før de ble samlet og skrevet ned på 1800-tallet.',
      why: [null,
        'Aviser fantes knapt da eventyrene oppsto. De levde i det folk fortalte hverandre.',
        'Radio kom først på 1900-tallet, lenge etter at eventyrene var skrevet ned.',
        'Kirkebøker er lister over dåp, bryllup og begravelser, ikke eventyr.'] },
    term: 'sjangertrekk',
  },
  rettskriving: {
    year: '1887–1938', place: 'Kristiania',
    slides: [
      ['forteller', 'Steinen lyser, og du står i et klasserom med blekkhus på pultene. På tavla står det: «Hvad heter du?» og «Efter skolen».'],
      ['forteller', 'Den som skrev «Lykta», skrev ikke feil. Hun eller han skrev riktig – etter reglene som gjaldt da. Rettskrivingen har blitt endret mange ganger.'],
      ['forteller', 'I 1887 ble det slutt på stor forbokstav i alle substantiver i skolens rettskriving. Før skrev man «en Lykt» og «Sneen», slik de gjør på tysk i dag.'],
      ['forteller', 'I 1917 ble «aa» til «å». Mange voksne fortsatte likevel med «aa» i lang tid – særlig når de skrev for seg selv.'],
      ['forteller', 'I 1938 kom en ny reform: «hvad» ble til «hva», og «efter» til «etter». Språket endrer seg fordi folk endrer seg.'],
    ],
    q: { by: 'forteller', q: 'Hvorfor står det «aa» og «hvad» i manuset «Lykta»?', options: ['Det var slik mange skrev på hennes tid', 'Hun kunne ikke skrive riktig', 'Det er nynorsk', 'Det er dansk dialekt'], correct: 0,
      explain: 'Rundt 1920 var «hvad» og «efter» riktig, og mange skrev fortsatt «aa» selv om «å» var innført i 1917.',
      why: [null,
        'Det var ikke feil. Hun skrev etter reglene som gjaldt da – rettskrivingen er endret flere ganger siden.',
        '«Hvad» er ikke nynorsk. Nynorsk har et spørreord som begynner på kv-.',
        'Manuset er skrevet i Nyvik, ikke i Danmark. Formene var vanlig norsk rettskriving på den tiden.'] },
    term: 'rettskriving',
  },
};
