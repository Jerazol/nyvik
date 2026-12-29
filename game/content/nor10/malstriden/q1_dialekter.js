// Norsk 10. trinn, akt 3, Q1 – Dialektjakten. Skuleavisa lager et temanummer om målformsaken i Nyvik
// (oppdiktet). Først skal redaksjonen lage et dialektkart: Eleven hører seks personer i byen og plasserer
// dem i de fire hovedgruppene. Til slutt svarer eleven saklig på en stygg kommentar om dialekter.
// DIALEKTREPLIKKENE står i objekter med lang: 'dialekt' (språksjekken hopper over dem). Hver replikk skal
// leses av en som kan dialekten (faktalista: n10n-3-03 til -08). Ingen karikatur: én replikk per person.
export default {
  intro: [
    ['forteller', 'Det er oktober, to år etter 8. klasse. Utenfor skoledøra står tre fra redaksjonen i Skuleavisa og diskuterer, men på den hyggelige måten.'],
    ['sander', 'Har du hørt det? Kommunestyret skal bestemme om Nyvik skal være nynorskkommune, bokmålskommune eller nøytral. Det blir folkemøte om noen uker.'],
    ['sander', 'Og Skuleavisa skal ha temanummer om det. Kaja sitter allerede og skriver et innlegg for nynorsk.'],
    ['even', 'Jeg skriver bokmål, men da jeg flyttet hit fra Trøndelag, lo folk av hvordan jeg snakket. Språk er mer enn skrivemåten.'],
    ['ande', 'Derfor vil jeg tegne et dialektkart til forsiden. Hvem i Nyvik snakker hvordan?'],
  ],
  meet: [
    ['sander', 'Første oppdrag: Gå rundt i byen og hør på folk. Det er mange tilreisende her nå, og Even snakker trøndersk.'],
    ['sander', 'Hør etter hvordan de sier «jeg», «ikke» og «vi». Det avslører mye.'],
    ['ande', 'Kom til meg ved fontenen når du har hørt alle seks, så lager vi kartet.'],
  ],
  // pre: en vanlig replikk (familiens målform), dialekt: én replikk på dialekt, post: en vanlig replikk
  speakers: {
    kare: {
      pre: [['forteller', 'En eldre mann med gul oljehyre står og ordner garn på kaia.']],
      dialekt: { lang: 'dialekt', who: 'kare', area: 'nordnorsk', text: 'Æ har fiska her sia æ va tolv år, og æ e ikkje lei ennu.' },
      post: [['kare', 'Eg kom hit frå Lofoten for førti år sidan. Men dialekten tok eg med meg.']],
    },
    even: {
      pre: [['even', 'Vil du høre hvordan jeg snakker hjemme? Greit. Men ikke le.']],
      dialekt: { lang: 'dialekt', who: 'even', area: 'trøndersk', text: 'Æ hadd itj trudd at æ sku sakn Trondheim, men det gjør æ.' },
      post: [['even', 'I klassen prøvde jeg å snakke som alle andre det første året. Nå gidder jeg ikke det lenger.']],
    },
    hilde: {
      pre: [['forteller', 'Ved bussen står sjåføren og ser på klokka.']],
      dialekt: { lang: 'dialekt', who: 'hilde', area: 'vestnorsk', text: 'Eg har kjørt denne ruten i ti år, og hver gang eg kommer hit, e klokken litt for mye.' },
      post: [['hilde', 'Jeg er fra Bergen, hvis du lurte. Det hører de fleste med en gang.']],
    },
    leif: {
      pre: [['forteller', 'En mann med solhatt og kamera står ved brønnen.']],
      dialekt: { lang: 'dialekt', who: 'leif', area: 'vestnorsk', text: 'Me ska bare kjøbe oss en is før me kjøre videre. Gadene her e så fine!' },
      post: [['leif', 'Vi er på ferie fra Mandal. Det er langt hjemmefra, men folk forstår oss.']],
    },
    tore: {
      pre: [['forteller', 'En mann med sekk og turstøvler kikker på et kart.']],
      dialekt: { lang: 'dialekt', who: 'tore', area: 'østnorsk', text: 'Je har itte vøri her før. Er det langt å gå tel butikken, da?' },
      post: [['tore', 'Jeg kommer fra Elverum. Det er første gang jeg ser havet på nært hold.']],
    },
    mina: {
      pre: [['forteller', 'På kafeen tørker en ung dame av bordene.']],
      dialekt: { lang: 'dialekt', who: 'mina', area: 'østnorsk', text: 'Jeg har ikke jobba her så lenge, men jeg har lært meg hvor sola går ned!' },
      post: [['mina', 'Jeg er vikar her, fra Oslo. Hjemme sier folk at jeg snakker «helt vanlig». Det syns jeg er rart.']],
    },
  },
  heardAll: ['forteller', 'Du har hørt alle seks. Ánde venter ved fontenen.'],
  andeWaiting: ['ande', 'Hør på alle seks først, så lager vi kartet sammen.'],
  sanderWaiting: ['sander', 'Ánde er ved fontenen. Han vil ha kartet ferdig før lunsj.'],
  ande: [
    ['ande', 'Bra! Norske dialekter deles ofte i fire store grupper: østnorsk, vestnorsk, trøndersk og nordnorsk.'],
    ['ande', 'Grensene er ikke skarpe, og innenfor hver gruppe er det store forskjeller. Men det er en god start.'],
  ],
  kart: {
    prompt: 'Plasser de seks personene på kartet. Trykk på en person, så på området der dialekten hører hjemme.',
    featurePrompt: 'Hvilke to trekk hørte du hos hver person? Velg to for hver.',
    regions: [
      { id: 'nord', label: 'Nordnorsk', color: '#bcd8a8' },
      { id: 'trond', label: 'Trøndersk', color: '#f0d890' },
      { id: 'vest', label: 'Vestnorsk', color: '#a8c8e8' },
      { id: 'ost', label: 'Østnorsk', color: '#f0b8a8' },
    ],
    speakers: [
      { id: 'kare', name: 'Kåre', quote: 'Æ har fiska her sia æ va tolv år, og æ e ikkje lei ennu.', region: 'nord', hint: 'Kåre kommer fra Lofoten. Hvor ligger det?',
        features: [['«æ» for «jeg»', true], ['«e» for «er»', true], ['«itj» for «ikke»', false], ['«me» for «vi»', false]] },
      { id: 'even', name: 'Even', quote: 'Æ hadd itj trudd at æ sku sakn Trondheim, men det gjør æ.', region: 'trond', hint: 'Hør på «itj». Even savner Trondheim.',
        features: [['«itj» for «ikke»', true], ['«æ» for «jeg»', true], ['«eg» for «jeg»', false], ['b, d, g for p, t, k', false]] },
      { id: 'hilde', name: 'Hilde', quote: 'Eg har kjørt denne ruten i ti år, og hver gang eg kommer hit, e klokken litt for mye.', region: 'vest', hint: 'Hilde sier «eg». Hun kommer fra Bergen.',
        features: [['«eg» for «jeg»', true], ['to kjønn: «ruten», «klokken»', true], ['«itte» for «ikke»', false], ['«æ» for «jeg»', false]] },
      { id: 'leif', name: 'Leif', quote: 'Me ska bare kjøbe oss en is før me kjøre videre. Gadene her e så fine!', region: 'vest', hint: 'Mandal ligger på Sørlandet, men dialekten regnes ofte til den vestnorske gruppen.',
        features: [['b, d, g for p, t, k: «kjøbe», «gadene»', true], ['«me» for «vi»', true], ['«itj» for «ikke»', false], ['«je» for «jeg»', false]] },
      { id: 'tore', name: 'Tore', quote: 'Je har itte vøri her før. Er det langt å gå tel butikken, da?', region: 'ost', hint: 'Tore kommer fra Elverum, i innlandet øst i landet.',
        features: [['«je» for «jeg»', true], ['«itte» for «ikke»', true], ['«eg» for «jeg»', false], ['«me» for «vi»', false]] },
      { id: 'mina', name: 'Mina', quote: 'Jeg har ikke jobba her så lenge, men jeg har lært meg hvor sola går ned!', region: 'ost', hint: 'Mina kommer fra Oslo.',
        features: [['«jeg» og «ikke» som i bokmål', true], ['a-endinger: «jobba», «sola»', true], ['«æ» for «jeg»', false], ['«me» for «vi»', false]] },
    ],
    wrong: 'Ikke helt. Hør på hvordan personen sier «jeg» og «ikke».',
    done: 'Kartet er ferdig! Legg merke til at to personer fra samme gruppe likevel snakker ganske ulikt.',
  },
  q_trond: {
    by: 'ande', q: 'Hvilket trekk hører du ofte i trøndersk?',
    options: ['«Itj» for «ikke», og endinger som faller bort (apokope)', '«Me» for «vi»', 'B, d, g i stedet for p, t, k', '«Je» for «jeg»'],
    correct: 0,
    explain: 'Mange trøndere sier «itj», og mange ord mister den siste vokalen: «hadd» for «hadde», «sku» for «skulle». Det kalles apokope.',
    why: [null,
      '«Me» for «vi» hørte du hos Leif fra Mandal. Det er typisk for deler av Sør- og Vestlandet, ikke Trøndelag.',
      'Myke konsonanter som i «kjøbe» og «gadene» er typisk for sørlandsk og bergensk, ikke trøndersk.',
      '«Je» for «jeg» hørte du hos Tore fra Elverum. Det er et østnorsk trekk.'],
  },
  kommentar: [
    ['ande', 'Jeg la ut et bilde av kartet på Skuleavisa sin side. Se hva noen skrev under.'],
    ['anon', 'Noen dialekter er bare stygge. Folk burde lære seg å snakke ordentlig.'],
    ['even', 'Sånt har jeg hørt før. Det er ikke hyggelig.'],
  ],
  q_holdning: {
    by: 'ande', q: 'Hvor kommer holdninger til dialekter oftest fra?',
    options: ['Fra hva vi er vant til å høre, og fra fordommer om folk og steder', 'Fra at noen dialekter har feil grammatikk', 'Fra at bokmål er riktigere enn talemål', 'Fra at dialekter er yngre enn skriftspråket'],
    correct: 0,
    explain: 'Språkforskere sier at alle dialekter har sin egen faste grammatikk. Når vi syns en dialekt er «stygg», handler det mest om vaner og fordommer, ikke om språket.',
    why: [null,
      'Alle dialekter har sin egen faste grammatikk. At en dialekt bøyer ord annerledes enn skriftspråket, er ikke feil.',
      'Bokmål er et skriftspråk, ikke en fasit for hvordan folk skal snakke. Talemål og skriftspråk er to forskjellige ting.',
      'Det er omvendt: Dialektene er mye eldre enn både bokmål og nynorsk. Og alder sier uansett ingenting om hva som er pent.'],
  },
  svar: {
    prompt: 'Skriv et kort og saklig svar på kommentaren. Vis at du er uenig, gi minst én grunn – og vær høflig.',
    brief: 'Tips: Start med det du mener. Bruk «fordi» eller «for eksempel». Ikke angrip personen, svar på påstanden.',
    words: [30, 160], sentences: [3], connectives: { need: 1 },
    concepts: { need: 1, list: [{ label: 'dialekt', stems: ['dialekt'] }] },
    ticks: ['Jeg svarte på påstanden, ikke på personen', 'Jeg ga en grunn', 'Jeg var høflig'],
    peers: [
      { by: 'even', name: 'Even', stars: { connectives: 'Du forklarer hvorfor. Det er det som gjør et svar sterkt.', concepts: 'Du bruker ordet dialekt. Ryddig.' },
        wish: { connectives: 'Prøv å bruke «fordi», så blir grunnen tydelig.', sentences: 'Skriv en setning eller to til.' },
        wishDefault: 'Kanskje du kan gi et eksempel fra Nyvik?', starDefault: 'Takk. Jeg skulle ønske noen skrev sånn til meg da jeg var ny.' },
    ],
    model: 'Jeg er uenig i at noen dialekter er stygge. Alle dialekter har sin egen grammatikk, og ingen av dem er mer riktige enn andre. Når vi syns en dialekt er rar, er det fordi vi ikke er vant til den. For eksempel lo noen av Even da han kom hit, men nå syns mange at trøndersken hans er fin. Derfor tror jeg det er bedre å være nysgjerrig enn å dømme.',
  },
  outro: [
    ['ande', 'Det svaret legger vi ut. Kartet og svaret ditt kommer i temanummeret.'],
    ['even', 'Takk. Det betyr faktisk mye.'],
    ['sander', 'Neste: Oldemora di skal visst ha mye å fortelle om skolen på femtitallet. Hun sitter ved lovsteinen.'],
  ],
  choiceText: 'Du laget et dialektkart over seks personer i Nyvik og svarte saklig på en kommentar som kalte noen dialekter stygge.',
  obj: {
    start: 'Snakk med redaksjonen utenfor skoledøra.',
    meet: 'Snakk med Sander utenfor skoledøra.',
    jakt: 'Hør hvordan seks personer i byen snakker (%n av 6).',
    ande: 'Lag dialektkartet med Ánde ved fontenen.',
  },
};
