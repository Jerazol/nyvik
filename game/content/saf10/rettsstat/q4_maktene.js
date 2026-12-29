// Oppdrag 4: Maktene passer på hverandre (maktfordeling og kontroll i praksis)
// Fakta og kilder: docs/fakta/saf10_rettsstat.json
export default {
  title: 'Maktene passer på hverandre',
  intro: [
    ['forteller', 'Uka etter snakker alle på skolen om én ting: Ordføreren vil «få fart på» vindkraftverket på Storfjellet.'],
    ['sander', 'Jeg skal skrive om det i skoleavisa. Men først vil jeg forstå hvem som egentlig bestemmer. Bli med og spør ordføreren!'],
  ],
  solveig: [
    ['solveig', 'Vindkraftverket kan gje arbeidsplassar og inntekter til skule og eldreomsorg. Eg vil ikkje at saka skal drøye i fleire år.'],
    ['solveig', 'Iblant skulle eg ønskje at vi kunne seie ja i kveld og hoppe over all høyringa og pratet.'],
    ['sander', 'Kan du det, da? Bestemme alene?'],
  ],
  q_ordforer: {
    by: 'sander', q: 'Kan ordføreren bestemme alene at vindkraftverket skal bygges?',
    options: ['Nei. De folkevalgte i kommunestyret må behandle saken, de som blir berørt skal høres, og staten må gi konsesjon (tillatelse)', 'Ja, ordføreren bestemmer alt i kommunen', 'Ja, hvis partiet hennes er enig', 'Nei, det er bare Stortinget som kan bestemme det'],
    correct: 0, explain: 'Et stort vindkraftverk trenger konsesjon fra staten. Kommunen skal også behandle saken, og alle som blir berørt, skal få si sin mening på høring før noe blir bestemt.',
    why: [null,
      'Ordføreren leder kommunestyret, men det er de folkevalgte sammen som gjør vedtak.',
      'Partiet er bare en del av kommunestyret, og en så stor sak må gjennom flere steg enn det.',
      'Stortinget behandler ikke hver enkelt vindkraftsak. Både kommunen og statlige myndigheter er med.'],
  },
  solveigSvar: ['solveig', 'Nei då. Eg er ordførar, ikkje einevaldskonge. Og det er eigentleg godt.'],
  viken: [
    ['viken', 'Dere vet kanskje at makta i Norge er delt i tre: Stortinget lager lovene, regjeringen styrer, og domstolene dømmer.'],
    ['viken', 'Men delingen virker bare hvis maktene faktisk passer på hverandre. La oss si at regjeringen godkjenner et vindkraftverk uten å følge reglene. Hvem kan sette foten ned?'],
  ],
  sort_kontroll: {
    by: 'viken', prompt: 'Hvem kan stoppe eller kontrollere makta? Sett stoppskiltene på riktig plass.',
    categories: ['Stortinget', 'Domstolene', 'Pressen', 'Sametinget'],
    items: [['Kan kalle en statsråd inn til en åpen kontrollhøring', 0, 'Stortinget kan kalle statsråder inn til åpne kontrollhøringer.'], ['Kan vedta mistillit, så regjeringen eller en statsråd må gå av', 0, 'Det er Stortinget som kan vedta mistillit mot regjeringen eller en statsråd.'],
      ['Kan kjenne et vedtak ugyldig hvis loven ikke er fulgt', 1, 'Domstolene kan kjenne et vedtak ugyldig, slik Høyesterett gjorde i Fosen-saken.'], ['Kan la være å bruke en lov som strider mot Grunnloven', 1, 'Domstolene kan la være å bruke en lov som strider mot Grunnloven.'],
      ['Kan grave fram dokumenter og fortelle alle hva som skjer', 2, 'Pressen avslører og forteller offentligheten hva makta gjør.'], ['Skal konsulteres før staten bestemmer noe som kan påvirke samiske interesser', 3, 'Sametinget skal konsulteres i saker som kan påvirke samiske interesser.']],
    explain: 'Ingen makt er uten kontroll. I Fosen-saken i 2021 kom Høyesterett fram til at tillatelsen til et vindkraftverk på reinbeiteland var ugyldig, fordi samenes rett til å utøve sin kultur ikke var godt nok ivaretatt.',
  },
  q_fjerde: {
    by: 'viken', q: 'Hvorfor kalles pressen ofte «den fjerde statsmakt»?',
    options: ['Fordi den kontrollerer de tre andre maktene ved å avsløre og informere', 'Fordi den er en del av regjeringen', 'Fordi den kan vedta lover', 'Fordi den dømmer i rettssaker'],
    correct: 0, explain: 'Pressen er ikke en statsmakt etter Grunnloven, men den har en viktig kontrollrolle. Derfor hører ytringsfrihet og pressefrihet med i en rettsstat.',
    why: [null,
      'Pressen er fri og uavhengig av regjeringen – ellers kunne den ikke kontrollere den.',
      'Det er Stortinget som vedtar lover. Pressen har en annen rolle.',
      'Det er domstolene som dømmer. Pressen kan bare skrive om rettssakene.'],
  },
  sander: [
    ['sander', 'Jeg har tittelen: «Ingen kan bestemme alene – heller ikke ordføreren».'],
    ['sander', 'Og jeg skriver at Ánde var uskyldig mistenkt. Men jeg henger ikke ut Jonas. Han er 15 og har gjort opp for seg.'],
  ],
  engasjement: {
    text: 'Vindkraftsaka skal ut på høring. Hva vil du gjøre?',
    options: ['Skrive et høringsinnspill til kommunen', 'Skrive i skoleavisa sammen med Sander', 'Ta saken opp i ungdomsrådet', 'Vente og se hva de voksne bestemmer'],
    react: [
      ['sander', 'Smart. Et høringsinnspill må kommunen faktisk lese og ta stilling til.'],
      ['sander', 'Supert! To skriver bedre enn én – og vi sjekker alt før vi publiserer.'],
      ['sander', 'Bra. Ungdomsrådet skal høres i saker som angår unge. Og denne angår oss.'],
      ['sander', 'Det kan du gjøre. Men da bestemmer andre for deg.'],
    ],
  },
  outro: [
    ['ande', 'Mamma og bestemor kom ned fra fjellet i går. Bestemor sa: «Godt at loven gjelder for oss også.»'],
    ['ande', 'Vindkraftsaka er ikke over. Men nå vet jeg at vi har rett til å bli hørt – og at ingen kan dømme oss på rykter.'],
  ],
  choiceText: 'Om vindkraftsaka valgte du å',
  obj: {
    solveig: 'Bli med Sander og snakk med ordføreren ved kommunehuset',
    viken: 'Gå til Viken ved skolen',
    sander: 'Fortell Sander hva du fant ut',
  },
};
