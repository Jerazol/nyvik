// Oppdrag 3: Svake verb (uke 39). Dei fire klassane av svake verb (a-, e-, j- og kortverb) som fire «støypeformer»
// på arbeidsbenken, så smir Even og du fortidsformene ved essa. Nokre vanlege sterke verb som bonus.
// Olav skriv nynorsk; Even skriv bokmål (han spør om nynorske former utan å skrive nynorsk sjølv). Faktalista n10n-2-09–14.
export default {
  title: 'Svake verb',
  olav: [
    ['olav', 'Dei svake verba har fire støypeformer. Kvar form gjev sine eigne endingar i fortid.'],
    ['olav', 'A-verb: kaste – kastar – kasta – har kasta. E-verb: kjøpe – kjøper – kjøpte – har kjøpt.'],
    ['olav', 'J-verb: selje – sel – selde – har selt. Og kortverba er berre ei staving: bu – bur – budde – har budd.'],
    ['olav', 'Sjå på notida, så finn du forma: kastar, kjøper, sel, bur.'],
  ],
  sort_verb: {
    by: 'olav',
    prompt: 'Legg kvart verb i rett støypeform. Sjå på notida i parentes.',
    categories: ['a-verb (kastar – kasta)', 'e-verb (kjøper – kjøpte)', 'j-verb (sel – selde)', 'kortverb (bur – budde)'],
    items: [
      ['hoppe (hoppar)', 0], ['snakke (snakkar)', 0], ['lage (lagar)', 0], ['kaste (kastar)', 0],
      ['høyre (høyrer)', 1], ['reise (reiser)', 1], ['kjenne (kjenner)', 1], ['kjøpe (kjøper)', 1],
      ['velje (vel)', 2], ['telje (tel)', 2], ['spørje (spør)', 2], ['selje (sel)', 2],
      ['tru (trur)', 3], ['sy (syr)', 3], ['snu (snur)', 3], ['bu (bur)', 3],
    ],
    hint: 'Notida avslører klassen: -ar gjev a-verb, -er gjev e-verb, ingen ending (sel, vel) gjev j-verb, og eitt kort ord med -r (bur, trur) gjev kortverb.',
    explain: 'A-verba endar på -ar i notid, e-verba på -er. J-verba har ingen ending i notid (sel, vel, tel, spør). Kortverba er éi staving: bur, trur, syr, snur.',
  },
  q_klasse: {
    by: 'olav', q: 'Kva klasse høyrer «velje» til?',
    options: ['j-verb: vel – valde – har valt', 'a-verb: veljar – velja – har velja', 'e-verb: veljer – veljte – har veljt', 'kortverb: velr – veldde – har veldd'],
    correct: 0,
    explain: 'Velje er eit j-verb, som selje og telje: vel – valde – har valt.',
  },
  even: [
    ['even', 'Olav sier at nå skal vi smi fortid. Jeg tar tangen, du tar hammeren.'],
    ['even', 'Presens, preteritum og perfektum. Og husk: på nynorsk heter det «har kasta», ikke «har kastet».'],
  ],
  ordsmia: {
    prompt: 'Smi verbene: Velg endingen i presens, preteritum og perfektum.',
    mode: 'verb', slots: ['presens (i dag)', 'preteritum (i går)', 'perfektum (har …)'], prefix: ['', '', 'har '],
    chips: ['', 'r', 'ar', 'er', 'a', 'de', 'te', 'dde', 't', 'dd'],
    words: [
      { show: 'kaste (a-verb)', stem: 'kast', forms: ['ar', 'a', 'a'], hint: 'A-verb: kastar – kasta – har kasta. Samme ending i preteritum og perfektum.' },
      { show: 'kjøpe (e-verb)', stem: 'kjøp', forms: ['er', 'te', 't'], hint: 'E-verb: kjøper – kjøpte – har kjøpt.' },
      { show: 'selje (j-verb)', stem: 'sel', forms: ['', 'de', 't'], hint: 'J-verb: sel – selde – har selt. Ingen ending i presens.' },
      { show: 'bu (kortverb)', stem: 'bu', forms: ['r', 'dde', 'dd'], hint: 'Kortverb: bur – budde – har budd.' },
    ],
    hammer: { title: 'Smi støypeformene', strikes: 3 },
    done: 'Fire verb, fire støpeformer – alt smidd!',
  },
  sterke: [
    ['olav', 'Nokre verb er sterke. Dei skiftar vokal i staden for å få ending: drikke – drakk – har drukke, skrive – skreiv – har skrive.'],
    ['olav', 'Dei må du rett og slett lære deg. Men det er færre av dei enn du trur.'],
  ],
  q_kaste: {
    by: 'olav', q: 'Eg kastar – eg … – eg har … ?',
    options: ['kasta – kasta', 'kastet – kastet', 'kaste – kasta', 'kasta – kastet'],
    correct: 0,
    explain: 'Kaste er eit a-verb: kastar – kasta – har kasta.',
  },
  outro: [
    ['olav', 'Godt smidd. No kjem det vanskelegaste: å finne feil i ein tekst.'],
    ['olav', 'Even har skrive eit oppslag til butikken. Det heng på tavla ved disken.'],
  ],
  choiceText: 'Du sorterte svake verb i a-verb, e-verb, j-verb og kortverb, og smidde presens, preteritum og perfektum.',
  obj: { step_olav: 'Sorter verbene sammen med Olav ved arbeidsbenken.', step_even: 'Smi verbene sammen med Even ved essa.' },
};
