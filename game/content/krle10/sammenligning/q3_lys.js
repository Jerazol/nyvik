// Oppdrag 3 – Lys i mørket. Lysfesten på Brønntorget en søndagskveld i advent: fire boder, der vertene selv
// forteller hva lyset betyr for dem (Deepavali-lamper hos familien Sivakumar, hanukkia hos familien Stern,
// adventsstjerne og luciatog fra Nyvik kyrkje, Karins solvervbål). Så adventsgudstjenesten i Nyvik kyrkje:
// eleven sitter og lytter – valgene er bare se på, spør eller vent. Til slutt er Sander og Torunn uenige om
// jula er kristen eller norsk, og eleven sorterer likheter og ulikheter mellom to lysfester.
export default {
  call: [
    ['forteller', 'Søndag kveld i advent. Det er bekmørkt allerede, men Brønntorget lyser: fire boder står rundt fontenen.'],
    ['forteller', 'Gå rundt og hør hva lyset betyr for dem som står i bodene.'],
  ],
  stalls: {
    deepavali: {
      label: 'Deepavali-lampene hos familien Sivakumar', host: 'abi',
      lines: [
        ['abi', 'Hei! Vi feiret Deepavali i oktober, men pappa syntes lampene passet her også.'],
        ['kumaran', 'Hjemme tenner vi oljelamper i hele huset. For oss betyr det at lyset vinner over mørket, og det gode over det onde.'],
        ['abi', 'Paati forteller om Krishna og om Rama som kom hjem. Jeg tenker mest på at hele familien er samlet, og på søtsakene!'],
        ['kumaran', 'Andre hinduer forteller andre historier om Deepavali. Det er helt i orden.'],
      ],
      terms: ['deepavali'],
    },
    hanukka: {
      label: 'Hanukkiaen hos familien Stern', host: 'noa',
      lines: [
        ['noa', 'Dette er en hanukkia. Åtte lys, ett for hver kveld, og så tjeneren i midten som tenner de andre.'],
        ['rakel', 'For meg handler Hanukka om å holde fast på hvem vi er, også når det er vanskelig. Et lite lys som varer.'],
        ['noa', 'Vi setter den i vinduet, så den lyser ut mot gata. Lyset skal synes.'],
        ['rakel', 'Smak en sufganiya, en smultring stekt i olje. Oljen er en del av fortellingen.'],
      ],
      terms: ['hanukka'],
    },
    kyrkje: {
      label: 'Adventsstjerna og luciatoget fra Nyvik kyrkje', host: 'torunn',
      lines: [
        ['torunn', 'Adventsstjerna minner meg om stjerna som viste veg til Betlehem. For meg peikar ho mot jula, mot Jesus.'],
        ['tiril', 'Og eg skal vere lucia seinare i kveld! Den kvite kjolen ligg i bilen, og lysa i krona er på batteri. Det er tryggare.'],
        ['torunn', 'Luciatoget er ein tradisjon frå Sverige. Nokon går for trua si skuld, andre fordi det er fint. Begge delar er velkomne.'],
        ['tiril', 'Eg går mest fordi det er fint. Farmor seier at det er heilt greitt.'],
      ],
      terms: ['advent', 'lucia'],
    },
    solverv: {
      label: 'Solvervbålet til Karin', host: 'karin',
      lines: [
        ['karin', 'Om nokre dagar er det vintersolkverv, den lengste natta i året. Etterpå blir dagane lengre att.'],
        ['karin', 'Eg trur ikkje på nokon gud, men eg treng òg lys og fellesskap i mørketida. Difor tenner vi eit bål.'],
        ['kaja', 'Mamma held ein liten tale om håp. Det er ikkje ein bøn. Berre ord vi seier til kvarandre.'],
        ['karin', 'Folk har markert solkverv i tusenvis av år, med og utan religion. Det likar eg.'],
      ],
      terms: ['vintersolverv', 'livssynshumanisme'],
    },
  },
  stallsDone: [
    ['forteller', 'Kirkeklokkene ringer. Klokka seks er det adventsgudstjeneste i Nyvik kyrkje. Torunn vinker til deg fra porten.'],
  ],
  church: {
    label: 'Gå inn i Nyvik kyrkje (adventsgudstjeneste)',
    enterFade: 'Du går inn i kyrkja og setter deg på en benk bakerst, ved siden av Tiril. Du er her for å se og lytte.',
    torunn: [['torunn', 'Du kan sitje heilt i ro. Ingen ventar at du skal gjere noko. Berre sjå og lytt.']],
    observe: {
      by: 'forteller', text: 'Orgelet spiller. Marit Aune står ved alteret, der to av fire lys i adventsstaken er tent.',
      look: [
        ['forteller', 'Folk reiser seg og synger en salme om å vente på lyset. Noen synger høyt, noen leser bare teksten på arket.'],
        ['forteller', 'Alteret er dekket med et fiolett klede. Fiolett er fargen for advent i kirken: ventetid og forberedelse.'],
        ['forteller', 'Du blir sittende. Ingen ser rart på deg.'],
      ],
      ask: [
        ['tiril', '(hviskar) Lys nummer to i dag, fordi det er andre søndag i advent. Neste søndag tenner dei tre.'],
        ['tiril', '(hviskar) Farmor seier at dei ventar på at Jesus skal kome. Eg tenkjer mest på at det snart er jul.'],
      ],
      wait: [
        ['marit', 'Advent betyr «komme». For oss kristne er det ei tid for å vente og førebu seg på at Jesus kjem.'],
        ['marit', 'Mange her i kveld trur, nokre tvilar, og nokre er her for songen og fellesskapet. Alle er velkomne.'],
        ['forteller', 'Gudstjenesten slutter med en sang. Du går ut i kulda med de andre.'],
      ],
    },
  },
  debate: {
    label: 'Hør på Sander og Torunn',
    lines: [
      ['sander', 'Jula er vel norsk mer enn kristen? Ribbe, nisser og gaver. Det har ikke så mye med Jesus å gjøre.'],
      ['torunn', 'For meg er jula først og fremst at Jesus vart fødd. Utan det hadde det ikkje vore jul i det heile.'],
      ['sander', 'Men halvparten av klassen går aldri i kirken, og alle feirer jul!'],
      ['torunn', 'Det er sant. Og det gler meg at så mange vil feire. Men namnet og songane kjem frå kyrkja.'],
      ['tiril', 'Kanskje begge har rett? For nokon er jula tru, for andre kultur. For farmor er ho begge delar.'],
    ],
  },
  venn: {
    by: 'forteller',
    prompt: 'Sammenlign to lysfester. Trykk på et kort, og så på riktig sted: i den ene sirkelen, i den andre, eller i midten hvis det passer for begge.',
    done: 'Bra! Lysfestene ligner på overflaten, men betyr ulike ting for dem som feirer.',
    left: 'Deepavali',
    leftCards: [
      { id: 'd1', text: 'Oljelamper og kolam', at: 'left', why: 'Oljelamper (diya eller vilakku) og kolam ved døra hører til Deepavali.' },
      { id: 'd2', text: 'Rama og Krishna', at: 'left', why: 'Fortellingene om Rama og Krishna hører til Deepavali for mange hinduer.' },
    ],
    shared: [
      { id: 'b1', text: 'Lys i mørket', at: 'begge', why: 'Begge festene bruker lys, og lyset betyr noe mer enn bare lys.' },
      { id: 'b2', text: 'Familien samles', at: 'begge', why: 'For mange er begge festene en tid for familien.' },
    ],
    right: {
      kristendom: { label: 'Advent og jul', cards: [
        { id: 'r1', text: 'Venter på at Jesus blir født', at: 'right', why: 'For kristne er advent ventetid før jula, da Jesus ble født.' },
        { id: 'r2', text: 'Fire lys i adventsstaken', at: 'right', why: 'Ett lys for hver søndag i advent.' },
      ] },
      jodedom: { label: 'Hanukka', cards: [
        { id: 'r1', text: 'Tempelet ble innviet igjen', at: 'right', why: 'Hanukka minner om da tempelet i Jerusalem ble innviet på nytt.' },
        { id: 'r2', text: 'Åtte kvelder, ni armer', at: 'right', why: 'Hanukkiaen har åtte lys og en tjener.' },
      ] },
      humanisme: { label: 'Solverv hos Karin', cards: [
        { id: 'r1', text: 'Ingen gud – håp og fellesskap', at: 'right', why: 'Karin markerer solverv uten tro på noen gud.' },
        { id: 'r2', text: 'Den lengste natta', at: 'right', why: 'Vintersolverv er dagen da natta er lengst.' },
      ] },
      samisk: { label: 'Mørketida hos Ánde', cards: [
        { id: 'r1', text: 'Sola kommer tilbake', at: 'right', why: 'Ánde forteller at familien hans gleder seg når sola kommer tilbake etter mørketida.' },
        { id: 'r2', text: 'Familiens egne fortellinger', at: 'right', why: 'Ánde kan bare fortelle om familien sin, ikke om alle samer.' },
      ] },
    },
  },
  andeVenn: [['ande', 'Hos besteforeldrene mine er det mørketid i flere uker. Når sola kommer tilbake, er det fest. Jeg vet ikke om det er religion eller bare glede.']],
  q_felles: {
    by: 'forteller', q: 'Hva har lysfestene felles?',
    options: ['Lyset brukes som tegn på håp i en mørk tid, men fortellingene bak er ulike', 'De handler om den samme guden', 'De er alle kristne fester', 'De feires på nøyaktig samme dag'],
    correct: 0,
    explain: 'Lyset er felles. Det betyr håp for mange – men fortellingene og troen bak er forskjellige.',
    why: [null,
      'Hanukka minner om tempelet i Jerusalem, advent om ventetiden før jul, og Deepavali om fortellinger fra hinduismen. Fortellingene og gudsbildene er ulike.',
      'Bare advent er kristen. Hanukka er jødisk, og Deepavali er en hinduistisk fest.',
      'Datoene er ulike. Hanukka og Deepavali følger kalendere som bygger på månen, så de flytter seg fra år til år i vår kalender.'],
  },
  jula: {
    by: 'forteller', key: 'jula', min: 40, need: 2,
    prompt: 'Er jula i Norge mest tro eller kultur? Gi to syn, for eksempel Torunns og Sanders, og si hva du selv tenker.',
    concepts: [
      { label: 'tro', stems: ['tro', 'jesus', 'kristen', 'kirke', 'religi', 'gud'] },
      { label: 'kultur', stems: ['kultur', 'tradisjon', 'familie', 'mat', 'ribbe', 'gave', 'norsk'] },
      { label: 'to syn', stems: ['noen', 'andre', 'mens', 'derimot', 'begge', 'torunn', 'sander'] },
    ],
    hint: 'Godt! Får du med {missing}? Prøv å vise at folk kan mene ulikt.',
    praise: 'Bra! Du viste flere syn, ikke bare ditt eget.',
    thanks: 'Takk! Det er et spørsmål det ikke finnes ett riktig svar på.',
  },
  outro: [
    ['tiril', 'No skal eg gå i luciatoget rundt fontena. Kom og sjå!'],
    ['forteller', 'Luciatoget går rundt Brønntorget. Lysene speiler seg i vannet i fontenen.'],
  ],
  clip: ['torunn', 'For meg er jula at Jesus vart fødd. Men det gler meg at så mange vil feire.', 'Torunn om jula'],
  choiceText: 'Adventsgudstjenesten: {obs}. Jula – tro eller kultur: se elevteksten.',
  obj: {
    step_torget: 'Gå til lysfesten på Brønntorget.',
    step_boder: 'Besøk bodene på lysfesten ({n} av 4).',
    step_kyrkje: 'Gå til Nyvik kyrkje. Adventsgudstjenesten begynner.',
    step_gudsteneste: 'Sitt i kirken og lytt.',
    step_debatt: 'Gå ut av kirken. Sander og Torunn diskuterer ved porten.',
  },
};
