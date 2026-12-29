// Oppdrag 6: Platene – platetektonikk (uke 38–39). Kristian sitter på kafeen med et program som
// simulerer plategrenser (ui/nat/plater.js): dra plater fra hverandre, mot hverandre og forbi hverandre,
// og plasser Island, Himalaya, Andesfjellene og San Andreas-forkastningen på kartet. To spørsmål.
// Replikker er [hvem, tekst]. Ingvild, Tiril og Kaja skriv nynorsk; Kristian, Even og fortelleren skriver bokmål.
export default {
  title: 'Platene',
  call: [
    ['even', 'Kristian sitter på kafeen med et program der man kan dytte kontinenter rundt. Det må jeg prøve. Bli med!'],
  ],
  kristian1: [
    ['kristian', 'Velkommen! Wegener hadde rett i at kontinentene flytter seg. Men det er ikke bare kontinentene – det er hele plater.'],
    ['kristian', 'Jordskorpa og den øverste delen av mantelen er delt i sju store plater og mange mindre. De flyter på den varme, seige mantelen og flytter seg noen centimeter i året.'],
    ['even', 'Og hva skjer der platene møtes?'],
    ['kristian', 'Det kommer an på hvilken vei de beveger seg. Prøv selv.'],
  ],
  plater: {
    by: 'kristian',
    prompt: 'Prøv alle fire knappene. Hva skjer ved plategrensen?',
    topView: 'Sett ovenfra',
    modes: [
      { id: 'fra', button: '← → Fra hverandre', result: 'Platene glir fra hverandre. Magma stiger opp og blir til ny havbunn: en midthavsrygg, med vulkaner og små jordskjelv.' },
      { id: 'hav', button: '→ ← Havbunn mot kontinent', result: 'Den tunge havbunnsplata synker ned under den lette kontinentalplata. Det blir en djuphavsgrøft, jordskjelv og en fjellkjede med vulkaner.' },
      { id: 'kont', button: '→ ← Kontinent mot kontinent', result: 'Ingen av platene synker – de er for lette. Skorpa krølles og presses opp i en høy fjellkjede, og det blir mange jordskjelv.' },
      { id: 'forbi', button: '⇄ Forbi hverandre', result: 'Platene gnisser mot hverandre langs en forkastning. Spenningen bygger seg opp – og utløses i jordskjelv.' },
    ],
    map: 'Hva slags plategrense finner vi ved {place}? Velg en av knappene.',
    wrong: 'Ikke helt.',
    places: [
      { name: 'Island', lon: -19, lat: 65, mode: 'fra', dy: -4, hint: 'Island ligger midt på en rygg i Atlanterhavet.', right: 'Island ligger på Den midtatlantiske ryggen, der to plater glir fra hverandre.' },
      { name: 'Himalaya', lon: 84, lat: 28, mode: 'kont', hint: 'India er et kontinent som presses inn i Asia.', right: 'India presses inn i resten av Asia. Himalaya vokser fortsatt litt hvert år.' },
      { name: 'Andesfjellene', lon: -70, lat: -15, mode: 'hav', hint: 'Utenfor kysten av Sør-Amerika ligger en havbunnsplate.', right: 'Havbunnsplata i Stillehavet synker ned under Sør-Amerika. Derfor har Andes både høye fjell og vulkaner.' },
      { name: 'San Andreas', lon: -120, lat: 36, mode: 'forbi', hint: 'Her ligger to plater side om side og glir hver sin vei.', right: 'Langs San Andreas-forkastningen i California glir to plater forbi hverandre. Det gir jordskjelv.' },
    ],
    done: 'Alle fire stedene er plassert. Jordskjelv og vulkaner ligger nesten alltid langs plategrensene.',
  },
  q_moetes: {
    by: 'kristian', q: 'Hva skjer der to plater beveger seg mot hverandre?',
    options: [
      'Det blir fjellkjeder og jordskjelv – og en havbunnsplate kan synke ned under en kontinentalplate',
      'Platene stopper, og ingenting skjer',
      'Det blir alltid laget ny havbunn',
      'Jorda blir litt større',
    ],
    correct: 0,
    explain: 'Der plater møtes, blir skorpa enten presset opp i fjell, eller den tyngste plata synker ned i mantelen. Begge deler gir jordskjelv.',
    why: [null,
      'Platene fortsetter å presse mot hverandre i millioner av år. Spenningen må utløses på en eller annen måte.',
      'Ny havbunn blir laget der plater glir fra hverandre, ikke der de presses sammen.',
      'Jorda vokser ikke. Der ny havbunn lages ett sted, forsvinner gammel havbunn ned i mantelen et annet sted.'],
  },
  q_island: {
    by: 'kristian', q: 'Hvorfor har Island vulkaner?',
    options: [
      'Island ligger på Den midtatlantiske ryggen, der to plater glir fra hverandre og magma kommer opp',
      'Island ligger der to kontinenter kolliderer',
      'Island ligger nær Nordpolen',
      'Det er varme kilder på Island som lager vulkaner',
    ],
    correct: 0,
    explain: 'Under Island kommer det i tillegg ekstra varmt materiale opp fra dypet (en varm flekk). Derfor ligger Island over havet, mens resten av ryggen er under vann.',
    why: [null,
      'Island er ikke et sted der kontinenter krasjer. Der kontinenter møtes, blir det høye fjellkjeder som Himalaya.',
      'Svalbard og Grønland ligger enda nærmere Nordpolen, uten slike vulkaner. Det er ikke kulda eller breddegraden som avgjør.',
      'Det er omvendt: De varme kildene får varmen sin fra magma under bakken. Tenk på hvorfor magmaen kommer opp akkurat her.'],
  },
  outro: [
    ['kristian', 'Norge ligger midt på en plate i dag. Derfor er skjelvene her små, som det vi kjente forleden.'],
    ['kristian', 'Men slik har det ikke alltid vært. Berget i Nyvik husker en kollisjon. Neste gang skal jeg vise dere – ved lovsteinen.'],
    ['even', 'En kollisjon? Her? Nå må jeg vite mer.'],
  ],
  waitEven: ['even', 'Kristian sitter ved bordet ute på kafeen. Jeg venter på tur.'],
  choiceText: 'I platesimulatoren dro du plater fra hverandre, mot hverandre og forbi hverandre – og plasserte Island, Himalaya, Andesfjellene og San Andreas-forkastningen på kartet.',
  obj: {
    step_kristian: 'Gå til Kristian på kafeen.',
  },
};
