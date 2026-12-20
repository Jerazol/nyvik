// Oppdrag 3: Sporene dine (digitale spor)
export default {
  title: 'Sporene dine',
  post: { from: '@sannheten_nyvik', text: 'Hei, du som jobber i avisa 👀 Vi vet hvor du har vært i dag: {trail} Vi ser deg.', likes: 3, shares: 0, flag: true },
  shock: [
    ['forteller', 'Det går kaldt nedover ryggen din. Den anonyme profilen vet nøyaktig hvor du har vært.'],
    ['forteller', 'Åpne mobilen (M) og se i Kart-appen. Hvordan kan noen vite dette?'],
  ],
  guro: [
    ['guro', 'Jeg så innlegget. Er du OK?'],
    ['guro', 'Hør her: Telefonen din har delt posisjonen din med appene hele dagen. Profilen din er offentlig, og bildene dine forteller hvor de er tatt.'],
    ['guro', 'Åpne innstillingene på mobilen og skru av det som avslører deg. Slett gjerne posisjonsloggen også.'],
  ],
  settingsDone: ['forteller', 'Du skrur av innstillingene. Telefonen lagrer ikke lenger hvor du er, og bare venner kan se profilen din.'],
  guro2: [['guro', 'Bra. Men hvem står bak profilen? Mari på brygga sa hun hadde sett noen sitte der med mobilen hele dagen.']],
  sander: [
    ['sander', 'Ja. Det er meg. Jeg er @sannheten_nyvik.'],
    ['sander', 'Etter rettssaken i fjor skrev alle at jeg stjal. «Alle vet at Sander stjeler.» Ingen sjekket noe. Selv etter at jeg ble frikjent, sto det fortsatt der.'],
    ['sander', 'Så jeg ville vise hvor lett det er. Jeg lagde et rykte, og hele Nyvik delte det på en time.'],
    ['sander', 'Og posisjonen din? Den delte du selv. Den lå åpent i appen. Jeg trengte ikke hacke noe som helst.'],
  ],
  sanderPrompt: 'Hva sier du til Sander?',
  sanderOptions: ['Jeg skjønner at du er sint. Men nå gjorde du mot Eirik det andre gjorde mot deg.', 'Du burde meldes til politiet!', 'Det var faktisk ganske smart.'],
  sanderReact: [
    [['sander', '…Ja. Du har rett. Jeg ble akkurat sånn som de jeg var sint på.'], ['sander', 'Jeg skal slette profilen. Og jeg skal si unnskyld til Eirik.']],
    [['sander', 'Kanskje. Men da ser du ikke hvorfor jeg gjorde det.'], ['forteller', 'Sander sier ingenting på en stund.'], ['sander', 'Jeg skal slette profilen. Og si unnskyld til Eirik. Han fortjente det ikke.']],
    [['sander', 'Smart? Eirik har fått sinte meldinger hele dagen. Det var ikke smart. Det var slemt.'], ['sander', 'Jeg skal slette profilen. Og si unnskyld.']],
  ],
  sort_spor: {
    by: 'guro', prompt: 'Hva slags digitale spor er dette?',
    categories: ['Aktive spor – du legger dem igjen med vilje', 'Passive spor – samles inn uten at du tenker over det'],
    items: [['Et bilde du legger ut', 0], ['En kommentar du skriver', 0], ['Et innlegg du liker', 0],
      ['Posisjonen telefonen lagrer', 1], ['Hvor lenge du ser på en video', 1], ['Hva du søker etter på nettet', 1]],
    explain: 'Digitale spor er alt du etterlater deg på nettet. Noe legger du igjen med vilje – mye samles inn uten at du merker det.',
  },
  q_spor: {
    by: 'guro', q: 'Hva er det lurt å gjøre for å legge igjen færre digitale spor?',
    options: ['Tenke seg om før man deler, og sjekke personverninnstillingene', 'Aldri bruke nettet', 'Bare bruke telefonen om kvelden', 'Ha mange profiler'],
    correct: 0, explain: 'Du kan ikke unngå alle spor, men du kan bestemme over mange av dem. Og noe som er lagt ut, er vanskelig å få helt bort.',
  },
  outro: ['guro', 'Forresten: Den gamle steinen bak avishuset har begynt å lyse. Ta en titt hvis du vil.'],
  choiceText: 'Da Sander avslørte seg, sa du:',
  obj: { look: 'Les innlegget på mobilen (M) og snakk med Guro', guro: 'Snakk med Guro', settings: 'Åpne mobilen (M) og skru av innstillingene som avslører deg', sander: 'Finn den som står bak profilen – spør Mari på brygga', sander2: 'Snakk med Sander' },
  mari: [['mari', 'Han som sit på enden av brygga? Det er Sander. Han har sete der med mobilen heile dagen.']],
};
