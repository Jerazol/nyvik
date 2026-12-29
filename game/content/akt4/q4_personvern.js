// Oppdrag 4: Bildet (personvern og samtykke)
export default {
  title: 'Bildet',
  kaja: [
    ['kaja', 'Sjå her! Petter ville smake på det grøne vatnet og datt rett uti fontena. Eg fekk det på bilete!'],
    ['kaja', 'Eg legg det ut på Nyvik-nytt. Alle kjem til å le seg i hel!'],
  ],
  petter: [['petter', 'Nei, ikke legg det ut! Jeg ser helt idiotisk ut. Hele skolen kommer til å se det.']],
  prompt: 'Kaja spør hva du synes. Hva sier du?',
  options: ['Du må spørre Petter først – og han har sagt nei', 'Legg det ut, det er bare morsomt', 'Legg det ut, men uten navnet hans'],
  react: [
    [['kaja', 'Å. Ja, du har rett. Eg ville ikkje likt det sjølv heller.'], ['petter', 'Takk.']],
    [['petter', 'Det er ikke morsomt for meg!'], ['forteller', 'Det som er morsomt for den som deler, kan være vondt for den som blir delt. Og når bildet først er ute, kan det spres videre og lagres av hvem som helst.']],
    [['petter', 'Alle vet jo hvem det er uansett!'], ['forteller', 'Selv uten navn er Petter lett å kjenne igjen. Det er fortsatt et bilde av ham – og han har sagt nei.']],
  ],
  kajaDelete: ['kaja', 'Greitt, eg slettar det. Eg skal spørje før eg legg ut bilete av andre.'],
  even: [
    ['even', 'Hei! Kan du hjelpe meg? Jeg vil lage en profil på Nyvik-nytt, men den spør om alderen min.'],
    ['even', 'Jeg er tolv. Kan jeg ikke bare skrive at jeg er fjorten?'],
  ],
  evenPrompt: 'Hva svarer du Even?',
  evenOptions: ['Du må ha samtykke fra foreldrene dine når du er under 13', 'Ja, det merker ingen', 'Du kan ikke ha sosiale medier før du er 18'],
  evenReact: [
    [['even', 'Å. Så foreldrene mine må si ja først. Da spør jeg dem i kveld.']],
    [['forteller', 'Det merker kanskje ingen. Men aldersgrensen er der for å beskytte barn – og appen vil da behandle opplysningene om Even som om han var voksen.'], ['even', 'Hmm. Da spør jeg heller foreldrene mine.']],
    [['forteller', 'Ikke helt. Fra du er 13, kan du selv samtykke til at sosiale medier bruker opplysningene dine. Under 13 må foreldrene samtykke.'], ['even', 'Å. Da spør jeg foreldrene mine.']],
  ],
  q_samtykke: {
    by: 'guro', q: 'Når kan du legge ut et bilde av en venn?',
    options: ['Når vennen har sagt ja til det', 'Når du selv har tatt bildet', 'Når bildet er morsomt', 'Alltid, hvis du ikke skriver navnet'],
    correct: 0, explain: 'Det kalles samtykke. Spør alltid før du legger ut bilder der andre er i fokus.',
    why: [null,
      'Selv om du tok bildet, er det en annen person som er på det. Tenk på hva Petter sa om bildet Kaja tok.',
      'Det som er morsomt for deg, kan være pinlig eller vondt for den som er på bildet – slik det var for Petter.',
      'Folk kan kjenne igjen ansiktet selv uten navn. Det er fortsatt et bilde av en person som har rett til å bestemme over det.'],
  },
  q_personvern: {
    by: 'guro', q: 'Hva betyr personvern?',
    options: ['Retten til å bestemme over opplysninger om deg selv', 'At politiet skal beskytte deg', 'At ingen får ta bilder ute', 'At bare voksne kan bruke nettet'],
    correct: 0, explain: 'Personvern handler om retten til et privatliv og til å bestemme hvem som får vite hva om deg. Datatilsynet passer på at loven følges.',
    why: [null,
      'Politiet beskytter folk mot kriminalitet. Personvern handler om opplysninger om deg – som bilder, posisjon og hva du gjør på nett.',
      'Det er lov å ta bilder ute. Personvern handler om hva som skjer med opplysninger om deg, for eksempel om bilder av deg blir delt.',
      'Barn kan også bruke nettet, og personvern gjelder alle, uansett alder.'],
  },
  outro: ['guro', 'Du har lært mye på én uke. Kom innom avisa – vi har plass til én sak til på forsida i morgen.'],
  choiceText: 'Om bildet av Petter sa du:',
  obj: { kaja: 'Gå til kafeen', petter: 'Snakk med Kaja og Petter', even: 'Even ved skolen lurer på noe', guro: 'Snakk med Guro' },
};
