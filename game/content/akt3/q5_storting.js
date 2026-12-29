// Oppdrag 5: Tidshoppet – Stortinget og regjeringen i dag
export default {
  title: 'Tidshoppet',
  stone: [
    ['forteller', 'Du legger hånda på lovsteinen. Runene begynner å lyse.'],
    ['forteller', 'Alt rundt deg blir hvitt. Da du åpner øynene igjen, står du i en stor sal med røde vegger, buede rader av pulter og et stort maleri av riksforsamlingen på Eidsvoll i 1814.'],
    ['forteller', 'Du er i Stortinget – mange hundre år senere.'],
  ],
  ragnhild: [
    ['ragnhild', 'Hei! Du må være gjesten vår i dag. Jeg er stortingspresident – jeg leder møtene her i salen.'],
    ['ragnhild', 'Stortinget har 169 representanter fra hele landet. De blir valgt av folket ved stortingsvalg hvert fjerde år.'],
    ['ragnhild', 'Stortinget lager lover, vedtar statsbudsjettet og kontrollerer regjeringen. Akkurat som tinghuset i Nyvik – bare mye større.'],
    ['ragnhild', 'I dag skal vi stemme over et lovforslag: Mobilfri skole. Snakk med to av representantene før du bestemmer deg.'],
  ],
  signe: [['signe', 'Eg er for. Elevane lærer betre utan mobilen på pulten, og friminutta blir meir sosiale.'], ['signe', 'Eg kjem frå ein liten stad ved kysten. Lærarane der ber om denne lova.']],
  ola: [['ola', 'Jeg er imot. Skolene bør få bestemme selv – de kjenner elevene sine best.'], ['ola', 'Og elevene må lære å bruke mobilen fornuftig, ikke bare få den tatt fra seg.']],
  votePrompt: 'Du får stemme som representant for en dag. Hva stemmer du?',
  voteOptions: ['For mobilfri skole', 'Imot mobilfri skole'],
  result: [
    ['ragnhild', 'Voteringen er ferdig: 98 stemmer for og 71 imot. Lovforslaget er vedtatt!'],
    ['ragnhild', 'Uansett hva du stemte: Flertallet bestemmer, og mindretallet kan fortsette å argumentere for sitt syn.'],
  ],
  q_stortinget: {
    by: 'ragnhild', q: 'Hva gjør Stortinget? (Velg alle som passer)',
    options: ['Vedtar lover', 'Dømmer i straffesaker', 'Vedtar statsbudsjettet', 'Kontrollerer regjeringen'],
    correct: [0, 2, 3], hint: 'Det er domstolene som dømmer.',
    explain: 'Stortinget er den lovgivende makta i Norge. Det vedtar også statsbudsjettet og kontrollerer regjeringen.',
    why: [null,
      'Å dømme i straffesaker er den dømmende makta. Den ligger hos domstolene, ikke hos dem som lager lovene.',
      null,
      null],
  },
  toGov: ['ragnhild', 'Men Stortinget setter ikke loven ut i livet selv. Det gjør regjeringen. Gå gjennom døra merket «Regjeringen».'],
  lien: [
    ['lien', 'Velkommen til regjeringen! Jeg er statsminister. Regjeringen består av meg og statsrådene.'],
    ['lien', 'Hver statsråd leder et departement – for eksempel for skole, helse eller forsvar.'],
  ],
  hovde: [
    ['hovde', 'Eg er kunnskapsminister. Departementet mitt skal no skrive reglar for korleis den nye lova skal gjennomførast.'],
    ['hovde', 'Så sender vi beskjed til alle skulane i landet. Det er slik eit vedtak i Stortinget blir til røyndom.'],
  ],
  lien2: [
    ['lien', 'Regjeringen styrer landet fra dag til dag og foreslår nye lover og statsbudsjett. Men Stortinget har siste ord.'],
    ['lien', 'Hvis et flertall på Stortinget ikke lenger har tillit til regjeringen, må vi gå av. Det kalles parlamentarisme.'],
  ],
  sort_makt: {
    by: 'lien', prompt: 'Hvem gjør hva? Sorter oppgavene.',
    categories: ['Stortinget', 'Regjeringen'],
    items: [['Vedta nye lover', 0, 'Stortinget er den lovgivende makta og har siste ord om nye lover.'], ['Vedta statsbudsjettet', 0, 'Regjeringen foreslår budsjettet, men det er Stortinget som vedtar det.'], ['Kontrollere regjeringen', 0, 'De folkevalgte passer på regjeringen og kan kreve at den går av.'], ['Foreslå nye lover', 1, 'De fleste lovforslag kommer fra regjeringen, men Stortinget bestemmer om de blir vedtatt.'], ['Sette lovene ut i livet', 1, 'Regjeringen er den utøvende makta og sørger for at vedtakene blir gjennomført.'], ['Lede departementene', 1, 'Hver statsråd i regjeringen leder et departement, for eksempel for skole eller helse.']],
    explain: 'Stortinget bestemmer – regjeringen gjennomfører. Slik kontrollerer de hverandre.',
  },
  q_parlamentarisme: {
    by: 'lien', q: 'Hva skjer hvis et flertall på Stortinget ikke lenger har tillit til regjeringen?',
    options: ['Regjeringen må gå av', 'Kongen overtar makta', 'Stortinget blir oppløst', 'Ingenting'],
    correct: 0, explain: 'Det er parlamentarismen: Regjeringen må ha Stortingets tillit for å kunne styre.',
    why: [null,
      'Kongen tar ikke politiske avgjørelser i Norge i dag. Det er de folkevalgte som har siste ord – også om hvem som kan sitte i regjeringen.',
      'I Norge kan ikke Stortinget oppløses. Representantene sitter i fire år, uansett hva som skjer med regjeringen.',
      'Da kunne regjeringen styrt mot viljen til folkets representanter. Husk hva statsministeren sa om tillit.'],
  },
  outro: ['lien', 'Neste stopp er den tredje makta: domstolene. Gå gjennom døra bak deg.'],
  choiceText: 'På Stortinget stemte du',
  obj: { stone: 'Legg hånda på lovsteinen', ragnhild: 'Snakk med stortingspresidenten', reps: 'Snakk med Signe Lie og Ola Strand', vote: 'Snakk med stortingspresidenten for å stemme', gov: 'Gå til regjeringen', lien: 'Snakk med statsministeren', hovde: 'Snakk med kunnskapsministeren', lien2: 'Snakk med statsministeren igjen', court: 'Gå videre til tingretten' },
};
