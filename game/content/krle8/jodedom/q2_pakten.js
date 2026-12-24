// Oppdrag 2 – Abraham og pakten. Ruth forteller fortellingene til podkasten på skolebiblioteket; du setter
// fortellingskortene i rekkefølge. Torunn fra Nyvik kyrkje (nynorsk) kjenner de samme fortellingene fra
// Det gamle testamentet. Fortellingene blir gjenfortalt som fortellinger – spillet daterer dem ikke.
export default {
  call: [
    ['forteller', 'Noen dager senere får du en melding fra Hedda: «Ruth Stern kommer til podkasthjørnet i dag. Torunn fra kirka kommer også. Bli med!»'],
  ],
  enterFade: 'Du går inn på skolebiblioteket.',
  board: ['Hvor begynner fortellingen?', 'Undringspodden · Abraham og pakten'],
  mic: [
    ['hedda', 'Velkommen, Ruth! Du har lovet å fortelle oss hvor jødedommen begynner.'],
    ['ruth', 'Det begynner med en mann som heter Abram – senere Abraham. Jeg forteller det slik jeg lærte det av mora mi, og slik det står i Torah.'],
    ['ruth', 'Husk at dette er fortellinger. Noen tror de skjedde akkurat slik, andre leser dem mer som fortellinger med en dyp mening. Begge deler finnes blant jøder.'],
    ['ruth', 'Jeg har skrevet fortellingene på kort. Men jeg mistet dem på gulvet, så nå ligger de huller om buller. Kan du hjelpe meg?'],
  ],
  rekke: {
    prompt: 'Legg fortellingskortene i den rekkefølgen de kommer i fortellingen.',
    wrong: 'Ikke helt. Tenk på hva som må skje før det neste kan skje.',
    done: 'Sånn! Fra en mann som brøt opp hjemmefra, til et folk med en lov å leve etter.',
    cards: [
      { icon: '🏙️', short: 'Abram i byen Ur', text: 'Abram bor i byen Ur. Der dyrker folk mange guder.' },
      { icon: '🐪', short: 'Bryter opp', text: 'Abram blir kalt til å forlate hjemmet sitt og dra til et nytt land. Han drar sammen med Sara.' },
      { icon: '✨', short: 'Pakten', text: 'Gud inngår en pakt med Abraham: Han skal bli far til et stort folk, like mange som stjernene på himmelen.' },
      { icon: '👶', short: 'Isak og Jakob', text: 'Sara får sønnen Isak. Isaks sønn Jakob får senere navnet Israel.' },
      { icon: '🌊', short: 'Ut av Egypt', text: 'Etterkommerne blir slaver i Egypt. Moses fører dem ut av slaveriet.' },
      { icon: '⛰️', short: 'Loven på Sinai', text: 'Ved fjellet Sinai får folket loven, med de ti bud. Pakten blir fornyet.' },
    ],
  },
  afterRekke: [
    ['ruth', 'Det viktigste for meg er pakten. En pakt er en avtale med løfter fra begge sider. Gud lover å være vår Gud, og vi lover å holde budene.'],
    ['ruth', 'Og Abraham trodde på én Gud. Det var nytt den gangen. Det kaller vi monoteisme.'],
    ['ruth', 'Utgangen fra Egypt minnes vi hvert år i påsken, som vi kaller Pesach. Og hver fredag, når vi sier kiddush.'],
  ],
  q_monoteisme: {
    by: 'ruth', q: 'Hva betyr monoteisme?',
    options: ['Troen på at det bare finnes én Gud', 'Troen på at det finnes mange guder', 'At man ikke tror på noen gud', 'At man følger én profet'],
    correct: 0,
    explain: 'Mono betyr «én». Jødedom, kristendom og islam er monoteistiske religioner.',
  },
  q_pakt: {
    by: 'ruth', q: 'Hva er pakten i jødedommen?',
    options: [
      'En avtale mellom Gud og det jødiske folket, med løfter fra begge sider',
      'En skatt som alle jøder må betale',
      'En fredsavtale mellom to land',
      'Et annet ord for synagoge',
    ],
    correct: 0,
    explain: 'Pakten med Abraham ble fornyet med Moses på Sinai. Å holde budene er folkets del av avtalen.',
  },
  torunn: [
    ['torunn', 'Eg kjenner att kvar einaste forteljing! Vi les dei i kyrkja òg. Hos oss står dei i Det gamle testamentet.'],
    ['ruth', 'Ja, mye av vår bibel er den samme som deres gamle testamente. Vi kaller den Tanakh. Men rekkefølgen er annerledes, og vi leser den uten Det nye testamentet.'],
    ['ruth', 'Tanakh har tre deler: Torah, som er de fem mosebøkene. Nevi\'im, profetene. Og Ketuvim, skriftene, med blant annet salmene.'],
    ['torunn', 'Og Abraham er stamfar for oss kristne òg. Og for muslimane. Difor kallar vi jødedom, kristendom og islam for dei abrahamittiske religionane.'],
    ['ruth', 'Men vi leser fortellingene ulikt. For kristne peker mye fram mot Jesus. For jøder er det fortellingen om vårt folk og vår pakt.'],
    ['torunn', 'Det er godt å høyre korleis du les det, Ruth. Eg har lese desse tekstane i heile mitt liv, men aldri med dine auge.'],
  ],
  q_tanakh: {
    by: 'hedda', q: 'Hvilke tre deler består Tanakh av?',
    options: ['Torah, Nevi\'im og Ketuvim', 'Torah, Talmud og evangeliene', 'De ti bud, salmene og Koranen', 'Det gamle og Det nye testamentet'],
    correct: 0,
    explain: 'TaNaKh er satt sammen av forbokstavene: T for Torah, N for Nevi\'im og K for Ketuvim.',
  },
  q_abrahamittisk: {
    by: 'torunn', q: 'Kvifor blir jødedom, kristendom og islam kalla abrahamittiske religionar?',
    options: [
      'Fordi alle tre reknar Abraham som ein stamfar i trua',
      'Fordi Abraham skreiv dei heilage bøkene i alle tre',
      'Fordi dei har same heilage bok',
      'Fordi alle tre har høgtid på laurdag',
    ],
    correct: 0,
    explain: 'Religionene deler mange fortellinger og personer, men de har ulike hellige skrifter og tolker fortellingene på ulike måter.',
  },
  clip: ['ruth', 'En pakt er en avtale med løfter fra begge sider. Gud lover å være vår Gud, og vi lover å holde budene.', 'Ruth om pakten'],
  outro: [
    ['hedda', 'Takk begge to! Neste uke tar vi klassen med til synagogen i byen. Rabbineren har sagt ja til å vise oss rundt.'],
  ],
  exitFade: 'Du går ut av skolebiblioteket.',
  choiceText: 'Satte fortellingene om Abraham og Moses i rekkefølge og hørte Ruth og Torunn lese de samme tekstene på hver sin måte.',
  obj: {
    step_skole: 'Gå til skolebiblioteket. Ruth skal fortelle til podkasten.',
    step_mikrofon: 'Gå til podkasthjørnet der Ruth venter.',
    step_torunn: 'Snakk med Torunn.',
    step_ute: 'Gå inn på skolebiblioteket igjen.',
  },
};
