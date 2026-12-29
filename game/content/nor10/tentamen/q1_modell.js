// Oppdrag 1: Modellteksten (uke 44–45). Viken viser en modellanalyse av Sanders novelle «Straffen». Eleven
// merker delene i Leseren, setter en analyse i stykker sammen igjen, og svarer på to spørsmål.
export default {
  title: 'Modellteksten',
  intro: [
    ['forteller', 'Nyvik, to år etter 8. klasse. Det er november, og om tre uker er det tentamen i norsk.'],
    ['forteller', 'I høst har klassen laget Skuleavisa: noveller, artikler og en debatt om målform. Nå skal alt det brukes.'],
    ['viken', 'Der er du! Klasserommet er gjort om til eksamenslokale i dag. Kom inn, så viser jeg deg noe.'],
  ],
  fadeIn: 'Du går inn i klasserommet. Pultene står én og én, som på eksamen …',
  viken: [
    ['viken', 'Til tentamen skal du skrive en analyse. Mange tror at en analyse er å fortelle hva som skjer. Det er det ikke.'],
    ['viken', 'Her er en modelltekst jeg har skrevet om Sanders novelle «Straffen» fra Skuleavisa: Mats skal ta et straffespark mens faren ser på.'],
    ['viken', 'Les den, og merk delene: innledning, påstand, belegg, forklaring og avslutning. En setning av hver.'],
  ],
  les: {
    prompt: 'Merk én setning for hver del av analysen. Velg en farge, og trykk på en setning.',
    mark: { unit: 'sentence', explain: 'Velg en del øverst, og trykk på en setning som passer.', hint: 'Påstanden er det skribenten mener. Belegget er et sitat. Forklaringen sier hva sitatet viser.',
      cats: [
        { id: 'inn', label: 'Innledning', color: '#d8e8f8', need: 1, accept: ['m0', 'm1'] },
        { id: 'pas', label: 'Påstand', color: '#f8e0a0', need: 1, accept: ['m2'] },
        { id: 'bel', label: 'Belegg', color: '#c8ecc0', need: 1, accept: ['m3', 'm5'] },
        { id: 'for', label: 'Forklaring', color: '#f4c8d8', need: 1, accept: ['m4', 'm6'] },
        { id: 'avs', label: 'Avslutning', color: '#e0d0f4', need: 1, accept: ['m7', 'm8'] },
      ] },
  },
  q_pastand: {
    by: 'viken', q: 'Hvor står påstanden i modellteksten?',
    options: ['«Jeg mener at novella egentlig handler om forholdet mellom en far og en sønn»', '«Den handler om Mats, som skal ta et straffespark»', '«han nikker. Bare et lite nikk.»', '«Novella viser altså …»'],
    correct: 0,
    explain: 'Påstanden er det skribenten mener om teksten. Resten av analysen beviser den.',
    why: [null,
      'Denne setningen forteller hva novella handler om. Den hører til innledningen og sier ikke hva skribenten mener.',
      'Dette er et sitat fra novella – et belegg. Påstanden er det sitatet skal bevise.',
      '«Altså» viser at skribenten oppsummerer. Det er avslutningen, som knytter trådene tilbake til påstanden.'],
  },
  rekkeIntro: [['viken', 'Her er en annen analyse av «Straffen». Jeg har klippet den i stykker. Sett avsnittene i riktig rekkefølge.']],
  rekke: {
    prompt: 'Sett avsnittene i analysen «Hvordan bygges spenningen i Straffen?» i riktig rekkefølge.',
    items: [
      'Innledning: «Straffen» av Sander handler om et straffespark – og om mye mer.',
      'Påstand: Spenningen bygges opp ved at tiden går sakte for Mats.',
      'Belegg: Han legger ballen ned to ganger, og hjertet slår så hardt at han kjenner det i halsen.',
      'Forklaring: De små detaljene gjør at leseren venter sammen med Mats.',
      'Avslutning: Når ballen går i mål, slipper spenningen, og novella får plass til det viktigste: samtalen i bilen.',
    ],
    wrong: 'Ikke helt. En analyse starter med innledning og påstand, og slutter med avslutningen.',
    done: 'Riktig! Innledning, påstand, belegg, forklaring og avslutning.',
  },
  q_avslutning: {
    by: 'viken', q: 'Hva tilfører avslutningen i en analyse?',
    options: ['Den samler trådene og svarer på påstanden', 'Den forteller handlingen en gang til', 'Den kommer med et helt nytt tema', 'Den gir novella en karakter'],
    correct: 0,
    explain: 'Avslutningen samler det du har vist, og knytter det til påstanden. Den kommer ikke med noe helt nytt.',
    why: [null,
      'En analyse skal ikke gjenfortelle handlingen, og i alle fall ikke i avslutningen. Leseren kjenner den allerede.',
      'Et nytt tema i avslutningen blir hengende uten belegg. Avslutningen samler det du allerede har vist.',
      'En analyse vurderer ikke novella med karakter. Den viser hvordan teksten virker.'],
  },
  outro: [
    ['viken', 'Bra. Husk oppskriften: påstand, belegg, forklaring. Den gjelder både i analysen og i kortsvarene.'],
    ['viken', 'Ordføreren holdt tale på 17. mai, og Even har skrevet en artikkel i Skuleavisa. Det er sakprosa, og den kan komme på tentamen.'],
    ['viken', 'Solveig Lie står ved kommunehuset i dag. Spør henne om talen.'],
  ],
  choiceText: 'Du fant delene i en modellanalyse og satte en analyse sammen i riktig rekkefølge.',
  obj: {
    step_viken: 'Gå inn i klasserommet og snakk med Viken.',
  },
};
