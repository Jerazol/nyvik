// Tidsglimt for KRLE 8. trinn, akt IV – Minnet (valgfrie fordypninger ved de blå steinene).
// Holocaust-fordypningene er IKKE tidsglimt (de gir poeng og har spørsmål): De er rolige plakater i museet.
// Årstall og opplysninger står på faktalista (docs/fakta/krle8_minnet.json) og må faktasjekkes.
export default {
  wergeland: {
    year: '1839–1851', place: 'Christiania',
    pics: ['img/k8m_wergeland.svg'],
    slides: [
      ['forteller', 'Steinen lyser. Du står i en trang gate i Christiania. En mann med en bunke papirer går forbi i full fart.'],
      ['forteller', 'Det er dikteren Henrik Wergeland. Han mente at jødeparagrafen var urettferdig og i strid med frihetstankene i Grunnloven.'],
      ['forteller', 'Han skrev skrifter og dikt om saken. I 1839 sendte han et forslag til Stortinget om å fjerne forbudet.'],
      ['forteller', 'Forslaget fikk flertall flere ganger, men ikke de to tredjedelene som trengs for å endre Grunnloven. Wergeland døde i 1845.'],
      ['forteller', 'Seks år etter, i 1851, ble forbudet opphevet. Noen år senere reiste jøder i Sverige et minnesmerke på graven hans som takk.'],
    ],
    q: {
      by: 'forteller', q: 'Hva kjempet Henrik Wergeland for?',
      options: ['At jøder skulle få komme inn i Norge', 'At Norge skulle få egen konge', 'At Grunnloven skulle avskaffes', 'At bare lutheranere skulle få stemme'],
      correct: 0,
      why: [null,
        'Norge fikk egen konge i 1905, lenge etter at Wergeland døde. Saken hans var en paragraf i Grunnloven.',
        'Wergeland var glad i Grunnloven. Han ville bare fjerne én del av den som han mente var urettferdig.',
        'Han kjempet for det motsatte: at frihet og rettferdighet skulle gjelde alle, uansett religion.'],
      explain: 'Wergeland kjempet for å oppheve jødeparagrafen. Han fikk ikke oppleve at det skjedde.',
    },
    term: 'wergeland',
  },
  unnskyldning: {
    year: '2012', place: 'Oslo',
    pics: ['img/k8m_minne.svg'],
    slides: [
      ['forteller', 'Steinen lyser. Det er 27. januar 2012, Den internasjonale minnedagen for Holocaust. Det er 70 år siden deportasjonen.'],
      ['forteller', 'Statsministeren holder en tale. Han sier at nordmenn deltok i arrestasjonene og deportasjonen av jøder, og at det er på tide å si unnskyld.'],
      ['forteller', 'Etter krigen hadde mange ment at skylden bare lå hos tyskerne. Men norske politifolk, lensmenn og drosjesjåfører var med.'],
      ['forteller', 'Noen år før hadde staten gitt et økonomisk oppgjør for eiendom som ble tatt fra jødene under krigen.'],
      ['forteller', 'En unnskyldning endrer ikke det som skjedde. Men den viser at et land kan se på sin egen historie og ta ansvar.'],
    ],
    q: {
      by: 'forteller', q: 'Hva ba statsministeren om unnskyldning for i 2012?',
      options: [
        'At nordmenn deltok i arrestasjonene og deportasjonen av jøder',
        'At Norge tapte krigen i 1940',
        'At jødeparagrafen ble opphevet',
        'At det ikke fantes synagoger i Norge',
      ],
      correct: 0,
      why: [null,
        'En statsminister ber ikke om unnskyldning for å tape en krig. Unnskyldningen gjaldt noe nordmenn selv var med på.',
        'At jødeparagrafen ble opphevet, var en god ting. Det er ikke noe å be om unnskyldning for.',
        'Det fantes synagoger i Norge både før og etter krigen. Unnskyldningen gjaldt det som skjedde i 1942.'],
      explain: 'Unnskyldningen handlet om at nordmenn var med på arrestasjonene og deportasjonen, ikke bare tyske soldater.',
    },
    term: 'unnskyldning',
  },
  minoritet: {
    year: 'I dag', place: 'Norge',
    pics: ['img/k8m_minoritet.svg'],
    slides: [
      ['forteller', 'Steinen lyser. Du ser fem grupper med lang historie i Norge. De er nasjonale minoriteter.'],
      ['forteller', 'Jøder, kvener/norskfinner, skogfinner, rom og romani/tatere. Alle har bodd i Norge i minst 100 år.'],
      ['forteller', 'Norge har lovet å verne kulturen, språket og rettighetene deres, blant annet gjennom en europeisk avtale.'],
      ['forteller', 'Flere av gruppene har opplevd hard behandling fra staten og fra folk, også etter krigen. Romani/tatere ble for eksempel utsatt for tvang og fornorskning.'],
      ['forteller', 'Samene er ikke en nasjonal minoritet. De er urfolk, og har egne rettigheter som urfolk.'],
    ],
    q: {
      by: 'forteller', q: 'Hvilken gruppe er IKKE en nasjonal minoritet i Norge?',
      options: ['Samene, som er urfolk', 'Jøder', 'Kvener/norskfinner', 'Skogfinner'],
      correct: 0,
      why: [null,
        'Jøder har bodd i Norge siden 1800-tallet og er en av de fem nasjonale minoritetene.',
        'Kvener/norskfinner har lang historie i Nord-Norge og er en av de fem nasjonale minoritetene.',
        'Skogfinner kom fra Finland på 1500- og 1600-tallet og er en av de fem nasjonale minoritetene.'],
      explain: 'Samene er urfolk. De nasjonale minoritetene er jøder, kvener/norskfinner, skogfinner, rom og romani/tatere.',
    },
    term: 'minoritetsvern',
  },
};
