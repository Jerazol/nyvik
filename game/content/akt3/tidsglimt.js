// Tidsglimt i akt III: valgfrie dypdykk som går lenger enn læreplanen.
export default {
  eidsvoll: {
    year: '1814', place: 'Eidsvoll', pics: [{ src: 'img/foto/eidsvoll_1814_wergeland.jpg', cls: 'photo', alt: 'Maleri av riksforsamlingen på Eidsvoll: mange menn i en sal, én står og taler.', credit: '«Riksforsamlingen på Eidsvoll 1814». Maleri av Oscar Wergeland, 1885 / Stortinget' }],
    slides: [
      ['forteller', 'Steinen lyser, og du står i en sal på Eidsvoll i 1814. Rundt deg sitter 112 menn og diskuterer.'],
      ['forteller', 'Norge har nettopp blitt skilt fra Danmark. Nå skal landet få sin egen grunnlov – den viktigste loven av alle.'],
      ['forteller', 'Grunnloven blir vedtatt 16. mai og datert og signert 17. mai 1814. Den deler makta i tre: en nasjonalforsamling (Stortinget), en konge og domstoler. Derfor feirer vi 17. mai.'],
      ['forteller', 'Men ikke alle fikk være med å bestemme. Bare noen menn fikk stemmerett. Først i 1898 fikk alle menn stemmerett, og alle kvinner i 1913.'],
    ],
    q: {
      by: 'forteller', q: 'Hvorfor feirer vi 17. mai i Norge?',
      options: ['Fordi Grunnloven ble datert og signert 17. mai 1814', 'Fordi kvinner fikk stemmerett', 'Fordi Stortinget ble bygget', 'Fordi Norge fikk sin første konge'],
      correct: 0, explain: 'Grunnloven fra 1814 er en av de eldste grunnlovene i verden som fortsatt er i bruk.',
    },
    term: 'grunnloven',
  },
  montesquieu: {
    year: '1748', place: 'Frankrike', pics: [{ src: 'img/g_montesquieu.svg', alt: 'Tegning av Montesquieu i profil, med grått krøllete hår og en gul kappe, ved siden av en figur der den lovgivende, den utøvende og den dømmende makta kontrollerer hverandre.', credit: 'Tegning etter portrett av Montesquieu, Versailles (fri for opphavsrett)' }],
    slides: [
      ['forteller', 'Steinen lyser, og du er i en fransk bibliotekssal i 1748. En mann i parykk skriver med fjærpenn.'],
      ['forteller', 'Han heter Montesquieu. I boka «Om lovenes ånd» skriver han at makta i et land bør deles i tre: den lovgivende, den utøvende og den dømmende.'],
      ['forteller', 'Hvis én person har all makt, kan den misbrukes. Når makta er delt, kan de tre maktene holde hverandre i sjakk.'],
      ['forteller', 'Ideene hans inspirerte grunnlovene i USA, Frankrike – og Norge i 1814.'],
    ],
    q: {
      by: 'forteller', q: 'Hva var Montesquieus viktigste idé?',
      options: ['At makta bør deles i tre, slik at den ikke kan misbrukes', 'At kongen bør ha all makt', 'At alle land bør være republikker', 'At domstolene bør lage lovene'],
      correct: 0, explain: 'Dette kalles maktfordelingsprinsippet. Det er en grunnstein i norsk styresett.',
    },
    term: 'montesquieu',
  },
  sameting: {
    year: '1989', place: 'Karasjok', pics: [{ src: 'img/g_sameting.svg', alt: 'Tegning av Sametinget i Karasjok sett ovenfra: en buet bygning med blått tak rundt en høy, lavvoformet plenumssal i tre.', credit: 'Tegning etter foto av Sámediggi/Sametinget, CC BY 2.0' }],
    slides: [
      ['forteller', 'Steinen lyser, og du står i en stor sal formet som en lavvo. Du er i Sametinget i Karasjok.'],
      ['forteller', 'Samene er et urfolk i Norge, Sverige, Finland og Russland. De har levd her i tusenvis av år, med eget språk og egen kultur.'],
      ['forteller', 'Sametinget i Norge ble åpnet i 1989. Det er et folkevalgt organ med 39 representanter, valgt av samer som har meldt seg inn i Sametingets valgmanntall.'],
      ['forteller', 'Sametinget arbeider for samisk språk, kultur og samfunnsliv, og skal bli hørt i saker som angår samene.'],
    ],
    q: {
      by: 'forteller', q: 'Hva er Sametinget?',
      options: ['Et folkevalgt organ for samene i Norge', 'En domstol for samiske saker', 'Et departement i regjeringen', 'Et museum i Karasjok'],
      correct: 0, explain: 'Sametinget gir samene en egen folkevalgt stemme i Norge.',
    },
    term: 'sametinget',
  },
  budsjett: {
    year: 'Statsbudsjettet', place: 'Stortinget', pics: ['img/g_budsjett.svg'],
    slides: [
      ['forteller', 'Steinen lyser. Foran deg ligger statsbudsjettet – planen for hva staten skal bruke penger på neste år.'],
      ['forteller', 'Regjeringen foreslår budsjettet, og Stortinget vedtar det. Det handler om flere tusen milliarder kroner!'],
      ['forteller', 'Tenk deg at hele budsjettet var 100 kroner. Hvordan ville du fordelt dem?'],
    ],
    interactive: 'budsjett',
    title: 'Fordel 100 kroner',
    posts: [
      { name: 'Folketrygden (pensjon, sykepenger, trygd)', real: 30 },
      { name: 'Kommunene (skole, barnehage, eldreomsorg)', real: 10 },
      { name: 'Sykehusene', real: 10 },
      { name: 'Utdanning og forskning', real: 5 },
      { name: 'Forsvaret', real: 5 },
      { name: 'Veier, tog og kollektivtrafikk', real: 5 },
      { name: 'Alt annet (politi, domstoler, bistand, kultur …)', real: 35 },
    ],
    compare: 'Grønn stolpe viser omtrent hvordan staten fordeler pengene (avrundede tall). Den største posten er folketrygden – pensjoner og trygd til folk som trenger det.',
    after: [['forteller', 'Det finnes ikke ett riktig svar. Hvordan pengene fordeles, avhenger av hvilke verdier vi mener er viktigst – og derfor er budsjettet ofte det partiene er mest uenige om.']],
    q: {
      by: 'forteller', q: 'Hvem vedtar statsbudsjettet?',
      options: ['Stortinget', 'Statsministeren alene', 'Høyesterett', 'Kongen'],
      correct: 0, explain: 'Regjeringen foreslår, Stortinget vedtar. Slik har folkets representanter kontroll med pengene.',
    },
    term: 'statsbudsjettet',
  },
};
