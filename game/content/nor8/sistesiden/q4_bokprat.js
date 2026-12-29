// Oppdrag 4: Bokpraten (uke 50). På åpningsfesten skal noen fra skriveklubben anbefale en bok. Guro, som er i
// praksis i avisa, hjelper deg med å planlegge bokpraten og lage et lysbilde. Alt du og Guro sier, er bokmål.
export default {
  title: 'Bokpraten',
  guro: [
    ['guro', 'Hei! Ragna spurte om jeg kunne hjelpe deg med bokpraten til åpningsfesten.'],
    ['guro', 'En bokprat er en kort tale der du anbefaler en bok. Du skal få publikum til å ville låne den.'],
    ['guro', 'Og så lager vi et lysbilde. Et lysbilde er en sammensatt tekst: skrift, bilde og farger skal spille på lag.'],
  ],
  guroEtter: [
    ['guro', 'Lysbildet ditt er på lerretet nå. Det ser proft ut!'],
    ['guro', 'Husk: Du skal ikke lese opp lysbildet. Det er huskekortet ditt som hjelper deg å snakke fritt.'],
  ],
  publikum: [
    ['forteller', 'Noen fra skriveklubben setter seg på stolene for å prøve. Even rekker opp hånda.'],
  ],
  q_bilde: {
    by: 'even', q: 'Hvorfor er det lurt å tenke over hvilket bilde du bruker på lysbildet?',
    options: ['Bildet skal passe til stemningen i boka og vekke nysgjerrighet', 'Bildet skal være så stort som mulig', 'Det spiller ingen rolle hvilket bilde man velger', 'Bildet skal vise slutten av boka'],
    correct: 0,
    explain: 'Bildet er en av uttrykksformene i den sammensatte teksten. Det skal si noe om stemningen – uten å avsløre for mye.',
    why: [null,
      'Et stort bilde er ikke nødvendigvis et godt bilde. Det viktigste er hva bildet forteller om boka.',
      'Bildet er en del av budskapet. Et bilde som ikke passer, kan gi publikum feil inntrykk av boka.',
      'Viser du slutten, trenger ingen å låne boka. Bildet skal vekke nysgjerrighet.'],
  },
  q_sjanger: {
    by: 'sander', q: 'Hvorfor skal du si noe om sjangeren i bokpraten?',
    options: ['Så publikum vet hva slags bok det er, og om den passer for dem', 'Fordi det står på baksiden', 'Fordi alle bøker er i samme sjanger', 'For å gjøre bokpraten lengre'],
    correct: 0,
    explain: 'Sjangeren sier noe om hva leseren kan vente seg. En som liker spenning, vil vite om boka er en krim.',
    why: [null,
      'Det som står på baksiden, kan publikum lese selv. Du nevner sjangeren fordi den hjelper dem å velge.',
      'Bøker finnes i mange sjangre: krim, fantasy, dikt, sakprosa og mye mer.',
      'En bokprat skal ikke være lang, men treffende. Sjangeren tar du med fordi den er nyttig for publikum.'],
  },
  // the planning tool (ui/nor/sistesiden_bokprat.js). Everything is bokmål (Guro).
  plan: {
    prompt: 'Planlegg bokpraten din. Velg en bok du har lest – eller en du vil lese i jula.',
    tittel: { label: 'Tittel og forfatter', ph1: 'Tittel på boka', ph2: 'Forfatter', auto: ['Natt over Nyvik', 'Silje Brekke'] },
    sjanger: { label: 'Sjanger', options: ['Roman', 'Krim', 'Fantasy', 'Grøsser', 'Tegneserieroman', 'Diktsamling', 'Sakprosa'] },
    ppp: { label: 'Hvem, hvor og hva er problemet?', person: 'Hovedpersonen', sted: 'Hvor handlingen skjer', problem: 'Problemet hovedpersonen må løse',
      auto: ['Ida, 14 år', 'En liten by ved havet', 'Lillebroren forsvinner en natt i snøstorm'] },
    utdrag: { label: 'Utdraget du vil lese høyt', ph: 'Hvilken del? For eksempel: «Den første siden» eller «Da Ida finner sporene i snøen»', auto: 'Da Ida finner sporene i snøen' },
    utdragHvorfor: {
      prompt: 'Hvorfor er det et godt utdrag å lese høyt?',
      options: ['Det er spennende, men avslører ikke slutten', 'Det forteller hvordan boka slutter', 'Det er det lengste kapittelet', 'Det har flest vanskelige ord'],
      right: 0, wrong: 'Tenk på publikum: Hvis de får vite slutten, trenger de ikke låne boka.', done: 'Bra valg. Publikum vil vite hvordan det går – og må låne boka for å finne ut av det.',
    },
    formal: {
      prompt: 'Hva er formålet med bokpraten?',
      options: ['Å få publikum til å ville lese boka', 'Å fortelle hele handlingen', 'Å vise at du har lest mange bøker', 'Å sammenligne boka med filmen'],
      right: 0, wrong: 'Hva vil du at publikum skal gjøre etterpå?', done: 'Ja – du anbefaler boka. Alt du sier, skal gi lyst til å lese.',
    },
    trekk: { label: 'Velg to sjangertrekk du vil nevne', options: ['Spenning som bygges opp', 'En hovedperson på din alder', 'Mange replikker', 'Korte kapitler', 'Overnaturlige vesener', 'Gåte som skal løses', 'Fakta om virkeligheten', 'Bilder som forteller sammen med teksten'] },
    lesere: { label: 'Hvem bør lese boka?', options: ['Alle som liker spenning', 'De som liker å bli redde', 'De som vil lære noe nytt', 'De som vanligvis ikke leser bøker', 'De som liker å gråte litt'] },
    lysbilde: { label: 'Lysbildet' },
    bilde: {
      prompt: 'Hva slags bilde vil du ha på lysbildet?',
      options: ['Et stemningsbilde – for eksempel snø og mørke', 'Omslaget til boka', 'En tegning av hovedpersonen', 'Ingen bilder, bare tekst'],
      hvorfor: ['Det viser stemningen uten å avsløre handlingen.', 'Publikum kjenner igjen boka i hylla.', 'Publikum blir kjent med hovedpersonen.', 'Ordene får all oppmerksomheten.'],
    },
    farger: {
      prompt: 'Hvilke farger passer til boka?',
      options: ['Mørkeblått og hvitt – kaldt og spennende', 'Svart og rødt – farlig og dramatisk', 'Grønt og gult – lyst og varmt', 'Lilla og sølv – magisk og mystisk'],
      sett: [['#14233a', '#f0f4f8', '#7aa8d8'], ['#141014', '#f4e8e0', '#c83030'], ['#2a5a32', '#fff8d8', '#e8c040'], ['#2a1a3a', '#f0e8f8', '#b8b8d0']],
    },
    skrift: {
      prompt: 'Hvilken skrift passer?',
      options: ['Enkel og stor – lett å lese bakerst i salen', 'Gammeldags med sirlige bokstaver', 'Håndskrift'],
      font: ['bold 54px system-ui, sans-serif', 'bold 52px Georgia, serif', 'italic bold 52px "Comic Sans MS", cursive'],
    },
    tekst: {
      prompt: 'Hvor mye tekst bør stå på lysbildet?',
      options: ['Tittel, forfatter og noen få stikkord', 'Hele bokpraten, så du kan lese den opp', 'Ingen tekst i det hele tatt', 'Et langt sammendrag av handlingen'],
      right: 0, wrong: 'Publikum skal høre på deg, ikke lese en lang tekst. Prøv igjen.', done: 'Riktig. Lysbildet støtter det du sier – det skal ikke si alt.',
    },
    kort: { label: 'Huskekortet ditt', last: 'Last ned huskekortet', ferdig: 'Ferdig ▸' },
  },
  outro: [['guro', 'Bokpraten din er klar. Ta med huskekortet på festen!']],
  choiceText: 'Du planla en bokprat og laget et lysbilde der bilde, farger og skrift er valgt med vilje.',
  obj: { step_inn: 'Gå inn i biblioteket.', step_guro: 'Guro venter ved scenen.' },
};
