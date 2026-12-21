// Oppdrag 1: Hverdagsjakten (velferdsstaten i hverdagen) – leksa fra arbeidsplanen gjort om til spill.
// Replikker er [hvem, tekst]. Spørsmål og sorteringsoppgaver har «by» = hvem som spør.
export default {
  title: 'Hverdagsjakten',
  // Kort repetisjon, så akten kan spilles uten 8. trinn
  intro: [
    ['forteller', 'Nyvik, en liten by ved fjorden. Folk har bodd her i over tusen år – fra en leir ved fjorden, via bygda, til byen du ser nå.'],
    ['forteller', 'Midt på torget står den gamle lovsteinen. Ingen vet helt hvorfor, men den lyser av og til – og den som rører ved den, kan se tilbake i tida.'],
    ['forteller', 'Du går i 10. klasse. Storesøstera di, Guro, studerer til å bli sykepleier og har praksis på helsehuset. Og oldemor Gudrun, som er 88 år, har nettopp flyttet inn hos dere.'],
  ],
  gudrun1: [
    ['gudrun', 'Der er du! Guro sier at dere har fått lekse i samfunnsfag. Fortell!'],
    ['du', 'Vi skal finne ting i hverdagen som er en del av velferdsstaten. Og finne ut hvem de hjelper, og hvem som betaler.'],
    ['gudrun', 'Velferdsstaten, ja. Da jeg var sju år, fantes nesten ingenting av den. Gå en runde i Nyvik og se hva du finner. Fem ting, i hvert fall.'],
    ['guro', 'Og hvis du lurer på hva som skjer når noe ikke finnes – spør meg. Jeg ser det på jobb hver dag.'],
  ],
  gudrunWaiting: ['gudrun', 'Du har funnet {n} av fem. Gå en runde til – se etter skilt på husene.'],
  need: 5,
  // Stedene i jakten. Hvert sted: kort fortelling, ett spørsmål, og «Hva om det ikke fantes?».
  spots: {
    skole: {
      label: 'Skolen', title: 'Gratis skole',
      say: ['forteller', 'Nyvik skole. Du har gått her gratis i ti år – med lærere, bøker, PC og skolehelsetjeneste.'],
      q: { by: 'forteller', q: 'Hvem betaler for at du kan gå gratis på skolen?',
        options: ['Alle sammen, gjennom skatt til kommunen og staten', 'Foreldrene dine, med en regning hver måned', 'Lærerne, av sin egen lønn', 'Ingen – skolen er gratis å drive'],
        correct: 0, explain: 'Skolen er et fellesgode. Den koster mye, men regningen deles av alle som betaler skatt.' },
      whatif: 'Uten gratis skole: Bare barn med rike foreldre lærer å lese og regne skikkelig. De andre må begynne å jobbe tidlig.',
    },
    helsehus: {
      label: 'Nyvik helsehus', title: 'Helsehus og sykehjem',
      say: ['forteller', 'Nyvik helsehus: fastlegen, helsestasjonen og sykehjemmet i samme hus. Det er her Guro har praksis.'],
      q: { by: 'forteller', q: 'Hvem har rett til hjelp fra hjemmesykepleien eller plass på sykehjemmet?',
        options: ['De som trenger det, uansett hvor mye penger de har', 'Bare de som har spart nok penger', 'Bare de som har jobbet i kommunen', 'Ingen – det må familien ordne selv'],
        correct: 0, explain: 'Hjelpen gis etter behov. Du betaler en egenandel etter inntekt, men resten betaler fellesskapet.' },
      whatif: 'Uten helsehus: Når besteforeldrene dine blir syke, må noen i familien slutte i jobben for å stelle dem. Og den som ikke har familie, står alene.',
    },
    bibliotek: {
      label: 'Biblioteket', title: 'Biblioteket',
      say: ['forteller', 'Nyvik bibliotek. Bøker, tegneserier, spill, PC-er og en stille plass å gjøre lekser – helt gratis.'],
      q: { by: 'forteller', q: 'Hvorfor er det gratis å låne bøker på biblioteket?',
        options: ['Fordi alle skal ha tilgang til kunnskap og kultur, uansett lommebok', 'Fordi bøkene er gamle og ikke verdt noe', 'Fordi forlagene gir dem bort', 'Fordi ingen leser bøker lenger'],
        correct: 0, explain: 'Biblioteket er en universell ordning: Alle kan bruke det, og det betales med skatt.' },
      whatif: 'Uten bibliotek: Den som ikke har råd til bøker eller internett hjemme, får mye vanskeligere for å lære.',
    },
    nav: {
      label: 'NAV', title: 'NAV',
      say: ['forteller', 'NAV-kontoret. Det står ikke mange i køen – det meste gjøres på nett nå. Men det er her pengene fra fellesskapet blir til trygghet.'],
      q: { by: 'forteller', q: 'Hva kan NAV hjelpe med? (Velg alle som passer)',
        options: ['Penger når man mister jobben (dagpenger)', 'Pensjon når man blir gammel', 'Barnetrygd til familier med barn', 'Gratis mobilabonnement'],
        correct: [0, 1, 2], hint: 'Tenk på trygghet når livet endrer seg.', explain: 'NAV står for Arbeids- og velferdsforvaltningen. Den betaler ut trygder og pensjoner og hjelper folk ut i arbeid.' },
      whatif: 'Uten NAV: Mister du jobben eller blir syk lenge, står du uten inntekt. Da må du låne – eller be familien om hjelp.',
    },
    barnehage: {
      label: 'Barnehagen', title: 'Barnehagen',
      say: ['forteller', 'Solsikken barnehage. Gjennom gjerdet ser du småbarn i regntøy som graver i sandkassa.'],
      q: { by: 'forteller', q: 'Hvorfor er barnehager viktige for velferdsstaten?',
        options: ['Da kan begge foreldrene jobbe og betale skatt – og barna får trygg omsorg og lek', 'Fordi barn ikke får lov til å være hjemme', 'Fordi barnehagene tjener mye penger', 'Fordi barna lærer å lese der'],
        correct: 0, explain: 'Velferdsstaten bygger på at mange jobber og betaler skatt. Barnehagen gjør at både mødre og fedre kan jobbe.' },
      whatif: 'Uten barnehage: En av foreldrene må være hjemme til barna begynner på skolen. Familien får mindre penger – og fellesskapet mister skatten.',
    },
    tannlege: {
      label: 'Tannlegen', title: 'Den offentlige tannhelsetjenesten',
      say: ['forteller', 'Tannklinikken. Du var her i fjor høst og fikk en fylling. Du betalte ingenting. På veggen henger en plakat: «Er du mellom 19 og 28 år? Da betaler du bare 25 prosent.»'],
      q: { by: 'forteller', q: 'Hva betaler du hos den offentlige tannhelsetjenesten?',
        options: ['Ingenting til og med det året du fyller 18 – og 25 prosent av prisen fra 19 til og med 28 år', 'Ingenting, hele livet', 'Ingenting til du fyller 18 – etter det betaler alle hele prisen selv', 'Bare de som har pusset tennene godt, slipper å betale'],
        correct: 0, explain: 'Tilbudet til unge voksne er utvidet flere ganger: 21- og 22-åringer kom med i 2022, flere årskull i 2023 og 2024, og fra 1. juli 2025 gjelder det til og med året du fyller 28. Voksne over 28 må stort sett betale tannlegen selv. Slik endrer velferdsstaten seg gjennom politiske vedtak.' },
      whatif: 'Uten gratis tannlege for barn: Mange familier ville spart på tannlegen. Små hull blir store – og vonde.',
    },
    buss: {
      label: 'Busstoppet', title: 'Bussen',
      say: ['forteller', 'Busstoppet ved kommunehuset. Bussen går til byen og til videregående skole. Med ungdomskort er billetten billig.'],
      q: { by: 'forteller', q: 'Hvorfor koster bussbilletten mindre enn det bussen koster å kjøre?',
        options: ['Fordi fylkeskommunen betaler mye av regningen med skattepenger', 'Fordi sjåføren jobber gratis', 'Fordi bussen går på strøm', 'Fordi bussen er reklamefinansiert'],
        correct: 0, explain: 'Kollektivtransport er et fellesgode. Alle skal kunne komme seg til skole og jobb, også de som ikke har bil.' },
      whatif: 'Uten buss: Den som ikke har bil eller foreldre som kan kjøre, kommer seg verken til jobb, lege eller videregående.',
    },
  },
  foundToast: 'Velferd funnet: {title} ({n} av 5)',
  readyToast: 'Fem funnet! Gå tilbake til oldemor Gudrun – eller let videre.',
  // Tilbake hos Gudrun
  gudrun2: [
    ['gudrun', 'Fem ting! Og nesten alt er betalt av fellesskapet. Vet du hva det kalles?'],
  ],
  q_velferdsstat: {
    by: 'gudrun', q: 'Hva er en velferdsstat?',
    options: ['En stat som tar ansvar for at alle har trygghet: skole, helse, trygd og pensjon – betalt med skatt', 'En stat der alle er rike', 'En stat der familien må ta seg av alt', 'En stat uten skatt'],
    correct: 0, explain: 'I en velferdsstat deler vi på regningen, så ingen skal falle utenfor. Det er en slags avtale mellom alle som bor i landet.',
  },
  sort_ordninger: {
    by: 'gudrun', prompt: 'Noe får alle, noe får bare de som trenger det. Sorter ordningene.',
    categories: ['Universell – alle har rett til det', 'Behovsprøvd – bare de som trenger det'],
    items: [['Gratis skole', 0], ['Barnetrygd', 0], ['Bibliotek', 0], ['Sosialhjelp', 1], ['Bostøtte', 1], ['Plass på sykehjem', 1]],
    explain: 'Universelle ordninger gir trygghet for alle. Behovsprøvde ordninger sørger for at hjelpen går dit den trengs mest.',
  },
  outro: [
    ['gudrun', 'Flink. Men vet du – da jeg var på din alder, fantes nesten ingenting av dette.'],
    ['gudrun', 'Bli med meg bort til lovsteinen. Det er noe jeg vil vise deg.'],
  ],
  obj: {
    gudrun: 'Snakk med oldemor Gudrun ved fontena',
    hunt: 'Lekse: Finn velferdsstaten i Nyvik ({n} av 5) – se etter skilt',
    back: 'Gå tilbake til oldemor Gudrun ({n} funnet)',
  },
};
