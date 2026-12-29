// 10. trinn, akt 3, oppdrag 4: Fotavtrykket (egne valg, systemvalg, FNs bærekraftsmål og Parisavtalen)
// Fotavtrykk-verktøyet viser bare «lite / middels / mye» – ingen tall som må faktasjekkes.
export default {
  title: 'Fotavtrykket',
  intro: [
    ['forteller', 'Tilbake i Nyvik. Snøen har begynt å smelte, og Vilde Myren er på besøk i klassen.'],
  ],
  vilde1: [
    ['vilde', 'Vindkraft, oppdrett, reinbeite – alt heng saman med korleis vi lever. La oss byrje med deg sjølv: Kva for eit fotavtrykk set dagen din?'],
  ],
  footprint: {
    by: 'forteller', ove: false,
    prompt: 'Velg det som passer best for en vanlig uke for deg. Måleren viser om valgene gir lite, middels eller mye klimagassutslipp.',
    rows: [
      { label: 'Til skolen', options: [['Går eller sykler', 0], ['Tar bussen', 1], ['Blir kjørt med bil', 2]] },
      { label: 'Middag', options: [['Mest grønnsaker, fisk eller kylling', 0], ['Litt av alt', 1], ['Mye rødt kjøtt', 2]] },
      { label: 'Mobil og klær', options: [['Bruker det jeg har lenge, kjøper brukt', 0], ['Kjøper nytt av og til', 1], ['Kjøper nytt ofte', 2]] },
      { label: 'Ferie', options: [['Hjemme eller med tog', 0], ['Med bil i Norge', 1], ['Med fly til utlandet', 2]] },
    ],
    levels: ['Lite', 'Middels', 'Mye'],
    done: 'Ferdig',
  },
  vilde2: [
    ['vilde', 'Takk for at du var ærleg. Det du gjer sjølv, betyr noko – særleg når mange gjer det same.'],
    ['vilde', 'Men mykje kan ikkje éin person ordne åleine. Snakk med ordføraren. Ho er her i dag òg.'],
  ],
  solveig1: [
    ['solveig', 'Hei. Vilde seier du lurer på kven som kan gjere kva. Godt spørsmål – det spør eg meg sjølv om kvar dag.'],
  ],
  sort_kven: {
    by: 'solveig', prompt: 'Kven kan gjere kva for ei berekraftig utvikling? Sorter korta.',
    categories: ['Du sjølv', 'Kommunen og Stortinget', 'Landa i verda saman'],
    items: [['Sykle eller gå til skulen', 0, 'Korleis du kjem deg til skulen, kan du velje sjølv.'], ['Bruke mobilen lenger før du kjøper ny', 0, 'Kor lenge du brukar mobilen, er ditt eige val.'],
      ['Byggje gang- og sykkelveg', 1, 'Vegar blir planlagde og betalte av det offentlege, til dømes kommunen.'], ['Avgjere om Storfjellet skal få vindkraftverk', 1, 'Eit vindkraftverk krev vedtak frå kommunen og løyve frå staten.'],
      ['Bli einige om å kutte klimagassutslepp', 2, 'Klimagassar kjenner ingen grenser, så landa må bli einige saman, slik som i Parisavtalen.'], ['Vedta felles mål for heile verda fram mot 2030', 2, 'Berekraftsmåla vart vedtekne av alle FNs medlemsland saman i 2015.']],
    hint: 'Kven har makt til å bestemme over det som står på kortet?',
    explain: 'Både enkeltpersonar, kommunar, Stortinget og landa i verda saman må gjere sitt. Mange problem kan berre løysast i fellesskap.',
  },
  q_maal: {
    by: 'solveig', q: 'Kva er FNs berekraftsmål?',
    options: ['17 felles mål som alle FNs medlemsland har sagt ja til, for ei berekraftig utvikling fram mot 2030', 'Ei liste over land som har god økonomi', 'Ei lov som berre gjeld i Noreg', 'Ein klimaavtale om å slutte med all olje i morgon'],
    correct: 0, hint: 'Tenk på heile verda, og på året 2030.',
    explain: 'Berekraftsmåla vart vedtekne i 2015, same året som Parisavtalen. Der vart landa einige om å halde oppvarminga godt under 2 gradar.',
    why: [null,
      'Berekraftsmåla er ikkje ei rangering av land. Dei er mål som alle land skal arbeide mot.',
      'Måla gjeld for heile verda, ikkje berre Noreg. Og dei er ikkje ei lov.',
      'Måla handlar om mykje meir enn klima, til dømes fattigdom, helse og utdanning. Ingen har vedteke å slutte med all olje i morgon.'],
  },
  solveig2: [
    ['solveig', 'Og så Storfjellet. Før kommunestyret tek ei avgjerd, skal vi halde ei høyring. Der skal alle sider få seie sitt – òg familien Sara.'],
    ['solveig', 'Eg håpar du kjem. Unge folk har òg ei stemme i denne saka.'],
  ],
  end: [['forteller', 'Saken om Storfjellet er ikke avgjort. Den fortsetter i Akt 4: Sápmi.']],
  choiceText: 'Fotavtrykket ditt i en vanlig uke ble:',
  obj: { vilde: 'Gå til skolen og snakk med Vilde', solveig: 'Snakk med ordfører Solveig Lie' },
};
