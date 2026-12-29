// Tidsglimt i akt IV: valgfrie dypdykk.
export default {
  algoritme: {
    year: 'Bak skjermen', place: 'Algoritmen', pics: [null, 'img/g_algoritme.svg'],
    slides: [
      ['forteller', 'Steinen lyser, og du står inne i en enorm serverhall. Tusenvis av blinkende lys.'],
      ['forteller', 'Her bor algoritmen – oppskriften som bestemmer hva du får se i feeden din.'],
      ['forteller', 'Algoritmen vil at du skal bli lengst mulig i appen. Derfor viser den deg mer av det du allerede liker. Prøv selv:'],
    ],
    interactive: 'algoritme',
    title: 'Feeden din',
    after: [['forteller', 'Når du bare ser det du er enig i og liker, kan du tro at alle tenker som deg. Det kalles en filterboble. Det kan gjøre det vanskeligere å forstå folk som mener noe annet.']],
    q: {
      by: 'forteller', q: 'Hva er en filterboble?',
      options: ['Når algoritmer bare viser deg innhold som ligner det du har likt før', 'En boble i et glass brus', 'Et program som fjerner virus', 'Når nettet er nede'],
      correct: 0, explain: 'Du kan sprenge boblen ved å oppsøke ulike kilder og folk som mener noe annet enn deg.',
      why: [null,
        'Ordet «boble» er et bilde her. Det handler om hva du får se på nettet – og hva du ikke får se.',
        'Det er et antivirusprogram. En filterboble har med algoritmen og feeden din å gjøre.',
        'Filterbobler oppstår mens du er på nett, når algoritmen velger hva du får se.'],
    },
    term: 'filterboble',
  },
  glemt: {
    year: '2014', place: 'Retten til å bli glemt', pics: ['img/g_glemt.svg'],
    slides: [
      ['forteller', 'Steinen lyser. Du ser et bilde fra mange år siden – et pinlig bilde av en tenåring. Hun er voksen nå, og søker på sitt eget navn.'],
      ['forteller', 'Bildet dukker fortsatt opp. Det hun sa og gjorde som 14-åring, henger igjen på nettet.'],
      ['forteller', 'I Europa finnes noe som kalles retten til å bli glemt. Du kan be søkemotorer og nettsider om å slette opplysninger om deg som er gamle eller ikke lenger relevante.'],
      ['forteller', 'Datatilsynet passer på personvernet i Norge. Og nettstedet Slettmeg.no hjelper folk som vil få fjernet ting om seg selv fra nettet.'],
    ],
    q: {
      by: 'forteller', q: 'Hva betyr «retten til å bli glemt»?',
      options: ['At du kan be om å få slettet gamle opplysninger om deg selv på nettet', 'At du kan glemme passordet ditt', 'At alt på nettet slettes etter ett år', 'At du ikke trenger å huske lekser'],
      correct: 0, explain: 'Retten er ikke ubegrenset – men den gir deg mulighet til å be om at opplysninger fjernes. Det enkleste er likevel å tenke seg om før man deler.',
      why: [null,
        'Det handler ikke om ting du glemmer, men om opplysninger om deg som andre har lagret.',
        'Ingenting slettes av seg selv. Bildet i glimtet lå fortsatt ute etter mange år – noen må be om at det fjernes.',
        'Det handler om personvern på nettet, ikke om skole. Tenk på kvinnen som fant et gammelt bilde av seg selv.'],
    },
    term: 'retten_til_aa_bli_glemt',
  },
  faktasjekk: {
    year: 'Faktasjekk', place: 'En redaksjon', pics: ['img/g_faktasjekk.svg'],
    slides: [
      ['forteller', 'Steinen lyser. Du sitter i en redaksjon der folk jobber med én ting: å sjekke om det som deles, er sant.'],
      ['forteller', 'I Norge gjør for eksempel Faktisk.no dette. De sjekker påstander fra politikere og innlegg som sprer seg på nettet, og forteller hva som stemmer.'],
      ['forteller', 'Norske redaktørstyrte medier følger Vær varsom-plakaten. Der står det blant annet at de skal sjekke kildene og la den som blir kritisert, svare.'],
      ['forteller', 'Mener du at en avis har brutt reglene, kan du klage til Pressens Faglige Utvalg (PFU).'],
    ],
    q: {
      by: 'forteller', q: 'Hva er Vær varsom-plakaten?',
      options: ['Regler for god presseskikk som norske redaktørstyrte medier følger', 'Et skilt som advarer mot glatte veier', 'En lov som forbyr sosiale medier', 'En liste over farlige nettsider'],
      correct: 0, explain: 'Redaktørstyrte medier har et ansvar for det de publiserer. En anonym profil har ingen slike regler.',
      why: [null,
        'Navnet kan høres ut som et trafikkskilt, men plakaten handler om hvordan journalister skal jobbe.',
        'Det er ikke en lov, og den forbyr ingenting på sosiale medier. Den gjelder for redaktørstyrte medier.',
        'Plakaten lister ikke opp nettsider. Den sier hvordan pressen selv skal oppføre seg, for eksempel å sjekke kilder.'],
    },
    term: 'redaktorstyrt',
  },
};
