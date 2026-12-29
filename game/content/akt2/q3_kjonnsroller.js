// Oppdrag 3: Tuva vil bli smed (kjønnsroller)
// I «rounds» er «du» spillerens svar (bokmål) og «ivar» Ivars reaksjon (nynorsk).
export default {
  title: 'Tuva vil bli smed',
  tuva1: [
    ['tuva', 'Har du ein augneblink? Eg treng hjelp.'],
    ['tuva', 'Far seier at smia er for gutar. Men eg har sett på han i heile mitt liv. Eg kan alle slaga!'],
    ['jon', 'Og eg vil lage mat, ikkje smi. Men far seier at gryta er for jenter.'],
    ['tuva', 'Vi må vise far kva vi kan. Hjelp oss!'],
  ],
  forgeIntro: ['tuva', 'Hald jarnet stødig med tonga, så slår eg. Trykk når hammaren er over det glødande feltet!'],
  forgeDone: ['tuva', 'Såg du det? Ein perfekt spikar! Far kan ikkje seie at eg ikkje kan smi.'],
  jonNeedFish: ['jon', 'Suppa mi manglar berre éin ting: fersk fisk. Maja på brygga har sikkert noko.'],
  majaFish: ['maja', 'Fisk til Jon? Sjølvsagt. Han lagar den beste suppa i bygda – sjølv om nokon synest det er rart at ein gut står ved gryta.'],
  jonSoup: [
    ['jon', 'Takk! Smak no …'],
    ['forteller', 'Suppa er den beste du har smakt. Selv Edvard kommer bort for å lukte.'],
  ],
  ivarIntro: [
    ['ivar', 'Eg høyrer at Tuva har stått ved ambolten. Og at Jon står ved gryta igjen.'],
    ['ivar', 'Slik har det aldri vore. Far min var smed, og farfaren hans før han. Jenter smir ikkje, og gutar lagar ikkje mat.'],
  ],
  rounds: [
    {
      by: 'ivar', text: 'Kvifor skulle eg endre på noko som alltid har vore slik?',
      answers: [
        { du: 'Fordi Tuva smidde en perfekt spiker. Du kan se den selv.', good: true, ivar: 'Hm. Det var ein god spikar, ja.' },
        { du: 'Fordi alle de andre bygdene har gjort det.', good: false, ivar: 'Det bryr eg meg lite om.' },
        { du: 'Fordi jenter er bedre enn gutter.', good: false, ivar: 'No høyrest du ut som meg, berre andre vegen.' },
      ],
    },
    {
      by: 'ivar', text: 'Men kva vil folk seie om ein gut som lagar mat?',
      answers: [
        { du: 'At det er feil. Kanskje du har rett.', good: false, ivar: 'Ja, det var det eg trudde.' },
        { du: 'At suppa hans er den beste i bygda. Det har jeg hørt flere si.', good: true, ivar: 'Den beste i bygda? … Det har eg òg høyrt.' },
        { du: 'Det er ikke så farlig hva folk sier.', good: false, ivar: 'Det er lett for deg å seie.' },
      ],
    },
    {
      by: 'ivar', text: 'Så du meiner det er evnene og lysta som skal avgjere, ikkje om ein er gut eller jente?',
      answers: [
        { du: 'Ja. Alle bør få gjøre det de er gode til og har lyst til.', good: true, ivar: '…' },
        { du: 'Nei, egentlig ikke.', good: false, ivar: 'Då forstår eg ikkje kva du vil.' },
      ],
    },
  ],
  ivarWin: [
    ['ivar', '… Kanskje har eg halde fast på noko berre fordi det alltid har vore slik.'],
    ['ivar', 'Tuva, ta på deg forkleet. Og Jon … suppa di er betre enn mi uansett.'],
  ],
  ivarFail: ['ivar', 'Nei. Eg er ikkje overtydd. Tenk deg om, og kom tilbake.'],
  q_kjonn: {
    by: 'tuva', q: 'Kva er kjønnsroller?',
    options: ['Forventingar i samfunnet om korleis jenter og gutar skal vere og kva dei skal gjere', 'Kva for kropp ein er fødd med', 'Lover som seier kva jobbar ein kan ha', 'Roller i eit skodespel'],
    correct: 0, explain: 'Kjønnsroller er forventingar vi lærer. Dei er ikkje medfødde, og dei endrar seg over tid.',
    why: [null,
      'Kroppen er biologi. Kjønnsroller handlar om kva andre forventar av deg fordi du er jente eller gut.',
      'I Noreg i dag finst det ikkje slike lover. Kjønnsroller er uskrivne forventingar, ikkje lover.',
      'Ordet «rolle» kjem frå teateret, men her handlar det om forventingar i samfunnet.'],
  },
  q_problem: {
    by: 'tuva', q: 'Korleis kan kjønnsroller vere eit problem? (Vel alle som passar)',
    options: ['Folk får ikkje bruke talenta sine', 'Nokon blir mobba eller utestengde fordi dei er annleis', 'Alle får bestemme heilt fritt sjølv', 'Samfunnet går glipp av gode smedar og kokkar'],
    correct: [0, 1, 3], hint: 'Eitt av alternativa beskriv det motsette av eit problem.',
    explain: 'Når forventingane blir for trange, går både den enkelte og samfunnet glipp av mykje.',
    why: [null, null,
      'Å bestemme fritt sjølv er ikkje eit problem. Trange kjønnsroller gjer det tvert om vanskelegare å velje fritt.',
      null],
  },
  outro: ['tuva', 'Takk! Ved skogkanten aust for smia står ein blå stein. Han viser korleis folk har kjempa for å få velje sjølv.'],
  forgeRetry: 'Nesten! Vi prøver ein gong til.',
  choice: 'Du overtalte Ivar til å la Tuva smi og Jon lage mat.',
  obj: {
    start: 'Snakk med Tuva ved smia',
    forge: 'Smi en spiker med Tuva ved ambolten',
    jon: 'Snakk med Jon ved gryta',
    fish: 'Hent fisk hos Maja på brygga',
    giveFish: 'Gi fisken til Jon',
    ivar: 'Overbevis Ivar',
  },
};
