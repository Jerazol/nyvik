// Tidsglimt i akt I: valgfrie dypdykk som går lenger enn læreplanen.
// year vises i tidsreise-effekten. pics: ett bilde per replikk (null = behold forrige bilde).
export default {
  istid: {
    year: 'ca. 9000 f.Kr.', place: 'Norskekysten',
    pics: ['img/g_istid_1.svg', null, 'img/g_istid_2.svg', null],
    slides: [
      ['forteller', 'Steinen lyser, og du står på en naken kyst. Innerst i fjorden ligger en enorm isbre og smelter. Istiden er på hell.'],
      ['forteller', 'For rundt 11 000 år siden kom de første menneskene til Norge. De fulgte kysten i båter av skinn, og levde av sel, fisk, fugl og det de fant i naturen. Vi kaller dem jegere og samlere.'],
      ['forteller', 'De levde i små grupper. Alene hadde ingen klart seg gjennom vinteren.'],
      ['forteller', 'I Alta har folk hugget tusenvis av bilder i fjellet: elg, rein, båter og mennesker. De eldste er over 6000 år gamle. Kanskje fortalte de hvem flokken var?'],
    ],
    q: {
      by: 'forteller', q: 'Hvordan levde de første menneskene i Norge?',
      options: ['I små grupper som levde av jakt, fiske og sanking', 'I store byer med handel', 'Alene, hver for seg', 'Som bønder med kyr og korn'],
      correct: 0, explain: 'Jordbruket kom til Norge mye senere, for rundt 6000 år siden. Før det var flokken alt.',
      why: [null,
        'Byer og handel kom mange tusen år senere. De første menneskene flyttet etter maten og hadde ingen faste byer.',
        'Alene hadde ingen klart seg gjennom vinteren. De trengte hverandre for å jakte og overleve.',
        'Jordbruket kom til Norge mye senere. De første menneskene fant maten sin i naturen.'],
    },
    term: 'jeger_og_samler',
  },
  behov: {
    year: '1943', place: 'USA',
    pics: ['img/g_behov.svg', null, null, null],
    slides: [
      ['forteller', 'Steinen lyser. Du ser en pyramide som bygger seg opp, lag for lag.'],
      ['forteller', 'Psykologen Abraham Maslow mente at mennesker har behov i en slags rekkefølge. Nederst: mat, vann og søvn. Så trygghet – et ly mot stormen.'],
      ['forteller', 'Det neste laget er tilhørighet og kjærlighet. Maslow mente at det å høre til i et fellesskap er et grunnleggende behov – nesten like viktig som mat og ly.'],
      ['forteller', 'Over det kommer anerkjennelse, og helt på toppen selvrealisering: å bruke evnene sine og bli den du kan bli. Ikke alle forskere er enige i rekkefølgen – men alle er enige om at vi trenger hverandre.'],
    ],
    q: {
      by: 'forteller', q: 'Hvilket behov mente Maslow kommer rett etter mat og trygghet?',
      options: ['Tilhørighet og kjærlighet', 'Penger', 'Å bli berømt', 'Å være alene'],
      correct: 0, explain: 'Akkurat det dere opplevde i stormnatten: Når maten og lyet er på plass, trenger vi hverandre.',
      why: [null,
        'Maslow snakket om grunnleggende menneskelige behov. Penger var ikke et eget lag i pyramiden.',
        'Å bli sett og anerkjent ligger høyere opp i pyramiden. Tenk på hva vi trenger fra andre før det.',
        'Maslow mente tvert imot at vi trenger andre mennesker. Tenk på flokken i stormnatten.'],
    },
    term: 'behov',
  },
};
