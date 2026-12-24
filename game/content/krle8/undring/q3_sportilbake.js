// Oppdrag 3 – Spør tilbake. Tre klassekamerater kommer med bastante påstander. Finn moteksempelet, og
// hjelp dem å lage en bedre versjon. Så sorterer du svar i argument, personangrep og hersketeknikk, og
// skriver når du selv har skiftet mening.
const N = { du: 'Du', sander: 'Sander', kaja: 'Kaja', petter: 'Petter' };
export default {
  call: [
    ['forteller', 'Tilbake i Nyvik. Hedda har gitt klassen en oppgave til podkasten: «Finn en påstand noen tror på, og spør tilbake – slik Sokrates gjorde.»'],
    ['forteller', 'Det tar ikke lang tid å finne påstander. Sander sitter utenfor kafeen.'],
  ],
  sander1: [
    ['sander', 'Hei! Jeg har en påstand til podkasten: Det er alltid galt å lyve. Alltid. Ferdig snakka.'],
  ],
  sander: {
    by: 'sander', title: 'Sanders påstand', names: N,
    prompt: 'Finn et moteksempel – et tilfelle der påstanden ikke holder.',
    claim: { by: 'sander', text: 'Det er alltid galt å lyve.' },
    moves: [
      { kind: 'spor', by: 'du', q: 'Hvilket spørsmål prøver påstanden best?',
        options: [
          'Hvis en venn gjemmer seg for noen som vil skade ham, og de spør deg hvor han er – er det galt å lyve da?',
          'Har du noen gang løyet selv, Sander?',
          'Hva er klokka?',
        ],
        correct: 0,
        wrong: ['', 'Om Sander har løyet, sier ingenting om påstanden er riktig. Det er et spørsmål om personen.', 'Det spørsmålet har ingenting med påstanden å gjøre.'],
        lines: [['sander', 'Åh. Da ville jeg nok løyet. Ellers ville vennen min blitt skadet.']] },
      { kind: 'spor', by: 'du', q: 'Hvilken versjon er bedre?',
        options: [
          'Det er nesten alltid galt å lyve, men det kan være riktig hvis løgnen beskytter noen mot skade.',
          'Det er aldri galt å lyve.',
          'Det er greit å lyve hvis du ikke blir tatt.',
        ],
        correct: 0,
        wrong: ['', 'Nå har du hoppet til det motsatte. Ett moteksempel betyr ikke at påstanden er helt feil.', 'Da handler det om å slippe straff, ikke om hva som er riktig.'],
        lines: [['sander', 'Den er bedre. Den tar med moteksempelet uten å kaste hele påstanden.']],
        revised: ['sander', 'Det er nesten alltid galt å lyve, men det kan være riktig hvis løgnen beskytter noen mot skade.'] },
    ],
    done: 'Ett godt moteksempel gjorde påstanden mer presis.',
  },
  kaja1: [
    ['kaja', 'Eg har òg ein påstand: Rettferdig er at alle får likt. Same sum, same mengd, same alt.'],
  ],
  kaja: {
    by: 'kaja', title: 'Kajas påstand', names: N,
    prompt: 'Finn moteksempelet, og hjelp Kaja med en bedre versjon.',
    claim: { by: 'kaja', text: 'Rettferdig er at alle får likt.' },
    moves: [
      { kind: 'spor', by: 'du', q: 'Hvilket spørsmål prøver påstanden best?',
        options: [
          'En elev i klassen bruker rullestol. Er det rettferdig om alle får nøyaktig like mye hjelp til å komme seg opp trappa?',
          'Synes du ikke selv at du får for mye lommepenger?',
          'Hvem bestemte at du skulle si noe om dette?',
        ],
        correct: 0,
        wrong: ['', 'Det handler om Kaja, ikke om påstanden hennes.', 'Det er en hersketeknikk: å så tvil om at hun har lov til å mene noe.'],
        lines: [['kaja', 'Nei … Ho treng ein heis eller ei rampe. Dei andre treng det ikkje. Likt er ikkje alltid rettferdig.']] },
      { kind: 'spor', by: 'du', q: 'Hvilken versjon er bedre?',
        options: [
          'Rettferdig er at alle får det de trenger for å ha like muligheter.',
          'Rettferdig er at den som roper høyest, får mest.',
          'Rettferdighet finnes ikke.',
        ],
        correct: 0,
        wrong: ['', 'Det er makt, ikke rettferdighet.', 'Det er ikke en bedre definisjon – det er å gi opp å definere.'],
        lines: [['kaja', 'Den likar eg. Men då må nokon avgjere kva kvar enkelt treng. Det blir eit nytt spørsmål.']],
        revised: ['kaja', 'Rettferdig er at alle får det dei treng for å ha like moglegheiter.'], aporia: true },
    ],
    done: 'Kaja fant det neste spørsmålet på egen hånd. Det er sokratisk metode.',
  },
  petter1: [
    ['petter', 'Min påstand er enkel: Alt på nettet er bare meninger. Det finnes ingen fakta der.'],
  ],
  petter: {
    by: 'petter', title: 'Petters påstand', names: N,
    prompt: 'Finn moteksempelet, og hjelp Petter med en bedre versjon.',
    claim: { by: 'petter', text: 'Alt på nettet er bare meninger.' },
    moves: [
      { kind: 'spor', by: 'du', q: 'Hvilket spørsmål prøver påstanden best?',
        options: [
          'Når bussen går, står det på nettsida til busselskapet. Er det også bare en mening?',
          'Du sitter jo på nettet hele dagen selv, så hvorfor skulle vi tro på deg?',
          'Hvorfor er du så sur i dag?',
        ],
        correct: 0,
        wrong: ['', 'Det er et personangrep: Det sier noe om Petter, ikke om påstanden.', 'Det handler om humøret hans, ikke om argumentet.'],
        lines: [['petter', 'Nei, det er et faktum. Bussen går faktisk da. Det kan sjekkes.']] },
      { kind: 'spor', by: 'du', q: 'Hvilken versjon er bedre?',
        options: [
          'Mye på nettet er meninger, men noe er fakta som kan sjekkes – og vi må lære å skille dem.',
          'Alt på nettet er fakta.',
          'Ingenting kan sjekkes, så det er det samme hva man tror.',
        ],
        correct: 0,
        wrong: ['', 'Nå har du hoppet til det motsatte.', 'Da gir vi opp å tenke kritisk. Noe kan faktisk sjekkes.'],
        lines: [['petter', 'Ok, ok. Den holder bedre. Jeg skal si den på podkasten.']],
        revised: ['petter', 'Mye på nettet er meninger, men noe er fakta som kan sjekkes.'] },
    ],
    done: 'Petters påstand er bedre nå – og han sa det selv.',
  },
  enterFade: 'Du går inn på skolebiblioteket.',
  exitFade: 'Podkastverkstedet er over for i dag.',
  hedda: [
    ['hedda', 'Tre påstander og tre bedre versjoner! Det er god sokratisk metode.'],
    ['hedda', 'Men da Kaja la fram påstanden sin, svarte noen i klassen helt andre ting. Ikke alt som blir sagt i en diskusjon, er argumenter.'],
  ],
  sort: {
    by: 'hedda',
    prompt: 'Svar fra klassen på Kajas påstand. Hva er argument, hva er personangrep, og hva er hersketeknikk?',
    categories: ['Argument', 'Personangrep', 'Hersketeknikk'],
    items: [
      ['«Noen trenger mer hjelp enn andre, så likt er ikke alltid rettferdig.»', 0],
      ['«Hvis alle får likt, kan det være lettere å se at ingen blir forskjellsbehandlet.»', 0],
      ['«Kaja sier bare det fordi hun vil ha mer selv.»', 1],
      ['«Du er for ung til å skjønne rettferdighet.»', 1],
      ['Noen himler med øynene og ler mens Kaja snakker.', 2],
      ['Noen begynner å snakke om noe annet med en gang Kaja tar ordet.', 2],
    ],
    hint: 'Et argument sier noe om saken. Et personangrep sier noe om personen. En hersketeknikk prøver å få noen til å tie, uten argumenter.',
    explain: 'Bare argumentene sier noe om påstanden er riktig. Personangrep og hersketeknikker gjør samtalen dårligere – og den som bruker dem, har ikke vunnet noe.',
  },
  q_angrep: {
    by: 'hedda', q: 'Hva er forskjellen på å angripe et argument og å angripe en person?',
    options: [
      'Et motargument prøver om påstanden holder; et personangrep sier noe om den som snakker, ikke om saken',
      'Det er ingen forskjell, begge deler er uhøflig',
      'Et personangrep er sterkere, fordi det får folk til å slutte å snakke',
      'Man angriper argumentet bare når man er enig',
    ],
    correct: 0,
    explain: 'Om Kaja vil ha mer selv eller ikke, avgjør ikke om påstanden hennes er riktig. Det må vi finne ut ved å prøve argumentene.',
  },
  skriv: {
    by: 'hedda',
    prompt: 'Til podkasten: Når skiftet du sist mening om noe? Hva fikk deg til å tenke annerledes? (1–2 setninger)',
    min: 25,
    key: 'skiftet_mening',
    thanks: 'Takk. Å kunne skifte mening når man hører et godt argument, er en styrke – ikke et nederlag.',
  },
  clips: {
    sander: ['Sander', 'Det er nesten alltid galt å lyve, men det kan være riktig hvis løgnen beskytter noen mot skade.', 'Spør tilbake: om å lyve'],
    kaja: ['Kaja', 'Rettferdig er at alle får det dei treng for å ha like moglegheiter.', 'Spør tilbake: om rettferd'],
    petter: ['Petter', 'Mye på nettet er meninger, men noe er fakta som kan sjekkes.', 'Spør tilbake: om nettet'],
  },
  choiceText: 'Du fant moteksempler til tre bastante påstander og hjalp Sander, Kaja og Petter å lage bedre versjoner. Du skilte argumenter fra personangrep og hersketeknikker.',
  obj: {
    step_sander: 'Snakk med Sander utenfor kafeen.',
    step_kaja: 'Snakk med Kaja ved fontena.',
    step_petter: 'Snakk med Petter ved fotballbanen.',
    step_skole: 'Gå til skolebiblioteket og fortell Hedda hva du fant ut.',
    step_hedda: 'Snakk med Hedda ved skranken.',
    step_ute: 'Gå inn i skolebiblioteket igjen (døra på skolen).',
  },
};
