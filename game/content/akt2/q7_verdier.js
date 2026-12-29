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
    items: [['Frihet til å bestemme over sitt eget', 0, 'Edvard vil at hver familie skal beholde og selge det de har høstet selv.'], ['Belønning for innsats', 0, 'Edvard mener den som har jobbet mest, fortjener mest.'], ['Likhet', 1, 'Sigrid vil dele kornet likt på alle munner.'], ['Solidaritet', 1, 'Sigrid vil at ingen skal sulte, uansett hvor mye de klarte å høste.'], ['Trygghet', 2, 'Halvor vil sikre at kornet varer hele vinteren.'], ['Orden og kontroll', 2, 'Halvor vil ha kornet under vakt og dele ut litt hver uke.']],
    explain: 'Ulike verdier fører til ulike løsninger. Derfor blir det ofte uenighet i et samfunn – selv når alle vil det beste.',
  },
  vote: { text: 'Hvilket forslag stemmer du for? Her finnes det ikke noe fasitsvar.', options: ['Edvards forslag', 'Sigrids forslag', 'Halvors forslag'] },
  q_samfunn: {
    by: 'sigrid', q: 'Men fortel meg: Kva er eigentleg eit samfunn?',
    options: ['Ei gruppe menneske som lever saman og har felles reglar, normer og verdiar', 'Berre ein stad med mange hus', 'Ein familie', 'Eit anna ord for ein by'],
    correct: 0, explain: 'Eit samfunn kan vere lite, som Nyvik, eller stort, som Noreg – eller heile verda.',
    why: [null,
      'Hus åleine er ikkje eit samfunn. Det er menneska og det dei har felles, som tel.',
      'Ein familie er eit lite fellesskap, men eit samfunn er større og har felles reglar for mange.',
      'Ein by kan vere eit samfunn, men det kan òg ei lita bygd eller eit heilt land.'],
  },
  // Etter møtet: kva er eit samfunn, og ulike samfunn før og no
  sigridAfter: [
    ['sigrid', 'Du blei verande. Godt. Sjå ikkje så lei deg ut – usemje høyrer med når folk skal leve saman.'],
    ['sigrid', 'Eg hugsar kva bestemor mi fortalde: Ein gong var vi berre ein liten flokk i ein leir ved fjorden. No er vi ei heil bygd.'],
  ],
  sort_samfunn: {
    by: 'sigrid', prompt: 'Samfunn endrar seg. Kva høyrer til kva slags samfunn? Sorter korta.',
    categories: ['Jegar- og sankarsamfunn (leiren)', 'Bondesamfunn (bygda)', 'Moderne samfunn (byen)'],
    items: [['Folk flyttar etter dyra og maten', 0, 'Jegarar og sankarar hadde ikkje faste gardar, men flytta dit maten var.'], ['Alle i flokken kjenner kvarandre', 0, 'Leiren var ein liten flokk, så alle kjende alle.'],
      ['Folk bur fast på gardar og dyrkar korn', 1, 'Med jordbruk kunne folk bu fast på same stad.'], ['Storfamilien tek vare på dei gamle og sjuke', 1, 'I bygda var det familien på garden som tok seg av dei gamle og sjuke.'],
      ['Dei fleste har lønnsarbeid i mange ulike yrke', 2, 'I byen arbeider folk for lønn i mange ulike jobbar.'], ['Staten har ansvar for skule, helse og pensjon', 2, 'I det moderne samfunnet har staten teke over mykje av ansvaret familien hadde før.']],
    explain: 'Alle tre er samfunn: menneske som lever saman med felles reglar, normer og verdiar. Men måten dei lever på, har endra seg mykje.',
  },
  sigridEnd: ['sigrid', 'Flokken vart ei bygd. Ein dag blir bygda kanskje ein by. Men reglar og folk å stole på vil vi alltid trenge.'],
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
  obj: { meeting: 'Bygdemøte ved bålet: snakk med Sigrid', sigrid: 'Snakk med Gamle Sigrid før du går fra bålet' },
};
