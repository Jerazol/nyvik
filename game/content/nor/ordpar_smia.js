// Flere ordpar bokmål ↔ nynorsk, lagt til av norsk 10. trinn, akt 2 «Smia» (samme form som ordpar.js:
// [bokmålsformer, nynorskformer], «|» skiller flere former). Bør slås sammen med content/nor/ordpar.js.
// Til da bruker Smia begge listene (js/ui/nor/smia_sjekk.js).
// Bare former som IKKE er tillatt i den andre målformen. Ord som er lov i begge (også, begynne, ser, så, viser,
// jente, liten, mange …) er utelatt med vilje, og det samme er ord som kan være et annet ord i den andre
// målformen («laget» = substantivet lag, «lager» = eit lager). Må faktasjekkes mot Bokmålsordboka og
// Nynorskordboka (n10n-2-20 i docs/fakta/nor10_smia.json).
export const PAIRS = [
  // verb
  ['se', 'sjå'], ['koster', 'kostar'], ['solgte', 'selde'], ['solgt', 'selt'],
  ['kaster', 'kastar'], ['kastet', 'kasta'], ['hopper', 'hoppar'], ['hoppet', 'hoppa'],
  ['bodde', 'budde'], ['bott', 'budd'], ['trodde', 'trudde'], ['valgte', 'valde'], ['valgt', 'valt'],
  ['spurte', 'spurde'], ['håper', 'håpar'], ['skrev', 'skreiv'],
  // substantiv
  ['kniver', 'knivar'], ['kroker', 'krokar'], ['lysestaker', 'lysestakar'], ['hester', 'hestar'], ['biler', 'bilar'],
  ['gave|gaver|julegaver', 'gåve|gåver|julegåver'], ['produsenter', 'produsentar'], ['håndverk', 'handverk'],
  ['marked|julemarked', 'marknad|julemarknad'], ['kunngjøring', 'kunngjering'], ['spørsmålene', 'spørsmåla'],
  ['lørdag|lørdagen', 'laurdag|laurdagen'],
  // adjektiv
  ['egen|eget|egne', 'eigen|eige|eigne'], ['rød|rødt|røde', 'raud|raudt|raude'], ['gammel|gammelt', 'gammal|gammalt'],
];
