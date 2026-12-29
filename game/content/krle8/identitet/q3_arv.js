// Oppdrag 3 – Arv og miljø. Ved sykkelverkstedet, den gamle smia, viser Tiril portrettveggen til smedslekta:
// Tor i leiren, Ivar og Tuva i bygda, og Tiril i dag. Du sorterer egenskaper i arv, miljø eller begge, og
// tenker over rollene dine og hva som har formet deg uten at du valgte det.
export default {
  call: [
    ['forteller', 'Tiril har sendt deg en melding: «Kom til verkstedet! Farmor har hengt opp noe du må se.»'],
  ],
  tiril1: [
    ['tiril', 'Hei! Farmor har hengt opp portretta av smedslekta. Ho seier vi har vore smedar i Nyvik i hundrevis av år.'],
    ['tiril', 'Sjå: Tor i leiren ved fjorden. Ivar og Tuva i bygda. Og meg, då. No skrur vi syklar i staden for å smi hestesko.'],
    ['tiril', 'Folk seier eg har hendene til Ivar og temperamentet til Tuva. Men har eg arva det – eller lært det her i verkstaden?'],
  ],
  venn: {
    by: 'forteller', title: 'Arv, miljø – eller begge?',
    prompt: 'Trykk på en egenskap, og så på riktig sted: i sirkelen Arv, i sirkelen Miljø eller der sirklene overlapper (begge).',
    labels: { arv: 'Arv', miljo: 'Miljø' },
    cards: [
      { id: 'oye', text: 'Øyefarge', at: 'arv', why: 'Øyefargen bestemmes av genene du arver.' },
      { id: 'blod', text: 'Blodtype', at: 'arv', why: 'Blodtypen er arvelig og forandrer seg ikke.' },
      { id: 'har', text: 'Naturlig hårfarge', at: 'arv', why: 'Den naturlige hårfargen kommer fra genene (selv om sola kan bleke den litt).' },
      { id: 'nyn', text: 'At Tiril skriver nynorsk', at: 'miljo', why: 'Målform lærer man av familien og skolen. Ingen blir født med nynorsk.' },
      { id: 'dia', text: 'Dialekt', at: 'miljo', why: 'Dialekten lærer du av dem du vokser opp med.' },
      { id: 'mus', text: 'Musikksmak', at: 'miljo', why: 'Musikksmak formes av venner, familie og det du hører.' },
      { id: 'hoyde', text: 'Høyde', at: 'begge', why: 'Genene setter rammene, men mat og helse i oppveksten betyr også mye.' },
      { id: 'temp', text: 'Temperament', at: 'begge', why: 'Noe er medfødt, men hvordan vi viser følelser, lærer vi også av andre.' },
      { id: 'metall', text: 'Glede over å jobbe med metall', at: 'begge', why: 'Kanskje gode hender er arvet – men gleden kommer av å vokse opp i et verksted.' },
      { id: 'fregner', text: 'Fregner', at: 'begge', why: 'Anlegget for fregner er arvelig, men sola får dem fram.' },
    ],
    done: 'De fleste egenskapene havnet i «begge». Arv og miljø virker sammen.',
  },
  tiril2: [
    ['tiril', 'Så hendene til Ivar er kanskje både arv og miljø. Det likar eg.'],
    ['tiril', 'Farmor seier forresten at forskarar har studert eineggede tvillingar for å finne ut av dette. Les om det i Begrepsboka.'],
  ],
  q_begge: {
    by: 'forteller', q: 'Hvorfor havner de fleste egenskapene i «begge»?',
    options: [
      'Fordi genene gir et utgangspunkt, og miljøet påvirker hvordan det blir',
      'Fordi forskerne ikke har undersøkt dem ennå',
      'Fordi arv og miljø er det samme',
      'Fordi alle egenskaper kan læres hvis man prøver hardt nok',
    ],
    correct: 0,
    explain: 'Tvillingforskning viser at nesten alle egenskaper formes av både arv og miljø – i ulik grad.',
    why: [null,
      'Forskere har studert arv og miljø i over hundre år, blant annet med eneggede tvillinger. Svaret er at begge spiller inn.',
      'Arv er det du får gjennom genene fra foreldrene dine. Miljø er alt rundt deg mens du vokser opp, som familie, venner og mat. Det er to ulike ting.',
      'Øyefarge og blodtype kan du ikke øve deg til å endre. Noen egenskaper er bestemt av genene, uansett hvor hardt du prøver.'],
  },
  rolesAsk: [
    ['tiril', 'Ein siste ting: Eg er barnebarn, elev, syklist, storesøster og verkstadhjelp. Kva for roller har du?'],
  ],
  roles: {
    by: 'du', text: 'Hvilke roller har du? Velg minst tre.',
    options: ['Elev', 'Venn', 'Søsken', 'Barnebarn', 'Lagkamerat', 'Nabo', 'Hjelper hjemme', 'Medlem i et kor eller korps'],
  },
  rolesReply: [
    ['tiril', 'Alle har mange roller samtidig. Og dei endrar seg gjennom livet, sjølv om du er den same.'],
  ],
  shaped: {
    by: 'du', text: 'Hva er én ting som har formet deg, men som du ikke valgte selv?',
    options: ['Familien jeg ble født inn i', 'Stedet jeg vokste opp', 'Språket vi snakker hjemme', 'Noe jeg har opplevd', 'Kroppen jeg har', 'Vennene jeg fikk'],
  },
  shapedReply: [
    ['tiril', 'Det er sant for meg òg. Eg valde ikkje å bli fødd inn i ei smedslekt. Men eg kan velje kva eg gjer med det.'],
  ],
  clip: ['tiril', 'Folk seier eg har hendene til Ivar. Kanskje er det arv, kanskje er det verkstaden. Truleg begge delar.', 'Arv og miljø i smia'],
  choiceText: 'Ved portrettveggen til smedslekta sorterte du egenskaper i arv, miljø og begge, og så at de fleste formes av begge.',
  obj: {
    step_tiril: 'Gå til sykkelverkstedet. Tiril vil vise deg noe.',
  },
};
