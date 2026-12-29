// Tidsglimt for norsk 8. trinn, akt 4 (valgfrie fordypninger ved de blå steinene).
// Astrid er oppdiktet. Påstandene om virkelige forfattere og om hvordan en bok blir til står på faktalista
// (docs/fakta/nor8_sistesiden.json) og må faktasjekkes.
export default {
  astrid: {
    year: '1920', place: 'Nyvik (oppdiktet)',
    slides: [
      ['forteller', 'Dette tidsglimtet er oppdiktet. Astrid har aldri levd – men det har mange kvinner som henne.'],
      ['forteller', 'Steinen lyser, og du ser et lite kammer under taket. En ung kvinne skriver ved en parafinlampe. Det er sent, og resten av huset sover.'],
      ['forteller', 'Astrid skrev om kveldene, etter arbeidet. Hun viste aldri manuset til noen. Kanskje var hun redd for hva folk ville si.'],
      ['forteller', 'Det var vanlig at kvinner som skrev på 1800-tallet, ga ut bøkene sine uten navn eller under et annet navn. Camilla Collett ga ut romanen «Amtmandens Døttre» uten navn i 1854–55.'],
      ['forteller', 'Mange tekster av kvinner fra den tiden ble aldri trykt. Noen ligger fortsatt i skuffer og på loft – som «Lykta» i arkivet til Nyvik bibliotek.'],
    ],
    q: { by: 'forteller', q: 'Hvorfor ga noen kvinnelige forfattere på 1800-tallet ut bøker uten navn?', options: ['Mange mente at kvinner ikke burde skrive bøker, og det kunne gi dårlig rykte', 'Det var forbudt å ha navn på bøker', 'Forlagene betalte mer for bøker uten navn', 'De visste ikke hvem som hadde skrevet dem'], correct: 0,
      explain: 'Mange mente at det ikke passet seg for kvinner å skrive og gi ut bøker. Uten navn slapp forfatteren sladder og kritikk.',
      why: [null,
        'Det var ikke forbudt å ha navn på bøker. Mange mannlige forfattere hadde navnet sitt på omslaget.',
        'Det handlet ikke om penger. Grunnen var hva folk mente om kvinner som skrev.',
        'Forfatterne visste godt at de hadde skrevet bøkene selv. De valgte å skjule navnet.'] },
    term: 'formal',
  },
  manus: {
    year: 'I dag', place: 'et forlag',
    slides: [
      ['forteller', 'Steinen lyser, og du står i et forlag. Overalt ligger manus i bunker, og noen snakker om omslag og skrifttyper.'],
      ['forteller', 'Først leser en redaktør manuset. Redaktøren gir råd: Hva bør strykes? Hva er uklart? Forfatteren skriver om – ofte mange ganger.'],
      ['forteller', 'Så kommer språkvask og korrektur. Noen leser hver eneste setning og leter etter skrivefeil og ord som kan misforstås.'],
      ['forteller', 'En grafisk designer lager omslaget og bestemmer hvordan sidene skal se ut: skrift, marger og bilder.'],
      ['forteller', 'Til slutt blir boka trykt, sendt til bokhandler og bibliotek – og noen ganger ender den hos akkurat deg.'],
    ],
    q: { by: 'forteller', q: 'Hva gjør en redaktør med et manus?', options: ['Leser det og gir forfatteren råd om hva som kan bli bedre', 'Trykker boka', 'Tegner omslaget', 'Selger boka i bokhandelen'], correct: 0,
      explain: 'Redaktøren leser manuset og hjelper forfatteren med å gjøre teksten bedre. Det er revisjon – også for proffe forfattere.',
      why: [null,
        'Det er trykkeriet som trykker boka. Redaktøren jobber med teksten før den skal trykkes.',
        'Omslaget lager en illustratør eller designer. Redaktøren jobber med selve teksten.',
        'Det er bokhandelen som selger boka. Redaktøren hjelper forfatteren med manuset.'] },
    term: 'revisjon',
  },
};
