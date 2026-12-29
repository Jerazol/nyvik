// Oppdrag 2 – Torget i Athen. Podkastverkstedet på skolebiblioteket, tidslinja, og så gjennom lovsteinen
// til Athen rundt år 400 fvt. Sokrates spør deg «Hva er mot?», du ser offeret ved alteret, og du hjelper
// Sokrates i samtalen med Lysis om vennskap. Sokrates' replikker er skrevet for spillet, men bygger på
// det Platon forteller (se docs/fakta/krle8_undring.json).
const SOK = { du: 'Du', sokrates: 'Sokrates', lysis: 'Lysis' };
export default {
  call: [
    ['forteller', 'Neste dag. Hedda Brekke, skolebibliotekaren, har sendt en melding til klassen: «Podkastverksted i skolebiblioteket i dag. Ta med spørsmålene deres!»'],
  ],
  enterFade: 'Du går inn på skolebiblioteket.',
  board: ['Hva er filosofi?', 'Undringspodden · episode 1'],
  hedda1: [
    ['hedda', 'Velkommen til Undringspodden! Dere skal intervjue folk i Nyvik om de store spørsmålene. Det dere tar opp, havner i «Opptak» på telefonen.'],
    ['hedda', 'Én regel først: Jeg skal ikke fortelle deg hva som er sant. Jeg skal hjelpe deg å spørre godt.'],
    ['du', 'Jeg har en liste med spørsmål fra en femåring. «Hvorfor finnes det noe i det hele tatt?»'],
    ['hedda', 'Da er du i godt selskap. Folk har stilt det spørsmålet i flere tusen år. En av de første som gjorde spørsmål til en hel måte å leve på, het Sokrates.'],
    ['hedda', 'Men når levde han? La oss legge noen ting på en tidslinje.'],
  ],
  tidslinje: {
    by: 'hedda',
    prompt: 'Klikk hendelsene i riktig rekkefølge – den eldste først.',
    from: -3000, to: 2100, step: 1000,
    cards: [
      { year: -2560, short: 'pyramide', text: 'Den store pyramiden i Egypt bygges' },
      { year: -400, short: 'Sokrates', text: 'Sokrates diskuterer på torget i Athen' },
      { year: 1, short: 'vår tidsregning', text: 'Vår tidsregning begynner – regnet fra det man trodde var Jesu fødsel', when: 'år 1' },
      { year: 1000, short: 'kristendom', text: 'Kristendommen kommer til Norge' },
      { year: 2026, short: 'du', text: 'Du lager podkast på skolebiblioteket', when: 'I dag' },
    ],
    wrong: 'Ikke helt. Hva skjedde først av de som er igjen?',
    done: 'Sokrates levde for nesten 2500 år siden – lenge før kristendommen kom til Norge.',
  },
  hedda2: [
    ['hedda', 'Sokrates skrev aldri ned noe selv. Vi kjenner ham fra det elevene hans skrev, særlig Platon.'],
    ['hedda', 'Lovsteinen i sentrum har spørsmål hugget inn på baksida, har du sett det? «Hvem er jeg?» «Hva er godt?» Kanskje du skal ta en titt.'],
  ],
  atStone: [
    ['forteller', 'På baksida av lovsteinen står ikke lover, men spørsmål: «HVEM ER JEG?» «HVA ER GODT?» «HVA VET JEG?»'],
    ['forteller', 'Du legger hånda på steinen. Den er varm, som om sola har skint på den i tusenvis av år.'],
  ],
  portal: ['Athen', 'rundt år 400 før vår tidsregning'],
  arrive: [
    ['forteller', 'Sol. Tørr luft. Lukt av oliven og røyk. Du står på torget i Athen – agoraen. Folk handler, krangler og diskuterer.'],
    ['forteller', 'Under søylene i den lange søylehallen står en lav, tykk mann med skjegg og bare føtter. Rundt ham står en klynge unge folk.'],
  ],
  meet: [
    ['sokrates', 'En fremmed! Og en ung en. Velkommen. Jeg er Sokrates. Jeg vet ikke stort, men jeg liker å spørre.'],
    ['sokrates', 'Du ser ut som en som er modig. Si meg: Hva er mot?'],
  ],
  // part A: Socrates questions the pupil's own definition (three moves)
  mot: {
    by: 'sokrates', title: 'Hva er mot?', names: SOK,
    prompt: 'Sokrates prøver definisjonen din. Svar ærlig – det finnes ikke ett riktig svar.',
    claim: { by: 'du', text: 'Mot er å aldri være redd.' },
    moves: [
      { kind: 'svar', by: 'du', who: 'sokrates', q: 'En brannmann er livredd, men går likevel inn i det brennende huset for å redde et barn. Er han modig?',
        options: ['Ja, han er modig', 'Nei, han er jo redd'], correct: 0, wrong: 'Tenk deg om: Hvem er modigst – den som ikke kjenner frykt, eller den som gjør det riktige selv om han er redd?',
        lines: [['sokrates', 'Så den som er redd, kan være modig. Da holder ikke definisjonen din. Prøv igjen.']],
        revised: ['du', 'Mot er å gjøre noe selv om man er redd.'] },
      { kind: 'svar', by: 'du', who: 'sokrates', q: 'En mann er redd, men hopper fra en høy klippe i havet bare for å vise seg for vennene sine. Han slår seg stygt. Var det mot?',
        options: ['Nei, det var mer dumdristig', 'Ja, han var jo redd og gjorde det likevel'],
        lines: [['sokrates', 'Mange vil si at det var dumdristig, ikke modig. Det er altså ikke nok å gjøre noe skummelt. Det må være verdt det.']],
        revised: ['du', 'Mot er å gjøre noe riktig og viktig selv om man er redd.'] },
      { kind: 'svar', by: 'du', who: 'sokrates', q: 'Fint! Men hvordan vet du hva som er riktig og viktig? Må den modige også være klok?',
        options: ['Kanskje … Jeg vet ikke helt', 'Ja, mot krever at man vet hva som er riktig'],
        lines: [['sokrates', 'Ser du? Vi begynte med mot, og nå står vi og lurer på hva klokskap er. Jeg vet ikke svaret jeg heller.'], ['sokrates', 'Men nå vet vi begge at vi ikke vet. Det er mer enn de fleste på dette torget.']],
        aporia: true },
    ],
    done: 'Definisjonen ble bedre for hvert spørsmål – men ikke ferdig. Det kalles å «vite at man ikke vet».',
  },
  q_spor: {
    by: 'forteller', q: 'Hvorfor spurte Sokrates i stedet for å gi deg svaret?',
    options: [
      'For at du selv skulle finne svakhetene i tanken din og tenke bedre',
      'Fordi han ville gjøre deg flau foran de andre',
      'Fordi han ikke likte å snakke om seg selv',
      'Fordi det var forbudt å gi svar i Athen',
    ],
    correct: 0,
    explain: 'Sokrates mente at innsikt man finner selv, sitter bedre enn svar man får. Spørsmålene hans prøver tanken – ikke personen.',
    why: [null,
      'Sokrates kunne nok irritere folk, men han angrep ikke personen. Spørsmålene hans prøvde tanken din, slik at du kunne gjøre den bedre.',
      'Det handlet ikke om ham selv. Han spurte for at du skulle tenke gjennom definisjonen din, ikke for å slippe å snakke.',
      'Det fantes ingen slik regel. Folk diskuterte og ga hverandre svar på torget hele tiden.'],
  },
  afterMot: [
    ['sokrates', 'Gå og se deg om på torget. Lysis venter på meg ved søylene – vi skal snakke om vennskap. Kom gjerne og lytt.'],
  ],
  // the altar: Athenian religion, looked at from outside (se på / spør / vent)
  altar: {
    by: 'melitta',
    text: 'Ved alteret legger en kvinne en honningkake og noen fiken på steinen. Hun mumler noe lavt. Hva vil du gjøre?',
    look: [['forteller', 'Alteret er viet til de tolv gudene. Folk kommer hit med små gaver: mat, olje, blomster. Det er en vanlig del av livet i byen.']],
    ask: [
      ['du', 'Unnskyld, hva gjør du?'],
      ['melitta', 'Jeg takker gudene for at datteren min ble frisk. For meg er det like naturlig som å si takk til en nabo.'],
      ['melitta', 'Alle i Athen skal ære byens guder. Men den gamle Sokrates der borte – han sier at han hører en indre stemme. Ikke alle liker det.'],
    ],
    wait: [['forteller', 'Du venter litt på avstand til hun er ferdig. Så går du videre mot søylehallen.']],
  },
  // part B: Socrates and Lysis on friendship – watch two moves, then pick the next question yourself
  venn: {
    by: 'sokrates', title: 'Hva er en venn?', names: SOK,
    prompt: 'Se hvordan Sokrates spør. Så er det din tur.',
    claim: { by: 'lysis', text: 'En venn er en som er lik meg.' },
    moves: [
      { kind: 'se', lines: [['sokrates', 'Er en tyv lik en annen tyv?'], ['lysis', 'Ja … ganske lik.'], ['sokrates', 'Og er tyver gode venner? Eller stjeler de fra hverandre?'], ['lysis', 'De stjeler nok fra hverandre. Kanskje ikke likhet, da.']],
        revised: ['lysis', 'En venn er en som er god mot meg.'] },
      { kind: 'se', lines: [['sokrates', 'Er moren din god mot deg?'], ['lysis', 'Ja, veldig.'], ['sokrates', 'Er hun da vennen din, på samme måte som gutten du leker med?'], ['lysis', 'Nei … det er noe annet.']],
        revised: ['lysis', 'En venn er en på min alder som er god mot meg.'] },
      { kind: 'spor', by: 'du', q: 'Din tur. Hvilket spørsmål prøver Lysis’ nye definisjon best?',
        options: [
          'Kan en venn være god mot deg bare fordi han vil ha noe tilbake?',
          'Hvor mange venner har du, Lysis?',
          'Er du sikker? Du er jo bare et barn.',
        ],
        correct: 0,
        wrong: ['', 'Det spørsmålet får et tall som svar, men det prøver ikke definisjonen.', 'Det er et angrep på Lysis, ikke på tanken hans. Sokrates prøver tanken.'],
        lines: [['lysis', 'Hm. Ja, han kan smile og gi meg ting fordi han vil låne hesten til faren min. Da er han ikke en ekte venn.'], ['sokrates', 'Godt spurt! Så hva er en ekte venn, Lysis?'], ['lysis', 'Jeg vet ikke. Men jeg tror det har noe med å ville den andre vel.']],
        revised: ['lysis', 'En venn er en som vil meg vel for min egen skyld.'], aporia: true },
    ],
    done: 'Lysis fant en bedre definisjon selv. Sokrates ga ham ikke svaret – han hjalp ham fram til det.',
  },
  maieutikk: [
    ['sokrates', 'Moren min var jordmor. Hun hjalp kvinner å føde barn. Jeg gjør det samme med tanker: Jeg hjelper folk å føde sine egne.'],
    ['sokrates', 'Folk sier at jeg er den klokeste i Athen. Hvis det er sant, er det bare fordi jeg vet at jeg ingenting vet.'],
  ],
  q_vet: {
    by: 'forteller', q: 'Hva mente Sokrates med at han visste at han ingenting visste?',
    options: [
      'At han var klar over hvor lite han egentlig visste – og derfor fortsatte å spørre',
      'At han ikke kunne lese og skrive',
      'At han ikke hadde gått på skole',
      'At ingen kan vite noe som helst, så det er ingen vits å tenke',
    ],
    correct: 0,
    explain: 'Den som tror han vet alt, slutter å lete. Sokrates mente at det å innse at man ikke vet, er starten på visdom.',
    why: [null,
      'Det handler ikke om lesing og skriving. Sokrates mente at han ikke hadde sikker kunnskap om store spørsmål som hva mot og rettferdighet er.',
      'Det handler ikke om skolegang. Mange med lang utdanning tror de vet mer enn de gjør – det var det Sokrates ville avsløre.',
      'Sokrates ga ikke opp å tenke. Han fortsatte å spørre hele livet, nettopp fordi han ville komme nærmere svaret.'],
  },
  toHoros: [
    ['sokrates', 'Gå trygt, fremmede. Og fortsett å spørre – også når folk blir irriterte.'],
    ['forteller', 'Ved den sørlige kanten av torget står en hvit grensestein med innskrift. Den lyser svakt, som lovsteinen.'],
  ],
  portalBack: ['Nyvik', 'i dag'],
  home: [
    ['forteller', 'Du står ved lovsteinen igjen. Bussen kjører forbi. Ingen har merket at du var borte.'],
    ['forteller', 'På telefonen har Hedda lagt inn opptaket fra verkstedet. Under det skriver du ett ord: «Maieutikk.»'],
  ],
  clip: ['Sokrates', 'Jeg hjelper folk å føde sine egne tanker.', 'Fra Athen: om maieutikk'],
  choiceText: 'I Athen prøvde Sokrates definisjonen din av mot, og du hjalp ham å spørre Lysis om hva en venn er. Du lærte maieutikk – jordmorkunsten.',
  obj: {
    step_skole: 'Gå til skolebiblioteket (døra på skolen).',
    step_hedda: 'Snakk med Hedda ved skranken.',
    step_stein: 'Gå til lovsteinen i sentrum og se på baksida.',
    step_stein_inne: 'Gå ut av skolebiblioteket og til lovsteinen i sentrum.',
    step_sokrates: 'Snakk med Sokrates i søylehallen.',
    step_altar: 'Se deg om på torget: gå til alteret.',
    step_lysis: 'Gå tilbake til Sokrates og Lysis ved søylene.',
    step_horos: 'Gå hjem gjennom grensesteinen sør på torget.',
    step_ute: 'Gå inn i skolebiblioteket igjen (døra på skolen).',
  },
};
