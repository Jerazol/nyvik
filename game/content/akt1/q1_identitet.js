// Oppdrag 1: Hvem er jeg? (identitet, personlig og sosial identitet)
// Replikker er [hvem, tekst]. Spørsmål og sorteringsoppgaver har «by» = hvem som spør.
export default {
  title: 'Hvem er jeg?',
  intro: [
    ['forteller', 'Du våkner i skogkanten. Det lukter røyk og hav, og vinden suser i trærne.'],
    ['forteller', 'Hodet ditt er helt tomt. Du husker ikke navnet ditt, hvor du kommer fra, hva du liker – eller hvem du er.'],
    ['forteller', 'Klærne dine ligner ikke på noe du ser rundt deg. Nede ved fjorden står det telt av skinn rundt et bål. Kanskje noen der kan hjelpe deg?'],
  ],
  aslak: [
    ['aslak', 'Ein framand! Du ser ut som ein som har gått seg vill – ikkje berre i skogen.'],
    ['aslak', 'Gå ned til Gyda ved fjorden. Ho er den eldste av oss, og ho er klok når det gjeld å finne att seg sjølv.'],
  ],
  gyda: [
    ['gyda', 'Å, stakkars deg. Du ser ut som en som har mistet seg selv. Og de klærne … du kommer langt borte fra. Kanskje fra en annen tid.'],
    ['gyda', 'Du har mistet identiteten din. Identitet handler om hvem du er: hvordan du ser på deg selv, og hvordan andre ser deg.'],
    ['gyda', 'Ordet kommer fra latin, «idem», som betyr «den samme». Selv om du forandrer deg gjennom livet, opplever du at du er den samme personen.'],
  ],
  q_identitet: {
    by: 'gyda', q: 'Hva betyr begrepet «identitet»?',
    options: ['Navnet og personnummeret ditt', 'Hvem du er – hvordan du ser på deg selv, og hvordan andre ser deg', 'Det landet du er statsborger i', 'Hvor populær du er'],
    correct: 1, hint: 'Navn og pass er bare en liten del. Tenk bredere!',
    explain: 'Identitet er opplevelsen av hvem man er. Navn og pass kalles ofte «formell identitet», men det er bare en liten del av hele bildet.',
    why: ['Navn og personnummer viser hvem du er på papiret. Men identitet handler også om tanker, følelser og hvem du hører sammen med.',
      null,
      'Statsborgerskap kan være en del av identiteten, men bare en liten bit. Identitet handler om mye mer enn hvilket pass du har.',
      'Popularitet handler om hva andre synes om deg akkurat nå. Identitet er hele opplevelsen av hvem du er.'],
  },
  gyda2: [
    ['gyda', 'Vi snakker ofte om to sider av identiteten.'],
    ['gyda', 'Den personlige identiteten er det som gjør deg unik: tanker, følelser, interesser og erfaringer. Den sosiale identiteten handler om gruppene du hører til: familie, venner, lag, språk og kultur.'],
    ['gyda', 'Se på Embla, barnebarnet mitt. La oss finne ut hva som er hva.'],
  ],
  sort_identitet: {
    by: 'gyda', prompt: 'Hva hører til den personlige, og hva hører til den sosiale identiteten til Embla? Sorter.',
    categories: ['Personlig identitet', 'Sosial identitet'],
    items: [
      ['Hun er redd for torden', 0, 'En følelse som hører til Embla selv, ikke noe hun har felles med en gruppe.'], ['Hun elsker å fløyte med grasstrå', 0, 'En interesse som er hennes egen, ikke noe som kommer fra en gruppe hun hører til.'], ['Hun drømmer om å seile over fjorden', 0, 'Drømmer og ønsker er en del av det som gjør Embla unik.'],
      ['Hun er barnebarnet til Gyda', 1, 'Familien er en gruppe Embla hører til, og det er en del av den sosiale identiteten.'], ['Hun hører til flokken ved fjorden', 1, 'Flokken er et fellesskap hun er en del av sammen med andre.'], ['Hun snakker samme språk som familien sin', 1, 'Språket har hun felles med andre, og det knytter henne til en gruppe.'],
    ],
    explain: 'Det som bare gjelder Embla selv, er personlig identitet. Det hun har felles med en gruppe, er sosial identitet. Begge deler er hvem hun er.',
  },
  q_utvikling: {
    by: 'gyda', q: 'Er identiteten din ferdig utviklet når du er 15 år?',
    options: ['Ja, den er bestemt når du blir født', 'Ja, den blir ferdig i ungdomsårene', 'Nei, den utvikler seg gjennom hele livet, i møte med nye mennesker og erfaringer'],
    correct: 2, explain: 'Identiteten endrer seg hele livet. Ungdomstiden er en periode der mye skjer, men nye fellesskap og erfaringer former oss også som voksne.',
    why: ['Noe får vi med oss fra fødselen, men det meste formes etter hvert – av familie, venner og alt vi opplever.',
      'I ungdomsårene skjer det mye, men det stopper ikke der. Tenk på hvordan nye jobber, venner og erfaringer kan forandre voksne også.',
      null],
  },
  outro: [
    ['gyda', 'Flott! Nå vet du hva identitet er. Men du husker fortsatt ikke hvem DU er.'],
    ['gyda', 'Se der – rundt i leiren lyser det. Det er minnene dine. De falt ut av deg da du kom hit.'],
    ['gyda', 'Hver bit er noe som har vært med på å bygge identiteten din. Finn alle ni, og kom tilbake til meg.'],
  ],
  obj: { wake: 'Gå ned til bålet i leiren', gyda: 'Finn Gyda ved fjorden' },
};
