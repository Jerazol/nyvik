// Oppdrag 4: To tekster om å stå utenfor (uke 48–49). Ánde har oversatt et minne som bestemora hans, Biret,
// har skrevet på nordsamisk. Eleven leser oversettelsen, sammenligner den med «Benken» på en tavle med to
// sirkler og tenker over hva tida og oversettelsen gjør med teksten.
// SAMISK GJENNOMGANG: Birets tekst og Ándes replikker om nordsamisk skal leses av en samisk fagperson
// (docs/norsk-plan.md, standard 5). Spillet viser ingen nordsamiske setninger.
export default {
  title: 'To tekster om å stå utenfor',
  ande: [
    ['ande', 'Hei! Bestemor Biret har skrevet ned et minne fra første skoledag. Hun skrev det på nordsamisk, og jeg har oversatt det til norsk.'],
    ['ande', 'Det var vanskeligere enn jeg trodde. Noen ord har ingen norsk tvilling. Da måtte jeg velge.'],
    ['ande', 'Les det. Jeg tror det passer sammen med «Benken» fra tentamen.'],
  ],
  les: { prompt: 'Les Birets minne i Ándes oversettelse. Bla gjennom alle sidene.' },
  andeMid: [['ande', 'Nå har du to tekster om å stå utenfor. La oss sammenligne dem på tavla.']],
  venn: {
    prompt: 'Legg hvert kort der det passer: bare «Benken», felles for begge, eller bare «Det første ordet».',
    a: '«Benken»', b: '«Det første ordet»', both: 'Felles',
    cards: [
      { t: 'Noen står utenfor på skolen', where: 'both', hint: 'Både Aron og Biret står utenfor.' },
      { t: 'Noen ler av den som er ny', where: 'both', hint: 'Mia og venninnene ler – og jentene ved vinduet ler.' },
      { t: 'Handler om å høre til', where: 'both', hint: 'Begge tekstene handler om hvem som hører til.' },
      { t: 'Tredjepersonsforteller', where: 'a', hint: '«Benken» forteller om Ida med «hun».' },
      { t: 'Hovedpersonen er med i gruppa', where: 'a', hint: 'Ida er en av de fire på benken.' },
      { t: 'Noen går over til den som er alene', where: 'a', hint: 'Ida setter seg ved siden av Aron.' },
      { t: 'Førstepersonsforteller som ser tilbake', where: 'b', hint: 'Biret skriver «jeg», og hun er gammel når hun skriver.' },
      { t: 'Språket skiller hovedpersonen fra de andre', where: 'b', hint: 'Biret kunne ikke norsk den første skoledagen.' },
      { t: 'En voksen gir trøst', where: 'b', hint: 'Det er mormora som trøster.' },
      { t: 'Teksten er oversatt', where: 'b', hint: 'Ánde har oversatt bestemora sin tekst fra nordsamisk.' },
    ],
    done: 'Riktig! Felles tema, men ulik forteller, ulik synsvinkel og ulik tid.',
  },
  q_tid: {
    by: 'ande', q: 'Bestemor begynte på skolen for over 90 år siden. Hvordan merker vi tida i teksten hennes?',
    options: ['Skolen brukte bare norsk, og hun måtte lære språket for å forstå undervisningen', 'Det står et årstall i hver setning', 'Hun bruker mye ungdomsspråk fra i dag', 'Vi merker ikke tida i det hele tatt'],
    correct: 0,
    explain: 'På den tida skulle samiske barn lære norsk på skolen, og samisk ble ikke brukt i undervisningen. Det kalles fornorskingspolitikken.',
    why: [null,
      'Teksten har ingen årstall. Tida merker vi på det hun forteller om skolen.',
      'Bestemor skriver om da hun var sju år, og språket hennes er ikke ungdomsspråk.',
      'Tida merkes godt: Hun forteller om en skole der bare norsk ble brukt.'],
  },
  oversett: {
    by: 'ande', prompt: 'Bestemor brukte et ord som betyr både «å høre til» og «å være hjemme». Det finnes ikke på norsk. Hva ville du gjort?',
    options: [
      'Valgt ett av de norske ordene og forklart resten med en ekstra setning',
      'Latt det samiske ordet stå, og forklart det i en fotnote',
      'Valgt det norske ordet som passer best der, og sagt fra til bestemor',
    ],
    done: 'Alle tre er vanlige valg blant oversettere. Det viktigste er at du vet at du velger.',
  },
  andeDone: [
    ['ande', 'Jeg gjorde nesten det samme. Bestemor leste oversettelsen to ganger. Så sa hun at den var god, men at den var min nå.'],
    ['ande', 'Viken sa at sensor er her i dag. Du skal ha fagsamtale i samtalerommet – det er inn gjennom klasserommet.'],
  ],
  choiceText: 'Du sammenlignet «Benken» med Birets minne i Ándes oversettelse og tenkte over hva en oversetter må velge.',
  obj: {
    step_ande: 'Snakk med Ánde i Skuleavisa.',
  },
};
