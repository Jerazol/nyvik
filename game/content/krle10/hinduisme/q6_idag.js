// Oppdrag 6 – Hinduisme i dag. Feeden på telefonen (ui/krle/hinduisme_feed.js): eleven merker innlegg som
// religion, kultur, politikk eller kommers – flere kan passe. Ved yogastudioet diskuterer Mats og paati om
// yoga i Norge fortsatt er hinduisme. Til slutt episoden «Mange veier – Hinduisme i Nyvik» på
// skolebiblioteket. Innleggene er oppdiktet.
export default {
  call: [
    ['abi', '«Se feeden min! Etter at jeg søkte etter Deepavali, får jeg bare hinduisme-ting. Noe er fint, noe er rart og noe er politikk. Kan du hjelpe meg å sortere det til podkasten?»'],
  ],
  meet: [
    ['abi', 'Her. Jeg har tatt skjermbilder av alt. Spørsmålet er: Hva er religion, hva er kultur, hva er politikk – og hva er bare noen som vil selge noe?'],
  ],
  feed: {
    by: 'abi',
    prompt: 'Merk hvert innlegg med det som passer: religion, kultur, politikk eller kommers. Flere kan passe på samme innlegg. Trykk «Sjekk» når du er ferdig.',
    tags: ['Religion', 'Kultur', 'Politikk', 'Kommers'],
    posts: [
      { from: 'Yoga Nyvik', text: '🧘 Høsttilbud! Første yogatime gratis. Kjenn roen senke seg. Matter til salgs i resepsjonen.', tags: [1, 3], also: [0], why: 'Yoga som trening er kultur, og tilbudet er reklame. Studioet sier ingenting om guder.' },
      { from: 'Kommunen', text: '🪔 Velkommen til Diwali-feiring på rådhuset i en norsk by! Dans, mat og lys for hele familien.', tags: [0, 1], also: [2], why: 'En religiøs høytid feires som en kulturfest for alle.' },
      { from: 'Nyheter', text: '🗳️ Valg i India: Det hindunasjonalistiske partiet BJP vil vinne igjen. Kritikere mener minoritetene blir presset.', tags: [0, 2], also: [1], why: 'Religion blir brukt i politikken. Det er både politikk og religion.' },
      { from: 'Reisefilm', text: '🌊 Følg pilegrimer til Ganges i Varanasi: badet ved soloppgang og lysene på elva om kvelden.', tags: [0, 1], also: [3], why: 'Pilegrimsreisen er religion. Filmen er også kultur – og kanskje litt turisme.' },
      { from: 'Nettbutikk', text: '✨ Ganesha-figur i gull-look! Perfekt pynt til stua. Kun 199 kr.', tags: [0, 3], also: [1], why: 'Et religiøst bilde blir solgt som pynt. For mange hinduer er det et gudebilde, ikke en dings.' },
      { from: 'Tempelet', text: '🙏 Kveldspuja kl. 18 hver dag. Alle er velkomne. Husk å ta av skoene.', tags: [0], also: [1], why: 'Et rent religiøst innlegg: tid for tilbedelse.' },
    ],
    wrong: 'Sjekk dette innlegget en gang til. Mangler det noe – eller har du merket noe som ikke passer?',
    done: 'Ferdig. Mange innlegg passer i flere kategorier. Religion, kultur, politikk og penger henger ofte sammen.',
  },
  q_nasj: {
    by: 'forteller', q: 'Hva er hindunasjonalisme?',
    options: [
      'En politisk retning som mener India først og fremst er hinduenes land – omstridt, særlig fordi kritikere mener den presser minoriteter',
      'En egen gren av hinduismen med andre guder',
      'Et ord for alle hinduer som er glade i landet sitt',
      'En bevegelse som vil gjøre yoga obligatorisk i Norge',
    ],
    correct: 0,
    explain: 'Hindunasjonalisme er politikk som bygger på religion. Mange hinduer støtter den, mange er sterkt imot. Den er ikke det samme som hinduismen.',
  },
  yogaCall: [
    ['abi', 'Siste stopp: Mats på yogastudioet. Paati vil være med. Hun har en mening om yoga.'],
  ],
  yoga: [
    ['mats', 'Hei! Vil dere prøve en time? Nei? Bare snakke? Det går også fint.'],
    ['abi', 'Paati lurer på noe. Er det du gjør her hinduisme?'],
    ['mats', 'Godt spørsmål. Jeg underviser i pust, stillinger og avspenning. De fleste som kommer, vil ha mindre vondt i ryggen og litt ro. Jeg snakker ikke om guder.'],
    ['mats', 'Men jeg vet at yoga kommer fra India, og at det betyr «forening». Jeg har lært av lærere der. Det vil jeg ikke late som jeg ikke vet.'],
    ['paati', 'For meg er yoga en vei til guden. Pusten, stillheten, mantraene – det hører sammen. Når dere tar bort det, blir det trening. Det er greit. Men kall det ikke hele yoga.'],
    ['abi', 'Jeg er faktisk litt enig med begge. Jeg går på yoga på treningssenteret. Der er det bare trening for meg. Men når paati gjør det, er det noe annet.'],
    ['mats', 'Kanskje det er det som er svaret: Det kommer an på hvem som gjør det, og hvorfor.'],
  ],
  q_yoga: {
    by: 'forteller', q: 'Er yoga på et norsk treningssenter religion? Hvilket svar viser begge synene?',
    options: [
      'Mats ser det som trening og pust; paati ser yoga som en vei til guden. Svaret kan avhenge av hvem som gjør det, og hvorfor',
      'Ja, alle som gjør yoga, er hinduer uten å vite det',
      'Nei, yoga har ingenting med India eller religion å gjøre',
      'Det er forbudt å drive med yoga hvis man ikke er hindu',
    ],
    correct: 0,
    explain: 'Yoga har røtter i hinduismen. Mange driver med det som trening, mens for andre er det en religiøs vei. Begge synene finnes – også blant hinduer.',
  },
  libFade: 'På skolebiblioteket står mikrofonene klare. Abi er med i studio.',
  board: ['Undringspodden', 'Mange veier – Hinduisme i Nyvik'],
  studio: [
    ['hedda', 'Velkommen tilbake. I dag skal dere lage episoden om hinduisme. Dere har snakket med mange: Abi, Kumaran, paati, presten og Mats.'],
    ['hedda', 'Husk: Dere forteller hva de mener, med deres egne ord. Dere forteller ikke hva som er sant.'],
    ['abi', 'Og si gjerne at vi er uenige i familien. Det er det beste med hele episoden.'],
  ],
  episode: {
    by: 'hedda',
    prompt: 'Skriv teksten til episoden «Mange veier – Hinduisme i Nyvik». Fortell hva du lærte, og hva noen av dem du møtte, mener. Bruk minst tre begreper fra Begrepsboka.',
    min: 120, key: 'episode_hinduisme', need: 3,
    concepts: [
      { label: 'Brahman', stems: ['brahman'] },
      { label: 'atman', stems: ['atman'] },
      { label: 'karma', stems: ['karma'] },
      { label: 'samsara', stems: ['samsara'] },
      { label: 'moksha', stems: ['moksha'] },
      { label: 'dharma', stems: ['dharma'] },
      { label: 'puja', stems: ['puja'] },
      { label: 'murti', stems: ['murti'] },
      { label: 'bhakti', stems: ['bhakti', 'hengivenhet'] },
      { label: 'Deepavali', stems: ['deepavali', 'diwali'] },
      { label: 'shruti og smriti', stems: ['shruti', 'smriti'] },
    ],
    hint: 'Godt i gang! Kan du få med noe om {missing}?',
    praise: 'Fint! Du bruker {n} begreper og lar folk snakke for seg selv.',
    thanks: 'Takk. Jeg tar det med som det er.',
  },
  outro: [
    ['forteller', 'Den røde lampa lyser: PÅ LUFTA. Du leser teksten din, og Abi forteller om paati og lampene på trappa.'],
    ['hedda', 'Og det er slutt for i dag. Neste gang: Lysfestene. Hvordan feirer Nyvik i den mørke tida?'],
  ],
  episodeTitle: 'Mange veier – Hinduisme i Nyvik',
  choiceText: 'Du sorterte innlegg om hinduisme i dag, hørte Mats og paati være uenige om yoga, og laget episoden «Mange veier – Hinduisme i Nyvik».',
  obj: {
    step_feed: 'Møt Abi ved fontena.',
    step_yoga: 'Gå til yogastudioet (det grønne huset øst i sentrum).',
    step_skole: 'Gå til skolebiblioteket (døra på skolen).',
    step_studio: 'Gå til podkasthjørnet.',
    step_ute: 'Gå inn på skolebiblioteket igjen (døra på skolen).',
  },
};
