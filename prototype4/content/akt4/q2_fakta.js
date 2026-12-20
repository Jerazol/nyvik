// Oppdrag 2: Kommentarfeltet (fakta og meninger, ytringsfrihet)
export default {
  title: 'Kommentarfeltet',
  intro: [
    ['guro', 'Velkommen til redaksjonen! Kommentarfeltet under saken vår har eksplodert.'],
    ['guro', 'Det er lov å være uenig. Men vi må skille mellom fakta og meninger – og passe på at ingen blir hetset.'],
  ],
  sort_kommentarer: {
    by: 'guro', prompt: 'Hva er fakta, og hva er meninger? Sorter kommentarene.',
    categories: ['Fakta – kan sjekkes', 'Mening – det noen synes'],
    items: [['Kommunen la fargestoff i fontena i går', 0], ['Politiet tok en vannprøve i morges', 0], ['Grønn uke varer fra mandag til søndag', 0],
      ['Det er dumt å bruke penger på å farge vann', 1], ['Grønn fontene er det fineste jeg har sett', 1], ['Kommunen burde heller fikse veiene', 1]],
    hint: 'Kan du sjekke om det stemmer? Da er det fakta.',
    explain: 'Fakta kan sjekkes og er sant eller usant. En mening er det noen synes – den kan ikke være feil, men den kan være godt eller dårlig begrunnet.',
  },
  hateIntro: [['guro', 'Se på denne kommentaren her.'], ['forteller', '«Verkstedgutta er noen kriminelle drittsekker. De burde jages ut av Nyvik. Jeg vet hvor de bor.»']],
  hatePrompt: 'Hva gjør du med kommentaren?',
  hateOptions: ['Skjuler den og sender den til redaktøren', 'Lar den stå – det er ytringsfrihet', 'Svarer med en like sint kommentar'],
  hateReact: [
    [['guro', 'Riktig. Ytringsfrihet betyr at du kan si hva du mener – også om kommunen og politikere. Men den har grenser.'], ['guro', 'Trusler, hets og å spre usanne beskyldninger om andre er ikke beskyttet. Og her er det både beskyldninger og en trussel.']],
    [['guro', 'Ytringsfrihet er viktig – men den gjelder ikke trusler og hets mot enkeltpersoner. «Jeg vet hvor de bor» er en trussel.'], ['guro', 'Vi har ansvar for det som står i kommentarfeltet vårt. Den må fjernes.']],
    [['guro', 'Da blir det bare enda mer sinne. Det løser ingenting – og vi har fortsatt en trussel liggende ute.'], ['guro', 'Den må fjernes, og redaktøren skal se den.']],
  ],
  q_fakta: {
    by: 'guro', q: '«Grønn uke er bortkastede penger.» Er det fakta eller mening?',
    options: ['Mening – det er noens vurdering', 'Fakta – det står jo i avisa', 'Fakta – fordi mange er enige'],
    correct: 0, explain: 'Hvor mye penger som er brukt, er fakta. Om det er bortkastet, er en mening.',
  },
  q_ytring: {
    by: 'guro', q: 'Hva betyr ytringsfrihet?',
    options: ['At alle har rett til å si sin mening – men ikke å true eller hetse andre', 'At man kan si absolutt alt om alle', 'At bare avisene kan si hva de mener', 'At man ikke får kritisere de som styrer'],
    correct: 0, explain: 'Ytringsfrihet står i Grunnloven og er en bærebjelke i demokratiet. Uten den kunne ikke folk kritisere dem som styrer.',
  },
  outro: ['guro', 'Takk. Gå en tur ut og få litt luft – du har fortjent det. Og ta en titt på kafeen, der er det noe på gang.'],
  choiceText: 'I kommentarfeltet valgte du å',
  choiceShort: ['skjule trusselen og sende den til redaktøren', 'la trusselen stå', 'svare med en sint kommentar'],
  obj: { guro: 'Gå til Nyvik Tidende', sort: 'Hjelp Guro med kommentarfeltet' },
};
