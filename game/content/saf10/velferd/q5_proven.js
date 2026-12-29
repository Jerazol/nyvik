// Oppdrag 5: Velferdsquizen – repetisjon før prøven i uke 41, som Høstfesten i 8. trinn.
// Fire stasjoner i valgfri rekkefølge, så en tekst ved lovsteinen:
// «Hva gjør velferdsstaten for deg – og hva gjør du for den?»
export default {
  title: 'Velferdsquizen',
  intro: [
    ['forteller', 'Fredag før prøven. Læreren har gjort torget om til en quiz: fire stasjoner, én for hvert tema.'],
    ['forteller', 'Gudrun, Guro, ordføreren og Tiril har sagt ja til å være stasjonsverter. Ta stasjonene i den rekkefølgen du vil.'],
  ],
  // Stasjon 1: Historia (Gudrun)
  histIntro: ['gudrun', 'Min stasjon handler om hvordan det hele begynte. Jeg var der, vet du!'],
  q_folketrygd: {
    by: 'gudrun', q: 'Hvilken stor ordning fra 1967 samlet alderspensjon, uføretrygd og flere andre trygder?',
    options: ['Folketrygden', 'Fattigkassa', 'Oljefondet', 'Barnetrygden'],
    correct: 0, explain: 'Folketrygden kom i 1967. Alle som bor eller jobber i Norge, er med i den.',
    why: [null,
      'Fattigkassa var den gamle hjelpen for de fattigste før velferdsstaten. Der måtte folk be om hjelp.',
      'Oljefondet ble opprettet i 1990 og sparer oljepenger. Det er ikke en trygdeordning.',
      'Barnetrygden kom allerede i 1946 og gjelder familier med barn. Det er én trygd, ikke en samling av mange.'],
  },
  sort_for_etter: {
    by: 'gudrun', prompt: 'Før eller etter velferdsstaten? Sorter.',
    categories: ['Før velferdsstaten (som i 1945)', 'Med velferdsstaten (i dag)'],
    items: [['Fattige måtte be om hjelp fra fattigkassa', 0, 'Fattigkassa var hjelpen for de fattigste før velferdsstaten.'], ['Familien måtte ta seg av de gamle og syke alene', 0, 'Før velferdsstaten fantes det få sykehjem og lite hjemmehjelp.'], ['Den som ble skadet på jobb, kunne miste all inntekt', 0, 'Før velferdsstaten var trygdene små og varte ikke lenge.'],
      ['Alle har rett til pensjon når de blir gamle', 1, 'I dag gir folketrygden alle rett til alderspensjon.'], ['Du får sykepenger når du er syk', 1, 'Sykepenger fra folketrygden gir inntekt mens du er syk.'], ['Alle barn får barnetrygd', 1, 'Barnetrygd for alle barn er en del av velferdsstaten i dag.']],
    explain: 'Velferdsstaten vokste fram etter 1945. Det som før var familiens og fattigkassas ansvar, ble et ansvar for fellesskapet.',
  },
  // Stasjon 2: Utfordringene (Guro)
  guroIntro: ['guro', 'Hos meg handler det om framtida. Hva er det velferdsstaten må løse?'],
  q_utfordringer: {
    by: 'guro', q: 'Hvilke av disse er utfordringer for velferdsstaten i årene som kommer? (Velg alle som passer)',
    options: ['Det blir flere eldre som trenger pleie', 'Det blir færre i arbeidsfør alder for hver pensjonist', 'Inntektene fra olje og gass vil bli mindre over tid', 'Det blir for mange sykepleiere', 'Skolen blir for billig'],
    correct: [0, 1, 2], hint: 'Tenk på det Guro viste deg på helsehuset.',
    explain: 'Flere eldre, relativt færre i arbeid og mindre oljeinntekter på sikt gjør at velferden må prioriteres og finansieres på nye måter.',
    why: [null, null, null,
      'Det er motsatt: Helsevesenet kommer til å trenge flere sykepleiere i årene framover.',
      'At skolen er billig, er ikke et problem. Utfordringene handler om flere eldre og hvem som skal betale.'],
  },
  // Stasjon 3: Pengene (Solveig)
  solveigIntro: ['solveig', 'På min stasjon handlar det om pengane. Kven betaler for velferda?'],
  q_finansiering: {
    by: 'solveig', q: 'Kvar kjem det meste av pengane til velferda frå?',
    options: ['Skatt og avgifter som alle betaler', 'Gåver frå rike personar', 'Lotteri og innsamlingar', 'Det er gratis å lage velferd'],
    correct: 0, explain: 'Velferda blir i hovudsak betalt med skatt og avgifter. I tillegg kan staten bruke litt av avkastninga frå oljefondet kvart år.',
    why: [null,
      'Gåver kan hjelpe litt, men velferda kan ikkje vere avhengig av at nokon har lyst til å gje. Ho må vere sikker.',
      'Innsamlingar og lotteri gjev pengar til frivillige lag, men langt frå nok til skular og sjukehus.',
      'Lærarar, sjukepleiarar og bygg kostar mykje pengar. Nokon må betale – spørsmålet er kven.'],
  },
  q_omfordeling2: {
    by: 'solveig', q: 'Kva er omfordeling?',
    options: ['At pengar gjennom skatt og velferd blir flytta frå dei som har mykje, til dei som treng det', 'At alle får akkurat like mykje pengar', 'At kommunen flyttar pengar til ein annan kommune', 'At ein flyttar pengane sine til ein annan bank'],
    correct: 0, explain: 'Omfordeling jamnar ut forskjellar – mellom rike og fattige, og mellom gode og vanskelege periodar i livet.',
    why: [null,
      'Då ville alle hatt heilt likt. Omfordeling jamnar ut forskjellar, men fjernar dei ikkje.',
      'Pengar mellom kommunar er ikkje kjernen. Tenk på skatt og velferd mellom ulike menneske.',
      'Å byte bank er eit privat val. Omfordeling er noko fellesskapet gjer gjennom skatt og velferd.'],
  },
  // Stasjon 4: Ordningene (Tiril)
  tirilIntro: ['tiril', 'Hos meg skal du kjenne att ordningane. Klar?'],
  sort_ordninger2: {
    by: 'tiril', prompt: 'Universell ordning (for alle) eller behovsprøvd (berre for dei som treng det)?',
    categories: ['Universell – for alle', 'Behovsprøvd – etter behov'],
    items: [['Barnetrygd', 0, 'Alle familiar med barn får barnetrygd, same kva dei tener.'], ['Gratis grunnskule', 0, 'Alle barn har rett til gratis grunnskule.'], ['Biblioteket', 0, 'Alle kan låne gratis på biblioteket.'], ['Sosialhjelp', 1, 'Sosialhjelp får berre dei som ikkje kan forsørgje seg sjølv på annan måte.'], ['Bustøtte', 1, 'Bustøtte får berre dei som har låg inntekt og høge buutgifter.'], ['Gratis kjernetid i barnehagen for familiar med låg inntekt', 1, 'Gratis kjernetid får berre familiar med låg inntekt.']],
    explain: 'Universelle ordningar får alle. Behovsprøvde ordningar får dei som har lite pengar eller særlege behov.',
  },
  // Lovsteinen: teksten
  locked: ['gudrun', 'Ta alle de fire stasjonene først. Så skal du få skrive ved lovsteinen.'],
  stoneIntro: [
    ['gudrun', 'Du har klart alle stasjonene! Se på lovsteinen. Der står det: «Alle skal med».'],
    ['gudrun', 'Til slutt vil jeg at du skriver noen linjer. Bruk gjerne ordene du har lært.'],
  ],
  write: {
    by: 'gudrun', key: 'Velferdsstaten og meg', min: 60,
    prompt: 'Hva gjør velferdsstaten for deg – og hva gjør du for den? Bruk minst to begreper (for eksempel velferdsstat, skatt, universell, omfordeling, folketrygden, eldrebølgen).',
  },
  more: ['gudrun', 'Fint skrevet! Men jeg fant bare {n} begrep. Prøv å bruke minst to av ordene fra begrepsboka.'],
  done: ['gudrun', 'Det der kunne jeg ha skrevet selv. Lykke til på prøven!'],
  finale: [
    ['forteller', 'Lovsteinen lyser svakt. «Alle skal med» står det – hugget inn av noen for lenge siden, og fortsatt like sant.'],
    ['ande', 'Hei – kommer du på folkemøtet om vindkraftverket neste uke? Det blir bråk, tror jeg.'],
  ],
  choice: 'I teksten om velferdsstaten og deg brukte du {n} begreper.',
  obj: {
    stations: 'Velferdsquizen: ta de fire stasjonene på torget ({n} av 4)',
    stone: 'Skriv teksten hos Gudrun ved lovsteinen',
  },
};
