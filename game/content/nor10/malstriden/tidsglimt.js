// Tidsglimt for norsk 10. trinn, akt 3 – Målstriden (valgfrie fordypninger ved de blå steinene).
// Årstall og påstander står på faktalista (docs/fakta/nor10_malstriden.json) og må faktasjekkes.
export default {
  aasen_knudsen: {
    year: '1848–1885', place: 'Norge',
    slides: [
      ['forteller', 'Steinen lyser. Du ser to menn ved hvert sitt skrivebord, i hver sin by. Begge vil ha et norsk skriftspråk, men de går hver sin vei.'],
      ['forteller', 'Ivar Aasen var bondesønn fra Sunnmøre. Han reiste rundt i landet og samlet ord fra dialektene. I 1848 kom grammatikken hans over det norske folkespråket, og i 1850 kom ordboka.'],
      ['forteller', 'Ut fra dialektene laget han landsmålet, et nytt skriftspråk som skulle bygge på det folk faktisk sa. Det er det vi i dag kaller nynorsk.'],
      ['forteller', 'Knud Knudsen var lærer. Han ville heller gjøre dansken litt mer norsk, bit for bit, med norsk uttale som rettesnor. Ut fra den linjen kom riksmålet, som i dag heter bokmål.'],
      ['forteller', 'Begge ville det samme: et skriftspråk som var norsk. De var bare uenige om veien. Derfor har vi to skriftspråk i dag.'],
    ],
    q: { by: 'forteller', q: 'Hva var forskjellen på veiene til Aasen og Knudsen?', options: ['Aasen bygde et nytt skriftspråk på dialektene, Knudsen ville gjøre dansken gradvis mer norsk', 'Aasen ville beholde dansk, Knudsen ville ha svensk', 'Begge ville ha samisk som skriftspråk', 'Det var ingen forskjell'], correct: 0,
      explain: 'Aasen bygde landsmålet (nynorsk) på dialektene. Knudsen fornorsket dansken gradvis, og det ble riksmål (bokmål).' },
  },
  jamstilling: {
    year: '1885', place: 'Stortinget',
    pics: [{ src: 'img/g_stortingssalen.svg', alt: 'Tegning av Stortingssalen sett fra galleriet: pultene står i halvsirkel rundt et rødt teppe, under store lysekroner og høye vinduer.', credit: 'Tegning etter foto av Saeima, CC BY-SA 2.0' }],
    slides: [
      ['forteller', 'Steinen lyser, og du står på galleriet i Stortinget. Representantene skal stemme over et vedtak om språk.'],
      ['forteller', 'Vedtaket sier at landsmålet skal være likestilt med «det almindelige Skrift- og Bogsprog», altså det dansk-norske skriftspråket. Det kalles jamstillingsvedtaket.'],
      ['forteller', 'Fra nå av har Norge offisielt to likestilte skriftspråk. Men det tar lang tid før landsmålet blir brukt i skolene og i kirkene.'],
      ['forteller', 'Senere kom flere rettskrivningsreformer, blant annet i 1907, 1917 og 1938. I 1929 fikk de to skriftspråkene navnene bokmål og nynorsk.'],
    ],
    q: { by: 'forteller', q: 'Hva bestemte Stortinget i 1885?', options: ['At landsmålet skulle være likestilt med det dansk-norske skriftspråket', 'At alle skulle skrive samnorsk', 'At dialekter ble forbudt i skolen', 'At bokmål skulle hete riksmål'], correct: 0,
      explain: 'Jamstillingsvedtaket i 1885 gjorde landsmålet (nynorsk) likestilt med det dansk-norske skriftspråket.' },
  },
  ungdomsspraak: {
    year: 'I dag', place: 'Nyvik',
    slides: [
      ['forteller', 'Steinen lyser svakt, og du hører stemmer fra skolegården: «Wallah, det var skikkelig chill», «Han er så random», «Jeg bare: hææ?»'],
      ['forteller', 'Mange voksne mener at unge snakker dårligere enn før. Det har voksne ment i flere hundre år.'],
      ['forteller', 'Språkforskere ser det annerledes: Unge låner ord fra engelsk, fra andre språk og fra hverandre. Det kalles ofte sosiolekt eller multietnolekt når det henger sammen med en gruppe og ikke et sted.'],
      ['forteller', 'De fleste unge bytter språk etter situasjon. De snakker på én måte med venner og på en annen måte i et jobbintervju. Å kunne bytte er en ferdighet, ikke en feil.'],
    ],
    q: { by: 'forteller', q: 'Hva er en sosiolekt?', options: ['Talemål som henger sammen med en gruppe mer enn med et sted', 'En dialekt fra Sogn', 'Et gammelt skriftspråk', 'Et språk som bare brukes på nett'], correct: 0,
      explain: 'En sosiolekt henger sammen med for eksempel alder, yrke eller vennegjeng, mer enn med et geografisk sted.' },
  },
  minoritetsspraak: {
    year: 'I dag', place: 'Norge',
    slides: [
      ['forteller', 'Steinen lyser, og du ser et kart over Norge med mange små skilt: noen på norsk, noen på samisk, noen på kvensk.'],
      ['forteller', 'Språkloven fra 2021 sier at norsk er det nasjonale hovedspråket i Norge. Samiske språk er urfolksspråk, og de er likeverdige med norsk. Norsk tegnspråk er også likeverdig med norsk.'],
      ['forteller', 'Kvensk, romani og romanes er nasjonale minoritetsspråk. De har vært i Norge i hundrevis av år, men i lange perioder prøvde myndighetene å få folk til å slutte å bruke dem.'],
      ['forteller', 'I dag har staten et ansvar for å verne og fremme disse språkene. Mange arbeider for at barn skal få lære dem igjen.'],
    ],
    q: { by: 'forteller', q: 'Hvilke språk er nasjonale minoritetsspråk i Norge?', options: ['Kvensk, romani og romanes', 'Engelsk, tysk og fransk', 'Bokmål og nynorsk', 'Bare samisk'], correct: 0,
      explain: 'Kvensk, romani og romanes er nasjonale minoritetsspråk. Samiske språk er urfolksspråk. Både de og norsk tegnspråk er likeverdige med norsk.' },
  },
};
