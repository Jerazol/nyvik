// Oppdrag 2: Vis, ikke fortell (uke 35–36). Merk tre steder i «Kassane» der novella viser hvordan Synne
// har det, og skriv om to «fortell»-setninger til «vis»-setninger.
export default {
  title: 'Vis, ikke fortell',
  tiril: [
    ['tiril', 'Veit du kva Viken skreiv i margen på novella mi? «Du seier aldri at Synne er redd. Likevel veit eg det.»'],
    ['tiril', 'Det er det vi kallar å vise, ikkje fortelje. Finn tre stader der novella viser korleis Synne har det.'],
  ],
  mark: {
    prompt: 'Merk tre setninger der novella viser hvordan Synne eller Maja har det, uten å si det rett ut.',
    mark: { unit: 'sentence', explain: 'Trykk på en setning for å merke den.', hint: 'Se etter kroppsspråk og handlinger: hva gjør hendene, øynene, maten?',
      cats: [{ id: 'vis', label: 'Viser en følelse', color: '#f4d26a', need: 3, accept: ['s6', 's8', 's12', 's14', 's23', 's26', 's29', 's34'] }] },
  },
  q_vis: {
    by: 'tiril', q: 'Kva for ei setning viser, og kva for ei fortel?',
    options: ['«Synne riv bollen i små bitar» viser. «Synne var nervøs» fortel.', '«Synne var nervøs» viser. «Synne riv bollen i små bitar» fortel.', 'Begge viser.', 'Begge fortel.'],
    correct: 0,
    explain: 'Når Synne riv bollen i bitar, må lesaren sjølv skjøne at ho er nervøs. Det er å vise.',
    why: [null,
      'Det er motsett. Når ordet «nervøs» står der, seier teksten kjensla rett ut. Det er å fortelje.',
      '«Synne var nervøs» seier kjensla rett ut. Då viser setninga ikkje noko – ho fortel.',
      'Berre den eine setninga lèt lesaren skjøne kjensla sjølv. Den andre seier ho rett ut.'],
  },
  tirilDone: [['tiril', 'Kaja har ei oppgåve til deg. Ho er strengare enn Viken.']],
  tirilWaiting: ['tiril', 'Kaja ventar ved pulten.'],
  kaja: [
    ['kaja', 'Eg les korrektur på novellene. Her er to setningar som fortel i staden for å vise.'],
    ['kaja', 'Du ser dei på skjermen. Skriv dei om, så lesaren ser kjensla sjølv utan at du nemner ho.'],
  ],
  verksted: {
    prompt: 'Skriv om de to setningene «Hun var nervøs.» og «Han var lei seg.» slik at de viser følelsen i stedet for å si den. Skriv minst én setning for hver.',
    brief: 'Tenk: Hva gjør en som er nervøs? Hva gjør hendene, stemmen, blikket? Ikke bruk ordene «nervøs» eller «lei seg».',
    sentences: [2, 6], words: [12, 90], capitals: true,
    ticks: ['Jeg har ikke brukt ordene «nervøs» og «lei seg»', 'Leseren kan skjønne følelsen ut fra det personen gjør'],
    peers: [
      { by: 'kaja', name: 'Kaja', stars: { sentences: 'Eg ser det for meg!', capitals: 'Ryddige setningar.' },
        wish: { sentences: 'Skriv minst éi setning for kvar.', words: 'Det blir litt kort. Kva gjer hendene?' },
        wishDefault: 'Kanskje du kan ta med ein lyd eller ein ting i rommet?', starDefault: 'Eg skjønar kjensla utan at du seier ho.' },
      { by: 'tiril', name: 'Tiril', stars: { capitals: 'Eg kunne ha brukt dette i ei novelle!' },
        wish: { capitals: 'Sjekk stor bokstav etter punktum.' },
        wishDefault: 'Prøv å vise kjensla med noko personen gjer med hendene.', starDefault: 'Det er levande.' },
    ],
    model: 'Hun trommet med fingrene på pulten og så på klokka for tredje gang. Han satt med hetta over hodet og svarte ikke da mamma ropte at middagen var klar.',
  },
  tellWords: ['nervøs', 'lei seg'],
  tellHint: ['kaja', 'Du brukte eitt av orda vi skulle unngå. Det er lov, men prøv å vise det neste gong i staden.'],
  q_hvaviser: {
    by: 'kaja', q: 'Synne legg mobilen med skjermen ned på bordet. Kva viser det?',
    options: ['At ho ikkje vil tenkje på flyttinga akkurat no', 'At mobilen er øydelagd', 'At ho er sint på Maja', 'At ho vil ha fred for å ete'],
    correct: 0,
    explain: 'Meldinga er frå mamma og handlar om pakkinga. Synne skyv flyttinga bort, men lesaren ser det.',
    why: [null,
      'Ingenting i teksten tyder på at mobilen er øydelagd. Sjå på kva meldinga handlar om.',
      'Meldinga er frå mamma, ikkje frå Maja. Synne er ikkje sint – ho er redd for å seie noko.',
      'Synne et jo ikkje bollen sin. Det handlar om meldinga om pakkinga.'],
  },
  outro: [
    ['kaja', 'Vis, ikkje fortel. Då får lesaren gjere litt av jobben sjølv, og då hugsar han teksten betre.'],
    ['forteller', 'Sander kommer inn med en bunke ark.'],
    ['sander', 'Tirils andre novelle! Den skal på midtsidene. Men jeg skjønner ikke helt hvorfor gutten ikke går på festen.'],
  ],
  choiceText: 'Du fant steder der «Kassane» viser følelser i stedet for å si dem, og skrev om to «fortell»-setninger.',
  obj: {
    step_tiril: 'Finn «vis»-setninger i novella sammen med Tiril.',
    step_kaja: 'Skriv om to setninger for Kaja ved pulten.',
  },
};
