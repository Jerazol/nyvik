// Oppdrag 2: Biret og internatet – fornorskingspolitikken. Gjennom lovsteinen til internatskolen i 1936.
// Viktig (docs/10trinn-samisk-faktasjekk.md, del 3 og 6): Scenen skal være nøktern og passe for 15-åringer.
// Eleven vinner ikke på å snakke norsk: Valget er mellom å hjelpe Biret og å følge reglene, og ingen av valgene gir poeng.
// Vi legger ikke samiske setninger i munnen på Biret – vi forteller at hun snakker samisk.
export default {
  title: 'Biret og internatet',
  biret1: [
    ['ande', 'Áhkku – det betyr bestemor – dette er klassekameraten min.'],
    ['biret', 'Så du er klassekameraten til Ánde. Kom inn, kom inn. Jeg er Biret.'],
    ['biret', 'Ánde sier dere lærer om samene på skolen nå. Det gjorde ikke vi. På min skole skulle vi helst glemme at vi var samer.'],
    ['ande', 'Bestemor gikk på internatskole. Hun har nesten aldri fortalt om det.'],
    ['biret', 'Jeg var åtte år. Det er lenge siden. Men noen ting glemmer man ikke.'],
    ['biret', 'Lovsteinen på torget, sier de, viser fram gamle tider. Gå dit med Ánde. Så kan du se det selv – det er lettere enn å fortelle.'],
  ],
  atStone: [
    ['ande', 'Er du klar? Jeg blir her. Jeg vet ikke om jeg orker å se det.'],
    ['forteller', 'Du legger hånda på den kalde steinen. Det blir stille rundt deg.'],
  ],
  portal: ['1936', 'Internatskolen'],
  arrive: [
    ['forteller', 'Du står i et klasserom med lukt av ved og våte ullklær. Ute er det mørkt, enda det bare er midt på dagen.'],
    ['forteller', 'Mange av barna her bor på internatet hele skoleåret. Familiene deres er langt unna – noen av dem følger reinflokken.'],
  ],
  dahl1: [
    ['dahl', 'Du er den nye eleven? Sett deg. Her på skolen gjelder én regel framfor alle andre: Her snakker vi norsk.'],
    ['dahl', 'Det er til deres eget beste. Den som skal klare seg i Norge, må kunne norsk. Det er det staten har bestemt.'],
    ['forteller', 'Ved pulten foran deg sitter ei lita jente med fletter. Hun ser ned i boka. Det er Biret.'],
  ],
  biretUng: [
    ['forteller', 'Biret hvisker noe på samisk til deg. Du forstår ikke ordene, men du skjønner at hun spør etter mora si.'],
    ['biret_ung', 'Jeg … ikke forstå. Boka. Ikke forstå.'],
    ['forteller', 'Frøken Dahl snur seg mot dere.'],
  ],
  choosePrompt: 'Hva gjør du?',
  chooseOptions: [
    'Hvisker tilbake at du skjønner at hun savner mamma, og viser henne hvor dere er i boka',
    'Sier lavt at hun må prøve å snakke norsk, så dere ikke får kjeft',
    'Rekker opp hånda og sier fra til frøken Dahl',
  ],
  // Ingen av valgene er «riktige». Alle får følger.
  chooseReact: [
    [['dahl', 'Var det samisk jeg hørte? Begge to blir sittende inne i friminuttet.'], ['forteller', 'I friminuttet sitter dere alene i klasserommet. Biret ser på deg og smiler forsiktig. Det er første gang du har sett henne smile.']],
    [['forteller', 'Biret nikker og blir stille. Resten av timen sier hun ingenting i det hele tatt.'], ['forteller', 'Du slapp kjeft. Men du lurer på om det var et godt valg.']],
    [['dahl', 'Takk. Biret, du vet reglene. Du står ved tavla resten av timen.'], ['forteller', 'Biret står ved tavla med ansiktet mot veggen. Hun ser ikke på deg igjen den dagen.']],
  ],
  choiceText: 'På internatskolen i 1936 valgte du å',
  choiceShort: ['hjelpe Biret', 'be Biret snakke norsk', 'si fra til læreren'],
  kveld: [
    ['forteller', 'Om kvelden ligger dere på sovesalen. Senga er hard, og det trekker fra vinduet.'],
    ['forteller', 'Biret har gjemt et lite bilde av familien under puta. Hun skal ikke hjem før til våren.'],
    ['forteller', 'Mange samiske barn hadde det slik. Noen hadde gode lærere og trivdes. Andre ble straffet for språket sitt, skammet seg og lærte å skjule hvem de var.'],
  ],
  portalBack: ['I dag', 'Tilbake i Nyvik'],
  home: [
    ['biret', 'Nå har du sett det.'],
    ['biret', 'Jeg mistet språket mitt der. Da jeg fikk barn, snakket jeg norsk med dem. Jeg ville at de skulle slippe det jeg opplevde.'],
    ['ande', 'Og nå lærer jeg samisk på skolen. Bestemor øver med meg. Hun husker mer enn hun tror.'],
    ['biret', 'I 2023 la en kommisjon fram en stor rapport til Stortinget om fornorskingen og følgene av den. Den heter Sannhets- og forsoningskommisjonen. Mange fortalte historiene sine der. Jeg også.'],
  ],
  q_fornorsking: {
    by: 'biret', q: 'Hva var fornorskingspolitikken?',
    options: ['Statens politikk for å få samer, kvener og skogfinner til å gå over til norsk språk og kultur', 'En lov om at alle i Norge skulle lære samisk', 'En avtale mellom Norge og Sverige om reindrift', 'En politikk som bare gjaldt voksne arbeidere'],
    correct: 0, hint: 'Tenk på hva frøken Dahl sa om språket.',
    explain: 'Fornorskingspolitikken varte i omkring hundre år, fra midten av 1800-tallet. Skolen var et viktig redskap: Barna skulle lære norsk, og samisk og kvensk skulle helst ikke brukes.',
    why: [null,
      'Det var omvendt. Samiske barn fikk ofte ikke bruke sitt eget språk på skolen.',
      'Fornorskingen var ikke en avtale med et annet land. Tenk på hva frøken Dahl sa om språket.',
      'Politikken rammet særlig barn, gjennom skolen og internatene. Tenk på Biret.'],
  },
  sort_folger: {
    by: 'biret', prompt: 'Hva var følger av fornorskingen, og hva er en del av gjenreisingen etterpå? Sorter.',
    categories: ['Følger av fornorskingen', 'Gjenreising og forsoning'],
    items: [['Mange mistet språket sitt', 0, 'Mange som ikke fikk bruke samisk på skolen, mistet språket sitt.'], ['Mange skjulte at de var samer', 0, 'Skam og press gjorde at mange skjulte at de var samer.'], ['Foreldre sluttet å snakke samisk med barna', 0, 'Mange foreldre ville skåne barna og snakket derfor norsk med dem, slik Biret gjorde.'],
      ['Barn kan få opplæring i samisk på skolen', 1, 'Samiskopplæring i skolen er en del av arbeidet med å ta språket tilbake.'], ['Samene fikk sitt eget folkevalgte organ, Sametinget', 1, 'Sametinget ble åpnet i 1989 og er en del av den nye samepolitikken.'], ['Staten undersøkte uretten i en egen kommisjon', 1, 'Sannhets- og forsoningskommisjonen undersøkte fornorskingen og la fram rapporten sin i 2023.']],
    explain: 'Følgene merkes fortsatt i mange familier. Samtidig har mange tatt språket og kulturen tilbake – og staten har erkjent uretten.',
  },
  outro: ['ande', 'Takk for at du ble med. Jeg tror bestemor ville at noen skulle se det.'],
  obj: {
    biret: 'Besøk Biret, bestemora til Ánde, i det hvite huset nord for torget',
    stone: 'Gå til lovsteinen på torget sammen med Ánde',
    dahl: 'Snakk med lærerinnen, frøken Dahl',
    biret_ung: 'Sett deg ved Biret',
    kveld: 'Gå til senga di på sovesalen',
    home: 'Snakk med Biret ved lovsteinen',
  },
};
