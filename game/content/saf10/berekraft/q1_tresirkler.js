// 10. trinn, akt 3, oppdrag 1: Tre sirkler (bærekraftig utvikling og de tre dimensjonene)
// Replikker er [hvem, tekst]. Spørsmål og oppgaver har «by» = hvem som spør.
// Historien er oppdiktet: Storfjellet vindkraftverk finnes ikke. Storfjellet er vår- og kalvingsland
// og flyttlei for reinen til familien Sara (se docs/fakta/saf10_berekraft.json, «Beslutning om beitet»).
export default {
  title: 'Tre sirkler',
  intro: [
    ['forteller', 'Nyvik, en liten by ved fjorden. Du går i 10. klasse, og i samfunnsfag har dere nettopp begynt på bærekraftig utvikling.'],
    ['forteller', 'I hele Nyvik snakker folk om det samme: Et kraftselskap vil bygge et vindkraftverk på Storfjellet, fjellet bak byen. Kommunestyret skal bestemme om det får lov.'],
    ['forteller', 'Storfjellet er også vår- og kalvingsland for reinen til familien Sara. Hver vår flytter flokken fra vinterbeitet inne på vidda, over Storfjellet og ut mot sommerbeitet ved kysten.'],
    ['forteller', 'I dag skal klassen på befaring på fjellet. Møt de andre ved skolen.'],
  ],
  meet: [
    ['ande', 'Hei! Jeg er Ánde – jeg sitter to pulter bak deg, i tilfelle du har glemt det. Er du klar for befaring?'],
    ['terje', 'Hei, jeg heter Terje Holm og er prosjektleder i kraftselskapet. Ingenting er bestemt ennå. Vi vil vite hva folk i Nyvik mener.'],
    ['vilde', 'Og eg er Vilde Myren frå ein miljøorganisasjon. Eg er med for at naturen òg skal få ei stemme.'],
  ],
  travel: 'Bussen kjører klassen opp den smale veien til Storfjellet …',
  arrive: [
    ['terje', 'Her oppe står masta som måler vinden. Planen er sju store vindturbiner, og veier mellom dem.'],
    ['vilde', 'Og her oppe lever fuglar og dyr som ikkje finst nede i byen. Fjellet ser tomt ut, men det er det ikkje.'],
    ['ande', 'Hit kommer reinen til familien min hver vår. Simlene kalver her, før flokken flytter videre mot kysten.'],
    ['forteller', 'Rundt på fjellet står det sju skilt. På hvert skilt står en mulig følge av vindkraftverket. Finn alle sju.'],
  ],
  // Konsekvenskortene. «at» = sirkler/overlapp som godtas: o = økonomisk, s = sosial, m = miljø.
  cards: {
    kort_jobb:   { text: 'Nye arbeidsplasser i Nyvik', at: ['o', 'os'], line: ['terje', 'Byggingen gir arbeid i et par år, og driften gir noen faste arbeidsplasser her i Nyvik.'] },
    kort_veg:    { text: 'Nye anleggsveier over fjellet', at: ['m', 'om', 'sm', 'osm'], line: ['vilde', 'Vegane deler opp fjellet. Det er eit naturinngrep som ikkje blir borte når turbinane ein gong blir rivne.'] },
    kort_fugl:   { text: 'Fugler kan kollidere med turbinbladene', at: ['m'], line: ['vilde', 'Store fuglar kan bli treft av turbinblada. Vi veit at det skjer ved andre vindkraftverk.'] },
    kort_straum: { text: 'Mer fornybar strøm uten klimagassutslipp', at: ['o', 'm', 'om'], line: ['terje', 'Vindkraft gir strøm uten klimagassutslipp. Og strøm er det mange som trenger, både industri og vanlige hjem.'] },
    kort_stoy:   { text: 'Støy og blinkende lys for naboer og hyttefolk', at: ['s', 'sm'], line: ['ande', 'Hyttefolket på sørsida klager allerede. De sier turbinene vil høres og synes helt ned i dalen.'] },
    kort_skatt:  { text: 'Skatteinntekter til kommunen – penger til skole og eldreomsorg', at: ['o', 'os'], line: ['terje', 'Kraftverket betaler skatt til kommunen. Det kan bli penger til skole, sykehjem og idrettshall.'] },
    kort_beite:  { text: 'Reinen mister kalvingsland og flyttlei', at: ['os', 'om', 'sm', 'osm'], line: ['ande', 'Rein er sky. Hvis den holder seg unna turbinene og veiene, mister vi mer beite enn bare der turbinene står. Og reindrifta er både jobben og kulturen vår.'] },
  },
  foundToast: '📋 Konsekvenskort: «{text}» ({n} av 7)',
  readyToast: 'Du har alle sju kortene! Gå til Vilde.',
  venn: {
    by: 'forteller', ove: false,
    prompt: 'Legg hvert konsekvenskort i den sirkelen det hører til. Hører et kort til flere dimensjoner, legger du det der sirklene overlapper.',
    dims: { o: 'Økonomisk', s: 'Sosial', m: 'Miljø' },
    hint: 'Tenk: Handler det om penger og arbeid (økonomisk), om folk, helse og kultur (sosial) eller om natur og klima (miljø)? Noen kort hører til flere steder.',
    explain: 'Mange konsekvenser hører hjemme i flere sirkler samtidig. Bærekraftig utvikling betyr å ta hensyn til alle tre dimensjonene – ikke bare én.',
  },
  vildeBefore: ['vilde', 'Fint, du har alle korta. No skal vi sortere dei. Det finst ikkje berre eitt rett svar for overlappa – men du må kunne forklare valet ditt.'],
  write: {
    by: 'forteller', key: 'Tre sirkler – forklaring', min: 30,
    prompt: 'Velg ett kort som du la der sirklene overlapper. Forklar hvorfor det hører til i mer enn én dimensjon.',
  },
  vildeAfter: ['vilde', 'Godt forklart. Hugs dette når de skal diskutere: Same sak kan sjå heilt ulik ut frå kvar sirkel du står i.'],
  terje: [
    ['terje', 'Så – hva tenker du? Det er ikke lett, er det vel?'],
    ['terje', 'Vi i kraftselskapet sier at vindkraft er bærekraftig fordi det gir fornybar energi. Vilde sier at det ikke er bærekraftig å bygge ned natur. Ánde sier at reindrifta må med i regnestykket.'],
  ],
  q_baerekraft: {
    by: 'terje', q: 'Hva betyr bærekraftig utvikling?',
    options: ['Utvikling som dekker behovene våre i dag, uten å ødelegge mulighetene for dem som kommer etter oss', 'At økonomien vokser så raskt som mulig', 'At vi slutter å bruke naturen', 'At vi bare bruker fornybar energi'],
    correct: 0, hint: 'Tenk på både oss og dem som kommer etter oss.',
    explain: 'Definisjonen kommer fra Brundtland-rapporten fra 1987. Bærekraft handler om rettferdighet mellom generasjoner – og om alle tre dimensjonene.',
    why: [null,
      'Økonomisk vekst er bare én av tre dimensjoner. Rask vekst kan også ødelegge for dem som kommer etter oss.',
      'Vi må bruke naturen for å leve. Spørsmålet er hvordan vi bruker den uten å ødelegge den.',
      'Fornybar energi kan være en del av det, men bærekraft handler om mer enn energi – også om folk og økonomi.'],
  },
  outro: [
    ['ande', 'Kom igjen, bussen går. Mamma sier forresten at du kan bli med oss til vinterbeitet i vinterferien, hvis du vil.'],
    ['forteller', 'Bussen kjører klassen ned igjen til Nyvik.'],
  ],
  choiceText: 'Konsekvensene av vindkraftverket sorterte du i de tre sirklene.',
  obj: {
    meet: 'Møt klassen ved skolen',
    cards: 'Finn konsekvenskortene på Storfjellet ({n} av 7)',
    vilde: 'Sorter konsekvenskortene sammen med Vilde',
    terje: 'Snakk med Terje før bussen går',
  },
};
