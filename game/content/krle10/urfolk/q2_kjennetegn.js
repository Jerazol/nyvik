// Oppdrag 2 – Kjennetegn. Ánde og mora hans, Elle, tar eleven med på Storfjellet. På fem steder forteller de
// hvordan familien deres snakker om landet – med egne ord, om sin egen familie. Eleven kobler fortellingene til
// typiske kjennetegn ved urfolksreligioner, avviser en «felle» og svarer på to spørsmål.
// UTKAST: fortellingene er oppdiktet og skal gjennomgås av en samisk fagperson (k10-1-03, k10-1-10).
export default {
  call: [
    ['forteller', 'Lørdag morgen. Ánde og mora hans, Elle, har lovet å ta deg med på Storfjellet. Podkastopptakeren ligger i lomma.'],
  ],
  meet: [
    ['ande', 'Klar? Mamma kjører. Det tar en halvtime opp til fjellet.'],
    ['elle', 'Hei! Ánde sier du vil høre hvordan vi snakker om landet. Jeg kan fortelle hva familien min sier. Ikke hva alle samer mener – vi er ikke enige om alt, vi heller.'],
  ],
  travel: 'Bilen svinger opp grusveien. Lyngen er blitt rød og gul, og høsten er på vei over fjellet.',
  arrive: [
    ['elle', 'Her parkerer vi. Følg stien. Vi stopper noen steder underveis.'],
  ],
  // the five stops on the walk (in order); each ends with a note in the notebook
  stops: [
    { by: 'ande', label: 'Hør på Ánde ved varden', lines: [
      ['ande', 'Ser du vannet der borte, og haugen bak? Alle har navn. Bestemor Biret lærte meg dem da jeg var liten.'],
      ['ande', 'Navnene forteller hvem som har vært her, og hva som skjedde. Det står ikke i noen bok. Det er fortalt fra én generasjon til den neste.'],
      ['du', 'Så kartet ligger i hodet ditt?'],
      ['ande', 'Noe av det. Resten ligger i hodet til bestemor. Derfor spør jeg henne mye.'],
    ], note: 'Navnene på stedene er fortalt fra generasjon til generasjon.' },
    { by: 'elle', label: 'Hør på Elle ved bekken', lines: [
      ['elle', 'Året vårt følger reinen: kalving om våren, sommerbeite, slakting om høsten, vinterbeite – og så begynner det igjen.'],
      ['elle', 'Besteforeldrene mine snakket om åtte årstider, ikke fire. Vår-vinter, vår, vår-sommer, sommer, og så videre.'],
      ['elle', 'Tida går rundt, som et hjul, mer enn den går rett fram som en linje.'],
    ], note: 'Året går i ring og følger reinen.' },
    { by: 'elle', label: 'Hør på Elle ved vannet', lines: [
      ['elle', 'Når bestefaren min kom hit om våren, snakket han til fjellet. Som til en gammel kjenning.'],
      ['elle', 'Han sa at alt rundt oss har sitt eget liv – vannet, steinene, vinden. Jeg vet ikke om han mente det helt bokstavelig.'],
      ['elle', 'Men jeg hilser fortsatt når jeg kommer. Kall det respekt, eller vane. For meg er det begge deler.'],
    ], note: 'Bestefaren til Elle snakket til fjellet: alt har sitt eget liv.' },
    { by: 'ande', label: 'Hør på Ánde ved flyttleia', lines: [
      ['ande', 'Her har familien min flyttet med reinen i mange generasjoner. Det er derfor Storfjellet betyr så mye for oss.'],
      ['ande', 'Når jeg går her, tenker jeg på dem som gikk her før meg. Bestemor sier at vi låner landet – av dem som var før, og av dem som kommer etter.'],
    ], note: 'Forfedrene gikk her før – landet er lånt.' },
    { by: 'elle', label: 'Hør på Elle ved den store steinen', lines: [
      ['elle', 'I gamle kilder står det om ⟨noaidi⟩: en som kunne være mellommann mellom menneskene og det usynlige, og som kunne hjelpe når noen var syke.'],
      ['elle', 'Men det meste vi vet, er skrevet ned av prester og misjonærer som ville få slutt på det. Så vi vet mindre enn mange tror.'],
      ['elle', 'Og det som er sant om én samisk tradisjon, er ikke nødvendigvis sant om en annen.'],
    ], note: 'Noaidien var en religiøs spesialist – men kildene er skrevet av misjonærer.' },
  ],
  felle: [
    ['elle', 'En turist spurte meg en gang, helt ærlig: «Dere urfolk tror vel det samme alle sammen?»'],
  ],
  q_felle: {
    by: 'elle', q: '«Alle urfolk tror det samme.» Hva er riktig å svare?',
    options: [
      'Nei. Det finnes tusenvis av urfolk med svært ulike tradisjoner, og mange er også kristne, muslimer eller ikke-religiøse',
      'Ja, alle urfolk har den samme naturreligionen',
      'Ja, men bare de som bor i Arktis',
      'Det vet ingen, fordi urfolk ikke har religion',
    ],
    correct: 0,
    explain: 'Urfolksreligioner har noen typiske trekk, men de er like forskjellige som folkene selv. Mange som tilhører et urfolk, har en annen tro – eller ingen.',
  },
  sort: {
    by: 'elle',
    prompt: 'Koble hver fortelling fra turen til et typisk kjennetegn ved urfolksreligioner.',
    categories: ['Muntlig tradisjon', 'Syklisk tid', 'Besjelet natur', 'Forfedre', 'Religiøs spesialist', 'Hellige steder'],
    items: [
      ['Navnene på stedene er fortalt fra generasjon til generasjon', 0],
      ['Året går i ring og følger reinen', 1],
      ['Vannet, steinene og vinden har sitt eget liv', 2],
      ['De som gikk her før, hører med', 3],
      ['Noaidien som mellommann og hjelper', 4],
      ['Noen steder går familien alltid stille forbi', 5],
    ],
    done: 'Riktig koblet. Husk at dette er typiske trekk – ikke en oppskrift som passer på alle.',
  },
  q_kjennetegn: {
    by: 'ande', q: 'Hvilke tre er typiske kjennetegn ved mange urfolksreligioner? Velg tre.',
    options: ['Muntlig tradisjon', 'En hellig bok som alle må lese', 'Besjelet natur', 'Én felles leder for alle troende', 'Hellige steder i naturen'],
    correct: [0, 2, 4],
    explain: 'Mange urfolksreligioner er fortalt muntlig, ser naturen som levende og har hellige steder i landskapet. Hellige bøker og én felles leder er ikke typisk.',
  },
  q_ordet: {
    by: 'elle', q: 'Hvorfor synes mange at «naturreligion» er et vanskelig ord?',
    options: [
      'Det kan få svært ulike tradisjoner til å høres like ut, og det ble ofte brukt av utenforstående som så ned på dem',
      'Fordi urfolksreligioner ikke har noe med natur å gjøre',
      'Fordi ordet er for nytt',
      'Fordi det bare passer på samisk religion',
    ],
    correct: 0,
    explain: 'Lærebøkene bruker ordet, men mange foretrekker «urfolksreligion» eller «etnisk religion». Hvem som har laget ordene, er et spørsmål om definisjonsmakt.',
  },
  end: [
    ['elle', 'Det siste stedet vil jeg vise deg selv. Kom. Vi går bort til utsiktspunktet ved stien.'],
  ],
  clip: ['elle', 'Jeg kan fortelle hva familien min sier. Ikke hva alle samer mener.', 'Elle på Storfjellet'],
  choiceText: 'På Storfjellet hørte du hvordan Elle og Ánde snakker om landet, og du koblet fortellingene til typiske kjennetegn ved urfolksreligioner.',
  obj: {
    step_ande: 'Møt Ánde ved fontena.',
    step_stopp: 'Følg stien og hør på Elle og Ánde ({n} av 5).',
    step_slutt: 'Snakk med Elle om det dere har hørt.',
  },
};
