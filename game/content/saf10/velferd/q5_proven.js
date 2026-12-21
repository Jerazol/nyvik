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
  },
  sort_for_etter: {
    by: 'gudrun', prompt: 'Før eller etter velferdsstaten? Sorter.',
    categories: ['Før velferdsstaten (som i 1945)', 'Med velferdsstaten (i dag)'],
    items: [['Fattige måtte be om hjelp fra fattigkassa', 0], ['Familien måtte ta seg av de gamle og syke alene', 0], ['Den som ble skadet på jobb, kunne miste all inntekt', 0],
      ['Alle har rett til pensjon når de blir gamle', 1], ['Du får sykepenger når du er syk', 1], ['Alle barn får barnetrygd', 1]],
    explain: 'Velferdsstaten vokste fram etter 1945. Det som før var familiens og fattigkassas ansvar, ble et ansvar for fellesskapet.',
  },
  // Stasjon 2: Utfordringene (Guro)
  guroIntro: ['guro', 'Hos meg handler det om framtida. Hva er det velferdsstaten må løse?'],
  q_utfordringer: {
    by: 'guro', q: 'Hvilke av disse er utfordringer for velferdsstaten i årene som kommer? (Velg alle som passer)',
    options: ['Det blir flere eldre som trenger pleie', 'Det blir færre i arbeidsfør alder for hver pensjonist', 'Inntektene fra olje og gass vil bli mindre over tid', 'Det blir for mange sykepleiere', 'Skolen blir for billig'],
    correct: [0, 1, 2], hint: 'Tenk på det Guro viste deg på helsehuset.',
    explain: 'Flere eldre, relativt færre i arbeid og mindre oljeinntekter på sikt gjør at velferden må prioriteres og finansieres på nye måter.',
  },
  // Stasjon 3: Pengene (Solveig)
  solveigIntro: ['solveig', 'På min stasjon handlar det om pengane. Kven betaler for velferda?'],
  q_finansiering: {
    by: 'solveig', q: 'Kvar kjem det meste av pengane til velferda frå?',
    options: ['Skatt og avgifter som alle betaler', 'Gåver frå rike personar', 'Lotteri og innsamlingar', 'Det er gratis å lage velferd'],
    correct: 0, explain: 'Velferda blir i hovudsak betalt med skatt og avgifter. I tillegg kan staten bruke litt av avkastninga frå oljefondet kvart år.',
  },
  q_omfordeling2: {
    by: 'solveig', q: 'Kva er omfordeling?',
    options: ['At pengar gjennom skatt og velferd blir flytta frå dei som har mykje, til dei som treng det', 'At alle får akkurat like mykje pengar', 'At kommunen flyttar pengar til ein annan kommune', 'At ein flyttar pengane sine til ein annan bank'],
    correct: 0, explain: 'Omfordeling jamnar ut forskjellar – mellom rike og fattige, og mellom gode og vanskelege periodar i livet.',
  },
  // Stasjon 4: Ordningene (Tiril)
  tirilIntro: ['tiril', 'Hos meg skal du kjenne att ordningane. Klar?'],
  sort_ordninger2: {
    by: 'tiril', prompt: 'Universell ordning (for alle) eller behovsprøvd (berre for dei som treng det)?',
    categories: ['Universell – for alle', 'Behovsprøvd – etter behov'],
    items: [['Barnetrygd', 0], ['Gratis grunnskule', 0], ['Biblioteket', 0], ['Sosialhjelp', 1], ['Bustøtte', 1], ['Gratis kjernetid i barnehagen for familiar med låg inntekt', 1]],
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
