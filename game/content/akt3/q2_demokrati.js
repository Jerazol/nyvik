// Oppdrag 2: Tinget (demokrati, hemmelig valg, flertall og mindretall)
export default {
  title: 'Tinget',
  intro: [
    ['sigrid', 'No held vi ting! Alle i Nyvik skal stemme over korleis kornet skal delast.'],
    ['sigrid', 'Du skal vere valstyrar. Valurna står ved lovsteinen. Hent ho og set ho ved bålet.'],
  ],
  urnTake: ['forteller', 'Du løfter valgurna. Den er laget av tre, med en smal sprekk i lokket.'],
  urnPlace: ['forteller', 'Du setter urna ved bålet. Nå kan valget begynne.'],
  brandAtUrn: [
    ['brand', 'Jeg står her ved urna og ser hva folk stemmer. Bare for å være sikker på at alt går riktig for seg.'],
  ],
  brandPrompt: 'Brand stiller seg rett ved siden av urna. Hva gjør du?',
  brandOptions: ['Ber Brand flytte seg – valget skal være hemmelig', 'Lar ham stå'],
  brandMove: [['brand', 'Hmf. Som du vil.'], ['forteller', 'Brand trekker seg unna.']],
  selfMove: [['forteller', 'Regelen gjelder deg også. Du går noen skritt bort fra urna, du også. Nå kan alle stemme uten at noen ser hva de velger.']],
  brandStay: [
    ['kari', 'Eg tør ikkje stemme som eg vil når Brand står og ser på.'],
    ['per', 'Ikke jeg heller. Hva om han straffer oss etterpå?'],
    ['forteller', 'Når folk blir overvåket, stemmer de ikke fritt. Du må be Brand flytte seg.'],
  ],
  voting: ['forteller', 'Én etter én legger folk stemmeseddelen sin i urna. Nå skal du telle opp.'],
  tally: {
    title: 'Tell stemmene',
    candidates: ['Edvards forslag', 'Sigrids forslag', 'Halvors forslag', 'Brand bestemmer'],
    // tekst på seddelen → hvilken bunke (0–3)
    ballots: [['Sigrids forslag', 1], ['Edvard', 0], ['Halvors forslag', 2], ['Sigrid', 1], ['Brand', 3], ['Likt for alle – Sigrid', 1], ['Halvor', 2],
      ['Edvards forslag', 0], ['Sigrids forslag', 1], ['Halvors forslag', 2], ['Edvard', 0], ['Sigrid', 1], ['Halvor', 2], ['Brand', 3],
      ['Sigrids forslag', 1], ['Edvards forslag', 0], ['Halvor', 2], ['Sigrid', 1]],
  },
  result: [
    ['sigrid', 'Fleirtalet har valt: Kornet blir delt likt på alle munnar.'],
    ['edvard', 'Jeg fikk ikke viljen min. Men flertallet har bestemt – og jeg kan fortsatt si hva jeg mener. Det er demokrati.'],
    ['brand', 'Prat og avstemninger! Dette er ikke over.'],
    ['forteller', 'Brand snur seg og går. Grim følger etter ham.'],
  ],
  q_demokrati: {
    by: 'sigrid', q: 'Kva er demokrati?',
    options: ['Folkestyre: Folket vel kven som skal styre, og alle kan seie meininga si', 'At den sterkaste bestemmer', 'At alle alltid må vere einige', 'At kongen bestemmer alt'],
    correct: 0, explain: 'Demokrati tyder folkestyre. Fleirtalet bestemmer, men mindretalet har òg rettar – til dømes til å seie meininga si.',
  },
  q_hemmeleg: {
    by: 'sigrid', q: 'Kvifor er det viktig at valet er hemmeleg?',
    options: ['Så ingen kan presse eller straffe deg for kva du stemmer', 'Så valet går fortare', 'Så ingen veit kven som vann', 'Det er ikkje viktig'],
    correct: 0, explain: 'Med hemmeleg val kan alle stemme fritt. Det er eit av kjenneteikna på eit demokrati.',
  },
  outro: ['sigrid', 'Godt gjort, valstyrar. Men det er éin ting til vi må bli einige om …'],
  choice: 'Du talte opp stemmene på tinget{x}.',
  choiceBrand: ' og ba Brand flytte seg fra urna',
  choiceBrandLate: ', men lot først Brand stå ved urna til folk ikke turte å stemme',
  obj: { start: 'Snakk med Sigrid', urn: 'Hent valgurna ved lovsteinen', place: 'Sett valgurna ved bålet', count: 'Tell stemmene ved urna', sigrid: 'Snakk med Sigrid' },
};
