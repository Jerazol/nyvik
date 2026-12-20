// Oppdrag 7: Kornet (verdier og samfunn) – avslutter akt II med en cliffhanger
export default {
  title: 'Kornet',
  intro: [
    ['forteller', 'Kornet er i hus. Men høsten ga mindre enn vanlig, og vinteren blir lang.'],
    ['forteller', 'Gamle Sigrid kaller hele bygda sammen ved bålet.'],
  ],
  meeting: ['sigrid', 'Takk for at de kom. Kornet vårt rekk ikkje til alt vi ønskjer. Vi må bli einige om korleis vi skal dele det.'],
  proposals: [
    ['edvard', 'Hver familie beholder det den har høstet selv. Den som har jobbet mest, fortjener mest. Og overskuddet kan jeg selge.'],
    ['sigrid', 'Vi deler likt på alle munnar. Ingen i Nyvik skal svelte, same kor mykje dei klarte å hauste.'],
    ['halvor', 'Vi samlar alt i stabburet under vakt, og deler ut litt kvar veke. Då veit vi at det varer heile vinteren.'],
  ],
  sort_verdier: {
    by: 'forteller', prompt: 'Hvilke verdier bygger forslagene på? Sorter verdiene.',
    categories: ['Edvards forslag', 'Sigrids forslag', 'Halvors forslag'],
    items: [['Frihet til å bestemme over sitt eget', 0], ['Belønning for innsats', 0], ['Likhet', 1], ['Solidaritet', 1], ['Trygghet', 2], ['Orden og kontroll', 2]],
    explain: 'Ulike verdier fører til ulike løsninger. Derfor blir det ofte uenighet i et samfunn – selv når alle vil det beste.',
  },
  vote: { text: 'Hvilket forslag stemmer du for? Her finnes det ikke noe fasitsvar.', options: ['Edvards forslag', 'Sigrids forslag', 'Halvors forslag'] },
  q_samfunn: {
    by: 'sigrid', q: 'Før vi går vidare: Kva er eigentleg eit samfunn?',
    options: ['Ei gruppe menneske som lever saman og har felles reglar, normer og verdiar', 'Berre ein stad med mange hus', 'Ein familie', 'Eit anna ord for ein by'],
    correct: 0, explain: 'Eit samfunn kan vere lite, som Nyvik, eller stort, som Noreg – eller heile verda.',
  },
  argue: [
    ['edvard', 'Likt? Skal de late få like mye som de som slet hele høsten?'],
    ['halvor', 'Og kven skal passe på at ingen stel frå stabburet?'],
    ['sigrid', 'Ro dykk ned! Vi kjem ingen veg slik.'],
  ],
  postpone: [
    ['sigrid', 'Nok! Vi kjem ingen veg i kveld. Vi tek opp saka att etter Høstfesten.'],
    ['gunhild', 'Høstfesten! Den har vi nesten glemt. I morgen skal hele bygda feire at kornet er i hus.'],
  ],
  choiceText: 'Om fordelingen av kornet stemte du for',
  obj: { meeting: 'Bygdemøte ved bålet: snakk med Sigrid' },
};
