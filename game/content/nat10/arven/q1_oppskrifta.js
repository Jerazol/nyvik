// Oppdrag 1: Oppskrifta (uke 41). På naturfagrommet zoomer eleven fra organisme til celle, kromosom, gen
// og DNA – i ei erteplante, en kanin og en bakterie – og bygger en DNA-stige.
// Replikker er [hvem, tekst]. Ingvild og Kaja skriver nynorsk; Sander og fortelleren skriver bokmål.
export default {
  title: 'Oppskrifta',
  call: [
    ['forteller', 'Det er oktober i 10. klasse. Biblioteket i Nyvik skal ha en utstilling om naturen, og klassen din har fått ansvaret for én av montrene: arv.'],
    ['ingvild', 'Hei! For dei som ikkje kjenner meg: Eg er Ingvild Dale, naturfaglæraren dykkar.'],
    ['ingvild', 'Montren skal svare på eitt spørsmål: Kvifor liknar vi på foreldra våre – men ikkje heilt?'],
    ['sander', 'Arv? Som når noen dør og du får et hus?'],
    ['ingvild', 'Ein annan type arv, Sander. Den har du i kvar einaste celle. Vi startar på naturfagrommet.'],
    ['kaja', 'Eg har lese heile kapittelet. To gonger.'],
  ],
  enterFade: 'Dere går inn på naturfagrommet …',
  board: ['Kvar sit oppskrifta?', 'Organisme → celle → kromosom → gen → DNA'],
  labIntro: [
    ['forteller', 'På lærerbenken står et mikroskop koblet til skjermen. Ved siden av ligger ei erteplante, et bilde av en kanin og ei petriskål med bakterier.'],
    ['ingvild', 'Alt levande er bygt av celler. Og i cellene ligg ei oppskrift. I dag skal vi finne ut kvar ho sit.'],
    ['ingvild', 'Kom fram til mikroskopet. Vi zoomar frå heile organismen og heilt inn.'],
  ],
  benchWaiting: ['ingvild', 'Mikroskopet står på lærarbenken. Kom fram!'],
  zoom: {
    by: 'ingvild',
    prompt: 'Vel ein organisme og zoom inn til cella. Kva delar ser du? Gjer det for alle tre.',
    orgs: [{ id: 'ert', name: 'Erteplante' }, { id: 'kanin', name: 'Kanin' }, { id: 'bakterie', name: 'Bakterie' }],
    parts: [{ id: 'vegg', name: 'Cellevegg' }, { id: 'membran', name: 'Cellemembran' }, { id: 'kjerne', name: 'Cellekjerne' }, { id: 'gronn', name: 'Grønkorn' }],
    has: { ert: ['vegg', 'membran', 'kjerne', 'gronn'], kanin: ['membran', 'kjerne'], bakterie: ['vegg', 'membran'] },
    zoomBtn: 'Zoom inn ▸', checkBtn: 'Sjekk delane',
    cellPrompt: 'Trykk på dei delane du ser i cella, og sjekk.',
    cellCaps: {
      ert: 'Plantecelle: ein stiv cellevegg ytst, så cellemembranen. Grøne grønkorn, ein stor saftbolle og ei cellekjerne.',
      kanin: 'Dyrecelle: berre ein tynn, mjuk cellemembran ytst. Ei cellekjerne, men ingen grønkorn.',
      bakterie: 'Bakterie: cellevegg og cellemembran – men inga cellekjerne. DNA-et ligg fritt i cella, som ein ring.',
    },
    cellWrong: 'Ikkje heilt. Sjå på biletet igjen: Har cella ein stiv vegg ytst? Er det grøne korn? Ei kjerne?',
    cellRight: {
      ert: 'Rett! Plantecella har cellevegg og grønkorn – det har ikkje dyrecella.',
      kanin: 'Rett! Dyrecella har kjerne, men verken cellevegg eller grønkorn.',
      bakterie: 'Rett! Bakterien har cellevegg, men inga cellekjerne.',
    },
    levels: [
      ['Organisme', 'Heile organismen. Trykk «Zoom inn» for å sjå ei celle.'],
      ['Celle', ''],
      ['Kromosom', 'Inne i cellekjerna: kromosoma. Kvart kromosom er ein lang DNA-tråd, tett pakka.'],
      ['Gen', 'Eitt kromosom, strekt ut. Det gule feltet er eitt gen – oppskrifta på fargen til erta.'],
      ['DNA', 'DNA-et: ein stige med trinn av basar. A, T, C og G. Rekkjefølgja er oppskrifta.'],
    ],
    deeper: 'Bra! Zoom vidare inn i plantecella: frå cellekjerna til kromosom, gen og DNA.',
    ladderPrompt: 'Bygg den andre sida av DNA-stigen. Vel basen som passar til kvar base på den øvste tråden.',
    strand: 'ATGCCGTA',
    ladderWrong: 'Den passar ikkje med {b}. A går saman med T, og C går saman med G.',
    ladderRight: 'Stigen er ferdig! A–T og C–G. Kvar gong ei celle deler seg, blir stigen kopiert slik.',
  },
  q_base: {
    by: 'ingvild', q: 'Kva base passar saman med A i DNA-et?',
    options: ['T', 'C', 'G', 'A'],
    correct: 0,
    explain: 'A og T er eit par, og C og G er eit par. Difor kan den eine tråden fortelje korleis den andre skal sjå ut.',
  },
  q_plantecelle: {
    by: 'ingvild', q: 'Kva har ei plantecelle som ei dyrecelle manglar?',
    options: ['Cellevegg og grønkorn', 'Cellekjerne', 'Cellemembran', 'DNA'],
    correct: 0,
    explain: 'Begge har cellemembran, cellekjerne og DNA. Men berre plantecella har ein stiv cellevegg og grønkorn til fotosyntesen.',
  },
  outro: [
    ['kaja', 'Så den same oppskrifta ligg i kvar einaste celle? Både i rota og i blada?'],
    ['ingvild', 'Nettopp. Men korleis blir oppskrifta arva? Det fann ein munk ut med erter for over 150 år sidan.'],
    ['ingvild', 'Og eg har høyrt at oldemora di har erter i drivhuset. Gudrun har lova å vise oss.'],
  ],
  exitFade: 'Dere går ut av naturfagrommet. Mikroskopet blir stående på benken.',
  choiceText: 'Du zoomet fra organisme til DNA i ei erteplante, en kanin og en bakterie, og bygde en DNA-stige med A–T og C–G.',
  obj: {
    step_skole: 'Gå til naturfagrommet på skolen.',
    step_mikroskop: 'Gå fram til mikroskopet på lærerbenken.',
    step_ute: 'Gå inn på naturfagrommet igjen (døra på skolen).',
  },
};
