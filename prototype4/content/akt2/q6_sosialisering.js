// Oppdrag 6: Den nye gutten (sosialisering)
export default {
  title: 'Den nye gutten',
  intro: ['forteller', 'Neste morgen kommer to fremmede gående ned den nordlige veien.'],
  arvid1: [
    ['arvid', 'God dag! Jeg heter Arvid, og dette er sønnen min, Eilif. Vi kommer fra byen ved kysten.'],
    ['arvid', 'Vi skal bo her nå. Men alt er så nytt. Kan du vise Eilif hvordan man gjør ting i Nyvik?'],
  ],
  eilif1: ['eilif', 'Hei. Er det sant at dere har en smed? … Ok, vis meg rundt da.'],
  needed: 3,
  teach: {
    well:      { norm: 'well',      prompt: 'Dere står ved brønnen. Hvilken norm lærer du Eilif?', eilif: ['eilif', 'Kø? Hjemme gikk den sterkeste først. Rart … men greit.'] },
    door_vakt: { norm: 'door_vakt', prompt: 'Dere står ved døra til Halvor. Hvilken norm lærer du Eilif?', eilif: ['eilif', 'I byen sto alle dørene åpne om dagen. Her banker man altså på.'] },
    seat:      { norm: 'seat',      prompt: 'Dere står ved høgsetet. Hvilken norm lærer du Eilif?', eilif: ['eilif', 'Så stolen er bare for den eldste? Hjemme fikk den som kom først, sitte der.'] },
    table:     { norm: 'table',     prompt: 'Dere står ved bordet til Gunhild. Hvilken norm lærer du Eilif?', eilif: ['eilif', 'Takk for maten? Det sa vi aldri hjemme. Men jeg kan prøve.'] },
  },
  wrongTeach: ['eilif', 'Hæ? Det passer ikke her i det hele tatt.'],
  gunhild: [
    ['gunhild', 'Jeg så deg med Eilif. Du lærte ham bygdas normer – akkurat som du selv lærte dem for noen dager siden.'],
    ['gunhild', 'Det har et navn: sosialisering. Det er slik vi lærer å bli en del av et samfunn.'],
  ],
  q_sos: {
    by: 'gunhild', q: 'Hva er sosialisering?',
    options: ['Å være sosial og ha mange venner', 'Prosessen der vi lærer normene, verdiene og ferdighetene i samfunnet vi lever i', 'Å flytte til et nytt sted', 'Å følge med på sosiale medier'],
    correct: 1, explain: 'Sosialisering skjer hele livet – først i familien, senere gjennom venner, skole og resten av samfunnet.',
  },
  sort_sos: {
    by: 'gunhild', prompt: 'Primær eller sekundær sosialisering? Sorter kortene.',
    categories: ['Primær – familien, de første årene', 'Sekundær – resten av samfunnet'],
    items: [['Gunhild lærer Ylva å si takk for maten', 0], ['Foreldre lærer barnet sitt å snakke', 0], ['Du lærer Eilif normene i bygda', 1], ['Skolen', 1], ['Venner og vennegjenger', 1], ['Idrettslaget', 1], ['Sosiale medier og nyheter', 1]],
    explain: 'Primærsosialiseringen skjer i familien. Sekundærsosialiseringen skjer på alle de andre arenaene vi møter.',
  },
  outro: ['gunhild', 'Eilif kommer til å klare seg fint. Han har en god læremester.'],
  choice: 'Du lærte nykommeren Eilif normene i Nyvik.',
  obj: {
    meet: 'Hils på de nyankomne ved lovsteinen',
    teach: 'Vis Eilif stedene der du lærte normene',
    gunhild: 'Gå hjem til Gunhild',
  },
};
