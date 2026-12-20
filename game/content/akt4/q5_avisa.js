// Oppdrag 5: Forsida (avslutning – alt henger sammen)
export default {
  title: 'Forsida',
  intro: [
    ['guro', 'Forsida i morgen er din. Skriv en kommentar om det du har lært denne uka.'],
    ['guro', 'Det er en kommentar, så du kan gjerne mene noe – men bruk fakta for å begrunne det.'],
  ],
  write: {
    by: 'guro', key: 'Forsida', min: 140,
    prompt: 'Skriv kommentaren din. Bruk gjerne ord som kilde, kildekritikk, rykte, fakta, mening, digitale spor, personvern, samtykke eller ytringsfrihet.',
    placeholder: 'For en uke siden trodde jeg …',
  },
  more: ['guro', 'Godt begynt! Kan du bruke noen flere av ordene fra uka? Du har {n}, prøv å få med minst tre.'],
  done: [
    ['guro', 'Dette blir forsida. Jeg er stolt av deg.'],
    ['viken', 'Jeg leste kommentaren din. Vet du hva som slo meg?'],
    ['viken', 'Her i Nyvik har folk alltid måttet finne ut hvem de er, og hvordan de skal leve sammen. Først rundt bålet, så på tinget – og nå på nettet.'],
    ['viken', 'Det du deler, sier noe om hvem du er. Og hvordan vi snakker med hverandre, avgjør hva slags samfunn vi blir.'],
  ],
  stone: [
    ['forteller', 'På vei hjem går du forbi lovsteinen. Runene lyser svakt – bare for deg.'],
    ['forteller', 'Du ser et bål, en flokk som deler mat, en gammel kvinne som sier at makt bør deles, en valgurne, en rettssal – og en mobilskjerm.'],
    ['forteller', 'Nyvik har forandret seg. Men spørsmålene er de samme: Hvem er vi? Hvem bestemmer? Og hvordan behandler vi hverandre?'],
  ],
  frontpage: { from: 'Nyvik Tidende', text: 'KOMMENTAR: «{title}» – les hele kommentaren fra vår yngste journalist.', likes: 132, shares: 24 },
  obj: { guro: 'Gå til Nyvik Tidende', stone: 'Gå hjem forbi lovsteinen' },
};
