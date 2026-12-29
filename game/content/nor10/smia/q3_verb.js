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
      ['hoppe (hoppar)', 0, 'Notida «hoppar» endar på -ar. Då er det eit a-verb: hoppar – hoppa.'], ['snakke (snakkar)', 0, 'Notida endar på -ar: snakkar. Det avslører eit a-verb.'], ['lage (lagar)', 0, '«Lagar» endar på -ar i notid, så lage er eit a-verb: lagar – laga.'], ['kaste (kastar)', 0, 'Kastar – kasta – har kasta. Endinga -ar i notid gjev a-verb.'],
      ['høyre (høyrer)', 1, 'Notida «høyrer» endar på -er. Då er det eit e-verb: høyrer – høyrde.'], ['reise (reiser)', 1, '«Reiser» endar på -er i notid, så reise er eit e-verb: reiser – reiste.'], ['kjenne (kjenner)', 1, 'Notida endar på -er: kjenner. Det gjev e-verb: kjenner – kjende.'], ['kjøpe (kjøper)', 1, 'Kjøper – kjøpte – har kjøpt. Endinga -er i notid gjev e-verb.'],
      ['velje (vel)', 2, 'Notida «vel» har inga ending. Det er kjenneteiknet på j-verb: vel – valde.'], ['telje (tel)', 2, '«Tel» har inga ending i notid, og infinitiven har j: telje. Då er det eit j-verb.'], ['spørje (spør)', 2, 'Spør har inga ending i notid, og infinitiven er spørje med j. Det er eit j-verb.'], ['selje (sel)', 2, 'Notida «sel» har inga ending. Sel – selde – har selt er eit j-verb.'],
      ['tru (trur)', 3, 'Tru er berre éi staving og endar på vokal. Då er det eit kortverb: trur – trudde.'], ['sy (syr)', 3, 'Sy er eitt kort ord som endar på vokal, og notida får berre -r. Det er eit kortverb.'], ['snu (snur)', 3, 'Snu er éi staving som endar på vokal: snur – snudde. Det er eit kortverb.'], ['bu (bur)', 3, 'Bu – bur – budde er sjølve mønsteret for kortverb: eitt kort ord med -r i notid.'],
    ],
    hint: 'Notida avslører klassen: -ar gjev a-verb, -er gjev e-verb, ingen ending (sel, vel) gjev j-verb, og eitt kort ord med -r (bur, trur) gjev kortverb.',
    explain: 'A-verba endar på -ar i notid, e-verba på -er. J-verba har ingen ending i notid (sel, vel, tel, spør). Kortverba er éi staving: bur, trur, syr, snur.',
  },
  q_klasse: {
    by: 'olav', q: 'Kva klasse høyrer «velje» til?',
    options: ['j-verb: vel – valde – har valt', 'a-verb: veljar – velja – har velja', 'e-verb: veljer – veljte – har veljt', 'kortverb: velr – veldde – har veldd'],
    correct: 0,
    explain: 'Velje er eit j-verb, som selje og telje: vel – valde – har valt.',
    why: [null,
      'Då måtte notida ha vore «veljar». Ingen seier det – notida er «vel».',
      'E-verb endar på -er i notid. «Veljer» finst ikkje – notida er «vel», utan ending.',
      'Kortverb er eitt kort ord som endar på vokal, som bu og tru. Velje har to stavingar.'],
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
    why: [null,
      '-et er bokmålsending. På nynorsk endar a-verba på -a i fortid.',
      '«Kaste» er infinitiv. I fortid må verbet ha ei ending: Kva sa du i går?',
      '«Kastet» er bokmål. På nynorsk har a-verba same ending i preteritum og perfektum.'],
  },
  outro: [
    ['olav', 'Godt smidd. No kjem det vanskelegaste: å finne feil i ein tekst.'],
    ['olav', 'Even har skrive eit oppslag til butikken. Det heng på tavla ved disken.'],
  ],
  choiceText: 'Du sorterte svake verb i a-verb, e-verb, j-verb og kortverb, og smidde presens, preteritum og perfektum.',
  obj: { step_olav: 'Sorter verbene sammen med Olav ved arbeidsbenken.', step_even: 'Smi verbene sammen med Even ved essa.' },
};
