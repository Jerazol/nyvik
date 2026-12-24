// Oppdrag 1: Stjernekvelden – universet utvider seg (uke 34–35). Ingvild presenterer utstillingen
// ved biblioteket. Om kvelden tar klassen bussen opp på Storfjellet: Andromedagalaksen i teleskopet,
// rødforskyvning, og en ballongmodell av universet på forsøksbenken (ui/nat/jorda_ballong.js).
// Replikker er [hvem, tekst]. Ingvild, Tiril og Kaja skriv nynorsk; Kristian, Even og fortelleren skriver bokmål.
export default {
  title: 'Stjernekvelden',
  recap: [
    ['forteller', 'Det er august, og du har begynt i 10. klasse på Nyvik skole – siste året på ungdomsskolen.'],
    ['forteller', 'Utenfor biblioteket står naturfaglæreren din, Ingvild Dale, og vinker deg bort.'],
  ],
  intro: [
    ['ingvild', 'Hei! I år skal klassen lage ei utstilling her på biblioteket: «Nyvik gjennom 4,6 milliardar år». Biblioteket har gitt oss eit eige rom.'],
    ['ingvild', 'Det første rommet skal svare på eitt spørsmål: «Kvar kjem Nyvik frå?» Fjella, fjorden, steinane – og alt det dei er laga av.'],
    ['even', 'Hvor kommer Nyvik fra? Har det ikke alltid vært her?'],
    ['ingvild', 'Det er nett det vi skal finne ut, Even. Og då må vi starte heilt i byrjinga: med universet.'],
  ],
  plan: [
    ['ingvild', 'I kveld tek vi bussen opp på Storfjellet. Der er det mørkt nok til å sjå stjernene.'],
    ['ingvild', 'Geologen Kristian Nes har sett ut seismometer der oppe. Han har lova å ta med teleskopet sitt.'],
  ],
  busFade: 'Kvelden kommer. Klassen tar bussen opp på Storfjellet …',
  arrive: [
    ['forteller', 'Det er nesten helt mørkt. Over deg er himmelen full av stjerner, og et blekt belte går tvers over: Melkeveien.'],
    ['kristian', 'Velkommen til Storfjellet! Jeg heter Kristian Nes og er geolog. Den lille kassen der borte er et seismometer – det merker når jorda rister.'],
    ['kristian', 'Men i kveld ser vi opp. Kom bort til teleskopet!'],
  ],
  telescope: [
    ['forteller', 'Du lukker det ene øyet og ser inn i teleskopet. En blek, avlang tåke svever midt i bildet.'],
    ['kristian', 'Det der er Andromedagalaksen. Den er en nabo av vår egen galakse, Melkeveien, og har hundrevis av milliarder stjerner.'],
    ['kristian', 'Lyset du ser nå, dro derfra for rundt 2,5 millioner år siden. Du ser altså langt tilbake i tida.'],
    ['tiril', 'Så når vi ser opp, ser vi fortida?'],
    ['kristian', 'Akkurat. Og lyset forteller mer. For hundre år siden fant astronomene ut at nesten alle galakser fjerner seg fra oss. Lyset deres er strukket mot rødt. Det kaller vi rødforskyvning.'],
    ['kristian', 'Andromeda er faktisk et unntak – den er så nær at tyngdekraften trekker den mot oss. Men jo lenger unna en galakse er, desto fortere fjerner den seg. Det viste Edwin Hubble i 1929.'],
    ['even', 'Men hvorfor skulle alt fly bort fra akkurat oss? Er vi midt i universet?'],
    ['kristian', 'Nei – og det er det fine. Vi kan teste det med en modell. Kaja har tatt med en ballong.'],
  ],
  benchIntro: [
    ['kaja', 'Eg har teikna prikkar på ballongen. Kvar prikk er ein galakse, og den gule prikken er oss.'],
    ['kaja', 'Vi måler avstanden frå den gule prikken før og etter at ballongen er blåsen opp til dobbel storleik.'],
  ],
  forsok: {
    by: 'kaja',
    model: 'ballong',
    change: {
      prompt: 'Vi vil finne ut om galaksar langt unna fjernar seg fortare. Kva skal vi samanlikne?',
      options: ['Fargen på prikkane', 'Kor langt unna prikkane er før vi blæs opp', 'Kor stor ballongen er til slutt', 'Kor mange prikkar det er'],
      correct: 1,
      wrong: 'Vi vil vite om avstanden har noko å seie. Kva må vi då variere – og kva må vere likt kvar gong?',
      right: 'Rett! Ballongen blir blåsen opp like mykje kvar gong. Berre avstanden før er ulik.',
    },
    run: {
      prompt: 'Vel ein prikk, blås opp ballongen og mål kor mykje lenger unna han kom. Gjer minst fire målingar.',
      label: 'Avstand før', unit: 'mm', values: [10, 20, 30, 40, 50], y: 'Auke i avstand (mm)', yMax: 60, counting: 'Blæs …', minRuns: 4,
    },
    conclude: {
      prompt: 'Sjå på tabellen og grafen. Kva viser modellen?',
      options: [
        'Alle prikkane flytta seg like langt',
        'Dei næraste prikkane flytta seg mest',
        'Prikkane flytta seg ikkje i det heile',
        'Jo lenger unna ein prikk var, desto lenger flytta han seg – på same tid',
      ],
      correct: 3,
      wrong: 'Sjå på grafen: Kva skjer med auken når avstanden før blir større?',
      right: 'Nettopp! Det same såg Hubble: galaksar langt unna fjernar seg fortare. Og frå kva prikk som helst ser alle dei andre ut til å fjerne seg.',
    },
  },
  bigBang: [
    ['kristian', 'Spol filmen baklengs, og alle galaksene kommer nærmere og nærmere hverandre. For rundt 13,8 milliarder år siden var alt samlet i en ekstremt varm og tett tilstand.'],
    ['kristian', 'Det kaller vi Big Bang. Rødforskyvningen er et av de viktigste bevisene. Et annet er en svak stråling som kommer fra alle kanter av himmelen – en slags ettergløding fra det tidlige universet.'],
    ['even', 'Så Big Bang var en eksplosjon?'],
    ['kristian', 'Ikke en eksplosjon i rommet. Det var selve rommet som begynte å utvide seg – overalt på en gang.'],
  ],
  q_rod: {
    by: 'kristian', q: 'Hvorfor er rødforskyvning et bevis for Big Bang?',
    options: [
      'Den viser at galaksene fjerner seg fra hverandre – så en gang må alt ha vært samlet',
      'Den viser at galaksene er røde',
      'Den viser at sola er en stjerne',
      'Den viser at universet står stille',
    ],
    correct: 0,
    explain: 'Lyset fra fjerne galakser er strukket mot rødt fordi rommet mellom oss utvider seg. Spoler vi tilbake, var alt samlet: Big Bang.',
  },
  sort_modell: {
    by: 'kaja',
    prompt: 'Kva viser ballongmodellen godt – og kva viser han feil?',
    categories: ['Modellen viser det godt', 'Modellen viser det feil'],
    items: [
      ['Alle prikkane fjernar seg frå kvarandre', 0],
      ['Prikkar langt unna fjernar seg fortare', 0],
      ['Ingen prikk er midt i', 0],
      ['Ballongen har ei utside med luft rundt seg', 1],
      ['Prikkane blir større når ballongen veks', 1],
      ['Ballongen har eit midtpunkt inni seg', 1],
    ],
    hint: 'Tenk: Har universet ei utside? Blir galaksane sjølve større når universet utvidar seg?',
    explain: 'Ein modell er alltid forenkla. Ballongen viser at rommet utvidar seg likt overalt. Men universet har inga utside, og galaksane sjølve veks ikkje – tyngdekrafta held dei saman.',
  },
  q_svakhet: {
    by: 'kristian', q: 'Hva er en svakhet ved ballongmodellen?',
    options: [
      'Ballongen har en utside og et midtpunkt inni seg – det har ikke universet',
      'Ballongen viser ikke at galaksene fjerner seg',
      'Ballongen er for liten til å være en modell',
      'Modellen har ingen svakheter',
    ],
    correct: 0,
    explain: 'Overflata av ballongen er universet i modellen. Lufta inni og rommet utenfor har ingen ting i universet å svare til.',
  },
  outro: [
    ['kristian', 'Bra jobbet. En modell trenger ikke være perfekt for å være nyttig – men vi må vite hvor den svikter.'],
    ['ingvild', 'Ikkje gå til bussen enno. Kaja har funne noko i teleskopet. Ho har eit spørsmål til deg.'],
  ],
  ingvildWaiting: ['ingvild', 'Bussen går ikkje før seinare. Snakk med Kristian ved teleskopet.'],
  benchWaiting: ['kristian', 'Kaja står klar med ballongen ved bordet.'],
  choiceText: 'På Storfjellet blåste du opp et ballongunivers og målte at prikker langt unna flyttet seg mest – slik Hubble målte galaksene.',
  obj: {
    step_ingvild: 'Snakk med Ingvild utenfor biblioteket.',
    step_kristian: 'Gå til Kristian ved teleskopet.',
    step_benk: 'Gå til Kaja ved bordet med ballongen.',
  },
};
