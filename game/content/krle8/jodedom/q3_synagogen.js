// Oppdrag 3 – Synagogen. Klassen er på besøk i en synagoge i byen. Synagogen og rabbineren er oppdiktet,
// men bygd over det som finnes i de fleste synagoger. Torah-rullen er bare i hendene på rabbineren – den er
// aldri noe du tar med deg. Du blir aldri bedt om å be: Du ser, spør og lytter.
export default {
  call: [
    ['forteller', 'Uka etter. Klassen skal på besøk i synagogen i byen. Hedda og Noa venter ved skoledøra.'],
  ],
  skole: [
    ['hedda', 'Bussen går om fem minutter. Husk: Vi er gjester. Vi ser, spør og lytter. Ingen skal be eller gjøre noe de ikke vil.'],
    ['noa', 'Jeg går nesten aldri i synagogen selv, bare på høytidene. Bestemor går oftere. Det blir rart å være guide!'],
  ],
  tripFade: 'Bussen kjører inn til byen. Utenfor synagogen står det en vakt. Hedda viser fram en liste, og dere slipper inn.',
  inne: [
    ['rabbiner', 'Velkommen! Jeg er rabbiner her. Det betyr at jeg er lærer, ikke prest. Jeg står ikke mellom dere og Gud.'],
    ['rabbiner', 'Det er vanlig at menn dekker til hodet i synagogen, med en kippa. Gjester kan låne en hvis de vil, men det er ikke noe krav.'],
  ],
  kippa: {
    by: 'forteller', text: 'Det ligger kippaer i en kurv ved døra. Hva gjør du?',
    options: ['Jeg låner en kippa mens jeg er her', 'Jeg spør Noa hva hun synes', 'Jeg lar være, men tar av meg lua'],
  },
  kippaReply: [
    [['rabbiner', 'Velkommen. Du kan legge den tilbake i kurven når dere går.']],
    [['noa', 'Det er helt opp til deg. Gjester trenger ikke. Mange jenter i liberale synagoger bruker kippa også, men jeg gjør det ikke.']],
    [['rabbiner', 'Det er helt i orden. Takk for at du tar av lua. Det viser respekt.']],
  ],
  finnIntro: [
    ['hedda', 'Før rabbineren forteller mer: Se dere rundt og finn fem ting som de fleste synagoger har. Noa kan forklare.'],
  ],
  finnDone: [
    ['noa', 'Du fant alt! Men det viktigste har du ikke sett ennå. Det ligger inne i skapet.'],
    ['hedda', 'Kom, rabbineren skal vise oss noe.'],
  ],
  features: {
    syn_aron: { name: 'Det hellige skapet', term: 'aron_ha_kodesh', lines: [
      ['noa', 'Dette er aron ha-kodesh, det hellige skapet. Det står på veggen som vender mot Jerusalem. Bak forhenget ligger Torah-rullene.'],
      ['noa', 'Over skapet ser du to steintavler. De minner om de ti bud.'],
    ] },
    syn_ner: { name: 'Lampen som alltid lyser', term: 'ner_tamid', lines: [
      ['noa', 'Lampen foran skapet heter ner tamid, «det evige lyset». Den slukkes aldri.'],
      ['noa', 'Den minner om lampen som alltid brant i tempelet i Jerusalem for lenge siden.'],
    ] },
    syn_menora: { name: 'Lysestaken med sju armer', term: 'menora', lines: [
      ['noa', 'Det er en menora, en lysestake med sju armer. Den er et av de eldste jødiske symbolene. Det sto en menora i tempelet også.'],
      ['noa', 'Den vi bruker i hanukka, har ni armer. Den skal du få se senere i høst.'],
    ] },
    syn_stjerne: { name: 'Det runde vinduet', term: 'magen_david', lines: [
      ['noa', 'Stjernen i vinduet er Davidsstjernen, magen David. Den er satt sammen av to trekanter.'],
      ['noa', 'Den er ikke like gammel som menoraen, men i dag er den det mest kjente jødiske symbolet. Den står også på flagget til Israel.'],
    ] },
    syn_bimah: { name: 'Plattformen i midten', term: 'bimah', lines: [
      ['noa', 'Plattformen heter bimah. Her leses det fra Torah-rullen under gudstjenesten, så alle kan høre.'],
      ['noa', 'Det var her jeg leste fra Torah da jeg hadde bat mitzvah. Jeg var så nervøs at jeg nesten glemte melodien.'],
    ] },
  },
  torah: [
    ['forteller', 'Rabbineren åpner forhenget, løfter ut en Torah-rull og bærer den forsiktig bort til bimah. Rullen er kledd i en blå kappe med gullkant.'],
    ['rabbiner', 'Dette er en Torah, de fem mosebøkene. Den er skrevet for hånd på pergament, på hebraisk, med fjærpenn. En skriver bruker omtrent et år på én rull.'],
    ['rabbiner', 'Vi tar ikke på teksten med fingrene. Når vi leser, bruker vi en liten peker. Hver lørdag leser vi et stykke, og i løpet av ett år har vi lest hele.'],
    ['rabbiner', 'Spør gjerne. Det finnes ingen dumme spørsmål her, bare spørsmål som kan stilles på en bedre måte.'],
  ],
  spor: {
    by: 'forteller', text: 'Hva vil du spørre rabbineren om?', need: 2,
    questions: [
      { q: 'Hvorfor er dere så strenge med alle reglene?', good: false,
        reply: [['rabbiner', 'Mange vil ikke kalle det strengt. For meg gir reglene en rytme i livet. Og jøder holder reglene i svært ulik grad. Noen holder alle, andre nesten ingen.']],
        fix: 'I stedet for å kalle reglene strenge, kunne du spurt: «Hva betyr reglene for deg?»' },
      { q: 'Hva gjør en rabbiner i løpet av en uke?', good: true,
        reply: [['rabbiner', 'Jeg underviser barn og voksne, leder gudstjenester, besøker folk som er syke og hjelper familier med bryllup, bar mitzvah og begravelser. Og jeg leser og diskuterer – mye!']] },
      { q: 'Hva er Talmud?', good: true,
        reply: [['rabbiner', 'Talmud er en stor samling med diskusjoner om loven, skrevet ned av rabbinere for rundt 1500 år siden. Ofte står det flere meninger side om side. Uenighet er en del av tradisjonen.']] },
      { q: 'Hvorfor står det en vakt utenfor?', good: true,
        reply: [['rabbiner', 'Fordi jøder dessverre blir utsatt for hat og trusler, også i Norge. Det kalles antisemittisme. Vi vil gjerne ha åpne dører, men vi må også passe på.']] },
    ],
  },
  sort: {
    by: 'rabbiner',
    prompt: 'Tanakh har tre deler. Sorter bøkene etter hvilken del de hører til.',
    categories: ['Torah (loven)', 'Nevi\'im (profetene)', 'Ketuvim (skriftene)'],
    items: [
      ['Første Mosebok, om skapelsen og Abraham', 0, 'Første Mosebok er den aller første av de fem mosebøkene, og de fem mosebøkene er Torah.'],
      ['Andre Mosebok, om utgangen fra Egypt', 0, 'Alle de fem mosebøkene hører til Torah, også Andre Mosebok.'],
      ['Femte Mosebok, med Moses\' siste taler', 0, 'Femte Mosebok er den siste av de fem mosebøkene. Den avslutter Torah.'],
      ['Jesaja', 1, 'Jesaja var en profet, og boka med navnet hans står blant profetbøkene.'],
      ['Jeremia', 1, 'Jeremia regnes som en av de store profetene. Boka hans hører til profetene.'],
      ['Jona, som ble slukt av en stor fisk', 1, 'Jona er kanskje mest kjent for fisken, men han var en profet som ble sendt for å advare byen Ninive.'],
      ['Salmene', 2, 'Salmene er sanger og bønner, ikke lover eller profetier. Slike tekster hører til skriftene.'],
      ['Ordspråkene', 2, 'Ordspråkene er korte visdomsord om hvordan man bør leve. De hører til skriftene.'],
    ],
  },
  q_rabbiner: {
    by: 'hedda', q: 'Hva er en rabbiner?',
    options: [
      'En jødisk lærer og leder som kan mye om loven og tradisjonen',
      'En prest som tilgir synder på vegne av Gud',
      'En vakt som passer på synagogen',
      'En som skriver Torah-ruller',
    ],
    correct: 0,
    explain: 'Rabbiner betyr «min lærer». En rabbiner underviser, gir råd og leder gudstjenester, men står ikke mellom mennesker og Gud.',
    why: [null,
      'Rabbineren sa selv: «Jeg er lærer, ikke prest.» I jødedommen ber man Gud selv om tilgivelse, for eksempel på Yom Kippur.',
      'Vakten utenfor er en egen person. Rabbineren arbeider inne i synagogen med undervisning og gudstjenester.',
      'Torah-ruller skrives av en egen skriver, som bruker omtrent et år på én rull. Rabbineren leser og underviser fra dem.'],
  },
  clip: ['rabbiner', 'En rabbiner er en lærer, ikke en prest. Uenighet er en del av tradisjonen.', 'Besøk i synagogen'],
  outro: [
    ['rabbiner', 'Takk for besøket. Kom gjerne igjen – for eksempel når vi feirer hanukka.'],
    ['hedda', 'Da tar vi bussen tilbake. Husk å legge tilbake kippaene i kurven!'],
  ],
  exitFade: 'Bussen kjører tilbake til Nyvik. Noa sitter ved siden av deg og ser ut av vinduet.',
  choiceText: 'Besøkte synagogen, fant fem kjennetegn og så rabbineren vise Torah-rullen.',
  obj: {
    step_skole: 'Møt Hedda og Noa ved skoledøra. Klassen skal til synagogen.',
    step_kippa: 'Snakk med rabbineren.',
    step_finn: 'Finn fem kjennetegn i synagogen: {left}',
    step_rabbi: 'Gå til bimah der rabbineren venter.',
    step_ute: 'Klassen er på tur. Gå til skoledøra.',
  },
};
