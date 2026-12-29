// 10. trinn, akt 3, oppdrag 3: Låste beiter (klimaendringer og naturressurser)
// Reindrift skal vises med respekt og som en moderne næring. Alle påstander om reindrift og samiske ord
// er «åpne» i docs/fakta/saf10_berekraft.json til de er kontrollert (sjekkliste 2.2–2.5, 2.7, 1.4).
export default {
  title: 'Låste beiter',
  intro: [
    ['forteller', 'Fire måneder senere. Det er vinterferie, og Ánde har spurt om du vil bli med familien hans til vinterbeitet.'],
  ],
  travel: 'Februar. Dere kjører i timevis innover i landet, og det siste stykket på snøscooter, til vinterbeitet på vidda …',
  arrive: [
    ['elle', 'Velkommen! Jeg er Elle, mora til Ánde. Her på vidda har reinen vinterbeitet sitt.'],
    ['elle', 'Om vinteren graver reinen seg gjennom snøen med hovene for å komme til laven under. Laven er maten deres.'],
    ['elle', 'Men i januar kom det regn på snøen, og så frøs det til. Nå ligger det et islag over beitet mange steder. Vi kaller det låste beiter.'],
    ['ande', 'Når beitet er låst, kommer ikke reinen gjennom isen. Da må vi flytte flokken eller kjøpe fôr. Fôret er dyrt.'],
    ['elle', 'Kan du hjelpe oss å finne et sted der snøen er løs? Grav i snøen på de tre stedene jeg har merket.'],
  ],
  digs: {
    grav_a: { ice: true, text: 'Spaden stopper med et smell. Under snøen ligger et tykt, hardt islag. Her er beitet låst.' },
    grav_b: { ice: true, text: 'Nede i dalsøkket har regnvannet samlet seg og frosset. Isen er tykkere enn hånda di.' },
    grav_c: { ice: false, text: 'Oppe på rabben har vinden blåst snøen tynn og løs. Under ligger laven – grå og myk.' },
  },
  digDone: ['forteller', 'Du har gravd på alle tre stedene.'],
  lead: [
    ['elle', 'Rabben er det eneste stedet med åpent beite. Gå foran opp dit, så følger flokken etter deg. Ikke gå for fort.'],
  ],
  arrived: ['forteller', 'Flokken sprer seg utover rabben. Rundt deg står reinen og graver med hovene i den løse snøen.'],
  elle2: [
    ['elle', 'Godt gjort. Før i tida var vintre med islagt beite sjeldne. Nå kommer de oftere.'],
  ],
  q_klima: {
    by: 'elle', q: 'Hvorfor kan låste beiter bli vanligere i framtida?',
    options: ['Klimaendringer gir mildere vintre med mer regn på snø, som fryser til is', 'Det blir bygd mer vindkraft på vidda', 'Det kommer mer snø, så laven blir borte', 'Det er flere snøscootere på vidda'],
    correct: 0, hint: 'Hva skjer når det regner om vinteren og så fryser igjen?',
    explain: 'Klimaendringer påvirker mennesker og næringer på mange måter. For reindrifta betyr ustabile vintre mer arbeid, mer fôr og større utgifter.',
    why: [null,
      'Vindkraft kan ta beiteland, men den lager ikke is på snøen. Tenk på været.',
      'Reinen kan grave seg gjennom løs snø. Problemet er når snøen blir til is.',
      'Snøscootere lager ikke islag over store beiteområder. Tenk på hva som skjer når det regner om vinteren.'],
  },
  elle3: [
    ['elle', 'Når vinterbeitet blir dårligere, blir alle de andre beitene enda viktigere for oss. Også kalvingslandet og flyttleia over Storfjellet.'],
    ['ande', 'Kraftselskapet har laget en app som viser hvordan Storfjellet blir med vindkraftverket. Se her.'],
  ],
  farmView: 'Ánde holder opp mobilen. Du ser Storfjellet om våren – med turbinene på plass …',
  farm: [
    ['ande', 'Der skal turbinene stå. Og veiene mellom dem går tvers over flyttleia.'],
    ['ande', 'Kraftselskapet sier at reinen kan gå mellom turbinene. Vi som driver med rein, sier at den holder seg unna. Det er det striden handler om.'],
  ],
  q_ressurser: {
    by: 'ande', q: 'Hvilke naturressurser handler striden om Storfjellet om? (Velg alle som passer)',
    options: ['Vinden', 'Beitet til reinen', 'Naturen og dyrelivet på fjellet', 'Olje under fjellet', 'Fisken i fjorden'],
    correct: [0, 1, 2], hint: 'Hva vil de ulike partene bruke eller verne på selve fjellet?',
    explain: 'Det samme fjellet er en ressurs for vindkraft, for reindrift og for natur og friluftsliv. Det er derfor det blir en interessekonflikt.',
    why: [null, null, null,
      'Det er ikke snakk om olje på Storfjellet. Striden handler om det som finnes på selve fjellet.',
      'Fisken i fjorden var en del av striden om oppdrettsanlegget, ikke om Storfjellet.'],
  },
  home: 'Vinterferien er over. Dere kjører tilbake til Nyvik.',
  choiceText: 'På vinterbeitet ledet du flokken til åpent beite på rabben.',
  obj: {
    elle: 'Snakk med Elle',
    dig: 'Grav i snøen på de tre merkede stedene ({n} av 3)',
    lead: 'Led flokken opp til rabben – gå foran, så følger reinen',
    elle2: 'Snakk med Elle',
    ande: 'Se på appen sammen med Ánde',
  },
};
