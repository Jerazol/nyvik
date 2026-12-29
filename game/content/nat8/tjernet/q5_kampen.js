// Oppdrag 5: Kampen om plassen – konkurranse og framande artar (uke 41). På naturfagrommet: karse
// sådd tett og glissent (konkurranse innanfor ein art). Ved tjernet: vasspesten breier seg og tek lyset
// frå dei norske vassplantene (konkurranse mellom artar, framand art). Til slutt: sortere samspel.
// Replikker er [hvem, tekst]. Ingvild, Kaja og Vilde skriv nynorsk; Sander, Even og fortelleren skriv bokmål.
export default {
  title: 'Kampen om plassen',
  call: [
    ['ingvild', 'Kaja sådde karse for ei veke sidan. No skal vi sjå kven som vann. Kom til naturfagrommet!'],
  ],
  enterFade: 'Dere går inn på naturfagrommet …',
  labIntro: [
    ['forteller', 'Vernebrillene blir hengende på veggen i dag – det er bare planter på benken. På Kajas benk står to brett med karse. Det ene er tett som en grønn plen, det andre har noen få spirer.'],
    ['ingvild', 'Kaja har eit forsøk til deg. Gå bort til benken hennar.'],
  ],
  kaja1: [
    ['kaja', 'Eg sådde det same frøet i to brett, med same jord, same vatn og same vindauge. Den einaste skilnaden er kor tett eg sådde.'],
    ['sander', 'Flere frø gir flere planter. Det tette brettet vinner, ferdig.'],
    ['kaja', 'Det trur du, ja. Prøv sjølv – så spolar vi fram ei veke.'],
  ],
  karse: {
    by: 'kaja',
    prompt: 'Så karse i begge bretta, og spol fram ei veke.',
    sowDense: '🌱 Så tett (mange frø)', sowSparse: '🌱 Så glissent (få frø)', wait: '⏩ Vatn og vent ei veke', day: 'Dag',
    table: {
      dense: 'Tett sådd', sparse: 'Glissent sådd',
      rows: [
        ['Høgd i snitt', '7,5 cm', '4,8 cm'],
        ['Stilken', 'tynn og svak', 'tjukk og sterk'],
        ['Fargen', 'lysegrøn', 'mørkegrøn'],
        ['Blada', 'små', 'store'],
      ],
    },
    conclude: {
      prompt: 'Sjå på bretta og tabellen. Kva viser forsøket?',
      options: [
        'Dei tette plantane er høgast, så dei har det best',
        'Plantane i det tette brettet konkurrerer om lyset og strekker seg – dei blir høge, tynne og svake',
        'Det er ingen skilnad på bretta',
        'Dei glisne plantane fekk meir vatn enn dei tette',
      ],
      correct: 1,
      wrong: 'Sjå på stilkane og fargen, ikkje berre høgda. Kva strekker dei tette plantane seg mot?',
      right: 'Nettopp! Når plantane står tett, skuggar dei for kvarandre. Dei strekker seg mot lyset og blir høge – men tynne og svake.',
    },
  },
  q_konkurrerer: {
    by: 'kaja', q: 'Kva konkurrerer karseplantene i det tette brettet om?',
    options: ['Lys, vatn, næring og plass', 'Berre om vatn', 'Om kven som blomstrar først', 'Dei konkurrerer ikkje – dei hjelper kvarandre'],
    correct: 0,
    explain: 'Plantar konkurrerer om lys, vatn, næring og plass. Når det er for lite til alle, klarar ikkje alle seg like godt.',
    why: [null,
      'Alle bretta fekk same mengd vatn. Likevel vart dei tette plantane tynne og lyse, så det er fleire ting dei manglar.',
      'Karsen hadde ikkje byrja å blomstre etter ei veke. Konkurransen handlar om det plantane treng for å vekse.',
      'Plantane i det tette brettet vart tynne og svake fordi dei stod i vegen for kvarandre. Det er det motsette av å hjelpe.'],
  },
  outroRoom: [
    ['ingvild', 'Karsen kjempar mot karse – same art. Men i Myrtjernet går det føre seg ein kamp mellom to ulike artar. Vilde ventar ved sørbreidda.'],
  ],
  exitFade: 'Dere går ned til Myrtjernet.',
  vildeWaitingRoom: ['ingvild', 'Vilde står ved vasspesten på sørsida av tjernet.'],
  vilde1: [
    ['vilde', 'Sjå her. Dette grøne teppet under vassflata er vasspest – den same planta som de brukte i forsøket.'],
    ['even', 'Kommer den fra Norge?'],
    ['vilde', 'Nei. Ho kom frå Nord-Amerika, truleg med båtar eller frå akvarium. Ho er ein framand art: ein art som menneske har flytta til ein ny stad.'],
    ['vilde', 'Her har ho ingen naturlege fiendar. Ho veks fort, legg seg som eit teppe og tek lyset frå dei norske vassplantene under.'],
    ['sander', 'Men hun lager jo oksygen. Det var det vi lærte forrige gang.'],
    ['vilde', 'Det gjer ho, Sander. Men når teppet døyr om hausten, brukar nedbrytarane mykje oksygen. Og dyra som levde av dei norske plantene, finn mindre mat.'],
  ],
  q_spreiing: {
    by: 'vilde', q: 'Kvifor er det eit problem at vasspesten breier seg så fort i tjernet?',
    options: [
      'Ho tek lys og plass frå dei norske vassplantene, og det endrar heile næringsnettet',
      'Ho er giftig for alle fiskar',
      'Det er ikkje eit problem – fleire plantar gir alltid meir liv',
      'Ho et dei andre plantane',
    ],
    correct: 0,
    explain: 'Ein framand art som breier seg fort, kan utkonkurrere artar som var der frå før. Då blir det færre artar, og næringsnettet endrar seg.',
    why: [null,
      'Vasspesten er ikkje giftig, og fisk kan gøyme seg i ho. Problemet er kva ho gjer med dei andre plantane.',
      'Fleire plantar av éin art kan gi færre artar totalt. Når teppet døyr om hausten, brukar nedbrytarane dessutan mykje oksygen.',
      'Plantar et ikkje andre plantar. Vasspesten lagar sin eigen mat med lys – men ho kan ta lyset frå andre.'],
  },
  sort_samspel: {
    by: 'vilde',
    prompt: 'Kva slags samspel er dette?',
    categories: ['Konkurranse innanfor ein art', 'Konkurranse mellom artar', 'Ein et ein annan', 'Begge tener på det'],
    items: [
      ['To karseplanter i same brett strekker seg mot det same lyset', 0, 'Begge plantane er karse, og dei slåst om det same lyset. Ingen av dei et den andre.'],
      ['To abborar jagar den same mygglarva', 0, 'To fiskar av same slag vil ha det same byttet. Den eine abboren et ikkje den andre.'],
      ['Vasspest skuggar ut dei norske vassplantene', 1, 'Vasspesten og dei norske plantane er ulike artar som treng det same lyset.'],
      ['Grana skuggar ut blåbærlyngen', 1, 'Gran og blåbær er to ulike artar som treng det same lyset. Grana tek det meste.'],
      ['Gråhegren et ein frosk', 2, 'Hegren og frosken treng ikkje det same – hegren får frosken som mat.'],
      ['Øyenstikkarlarva et ei vassloppe', 2, 'Larva får vassloppa som mat. Vassloppa tapar, så begge tener ikkje på det.'],
      ['Humla får nektar, og blomen blir pollinert', 3, 'Ingen tapar her: humla får mat, og blomen får spreidd pollenet sitt.'],
      ['Sopptrådar hjelper bjørka å ta opp vatn og får sukker tilbake', 3, 'Soppen og bjørka byter tenester: vatn og næring mot sukker. Ingen av dei tapar.'],
    ],
    hint: 'Same art eller ulike artar? Og tapar den eine, eller vinn begge?',
    explain: 'Organismar påverkar kvarandre på mange måtar: dei konkurrerer, dei et kvarandre – og nokre gonger samarbeider dei.',
  },
  outro: [
    ['vilde', 'Alt i tjernet påverkar alt anna. Det er difor det er så vanskeleg å flytte eit tjern.'],
    ['ingvild', 'Neste gong skal vi telje artar. Kor mykje liv er det eigentleg her – samanlikna med ein granskog?'],
  ],
  choiceText: 'Du så at tett sådd karse konkurrerer om lyset, og at den fremmede arten vasspest tar lyset fra de norske vannplantene i Myrtjernet.',
  // objectives per quest step (keys are step_<step>, so they are not read as speakers)
  obj: {
    step_skole: 'Gå til naturfagrommet på skolen.',
    step_kaja: 'Gå til Kaja og karsebrettene.',
    step_vasspest: 'Gå til Vilde ved vasspesten på sørsiden av tjernet.',
    step_ute: 'Gå inn på naturfagrommet igjen (døra på skolen).',
  },
};
