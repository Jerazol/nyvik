// Oppdrag 3 – Kildene. Klassen besøker et museum (oppdiktet). Fire typer kilder om jødeforfølgelsen i Norge
// i 1942: Spillet beskriver hva slags kilder som finnes, uten å dikte opp eller sitere dokumenter. Så et
// oppdiktet innlegg som benekter Holocaust, i Kildelupen, og en samtale om hvordan man kan svare.
// Ingen poeng. To valgfrie plakater kan leses i ro (26. november 1942, Holocaust i Europa).
export default {
  call: [
    ['forteller', 'Klassen skal på museet i byen. Hedda venter ved skoledøra.'],
  ],
  skole: [
    ['hedda', 'I dag skal vi se på kilder. Hvordan vet vi hva som skjedde i 1942? Og hva gjør vi når noen påstår at det ikke skjedde?'],
    ['hedda', 'Det er tungt stoff. Hvis noen trenger en pause, sier dere bare fra.'],
  ],
  tripFade: 'Klassen tar bussen inn til byen og går inn i museet. Det er stille der inne.',
  arrive: [
    ['formidler', 'Velkommen. Her er ingen bilder av døde mennesker. Vi forteller med gjenstander, tekst og kilder.'],
    ['formidler', 'På bordet ligger fire kort. Hvert kort beskriver en type kilde. Se på dem, og tenk på hva hver av dem kan fortelle oss.'],
    ['formidler', 'På veggene henger to plakater. Dem kan du lese når du vil.'],
  ],
  kilder: {
    prompt: 'Fire typer kilder om det som skjedde med jødene i Norge i 1942.',
    done: 'Ingen kilde forteller alt. Men sammen gir de et klart bilde.',
    cards: [
      { icon: '📜', title: 'Ordre fra politiet', who: 'Offentlig dokument fra oktober og november 1942',
        text: 'Det finnes skriftlige ordrer om å arrestere jøder, med lister over navn og adresser. Ordrene ble sendt ut av politiet, som da var styrt av den norske nazistiske regjeringen.',
        options: ['Hvem som ga ordren, og når', 'Hvordan de arresterte hadde det', 'Hva folk flest mente'],
        best: 0,
        reply: ['Ja. Slike dokumenter viser hvem som bestemte og gjennomførte arrestasjonene, og når det skjedde.', 'Det kan ordren ikke fortelle. Den er skrevet av dem som arresterte.', 'Det kan den ikke fortelle. En ordre viser hva myndighetene bestemte.'],
        cannot: 'hvordan menneskene som ble arrestert, opplevde det.' },
      { icon: '✉️', title: 'Protestbrev', who: 'Brev fra kirkeledere, november 1942',
        text: 'Biskoper og andre kristne ledere skrev et brev der de protesterte mot at jødene ble fratatt eiendom og rettigheter. Brevet ble lest opp i mange kirker.',
        options: ['At det fantes motstand mot forfølgelsen', 'At alle nordmenn protesterte', 'At protesten stoppet deportasjonen'],
        best: 0,
        reply: ['Ja. Brevet viser at noen protesterte offentlig, og at det de gjorde var farlig.', 'Nei. Brevet viser at noen protesterte. Mange andre sa ingenting.', 'Nei. Deportasjonen ble gjennomført likevel.'],
        cannot: 'hvor mange som var enige, eller hva som skjedde etterpå.' },
      { icon: '🧳', title: 'Flukten til Sverige', who: 'Brev, dagbøker og intervjuer fra dem som flyktet',
        text: 'Rundt tusen jøder flyktet over grensen til Sverige. Mange ble hjulpet av vanlige folk og av motstandsgrupper. Noen skrev brev og dagbøker, og mange fortalte senere hva som skjedde.',
        options: ['Hvordan det var å flykte, sett fra én person', 'Nøyaktig hvor mange som flyktet', 'Hva politiet planla'],
        best: 0,
        reply: ['Ja. Slike kilder gir et innenfraperspektiv: hvordan én person opplevde det.', 'Tallet må man finne i andre kilder, for eksempel lister fra svenske myndigheter.', 'Det vet ikke den som flyktet. Det står i andre kilder.'],
        cannot: 'hele bildet. Én persons opplevelse er sann for den personen, men det trengs mange kilder for å forstå helheten.' },
      { icon: '🎙️', title: 'Vitnesbyrd fra overlevende', who: 'Intervjuer tatt opp mange år senere',
        text: 'Noen få av dem som ble deportert, overlevde og kom tilbake til Norge. Mange av dem fortalte senere hva de hadde opplevd, i bøker, intervjuer og foredrag på skoler.',
        options: ['Hva som skjedde i leirene, fortalt av noen som var der', 'Hva nazistene tenkte', 'Hvor mange som ble deportert fra hele Europa'],
        best: 0,
        reply: ['Ja. De overlevende er viktige vitner. Det de forteller, stemmer med dokumenter og andre kilder.', 'Det kan bare nazistenes egne dokumenter si noe om.', 'Nei. Vitnesbyrdene, dokumentene og mange andre kilder viser at det skjedde.'],
        cannot: 'alle detaljer. Minner kan forandre seg over tid, derfor sammenligner historikere dem med andre kilder.' },
    ],
  },
  innleggIntro: [
    ['hedda', 'Sander fant noe på nettet i går. Han ble usikker. Vi undersøker det sammen.'],
    ['sander', 'Han som skrev det, virket så sikker. Jeg visste ikke hva jeg skulle tro.'],
  ],
  innlegg: {
    kind: 'post', from: '@sannheten_skjules', date: 'i går (laget for spillet)',
    body: [
      { t: 'Ingen har noen gang bevist dette!', q: 'Hvor kommer opplysningene fra?', clue: 'Innlegget viser ikke til én eneste kilde. Det finnes tusenvis av dokumenter, vitnesbyrd og funn som viser hva som skjedde.' },
      ' ',
      { t: 'Det er tall som er funnet på i ettertid.', q: 'Hvorfor ble det laget?', clue: 'Å si at tallene er oppdiktet, er en vanlig måte å benekte Holocaust på. Tallene bygger på lister, arkiver og forskning fra mange land.' },
      ' ',
      { t: 'Del før de sletter det!!!', q: 'Hvorfor ble det laget?', clue: '«Del før de sletter det» er et kjent triks for å få folk til å spre noe uten å sjekke det.' },
      ' ',
      { t: 'Profilen ble laget for to uker siden.', q: 'Hvem står bak?', clue: 'Avsenderen er anonym og ny. Vi vet ikke hvem som står bak, eller hvorfor.' },
    ],
    rate: 0, explain: 'Lite troverdig. Innlegget har ingen kilder, bruker triks for å bli delt, og benekter noe som er grundig dokumentert. Å benekte Holocaust er en form for antisemittisme.',
  },
  svar: {
    by: 'hedda', text: 'Hva kan Sander gjøre med innlegget?',
    options: ['Rapportere innlegget og ikke dele det', 'Skrive et sint svar til avsenderen', 'Dele det for å vise hvor dumt det er', 'Snakke med noen han stoler på'],
  },
  svarReply: [
    [['hedda', 'Godt valg. Da sprer du det ikke videre, og plattformen kan fjerne det. Mange plattformer har regler mot slikt innhold.']],
    [['hedda', 'Det er forståelig å bli sint. Men et sint svar gjør ofte at innlegget blir sett av enda flere. Og den som skrev det, vil sjelden bli overbevist. Ofte er det bedre å rapportere.']],
    [['hedda', 'Det er lett å tenke slik. Men når du deler det, får flere se det, også noen som kan tro på det. Det er bedre å rapportere det og forklare med egne ord, uten å dele.']],
    [['hedda', 'Det er alltid lurt. Ingen trenger å stå alene med slikt. Og å snakke om det gjør oss bedre til å se triksene.']],
  ],
  svarEnd: [
    ['sander', 'Jeg rapporterer det. Og nå vet jeg hva jeg skal se etter.'],
    ['hedda', 'Det finnes ingen enkel oppskrift. Men det viktigste er at vi kjenner kildene og ikke lar oss lure.'],
  ],
  plakat_1942: [
    ['forteller', 'Plakaten forteller: Den 26. oktober 1942 ble jødiske menn i Norge arrestert. En måned senere, den 26. november, ble også kvinner og barn arrestert.'],
    ['forteller', 'Samme dag gikk skipet Donau fra Oslo med over 500 jøder om bord. Fra Stettin i Tyskland ble de sendt videre med tog til Auschwitz.'],
    ['forteller', 'Norsk politi og andre nordmenn deltok i arrestasjonene. Over 770 jøder ble deportert fra Norge under krigen. De fleste ble drept.'],
  ],
  plakat_europa: [
    ['forteller', 'Plakaten forteller: Fra 1933 innførte Nazi-Tyskland lover som tok fra jøder rettighetene deres. Under andre verdenskrig ble jøder i hele det okkuperte Europa samlet i gettoer og leirer.'],
    ['forteller', 'Rundt seks millioner jøder ble drept. På hebraisk kalles det Shoah, katastrofen.'],
    ['forteller', 'Også rom, mennesker med funksjonsnedsettelser, homofile, politiske motstandere og andre grupper ble forfulgt og drept.'],
  ],
  home: [
    ['formidler', 'Takk for at dere kom, og takk for at dere lyttet.'],
  ],
  homeFade: 'Klassen tar bussen tilbake til Nyvik. Det er stille i bussen en god stund.',
  choiceText: 'Undersøkte fire typer kilder om 1942 og vurderte et innlegg som benekter Holocaust.',
  obj: {
    step_skole: 'Møt Hedda ved skoledøra. Klassen skal på museet.',
    step_kilder: 'Gå til kildebordet.',
    step_innlegg: 'Snakk med Sander.',
    step_ute: 'Klassen er på museet. Gå til skoledøra.',
  },
};
