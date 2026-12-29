// Tidsglimt for naturfag 10. trinn, akt 2 – Arven (valgfrie fordypninger ved de blå steinene).
// Tallene står på faktalista (docs/fakta/nat10_arven.json) og må faktasjekkes.
export default {
  mendel: {
    year: '1865', place: 'Brno',
    slides: [
      ['forteller', 'Steinen lyser. Du står i en klosterhage i byen Brno, i det som i dag er Tsjekkia. En munk står bøyd over rader med erteplanter. Han heter Gregor Mendel.'],
      ['forteller', 'I åtte år har han krysset erter: gule med grønne, glatte med rynkete, høye med lave. Han flytter pollen med en pensel og teller hver eneste ert.'],
      ['forteller', 'Til sammen dyrker han nesten 30 000 erteplanter. I andre generasjon får han 6022 gule og 2001 grønne erter – nesten nøyaktig 3 : 1.'],
      ['forteller', 'Mendel forklarer det med «anlegg» som kommer i par, ett fra hver forelder. Vi kaller dem gener i dag. Men da han la fram arbeidet i 1865, var det nesten ingen som forsto hvor viktig det var.'],
      ['forteller', 'Først i 1900 – 16 år etter at Mendel døde – fant tre forskere arbeidet hans igjen. Nå kalles han genetikkens far.'],
      ['forteller', 'En advarsel: Du har kanskje hørt at tungerulling og løse øreflipper arves som Mendels erter. Det stemmer ikke. Begge påvirkes av mange gener og av miljøet, og eneggede tvillinger kan være ulike. Erter er enklere enn mennesker.'],
    ],
    q: {
      by: 'forteller', q: 'Hvorfor var det så viktig at Mendel telte så mange erter?',
      options: [
        'Med mange erter ser man mønsteret (3 : 1) tydelig, selv om hver enkelt ert er tilfeldig',
        'Fordi klosteret trengte mat',
        'Fordi én ert er nok til å vise et mønster',
        'Fordi han ville vise at tungerulling arves',
      ],
      correct: 0,
      explain: 'Arv handler om sannsynlighet. Med få erter kan tilfeldighetene lure deg – med tusenvis kommer mønsteret fram.',
      why: [null,
        'Mendel dyrket ertene for å forske, ikke for å skaffe mat. Det viktige var tellingen.',
        'Én ert er enten gul eller grønn. Et forholdstall som 3 : 1 ser du bare når du teller mange.',
        'Mendel forsket på erter, ikke mennesker. Og tungerulling arves ikke så enkelt som ertefarge.'],
    },
    term: 'krysningsskjema',
  },
  franklin: {
    year: '1952', place: 'London',
    slides: [
      ['forteller', 'Steinen lyser. Du står i et laboratorium i London i 1952. Kjemikeren Rosalind Franklin sender røntgenstråler gjennom tynne tråder av DNA.'],
      ['forteller', 'Strålene spres og lager et mønster på en fotografisk plate. Sammen med doktorgradsstudenten Raymond Gosling tar hun et bilde som blir kjent som «foto 51»: et tydelig kryss.'],
      ['forteller', 'Krysset viser at DNA er formet som en spiral – en heliks. Franklin målte også hvor tykk den er, og at fosfat-«ryggraden» ligger på utsiden.'],
      ['forteller', 'I januar 1953 fikk James Watson se bildet, uten at Franklin visste om det. Sammen med Francis Crick bygde han modellen av dobbelheliksen. Den ble publisert samme vår.'],
      ['forteller', 'Watson, Crick og Maurice Wilkins fikk nobelprisen i 1962. Franklin døde av kreft i 1958, bare 37 år gammel. I dag regnes hun som en av dem som fant DNA-ets form.'],
    ],
    q: {
      by: 'forteller', q: 'Hva viste «foto 51»?',
      options: [
        'At DNA har form som en spiral (heliks)',
        'Hvordan erter arver farge',
        'At bakterier ikke har cellekjerne',
        'Hvor mange kromosomer et menneske har',
      ],
      correct: 0,
      explain: 'Krysset i røntgenbildet er typisk for en heliks. Det var en av de viktigste brikkene da DNA-modellen ble bygd.',
      why: [null,
        'Det fant Mendel ut med krysninger nesten hundre år før. Franklin tok røntgenbilder av DNA-tråder.',
        'Det ser man i mikroskop. Foto 51 var et røntgenbilde av selve DNA-molekylet.',
        'Et røntgenbilde av DNA-tråder kan ikke telle kromosomer. Bildet sa noe om formen til DNA.'],
    },
    term: 'dna',
  },
  dolly: {
    year: '1996', place: 'Roslin, Skottland',
    slides: [
      ['forteller', 'Steinen lyser. Du står i en sauefjøs utenfor Edinburgh i Skottland i juli 1996. Et lam har nettopp blitt født. Det heter Dolly.'],
      ['forteller', 'Dolly er en klon. Forskerne tok en celle fra juret til en voksen sau og satte cellekjernen inn i en eggcelle der kjernen var fjernet.'],
      ['forteller', 'Det var første gang noen hadde klonet et pattedyr fra en vanlig kroppscelle fra et voksent dyr. Det trengtes 277 forsøk for å få fram ett lam.'],
      ['forteller', 'Nyheten gikk verden rundt i 1997. Mange spurte: Kan man klone mennesker? Bør man? I Norge og mange andre land er det forbudt å klone mennesker.'],
      ['forteller', 'Dolly fikk seks lam på vanlig måte. Hun døde i 2003 av en lungesykdom, seks og et halvt år gammel. I dag står hun utstoppet på et museum i Edinburgh.'],
    ],
    q: {
      by: 'forteller', q: 'Hvorfor var Dolly en klon?',
      options: [
        'Hun hadde nøyaktig de samme genene som sauen cellekjernen kom fra',
        'Hun hadde to mødre og to fedre',
        'Hun var genmodifisert med et gen fra en annen art',
        'Hun var tvilling',
      ],
      correct: 0,
      explain: 'Cellekjernen bærer DNA-et. Dolly fikk hele arvestoffet sitt fra én voksen sau.',
      why: [null,
        'Dolly fikk ikke gener fra en far i det hele tatt. Arvestoffet kom fra én voksen sau.',
        'Dolly fikk ikke noe gen fra en annen art. Hun var en kopi av en sau, ikke en endret sau.',
        'Dolly ble født alene. Hun var en genetisk kopi av en voksen sau som var født mange år før.'],
    },
    term: 'klon',
  },
  // ingen portal: fortelleren forklarer en norsk lov
  genteknologiloven: {
    slides: [
      ['forteller', 'Steinen lyser svakt. På den står det: «Genteknologiloven, 1993».'],
      ['forteller', 'I Norge bestemmer genteknologiloven hvordan genmodifiserte organismer (GMO) kan lages og brukes. Den kom i 1993.'],
      ['forteller', 'Vil noen dyrke eller selge en GMO her, må den godkjennes først. Da skal det ikke bare vurderes om den er trygg for helse og miljø.'],
      ['forteller', 'Loven sier også at det skal legges vekt på om den er til nytte for samfunnet, om den bidrar til bærekraftig utvikling, og om den er etisk forsvarlig. Det er strengere enn i mange andre land.'],
      ['forteller', 'Bioteknologirådet gir råd til myndighetene. Akkurat nå diskuteres det om nye metoder som CRISPR skal reguleres på samme måte som eldre genmodifisering. Det er ikke avgjort.'],
    ],
    q: {
      by: 'forteller', q: 'Hva skal vurderes før en GMO kan godkjennes i Norge?',
      options: [
        'Helse og miljø – og også samfunnsnytte, bærekraft og etikk',
        'Bare om den er billig',
        'Ingenting, alt er lov',
        'Bare om den smaker godt',
      ],
      correct: 0,
      explain: 'Genteknologiloven krever at nytte for samfunnet, bærekraft og etikk vurderes – ikke bare om organismen er trygg.',
      why: [null,
        'Prisen avgjør ikke om en GMO blir godkjent. Loven handler om helse, miljø og om den er etisk forsvarlig.',
        'En GMO må godkjennes før den kan dyrkes eller selges i Norge. Loven er strengere enn i mange andre land.',
        'Smak er ikke noe loven spør om. Den krever at helse, miljø og flere andre forhold vurderes.'],
    },
    term: 'genmodifisering',
  },
};
