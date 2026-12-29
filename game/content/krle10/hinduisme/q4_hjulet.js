// Oppdrag 4 – Hjulet. På benken ved fontena gjør Abi lekser: samsara-hjulet (ui/krle/hjul.js). Så kommer
// Sander og Kumaran, og samtalen går over til kastesystemet: Er det religion eller samfunn? Eleven sier sin
// mening – og gir så det sterkeste argumentet for et syn eleven ikke selv har.
export default {
  call: [
    ['abi', '«Jeg sitter på benken ved fontena og venter på bussen. Lekse til i morgen: tegne samsara. Jeg skjønner det, men jeg klarer ikke forklare det. Hjelp?»'],
  ],
  abi: [
    ['abi', 'Okei. Hjulet er samsara – fødsel, liv, død og ny fødsel, rundt og rundt. Men så er det alle de andre ordene. Karma, atman, dharma, moksha. Hvor hører de hjemme?'],
  ],
  hjul: {
    by: 'abi',
    prompt: 'Plasser begrepene på hjulet: Klikk et begrep, så stedet der det hører hjemme.',
    concepts: [
      { id: 'samsara', label: 'Samsara', slot: 'Hjulet selv: fødsel, død og ny fødsel, om og om igjen', why: 'Samsara er selve kretsløpet.' },
      { id: 'atman', label: 'Atman', slot: 'Det som går videre fra ett liv til det neste', why: 'Atman, selvet, er det som fødes på nytt.' },
      { id: 'karma', label: 'Karma', slot: 'Det du gjør, får følger for neste liv', why: 'Karma avgjør hva slags liv atman fødes til.' },
      { id: 'dharma', label: 'Dharma', slot: 'Plikten din – å leve rett der du er', why: 'Å følge dharma gir god karma.' },
      { id: 'moksha', label: 'Moksha', slot: 'Utenfor hjulet: fri, ikke født på nytt', why: 'Moksha er frigjøringen fra samsara.' },
    ],
    wrong: 'Ikke der. Les teksten på stedet en gang til.',
    done: 'Hjulet henger sammen: Lever du etter dharma, gir det god karma. Karma avgjør hvordan atman fødes på nytt i samsara – til atman en gang blir fri, i moksha.',
  },
  q_karma: {
    by: 'forteller', q: 'Hva er sammenhengen mellom karma og samsara?',
    options: [
      'Karma – følgene av det du gjør – avgjør hva slags liv du blir født til neste gang i samsara',
      'Karma er navnet på hjulet, og samsara er en gud',
      'Samsara bestemmer hvor mye karma man får ved fødselen, og så kan den aldri endres',
      'Det finnes ingen sammenheng; det er to ulike religioner',
    ],
    correct: 0,
    explain: 'Samsara er kretsløpet av fødsel, død og gjenfødsel. Karma er loven om årsak og virkning som styrer hvor i kretsløpet man havner.',
    why: [null,
      'Det er samsara som er hjulet, kretsløpet av liv og død. Og ingen av ordene er navn på en gud.',
      'Karma er ikke fastlåst. Ifølge hinduisk tenkning skaper du ny karma hele livet gjennom det du gjør.',
      'Begge ordene hører til i hinduismen, og de henger tett sammen. Buddhister og sikher bruker også ordene, men med litt ulik betydning.'],
  },
  debate: [
    ['forteller', 'Sander kommer slentrende med sekken på ryggen. Like etter kommer Kumaran fra butikken med to handleposer.'],
    ['sander', 'Samsara? Vi hadde om det i timen. Men en ting skjønner jeg ikke: Hvis det er karma som bestemmer hvilken kaste du blir født inn i – er ikke kastesystemet religion, da?'],
    ['abi', 'Nei! For meg er kastesystemet et samfunnsproblem. Det handler om makt og penger. Mange hinduer har kjempet mot det i hundre år.'],
    ['kumaran', 'Det er ikke så enkelt, Abi. Gamle tekster deler samfunnet i fire ⟨varna⟩: prester, krigere, handelsfolk og tjenere. Tanken om ren og uren har vært brukt til å holde folk nede. Vi må kunne si det høyt.'],
    ['sander', 'Så det står i tekstene. Da er det religion.'],
    ['abi', 'Tekster tolkes, Sander. Gandhi og Ambedkar leste de samme tekstene og kom fram til helt ulike ting. Og i dag er kastediskriminering forbudt i India.'],
    ['kumaran', 'Hva tror du? Du har hørt tre syn nå.'],
  ],
  view: {
    by: 'forteller', text: 'Hva mener du: Er kastesystemet mest religion, mest samfunn – eller begge deler?',
    options: ['Mest religion', 'Mest samfunn', 'Begge deler'],
  },
  viewReply: [
    [['sander', 'Enig! Det står jo i tekstene.'], ['kumaran', 'Godt. Men nå blir det vanskelig: Gi meg det sterkeste argumentet for at det er samfunn.']],
    [['abi', 'Takk! Det handler om makt.'], ['kumaran', 'Godt. Men nå blir det vanskelig: Gi meg det sterkeste argumentet for at det er religion.']],
    [['kumaran', 'Kanskje det klokeste svaret. Men da må du kunne se begge sider. Gi meg det sterkeste argumentet for at det bare er samfunn – det synet Abi har.']],
  ],
  // the strongest argument for a view the pupil does not hold (one question per stance)
  steelman: [
    {
      by: 'kumaran', q: 'Hva er det sterkeste argumentet for at kastesystemet er et samfunnsfenomen?',
      options: [
        'Lignende systemer finnes også blant kristne og muslimer i Sør-Asia, så det henger mer sammen med samfunnet enn med én religion',
        'Abi sier det, og hun er hindu, så det må være sant',
        'Alle religioner er gode, så noe urettferdig kan ikke være religion',
        'Det er så lenge siden tekstene ble skrevet at de ikke teller',
      ],
      correct: 0,
      explain: 'Et sterkt argument bygger på fakta som kan sjekkes. At kaste og diskriminering finnes også i andre religiøse grupper i regionen, tyder på at det handler om samfunnet.',
      why: [null,
        'Det er hvem som sier det, ikke hva som er grunnen. Hinduer er uenige seg imellom, så det å være hindu gjør ikke et syn sant.',
        'Det er bare en påstand. Mange religioner har blitt brukt til å forsvare urettferdighet, så argumentet holder ikke.',
        'Gamle tekster kan ha stor betydning i dag. Alder alene sier ingenting om hvilken rolle de spiller.'],
    },
    {
      by: 'kumaran', q: 'Hva er det sterkeste argumentet for at kastesystemet har røtter i religionen?',
      options: [
        'Gamle hellige tekster beskriver de fire varna, og tanken om rituell renhet har vært brukt til å begrunne forskjellene',
        'Alle hinduer er for kastesystemet',
        'Sander sier det, og han har hatt det på skolen',
        'Hinduismen er gammel, og alt gammelt er urettferdig',
      ],
      correct: 0,
      explain: 'Et sterkt argument bygger på noe som kan sjekkes: Tekstene og tanken om renhet har faktisk vært brukt som begrunnelse. Det betyr ikke at alle hinduer er enige.',
      why: [null,
        'Det stemmer ikke. Mange hinduer, også Abi, er sterkt imot kastesystemet, og mange har kjempet mot det.',
        'At noen har hatt det på skolen, er ikke et argument. Et sterkt argument viser til noe som kan sjekkes.',
        'Det er en påstand om alt gammelt, ikke et argument om kastesystemet. Mye gammelt er verken rettferdig eller urettferdig.'],
    },
    {
      by: 'kumaran', q: 'Hva er det sterkeste argumentet for at kastesystemet bare er et samfunnsfenomen?',
      options: [
        'Lignende systemer finnes også blant kristne og muslimer i Sør-Asia, og mange hinduer har kjempet mot kastene med sin tro som begrunnelse',
        'Abi sier det, og hun er hindu, så det må være sant',
        'Ingen religion kan ha noe urettferdig i seg',
        'Det er forbudt nå, så det har aldri vært religion',
      ],
      correct: 0,
      explain: 'Et sterkt argument bygger på fakta som kan sjekkes – ikke på hvem som sier det. Å kunne gi det beste argumentet for et syn du selv ikke har fullt ut, er et tegn på god tenkning.',
      why: [null,
        'Det er hvem som sier det, ikke hva som er grunnen. Hinduer er uenige seg imellom, så det å være hindu gjør ikke et syn sant.',
        'Det er bare en påstand. Mange religioner har blitt brukt til å forsvare urettferdighet, så argumentet holder ikke.',
        'At noe er forbudt nå, sier ingenting om hvordan det var før. Loven fra 1950 forteller bare hva India bestemte da.'],
    },
  ],
  q_kaste: {
    by: 'forteller', q: 'Hvorfor er kastediskriminering forbudt i India i dag?',
    options: [
      'Grunnloven fra 1950 slår fast at alle er like mye verdt, og forbyr å diskriminere noen på grunn av kaste',
      'Fordi hinduismen ble forbudt i India',
      'Fordi alle i India nå tilhører den samme kasten',
      'Det er ikke forbudt; det er bare uhøflig',
    ],
    correct: 0,
    explain: 'Indias grunnlov fra 1950 forbyr kastediskriminering og «urørlighet». Dalitlederen B.R. Ambedkar ledet arbeidet med grunnloven. Diskriminering finnes likevel fortsatt i praksis.',
    why: [null,
      'Hinduismen er ikke forbudt. India har religionsfrihet, og de fleste i landet er hinduer.',
      'Kastene finnes fortsatt, og mange vet hvilken kaste de tilhører. Det er diskrimineringen som er forbudt.',
      'Det er forbudt ved lov, og det står i grunnloven. Likevel skjer diskriminering fortsatt i praksis.'],
  },
  outro: [
    ['kumaran', 'Godt argumentert. Bussen din kommer, Abi.'],
    ['abi', 'Takk for hjelpen med hjulet. Og … du var flinkere enn meg til å se det fra den andre siden.'],
  ],
  choiceText: ['Du mente kastesystemet er mest religion – og ga likevel det sterkeste argumentet for at det er samfunn.', 'Du mente kastesystemet er mest samfunn – og ga likevel det sterkeste argumentet for at det har røtter i religionen.', 'Du mente kastesystemet er både religion og samfunn, og ga det sterkeste argumentet for Abis syn.'],
  obj: {
    step_abi: 'Gå til benken ved fontena og hjelp Abi med leksa.',
    step_debatt: 'Snakk med Sander og Kumaran ved benken.',
  },
};
