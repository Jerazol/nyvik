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
    items: [['Et bilde du legger ut', 0, 'Du velger selv å legge ut bildet, så det er et spor du legger igjen med vilje.'], ['En kommentar du skriver', 0, 'Du skriver kommentaren selv, og andre kan se den.'], ['Et innlegg du liker', 0, 'Et liker-klikk er noe du gjør med vilje, og det kan ofte ses av andre.'],
      ['Posisjonen telefonen lagrer', 1, 'Telefonen kan lagre hvor du er uten at du gjør noe – slik Sander fant ut hvor du hadde vært.'], ['Hvor lenge du ser på en video', 1, 'Appen måler dette i bakgrunnen, uten at du tenker over det.'], ['Hva du søker etter på nettet', 1, 'Du søker med vilje, men at søkene lagres og brukes, skjer i bakgrunnen uten at du tenker over det.']],
    explain: 'Digitale spor er alt du etterlater deg på nettet. Noe legger du igjen med vilje – mye samles inn uten at du merker det.',
  },
  q_spor: {
    by: 'guro', q: 'Hva er det lurt å gjøre for å legge igjen færre digitale spor?',
    options: ['Tenke seg om før man deler, og sjekke personverninnstillingene', 'Aldri bruke nettet', 'Bare bruke telefonen om kvelden', 'Ha mange profiler'],
    correct: 0, explain: 'Du kan ikke unngå alle spor, men du kan bestemme over mange av dem. Og noe som er lagt ut, er vanskelig å få helt bort.',
    why: [null,
      'Det er nesten umulig i dag – skole, bank og mye annet er på nett. Det handler heller om å bruke nettet klokt.',
      'Telefonen samler inn spor uansett tid på døgnet. Tenk heller på hva du selv kan bestemme over.',
      'Flere profiler betyr flere steder der opplysninger om deg blir lagret – altså flere spor, ikke færre.'],
  },
  // Tilbake hos Guro: hvordan får man slettet det som ligger ute?
  guro3: [
    ['guro', 'Sander sletter profilen? Godt. Men ryktet om Eirik er allerede delt mange ganger.'],
    ['guro', 'Det gjelder deg også. Før eller siden kan det dukke opp noe om deg som du ikke vil skal ligge ute.'],
  ],
  q_slette: {
    by: 'guro', q: 'Hva kan du gjøre hvis noe om deg ligger på nettet og du vil ha det bort? (Velg alle som passer)',
    options: ['Be den som la det ut, om å slette det', 'Melde fra til appen eller nettstedet', 'Be om hjelp fra Slettmeg.no', 'Dele det videre, så flere ser hvor urettferdig det er', 'Ingenting – det som er på nettet, blir der for alltid'],
    correct: [0, 1, 2], hint: 'Det som deles videre, blir bare vanskeligere å få bort.',
    explain: 'Du har rett til å be om at opplysninger om deg blir slettet. Slettmeg.no hjelper gratis, og Datatilsynet passer på at reglene for personvern blir fulgt. Men det som er kopiert og delt, kan være vanskelig å få helt bort – derfor lønner det seg å tenke før du deler.',
    why: [null,
      null,
      null,
      'Jo flere som deler noe, jo flere kopier finnes det – og jo vanskeligere blir det å få bort.',
      'Det kan være vanskelig å få alt bort, men du har rett til å be om at opplysninger om deg blir slettet. Det finnes hjelp å få.'],
  },
  egneSpor: {
    by: 'guro', key: 'Mine digitale spor i dag', min: 20,
    prompt: 'Hvilke digitale spor har du selv lagt igjen i dag – aktive og passive? Skriv noen eksempler. (Teksten lagres bare på denne maskinen. Du kan hoppe over.)',
  },
  outro: ['guro', 'Forresten: Den gamle steinen bak avishuset har begynt å lyse. Ta en titt hvis du vil.'],
  choiceText: 'Da Sander avslørte seg, sa du:',
  obj: { look: 'Les innlegget på mobilen (M) og snakk med Guro', guro: 'Snakk med Guro', settings: 'Åpne mobilen (M) og skru av innstillingene som avslører deg', sander: 'Finn den som står bak profilen – spør Mari på brygga', sander2: 'Snakk med Sander', guro3: 'Gå tilbake til Guro ved avishuset' },
  mari: [['mari', 'Han som sit på enden av brygga? Det er Sander. Han har sete der med mobilen heile dagen.']],
};
