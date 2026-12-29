// Oppdrag 4 – Presentasjonen. Eleven bygger fire lysbilder (ui/krle/sammenlign_slides.js): en likhet, en
// ulikhet, et sitat innenfra og en kilde, og minst tre faglige begreper for hver tradisjon. Så legger eleven
// fram på skolebiblioteket, to i klassen stiller ett spørsmål hver, og lærersammendraget viser lysbildene.
// Til slutt: klassens lysfestkveld, den siste podkastepisoden i år, og et hint om våren (buddhismen).
const HINDU = [
  { id: 'h_brahman', label: 'Brahman', trad: 'hindu' }, { id: 'h_atman', label: 'Atman', trad: 'hindu' },
  { id: 'h_karma', label: 'Karma', trad: 'hindu' }, { id: 'h_samsara', label: 'Samsara', trad: 'hindu' },
  { id: 'h_dharma', label: 'Dharma', trad: 'hindu' }, { id: 'h_deepavali', label: 'Deepavali', trad: 'hindu' },
  { id: 'h_avatar', label: 'Avatar', trad: 'hindu' }, { id: 'h_vedaene', label: 'Vedaene', trad: 'hindu' },
];
const deck = (sim, diff, quote, src) => [
  { id: 'likhet', title: 'En likhet', options: sim },
  { id: 'ulikhet', title: 'En ulikhet', options: diff },
  { id: 'sitat', title: 'Et sitat innenfra', options: quote },
  { id: 'kilde', title: 'Kilder', options: src },
];
const SRC_BAD = [
  { text: 'Kilde: Jeg har hørt det et sted.', ok: false, why: 'Da kan ingen sjekke det. Hvem sa det, og hvor?' },
  { text: 'Kilde: Alle vet jo dette.', ok: false, why: '«Alle vet» er ikke en kilde. Skriv hvem du har snakket med, og hva du har lest.' },
];

