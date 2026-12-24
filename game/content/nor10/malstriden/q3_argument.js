// Norsk 10. trinn, akt 3, Q3 – Argumentene. I redaksjonen leser eleven leserinnleggene fra Kaja (nynorsk)
// og Bjørn Aasen (bokmål), merker påstand, argumenter og motargument, og sorterer setninger etter etos,
// patos og logos. Begge innleggene er skrevet for spillet; saken er oppdiktet.
export default {
  sanderOut: [
    ['sander', 'To leserinnlegg, to sider. Jeg vil at temanummeret skal være rettferdig. Kom inn, så leser vi dem.'],
  ],
  fadeIn: 'Du går opp trappa til redaksjonen …',
  kaja: [
    ['kaja', 'Her er innlegget mitt. Les det som ein redaktør: Kva meiner eg, og kvifor?'],
    ['sander', 'Merk påstanden, de to argumentene og motargumentet. Et godt innlegg har alle tre.'],
  ],
  lesKaja: {
    prompt: 'Les Kajas leserinnlegg. Merk påstanden, de to argumentene og motargumentet hun svarer på.',
    mark: {
      unit: 'sentence', explain: 'Velg en farge, og trykk på en setning for å merke den.',
      hint: 'Påstanden står ofte tidlig. Argumentene begynner gjerne med «For det første» og «For det andre». Motargumentet starter ofte med «Nokon vil kanskje seie …».',
      cats: [
        { id: 'pastand', label: 'Påstand', color: '#f6c85f', need: 1, accept: ['k1'] },
        { id: 'argument', label: 'Argument', color: '#8fd18f', need: 2, accept: ['k3', 'k6'] },
        { id: 'motargument', label: 'Motargument', color: '#f19c8f', need: 1, accept: ['k10'] },
      ],
    },
    doneLabel: 'Ferdig ▸',
  },
  kajaAfter: [
    ['kaja', 'Ser du? Eg svarar på det dei andre kjem til å seie, før dei får seie det.'],
    ['sander', 'Smart. Nå Bjørn Aasen. Han er uenig med deg, Kaja.'],
    ['kaja', 'Han er ikkje uenig i alt. Det er det som er så irriterande.'],
  ],
  lesAasen: {
    prompt: 'Les innlegget til Bjørn Aasen. Merk påstanden, de to argumentene og motargumentet.',
    mark: {
      unit: 'sentence', explain: 'Velg en farge, og trykk på en setning for å merke den.',
      hint: 'Se etter «Jeg mener», «For det første», «For det andre» og «Noen mener …».',
      cats: [
        { id: 'pastand', label: 'Påstand', color: '#f6c85f', need: 1, accept: ['a2'] },
        { id: 'argument', label: 'Argument', color: '#8fd18f', need: 2, accept: ['a3', 'a6'] },
        { id: 'motargument', label: 'Motargument', color: '#f19c8f', need: 1, accept: ['a9'] },
      ],
    },
    doneLabel: 'Ferdig ▸',
  },
  appell: [
    ['sander', 'Begge vil overbevise. Men de gjør det på ulike måter. Har du hørt om etos, patos og logos?'],
    ['ande', 'Etos er at du stoler på den som skriver. Patos er følelser. Logos er fakta og fornuft.'],
  ],
  // nolint: the cards quote both letters (Kaja nynorsk, Aasen bokmål) word for word
  sort: {
    by: 'sander', nolint: true,
    prompt: 'Hvilken appellform bruker setningene mest?',
    categories: ['Etos (troverdighet)', 'Patos (følelser)', 'Logos (fakta og fornuft)'],
    items: [
      ['«Jeg har bodd i Nyvik i over tretti år, og jeg har sittet i kommunestyret i åtte.»', 0],
      ['«Eg har skrive nynorsk sidan første klasse.»', 0],
      ['«Tenk deg at barnebarna våre berre møter nynorsk i ei gammal lærebok på eit loft.»', 1],
      ['«… ingen skal føle seg som gjest i sin egen kommune.»', 1],
      ['«Ifølgje tal frå Språkrådet har berre om lag tolv prosent av elevane … nynorsk som hovudmål.»', 2],
      ['«Ifølge språkloven kan en kommune velge nynorsk eller bokmål, eller la være å velge og være nøytral.»', 2],
    ],
    done: 'Riktig! De beste innleggene bruker alle tre, men ikke for mye av én.',
  },
  q_motargument: {
    by: 'sander', q: 'Hvorfor tar både Kaja og Aasen med et motargument?',
    options: ['Det viser at de har tenkt på den andre siden, og det gjør dem mer troverdige', 'For å gjøre teksten lengre', 'Fordi de egentlig er enige med motparten', 'Fordi det er forbudt å la være'],
    correct: 0,
    explain: 'Når du svarer på et motargument, viser du at du kjenner saken. Det styrker etos, og du tar luften ut av motpartens beste argument.',
  },
  q_saklig: {
    by: 'kaja', q: 'Kva er det beste dømet på ein sakleg argumentasjon?',
    options: ['«Ifølgje språklova kan kommunen velje å vere nøytral.»', '«Alle som skriv bokmål, er late.»', '«Nynorsk er stygt, alle veit det.»', '«Bjørn Aasen er for gammal til å forstå dette.»'],
    correct: 0,
    explain: 'Eit sakleg argument held seg til saka og kan grunngjevast. Dei andre går etter personar eller kjensler utan grunn.',
  },
  outro: [
    ['sander', 'Nå vet du hvordan et leserinnlegg er bygd. Neste steg: Du skriver ditt eget.'],
  ],
  choiceText: 'Du fant påstand, argumenter og motargument i leserinnleggene til Kaja og Bjørn Aasen, og sorterte setninger etter etos, patos og logos.',
  obj: {
    sander: 'Gå inn i redaksjonen med Sander.',
    kaja: 'Les Kajas innlegg – snakk med Kaja i sofakroken.',
    sander2: 'Les innlegget til Bjørn Aasen med Sander ved tavla.',
  },
};
