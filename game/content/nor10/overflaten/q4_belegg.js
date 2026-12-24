// Oppdrag 4: Belegg (uke 37–38). «Hvorfor blir Jonas hjemme?» Merk to steder i novella som forklarer det,
// og skriv et svar på 5–8 setninger med 1–2 ordrette sitater: påstand – sitat – forklaring.
// Spillet sjekker at sitatene står i «», at de finnes ordrett i novella, og at du forklarer dem.
export default {
  title: 'Belegg',
  ande: [
    ['ande', 'Sander vil vite hvorfor Jonas blir hjemme. Hvis du bare sier «han er redd», kan Sander si «det står ingen steder».'],
    ['ande', 'Så vi tar det i tre steg. Påstand: hva du mener. Sitat: hvor det står. Forklaring: hva sitatet viser.'],
    ['ande', 'Først: Finn to steder i novella som forklarer hvorfor han blir hjemme.'],
  ],
  mark: {
    prompt: 'Merk to setninger som forklarer hvorfor Jonas blir hjemme.',
    mark: { unit: 'sentence', explain: 'Trykk på en setning for å merke den.', hint: 'Hva skjedde på festen i fjor? Hva sier Jonas til mamma?',
      cats: [{ id: 'belegg', label: 'Forklarer hvorfor', color: '#9ad0f4', need: 2, accept: ['s6', 's12', 's16', 's17', 's19', 's24'] }] },
  },
  write: [
    ['ande', 'Bra. Nå skriver du svaret. Sett sitatene i anførselstegn, «slik», og skriv dem ordrett.'],
    ['ande', 'Og etter hvert sitat: «Dette viser at …» Det er forklaringen som gjør sitatet til et argument.'],
  ],
  verksted: {
    prompt: 'Hvorfor blir Jonas hjemme fra festen? Skriv 5–8 setninger. Bruk 1–2 ordrette sitater fra novella i «», og forklar hva hvert sitat viser.',
    brief: 'Påstand – sitat – forklaring. For eksempel: «Jonas er redd for at noen skal le av ham igjen. Det står at …, og dette viser at …» Sitatet må stå ordrett som i novella, altså på nynorsk. Målform-sjekken kan merke nynorske ord inne i sitatene dine – dem kan du se bort fra.',
    sentences: [5, 9], words: [50, 200], capitals: true,
    concepts: { need: 1, list: [{ label: 'Forklaring («Dette viser at …»)', stems: ['viser', 'tyder', 'forklarer'] }] },
    connectives: { need: 1 },
    ticks: ['Jeg har en tydelig påstand', 'Hvert sitat har en forklaring etter seg', 'Jeg har skrevet sitatene ordrett'],
    peers: [
      { by: 'kaja', name: 'Kaja', stars: { quote: 'Sitatet ditt står ordrett i novella. Det er gull!', concepts: 'Du forklarer kva sitatet viser. Det er det dei fleste gløymer.', connectives: 'Bindeorda gjer at det heng saman.' },
        wish: { quote: 'Sjekk sitatet: Står det ordrett slik i novella? Det er nynorsk, så pass på orda.', concepts: 'Skriv «Dette viser at …» etter sitatet.' },
        wishDefault: 'Kanskje du kan ta med eitt sitat til?', starDefault: 'Påstanden din er tydeleg.' },
      { by: 'ande', name: 'Ánde', stars: { sentences: 'Passe langt. Sander kommer til å lese alt.', capitals: 'Ryddig skrevet.' },
        wish: { sentences: 'Skriv minst fem setninger, så rekker du påstand, sitat og forklaring.' },
        wishDefault: 'Hva med å avslutte med en setning som svarer på spørsmålet én gang til?', starDefault: 'Jeg skjønner hvorfor Jonas blir hjemme nå.' },
    ],
    model: 'Jonas blir hjemme fordi han er redd for å bli ledd av igjen. I fjor danset han på festen, og dagen etter kom det en video i klassechatten. Det står at «Ingen sa noko om det på skulen. Det var nesten verre.» Dette viser at stillheten var verre enn latteren, fordi han ikke visste hva de andre tenkte. Han tror heller ikke at folk har glemt det. Han sier til mamma: «Dei gløymer ikkje. Dei sluttar berre å seie det høgt.» Dette viser at han fortsatt føler seg ledd av. Derfor lyver han og sier at han er syk.',
  },
  outro: [
    ['ande', 'Se på det. Påstand, sitat, forklaring. Nå kan ikke Sander si at det ikke står der.'],
    ['forteller', 'Sander leser svaret ditt over skulderen din. Han nikker sakte.'],
    ['sander', 'Okei. Jeg skjønner det nå. Det står ikke rett ut – men det står der.'],
  ],
  choiceText: 'Du forklarte hvorfor Jonas blir hjemme med påstand, ordrette sitater og forklaring.',
  obj: {
    step_ande: 'Skriv et svar med tekstbelegg sammen med Ánde ved pulten.',
  },
};