export default {
  call: [['hedda', 'Siste dag før juleferien! Kom til skolebiblioteket og lag presentasjonen din. Klassen er spent.']],
  enterFade: 'Skolebiblioteket er pyntet med lysslynger. På veggen henger en lerretsskjerm, og stolene står i ring.',
  board: ['Hva ligner – og hva er ulikt?', 'Presentasjoner i dag'],
  hedda: [
    ['hedda', 'Fire lysbilder: en likhet, en ulikhet, et sitat innenfra og kildene dine. Og minst tre faglige begreper for hver tradisjon.'],
    ['hedda', 'Husk: rettferdig mot begge, og si hvor du har det fra.'],
  ],
  slides: {
    by: 'hedda', need: 3, prompt: 'Velg det beste utkastet.',
    done: 'Presentasjonen er klar!',
    partners: {
      kristendom: {
        trad: 'Kristendom',
        deck: deck(
          [{ text: 'Både hinduer og kristne bruker lys i høytidene: oljelamper til Deepavali og adventslys før jul.', ok: true },
           { text: 'Hinduisme og kristendom er egentlig samme religion.', ok: false, why: 'Det er ikke rettferdig mot noen av dem. Finn en konkret likhet.' },
           { text: 'Begge religionene er ganske like, tror jeg.', ok: false, why: 'Hva er likt? En likhet må være konkret.' }],
          [{ text: 'Kristne kommer bare fra Norge, hinduer fra India.', ok: false, why: 'Det stemmer ikke. Begge finnes over hele verden.' },
           { text: 'Mange hinduer tror at atman blir født på nytt (samsara). Kristne tror at mennesket har ett liv, og at Gud gir nytt liv etter døden.', ok: true },
           { text: 'Hinduene tror på feil ting om døden.', ok: false, why: 'Det er en dom, ikke en sammenligning.' }],
          [{ text: '«Kristne hater andre religioner.» – noen på nettet', ok: false, why: 'Det er ikke et sitat innenfra, og det er en fordom.' },
           { text: '«⟨For meg er advent ei ventetid: vi ventar på at Jesus skal fødast.⟩» – Torunn', ok: true },
           { text: '«Alle kristne går i kirken hver søndag.» – meg', ok: false, why: 'Det er en gjetning – og Torunn sa at det ikke stemmer.' }],
          [{ text: 'Kilder: intervju med Torunn og sokneprest Marit Aune, intervju med Abi og familien hennes, Begrepsboka.', ok: true }, ...SRC_BAD]),
        concepts: [
          { id: 'k_treenighet', label: 'Treenigheten', trad: 'partner' }, { id: 'k_inkarnasjon', label: 'Inkarnasjon', trad: 'partner' },
          { id: 'k_bibelen', label: 'Bibelen', trad: 'partner' }, { id: 'k_advent', label: 'Advent', trad: 'partner' },
          { id: 'k_kirkeaaret', label: 'Kirkeåret', trad: 'partner' }, { id: 'k_daap', label: 'Dåp', trad: 'partner' },
          { id: 'k_x', label: 'Moksha', trad: 'hindu', show: 'partner', hint: 'Moksha er et hinduistisk begrep: å bli fri fra samsara.' },
        ],
      },
      jodedom: {
        trad: 'Jødedom',
        deck: deck(
          [{ text: 'Begge tradisjonene har lysfester i den mørke tida: Deepavali og Hanukka.', ok: true },
           { text: 'Jødedom og hinduisme tror på de samme gudene.', ok: false, why: 'Det stemmer ikke. Jødedommen tror på én Gud.' },
           { text: 'Jøder og hinduer er like fordi de er minoriteter.', ok: false, why: 'Det sier noe om Norge, ikke om religionene. Finn en likhet i troen eller høytidene.' }],
          [{ text: 'Jødedommen har én Gud og en pakt med det jødiske folket. Mange hinduer ser mange guder som sider ved Brahman.', ok: true },
           { text: 'Jødedommen har bare forbud.', ok: false, why: 'Rakel fortalte noe annet. Det er en fordom.' },
           { text: 'Hinduene har flere høytider, så de er gladere.', ok: false, why: 'Det er en gjetning, ikke en ulikhet du kan dokumentere.' }],
          [{ text: '«Hanukka er jødisk jul.» – Wikipedia, tror jeg', ok: false, why: 'Noa sa at det ikke stemmer – og «tror jeg» er ingen kilde.' },
           { text: '«Hanukka handler om å holde fast på hvem vi er, også når det er vanskelig.» – Rakel Stern', ok: true },
           { text: '«Alle jøder er religiøse.» – meg', ok: false, why: 'Det er en gjetning. Rakel sa at jøder er svært forskjellige.' }],
          [{ text: 'Kilder: intervju med Rakel og Noa Stern, intervju med Abi og familien hennes, Begrepsboka.', ok: true }, ...SRC_BAD]),
        concepts: [
          { id: 'k_pakt', label: 'Pakt', trad: 'partner' }, { id: 'k_torah', label: 'Torah', trad: 'partner' },
          { id: 'k_tanakh', label: 'Tanakh', trad: 'partner' }, { id: 'k_shabbat', label: 'Shabbat', trad: 'partner' },
          { id: 'k_hanukka', label: 'Hanukka', trad: 'partner' }, { id: 'k_mitzva', label: 'Bar/bat mitzva', trad: 'partner' },
          { id: 'k_x', label: 'Puja', trad: 'hindu', show: 'partner', hint: 'Puja er hinduistisk: å vise ære og kjærlighet til en gud, ofte foran en murti.' },
        ],
      },
      humanisme: {
        trad: 'Livssynshumanisme',
        deck: deck(
          [{ text: 'Både hinduer og livssynshumanister markerer livet med seremonier, for eksempel ved navnegiving og bryllup.', ok: true },
           { text: 'Livssynshumanister er egentlig også hinduer.', ok: false, why: 'Det stemmer ikke, og det er ikke rettferdig mot noen av dem.' },
           { text: 'Begge er like fordi ingen av dem er kristne.', ok: false, why: 'Det sier hva de ikke er. Finn noe de faktisk har felles.' }],
          [{ text: 'Mange hinduer tror på guder og at atman blir født på nytt. Livssynshumanister tror ikke på noen gud, og mener at livet slutter når vi dør.', ok: true },
           { text: 'Humanister har ingen verdier, hinduer har mange.', ok: false, why: 'Karin fortalte om menneskeverd og ansvar. Det er en fordom.' },
           { text: 'Humanister er smartere fordi de bruker fornuft.', ok: false, why: 'Det er en dom, ikke en sammenligning.' }],
          [{ text: '«Humanister tror ikke på noe.» – en lærebok', ok: false, why: 'Det er ikke innenfra, og Karin sa at det ikke stemmer.' },
           { text: '«⟨Eg trur ikkje på nokon gud, men eg treng òg lys og fellesskap i mørketida.⟩» – Karin', ok: true },
           { text: '«Humanister feirer ikke jul.» – meg', ok: false, why: 'Det er en gjetning. Karin feirer jul som familiefest.' }],
          [{ text: 'Kilder: intervju med Karin, intervju med Abi og familien hennes, Begrepsboka.', ok: true }, ...SRC_BAD]),
        concepts: [
          { id: 'k_livssyn', label: 'Livssyn', trad: 'partner' }, { id: 'k_menneskeverd', label: 'Menneskeverd', trad: 'partner' },
          { id: 'k_fornuft', label: 'Fornuft', trad: 'partner' }, { id: 'k_hef', label: 'Human-Etisk Forbund', trad: 'partner' },
          { id: 'k_navnefest', label: 'Navnefest', trad: 'partner' }, { id: 'k_solverv', label: 'Vintersolverv', trad: 'partner' },
          { id: 'k_x', label: 'Dharma', trad: 'hindu', show: 'partner', hint: 'Dharma er et hinduistisk begrep: plikten og den rette måten å leve på.' },
        ],
      },
      samisk: {
        trad: 'Samisk religion',
        deck: deck(
          [{ text: 'I både hinduismen og den gamle samiske religionen har naturen og bestemte steder vært hellige for mange.', ok: true },
           { text: 'Samer og hinduer tror det samme om alt.', ok: false, why: 'Det stemmer ikke. Finn en konkret likhet.' },
           { text: 'Begge er gamle religioner som nesten er borte.', ok: false, why: 'Hinduismen har over en milliard tilhengere. Det stemmer ikke.' }],
          [{ text: 'Hinduismen har hellige skrifter som Vedaene. Den gamle samiske religionen ble gitt videre muntlig, gjennom fortellinger og joik.', ok: true },
           { text: 'Samene hadde ingen religion før kristendommen.', ok: false, why: 'Det er et utenfraperspektiv fra misjonærene, og det stemmer ikke.' },
           { text: 'Hinduismen er mer avansert.', ok: false, why: 'Det er en dom, ikke en sammenligning.' }],
          [{ text: '«Samene tilber trommer.» – en gammel lærebok', ok: false, why: 'Det er utenfra, og det er urettferdig.' },
           { text: '«Mennesket er en del av naturen, ikke over den.» – Ánde, om det farmoren hans sier', ok: true },
           { text: '«Alle samer joiker.» – meg', ok: false, why: 'Det er en gjetning. Ánde snakket bare for familien sin.' }],
          [{ text: 'Kilder: intervju med Ánde, utstillingen «Sápmi i dag» (akt 1), intervju med Abi og familien hennes, Begrepsboka.', ok: true }, ...SRC_BAD]),
        concepts: [
          { id: 'k_besjelet', label: 'Besjelet natur', trad: 'partner' }, { id: 'k_muntlig', label: 'Muntlig tradisjon', trad: 'partner' },
          { id: 'k_joik', label: 'Joik', trad: 'partner' }, { id: 'k_hellig', label: 'Hellige steder', trad: 'partner' },
          { id: 'k_urfolk', label: 'Urfolk', trad: 'partner' }, { id: 'k_laest', label: 'Læstadianisme', trad: 'partner' },
          { id: 'k_x', label: 'Samsara', trad: 'hindu', show: 'partner', hint: 'Samsara er et hinduistisk begrep: kretsløpet av fødsel, død og gjenfødsel.' },
        ],
      },
    },
    hindu: HINDU,
    hinduDistractor: { kristendom: 'Bibelen', jodedom: 'Torah', humanisme: 'Human-Etisk Forbund', samisk: 'Joik' },
  },
  present: [
    ['forteller', 'Du kobler til skjermen. Klassen setter seg i ring, og Hedda demper lyset.'],
    ['hedda', 'Værsågod! Etterpå får to av dere stille ett spørsmål hver.'],
    ['forteller', 'Du viser de fire lysbildene ett etter ett.'],
  ],
  q_kaja: {
    by: 'kaja', q: 'Kvifor sa du «mange hinduar» og ikkje berre «hinduar»?',
    options: ['Fordi hinduer tror ulikt – «alle hinduer» blir for stort', 'Fordi svaret var ukjent for meg', 'Fordi det høres finere ut', 'Fordi de fleste hinduer bor i Norge'],
    correct: 0,
    explain: 'Det finnes stort mangfold innenfor hver tradisjon. «Mange» er mer presist enn «alle».',
    why: [null,
      'Det handlar ikkje om at du ikkje visste. Du hadde intervjua og lese, men visste at ikkje alle hinduar trur og gjer det same.',
      'Det handlar ikkje om korleis det høyrest ut. «Mange» er meir presist, fordi hinduar trur og praktiserer ulikt.',
      'Dei fleste hinduar bur i India og Nepal. I Noreg er dei ein liten minoritet.'],
  },
  q_sander: {
    by: 'sander', q: 'Hvordan vet du at det du sier, stemmer?',
    options: ['Jeg har intervjuet innsidere og sjekket Begrepsboka. Kildene står på lysbildet', 'Jeg har gjettet godt', 'Læreren sa det', 'Det står på nettet'],
    correct: 0,
    explain: 'En kilde gjør det mulig for andre å sjekke det du sier.',
    why: [null,
      'En gjetning kan være feil, og ingen kan sjekke den. Presentasjonen bør bygge på noe andre kan etterprøve.',
      'Også det en lærer sier, bør ha en kilde. Og «læreren sa det» kan ikke klassen sjekke.',
      'Nesten alt står et eller annet sted på nettet, også det som er feil. Du må si hvilken side og vurdere om den er til å stole på.'],
  },
  applause: [
    ['hedda', 'Tusen takk! Det var rettferdig mot begge, og vi vet hvor du har det fra.'],
  ],
  episode: {
    by: 'hedda', key: 'episode', min: 40, need: 2,
    prompt: 'Siste episode av Undringspodden i år: «Lys i mørket». Si noen setninger om hva du lærte av å sammenligne – en likhet, en ulikhet, og hva du lærte om å spørre.',
    concepts: [
      { label: 'likhet', stems: ['lik', 'felles', 'begge', 'samme'] },
      { label: 'ulikhet', stems: ['ulik', 'forskjell', 'annerledes', 'mens'] },
      { label: 'innenfraperspektiv', stems: ['innenfra', 'spør', 'intervju', 'for dem', 'betyr'] },
    ],
    hint: 'Fint! Kan du få med {missing}?',
    praise: 'Takk! Det var en flott avslutning på sesongen.',
    thanks: 'Takk! Det tar vi med.',
  },
  episodeTitle: 'Lys i mørket',
  evening: {
    fade: 'Den kvelden har klassen sin egen lysfest i skolegården. Alle har tatt med et lys hjemmefra.',
    lines: [
      ['abi', 'Jeg tok med en lampe fra paati. Hun sa at den er eldre enn meg.'],
      ['noa', 'Jeg tok med et vanlig telys. Hanukka er over i år, men lyset er jo det samme.'],
      ['tiril', 'Eg har eit adventslys. Farmor sa eg skulle ta det med.'],
      ['kaja', 'Og eg har ein fakkel frå solkvervbålet. Mamma fekk lov å låne meg han.'],
      ['sander', 'Jeg har lommelykta på mobilen. Teller det?'],
      ['hedda', 'Det teller, Sander.'],
    ],
  },
  teaser: [
    ['ande', 'Hedda? Hvem var egentlig Buddha? Var han en gud?'],
    ['hedda', 'Det er et godt spørsmål, Ánde. Det tar vi i vår.'],
    ['forteller', 'På Brønntorget lyser lovsteinen svakt i mørket. Noen har skrevet med kritt på den: «Vår: Buddhismen – kommer.»'],
  ],
  choiceText: 'Presentasjon: {slides} Begreper – {concepts}.',
  obj: {
    step_skole: 'Gå til skolebiblioteket. Hedda venter med skjermen.',
    step_lysbilder: 'Lag lysbildene med Hedda.',
    step_legg_fram: 'Legg fram i stolringen.',
    step_episode: 'Lag den siste episoden ved mikrofonen.',
  },
};
