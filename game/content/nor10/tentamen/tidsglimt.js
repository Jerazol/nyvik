// Tidsglimt for norsk 10. trinn, akt 4 (valgfrie fordypninger ved de blå steinene).
// Påstandene står på faktalista (docs/fakta/nor10_tentamen.json) og må faktasjekkes.
export default {
  fortellermater: {
    year: 'Repetisjon', place: 'Skuleavisa',
    slides: [
      ['forteller', 'Steinen lyser, og du står midt i en novelle. Alt er skrevet med blekk: trærne, benken, himmelen.'],
      ['forteller', 'En stemme forteller. Sier den «jeg», er det en førstepersonsforteller. Da vet vi bare det den personen ser, tenker og husker.'],
      ['forteller', 'Sier den «hun» eller «han», er det en tredjepersonsforteller. Den kan følge én person tett, eller vite alt om alle.'],
      ['forteller', 'Fortellermåtene er måter å fortelle på: handling, beskrivelse, replikker og tanker. En god novelle blander dem.'],
      ['forteller', 'Når du analyserer, kan du spørre: Hvem forteller, hvem ser vi gjennom, og hva får vi ikke vite?'],
    ],
    q: { by: 'forteller', q: 'Hvilken forteller har «Benken»?', options: ['En tredjepersonsforteller som følger Ida', 'En førstepersonsforteller', 'Aron forteller selv', 'Det er ingen forteller'], correct: 0,
      explain: 'Fortelleren sier «hun» om Ida, men vi får vite hva Ida tenker og føler. Det er en tredjepersonsforteller med Idas synsvinkel.',
      why: [null,
        'En førstepersonsforteller sier «jeg». I «Benken» står det «hun» om Ida.',
        'Aron sier nesten ingenting i novella. Vi ser ham gjennom Idas øyne.',
        'Alle fortellinger har en forteller. Spørsmålet er hvem som forteller, og hvem vi følger.'] },
  },
  vurdering: {
    year: 'I dag', place: 'Norge',
    slides: [
      ['forteller', 'Steinen lyser, og du sitter i et rom med to lærere og en bunke tekster. Ingen av dem kjenner navnet ditt.'],
      ['forteller', 'Til skriftlig eksamen blir tekstene vurdert av sensorer som ikke er lærerne dine. De følger felles kjennetegn.'],
      ['forteller', 'Kjennetegnene handler om hvordan du svarer på oppgaven, hvordan teksten er bygd opp, hvordan du bruker kilder og eksempler, og språket.'],
      ['forteller', 'Det er ikke lengden som teller mest. En kort tekst som svarer presist, kan være bedre enn en lang tekst som går i ring.'],
      ['forteller', 'Til muntlig eksamen er det en fagsamtale: Du viser hva du kan, og sensor stiller spørsmål for å finne det ut.'],
    ],
    q: { by: 'forteller', q: 'Hva teller mest når en tekst blir vurdert?', options: ['At den svarer på oppgaven og er godt bygd opp', 'At den er så lang som mulig', 'At den har mange vanskelige ord', 'At den er skrevet med fin håndskrift'], correct: 0,
      explain: 'Sensor ser etter om du svarer på oppgaven, bygger teksten godt opp, underbygger det du skriver og skriver klart.',
      why: [null,
        'En lang tekst som går i ring, er ikke bedre enn en kort tekst som svarer presist.',
        'Vanskelige ord hjelper ikke hvis teksten blir uklar. Sensor ser etter innhold og oppbygging.',
        'Håndskriften er ikke det som blir vurdert. Det er det du skriver, som teller.'] },
  },
  oversette: {
    year: 'I dag', place: 'Nyvik',
    slides: [
      ['forteller', 'Steinen lyser, og du sitter ved et kjøkkenbord med to ordbøker, en gammel og en ny. Mellom dem ligger et ark med overstrykinger.'],
      ['forteller', 'Å oversette er mer enn å bytte ord. Hvert språk deler verden inn på sin måte, og noen ord har ingen tvilling på det andre språket.'],
      ['forteller', 'Da må oversetteren velge: Skal jeg forklare ordet, finne et ord som ligner, eller la det stå på originalspråket?'],
      ['forteller', 'Derfor sier man at en oversettelse alltid er en ny tekst. Den som oversetter, tolker samtidig.'],
      ['forteller', 'Mange norske bøker er oversatt til andre språk, og mye av det vi leser på norsk, er oversatt fra andre språk.'],
    ],
    q: { by: 'forteller', q: 'Hvorfor sier man at en oversettelse er en ny tekst?', options: ['Fordi oversetteren må velge og tolke underveis', 'Fordi handlingen alltid blir endret', 'Fordi oversettelser er kortere', 'Fordi oversettelser ikke har forfatter'], correct: 0,
      explain: 'Noen ord og uttrykk finnes ikke på det andre språket. Oversetteren må velge, og da tolker hun eller han teksten.',
      why: [null,
        'En god oversettelse endrer ikke handlingen. Det nye ligger i ordvalget.',
        'En oversettelse kan være både kortere og lengre enn originalen. Lengden er ikke poenget.',
        'Oversettelser har samme forfatter som originalen. Oversetteren er i tillegg med på å forme teksten.'] },
  },
};
