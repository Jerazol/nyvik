// Oppdrag 4 – Rettssaken mot Sokrates. Gjennom lovsteinen til Athen i år 399 fvt: anklagene, juryen som
// stemmer, og Kriton som tilbyr flukt i fengselet. Døden blir fortalt, ikke vist. Så en filosofisk samtale
// på skolebiblioteket og den første episoden av Undringspodden. Replikkene er skrevet for spillet, men
// bygger på Platons «Forsvarstalen» og «Kriton» (se docs/fakta/krle8_undring.json).
export default {
  call: [
    ['forteller', 'Noen dager senere. Hedda har bedt klassen lese om hvordan det gikk med Sokrates.'],
    ['forteller', 'Det står bare noen linjer i boka. Du vil vite mer. Lovsteinen står der den alltid har stått.'],
  ],
  atStone: [
    ['forteller', 'Du legger hånda på spørsmålet «HVA ER GODT?». Steinen blir varm.'],
  ],
  portal: ['Athen', 'år 399 før vår tidsregning'],
  arrive: [
    ['forteller', 'Det samme torget – men noen år senere. Stemningen er en annen. Folk strømmer mot domstolen sørvest på torget.'],
    ['forteller', 'Sokrates er rundt 70 år nå. Han er anklaget, og i dag skal han dømmes.'],
  ],
  court: [
    ['forteller', 'Rundt 500 vanlige borgere sitter som jury. Det er ingen dommer som i dag – juryen avgjør alt med flertall.'],
    ['forteller', 'Anklagerne leser opp: Sokrates ærer ikke byens guder, han innfører nye guder, og han ødelegger de unge.'],
    ['forteller', 'En vannklokke drypper ved talerstolen. Hver taler har like lang tid.'],
    ['sokrates', 'Athenere, jeg har aldri tatt betalt for å undervise. Jeg har bare spurt. Hvis spørsmålene mine har gjort noen ukomfortable, er det fordi de trodde de visste noe de ikke visste.'],
    ['sokrates', 'Et liv uten undersøkelse er ikke verdt å leve for et menneske. Det kan jeg ikke slutte med, selv om dere ber meg.'],
    ['forteller', 'Så stemmer juryen. Hver jurymann legger en stemmestein i én av to urner. Du får hjelpe til å telle et utvalg.'],
  ],
  tally: {
    title: 'Opptellingen: 15 av stemmesteinene',
    candidates: ['Skyldig', 'Ikke skyldig'],
    ballots: [
      ['Steinen lå i urna for SKYLDIG', 0], ['Steinen lå i urna for IKKE SKYLDIG', 1], ['Steinen lå i urna for SKYLDIG', 0],
      ['Steinen lå i urna for SKYLDIG', 0], ['Steinen lå i urna for IKKE SKYLDIG', 1], ['Steinen lå i urna for IKKE SKYLDIG', 1],
      ['Steinen lå i urna for SKYLDIG', 0], ['Steinen lå i urna for SKYLDIG', 0], ['Steinen lå i urna for IKKE SKYLDIG', 1],
      ['Steinen lå i urna for SKYLDIG', 0], ['Steinen lå i urna for IKKE SKYLDIG', 1], ['Steinen lå i urna for SKYLDIG', 0],
      ['Steinen lå i urna for IKKE SKYLDIG', 1], ['Steinen lå i urna for SKYLDIG', 0], ['Steinen lå i urna for IKKE SKYLDIG', 1],
    ],
  },
  result: [
    ['forteller', 'I hele juryen ble det omtrent 280 mot 220. Sokrates er dømt – med et ganske lite flertall.'],
    ['forteller', 'Så skal straffen bestemmes. Anklagerne vil ha døden. Sokrates foreslår først at byen heller skal gi ham gratis mat, fordi han har gjort den en tjeneste. Juryen blir sint.'],
    ['forteller', 'Til slutt blir han dømt til døden. Han skal drikke et beger med gift fra planten skarntyde.'],
  ],
  q_anklage: {
    by: 'forteller', q: 'Hva ble Sokrates anklaget for?',
    options: [
      'For ikke å ære byens guder og for å ødelegge de unge',
      'For å ha stjålet penger fra byen',
      'For å ha drept en annen filosof',
      'For å ha nektet å betale skatt',
    ],
    correct: 0,
    explain: 'Anklagene handlet om religion og om påvirkningen hans på unge folk. Mange mener at det egentlig handlet om at spørsmålene hans gjorde mektige folk ukomfortable.',
  },
  toPrison: [
    ['forteller', 'Det går en måned før dommen skal fullbyrdes. Sokrates sitter i fengselet like ved torget. En tidlig morgen kommer vennen hans, Kriton.'],
  ],
  prison: [
    ['kriton', 'Sokrates, våkn opp! Vaktene er betalt. Vennene dine har samlet penger. Vi kan få deg ut i natt, og du kan leve trygt i en annen by.'],
    ['kriton', 'Tenk på sønnene dine. Tenk på oss – folk vil si at vennene dine var for gjerrige til å redde deg.'],
    ['sokrates', 'Kjære Kriton. Vi har alltid sagt at det viktigste ikke er å leve, men å leve godt. Og at man aldri skal gjøre urett – heller ikke når man selv har blitt behandlet urettferdig.'],
    ['sokrates', 'Jeg har levd hele livet under lovene i Athen. Jeg kunne ha flyttet når som helst. Hvis jeg nå rømmer, bryter jeg avtalen jeg har levd etter, og alt jeg har lært bort, blir tomt prat.'],
    ['kriton', 'Jeg har ingenting å svare på det, Sokrates.'],
    ['sokrates', 'Så la oss gjøre som vi har bestemt.'],
  ],
  q_flykte: {
    by: 'forteller', q: 'Hvorfor ville ikke Sokrates flykte?',
    options: [
      'Han mente det var galt å gjøre urett, også mot lovene han hadde levd under – selv om dommen var urettferdig',
      'Han var for gammel til å gå langt',
      'Han trodde at juryen ville ombestemme seg',
      'Han visste ikke at han kunne rømme',
    ],
    correct: 0,
    explain: 'Sokrates fulgte argumentene sine helt til slutt. Han mente at å svare urett med urett aldri er riktig.',
  },
  view: {
    by: 'forteller', text: 'Var det riktig av Sokrates å bli? Hva mener du?',
    options: ['Ja, det var riktig av ham å bli', 'Nei, han burde ha flyktet', 'Jeg er usikker'],
  },
  viewReply: [
    [['sokrates', 'Du mener jeg gjør rett. Men tenk over hvorfor – ikke bare fordi jeg sier det.']],
    [['sokrates', 'Du mener jeg tar feil. Godt! Gi meg grunnen din, så har vi en samtale.']],
    [['sokrates', 'Usikker er et ærlig sted å stå. Det er der all tenkning begynner.']],
  ],
  reason: {
    by: 'forteller', prompt: 'Skriv én grunn for det du mener.', min: 20, key: 'sokrates_valg',
  },
  death: [
    ['forteller', 'Platon forteller at Sokrates tok farvel med familien om ettermiddagen. Vennene var hos ham.'],
    ['forteller', 'Han drakk giftbegeret rolig. Vennene gråt; han ba dem være stille og tålmodige. Kort tid etter var han død.'],
    ['forteller', 'Sokrates skrev aldri en eneste bok. Men spørsmålene hans lever videre – gjennom Platon, gjennom filosofien og kanskje gjennom deg.'],
  ],
  portalBack: ['Nyvik', 'i dag'],
  home: [
    ['forteller', 'Du står ved lovsteinen. Det er stille. På telefonen er det en melding fra Hedda: «Samtalesirkel i skolebiblioteket nå. Så tar vi opp episode 1!»'],
  ],
  enterFade: 'Du går inn på skolebiblioteket.',
  board: ['Var det riktig av Sokrates å bli?', 'Filosofisk samtale · alle skal få snakke'],
  ring: [
    ['hedda', 'Velkommen i sirkelen. Reglene er enkle: Én snakker om gangen, vi lytter, og vi prøver argumenter – ikke personer.'],
    ['hedda', 'Spørsmålet i dag: Var det riktig av Sokrates å bli og ta imot straffen?'],
    ['sander', 'Jeg synes han var dum. Dommen var urettferdig. Man trenger ikke følge en urettferdig dom.'],
    ['kaja', 'Men om alle berre følgjer dei lovene dei likar, kva skjer då med lova?'],
    ['petter', 'Kanskje begge deler stemmer? Han kunne ha flyktet og fortsatt å spørre et annet sted.'],
    ['hedda', 'Tre ulike svar, og alle har en grunn. Hvem har skiftet mening litt mens vi snakket?'],
    ['sander', 'Litt, kanskje. Kajas spørsmål var vanskelig å svare på.'],
    ['hedda', 'Da har vi filosofert. Jeg skal ikke fortelle dere hvem som har rett. Nå skal du lage episoden.'],
  ],
  episode: {
    by: 'hedda',
    prompt: 'Skriv teksten til episode 1 av Undringspodden: Hva er filosofi, og hva lærte du av Sokrates? Bruk minst tre begreper fra Begrepsboka.',
    min: 120, key: 'episode1', need: 3,
    concepts: [
      { label: 'filosofi', stems: ['filosof'] },
      { label: 'undring', stems: ['undr'] },
      { label: 'sokratisk metode', stems: ['sokratisk', 'sokrates’ metode', "sokrates' metode"] },
      { label: 'maieutikk', stems: ['maieutikk', 'jordmor'] },
      { label: 'argument', stems: ['argument'] },
      { label: 'motargument', stems: ['motargument', 'moteksempel'] },
      { label: 'definisjon', stems: ['definisjon', 'definer'] },
      { label: 'kritisk tenkning', stems: ['kritisk'] },
    ],
    hint: 'Godt i gang! Kan du få med noe om {missing}?',
    praise: 'Du brukte {n} begreper. Den episoden vil folk høre på.',
    thanks: 'Takk. Teksten er lagret, og læreren din får lese den.',
  },
  episodeTitle: 'Episode 1: Hvorfor spør vi?',
  outro: [
    ['hedda', 'Lampen er på. Vi er på lufta!'],
    ['forteller', 'Du leser teksten din inn i mikrofonen. Liv er med på slutten med det siste spørsmålet sitt: «Hvorfor finnes det noe i det hele tatt?»'],
    ['hedda', 'Det er en fin slutt. Spørsmålet får stå åpent. Neste episode: Hvem er jeg?'],
  ],
  choiceText: 'Du så rettssaken mot Sokrates og hørte begge sider da Kriton ville at han skulle flykte. I samtalesirkelen lyttet du til ulike syn, og du laget episode 1 av Undringspodden.',
  viewText: ['Du mente det var riktig av Sokrates å bli.', 'Du mente Sokrates burde ha flyktet.', 'Du var usikker på om Sokrates gjorde rett.'],
  obj: {
    step_stein: 'Gå til lovsteinen i sentrum.',
    step_stein_inne: 'Gå ut av skolebiblioteket og til lovsteinen i sentrum.',
    step_domstol: 'Gå til domstolen sørvest på torget.',
    step_fengsel: 'Gå til fengselet like ved.',
    step_skole: 'Gå til skolebiblioteket (døra på skolen).',
    step_ring: 'Sett deg i samtalesirkelen.',
    step_ute: 'Gå inn i skolebiblioteket igjen (døra på skolen).',
  },
};
