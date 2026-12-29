// Fordypinger i Smia (norsk 10. trinn, akt 2). Olav skriver nynorsk, fortelleren bokmål.
// Faktapåstandene er merket i docs/fakta/nor10_smia.json (n10n-2-16–19).
export default {
  ho: {
    year: '1850-tallet og i dag', place: 'Smia',
    slides: [
      ['forteller', 'Even spør Olav om noe han har lurt på lenge: Hvorfor står det ett ord for «hun» på nynorsk som ser helt annerledes ut?'],
      ['olav', 'På gammalnorsk, språket her i landet for tusen år sidan, heitte det «hon». Det ordet har levd vidare i dialektane, og i mange av dei har det blitt til «ho».'],
      ['forteller', 'Bokmålet bygger på dansk skriftspråk, slik det ble skrevet i Norge i flere hundre år. På dansk heter det «hun» – og det ble med inn i bokmålet.'],
      ['olav', 'Ivar Aasen reiste rundt i landet på 1840-talet og skreiv ned korleis folk snakka. Ut frå dialektane laga han eit skriftspråk – det vi i dag kallar nynorsk. Difor skriv vi «ho».'],
      ['forteller', 'Mange ord har det samme mønsteret: Bokmålsformen ligger nær dansk, nynorskformen nær dialektene. Mange av småordene som skiller målformene, har en slik historie.'],
    ],
    q: {
      by: 'olav', q: 'Kvar kjem nynorskforma «ho» frå?',
      options: ['Frå norske dialektar, som har ordet frå gammalnorsk «hon»', 'Frå dansk', 'Aasen fann ho på sjølv'],
      correct: 0,
      explain: 'Aasen bygde nynorsken på dialektane, og i mange dialektar heiter det «ho».',
      why: [null,
        'Dansk har ei anna form av dette ordet. «Ho» kjem frå norske dialektar.',
        'Aasen fann ikkje på ord. Han samla ord og former som folk faktisk brukte i dialektane.'],
    },
  },
  smed: {
    year: 'Gamle dager', place: 'Smia på torget',
    slides: [
      ['olav', 'Før i tida hadde nesten kvar bygd sin smed. Han laga spikar, hesteskor, øks og ljå – alt som var av jern.'],
      ['forteller', 'Smedens arbeid har satt spor i språket. «Smi mens jernet er varmt» betyr å gjøre noe mens sjansen er der.'],
      ['olav', 'På nynorsk seier vi «smi medan jernet er varmt». Og har du «mange jern i elden», har du mange ting å halde på med samstundes.'],
      ['forteller', 'Ordtakene finnes i begge målformene. Bare ordformene skiller seg: mens – medan, ilden – elden.'],
    ],
    q: {
      by: 'forteller', q: 'Hva betyr «å smi mens jernet er varmt»?',
      options: ['Å bruke sjansen mens den er der', 'Å jobbe fort for å bli ferdig', 'Å være sint på noen'],
      correct: 0,
      explain: 'Jern kan bare formes når det er glødende varmt. Venter du, må du begynne på nytt.',
      why: [null,
        'Ordtaket handler ikke om farten, men om å bruke det rette øyeblikket.',
        'Ordtaket har ingenting med sinne å gjøre. «Varmt» viser til glødende jern som kan formes.'],
    },
  },
};
