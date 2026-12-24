// Tidsglimt for KRLE 8. trinn, akt III – Pakta (valgfrie fordypninger ved de blå steinene).
// Tall og opplysninger står på faktalista (docs/fakta/krle8_jodedom.json) og må faktasjekkes.
export default {
  hebraisk: {
    year: 'Fra oldtiden til i dag', place: 'Språkene til jødene',
    pics: ['img/k8j_hebraisk.svg'],
    slides: [
      ['forteller', 'Steinen lyser. Foran deg svever bokstaver som leses fra høyre mot venstre: det hebraiske alfabetet.'],
      ['forteller', 'Hebraisk er språket i det meste av Tanakh og i mange av bønnene. I lang tid var det mest et språk for bønn og studier, ikke for hverdagen.'],
      ['forteller', 'For rundt 150 år siden begynte folk å bruke hebraisk som et vanlig talespråk igjen. I dag er det hovedspråket i Israel.'],
      ['forteller', 'Mange jøder i Øst-Europa snakket jiddisk, et språk som bygger på tysk, med mange ord fra hebraisk og slaviske språk. Det skrives med hebraiske bokstaver.'],
      ['forteller', 'Kanskje kjenner du noen jiddiske ord? «Chutzpah» betyr frekkhet, og «mensch» er et godt og ordentlig menneske.'],
    ],
    q: {
      by: 'forteller', q: 'Hvilken retning leses hebraisk?',
      options: ['Fra høyre mot venstre', 'Fra venstre mot høyre', 'Ovenfra og ned', 'Nedenfra og opp'],
      correct: 0,
      explain: 'Hebraisk og arabisk leses fra høyre mot venstre. Jiddisk skrives med de samme bokstavene og leses også fra høyre.',
    },
    term: 'hebraisk',
  },
  verden: {
    year: 'I dag', place: 'Jøder i verden',
    pics: ['img/k8j_verden.svg'],
    slides: [
      ['forteller', 'Steinen lyser. Du ser jorda ovenfra, med små lys der det bor jøder.'],
      ['forteller', 'Det bor rundt 15 millioner jøder i verden. Det er færre enn det bor mennesker i Nederland.'],
      ['forteller', 'De fleste bor i Israel og i USA. Mange bor også i Frankrike, Canada, Storbritannia, Argentina og Russland.'],
      ['forteller', 'Gjennom historien har jøder flyttet mange ganger, ofte fordi de ble forfulgt. At et folk bor spredt i mange land, kalles diaspora.'],
      ['forteller', 'I Norge bor det rundt 1400 jøder. Det finnes to jødiske menigheter, med synagoger i Oslo og Trondheim.'],
    ],
    q: {
      by: 'forteller', q: 'Omtrent hvor mange jøder bor det i verden i dag?',
      options: ['Rundt 15 millioner', 'Rundt 1,5 milliarder', 'Rundt 15 tusen', 'Rundt 150 millioner'],
      correct: 0,
      explain: 'Tallene er avrundet. Jødedommen er en liten religion i antall, men har hatt stor betydning for kristendom og islam.',
    },
    term: 'diaspora_v',
  },
  regel: {
    year: 'Mange tider og steder', place: 'Den gylne regel',
    pics: ['img/k8j_regel.svg'],
    slides: [
      ['forteller', 'Steinen lyser. Rundt deg står mennesker fra ulike tider og religioner. De sier nesten det samme.'],
      ['forteller', 'I jødedommen er Hillels svar kjent: Det du ikke vil at andre skal gjøre mot deg, skal du ikke gjøre mot andre.'],
      ['forteller', 'I Det nye testamentet sier Jesus at du skal gjøre mot andre det du vil at de skal gjøre mot deg.'],
      ['forteller', 'Lignende tanker finnes i islam, hinduisme, buddhisme og hos den kinesiske tenkeren Konfutse – og i humanismen.'],
      ['forteller', 'Det betyr ikke at alle religioner er like. Men det viser at mange har kommet fram til den samme tanken om hvordan vi bør behandle hverandre.'],
    ],
    q: {
      by: 'forteller', q: 'Hva sier den gylne regel?',
      options: [
        'At du skal behandle andre slik du selv vil bli behandlet',
        'At du skal tilgi alle som gjør deg urett',
        'At den eldste alltid har rett',
        'At du bare skal hjelpe dem som hjelper deg',
      ],
      correct: 0,
      explain: 'Regelen finnes i mange religioner og livssyn, ofte med litt ulik formulering.',
    },
    term: 'gylne_regel',
  },
};
