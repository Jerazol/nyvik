// Oppdrag 1 – Velg sammenligning. Siste episode av Undringspodden i år: Hedda viser sammenligningsrutenettet
// (ui/krle/sammenlign.js). Eleven velger hva hinduismen skal sammenlignes med – kristendom står først som
// forslag, men valget er fritt (standard 4 i docs/krle-plan.md). Hinduismekolonnen fylles fra akt 2: er akt 2
// spilt, er den fylt ut på forhånd; ellers legger eleven kortene selv.
export const ROWS = [
  { id: 'gud', label: 'Syn på det guddommelige (eller livssyn uten gud)' },
  { id: 'menneske', label: 'Menneskesyn' },
  { id: 'tekster', label: 'Hellige tekster' },
  { id: 'hoytider', label: 'Høytider' },
  { id: 'livsriter', label: 'Livsriter' },
  { id: 'etikk', label: 'Etikk – hvordan leve' },
  { id: 'doden', label: 'Syn på døden' },
];

export const PARTNERS = {
  kristendom: { label: 'Kristendom', option: 'Kristendom (forslag) – intervju med Torunn og sokneprest Marit Aune' },
  jodedom:    { label: 'Jødedom', option: 'Jødedom – intervju med Rakel og Noa Stern' },
  humanisme:  { label: 'Livssynshumanisme', option: 'Livssynshumanisme – intervju med Karin' },
  samisk:     { label: 'Samisk religion', option: 'Samisk religion (fra akt 1) – intervju med Ánde' },
};
export const PARTNER_ORDER = ['kristendom', 'jodedom', 'humanisme', 'samisk'];

export default {
  call: [
    ['forteller', 'Desember i Nyvik. Det er mørkt allerede klokka tre, og på Brønntorget bygger folk boder til lysfesten.'],
    ['forteller', 'Undringspodden skal lage årets siste episode: en sammenligning. Hedda venter på skolebiblioteket.'],
  ],
  enterFade: 'Du går inn på skolebiblioteket. På tavla har Hedda tegnet et stort rutenett.',
  board: ['Hva ligner – og hva er ulikt?', 'Undringspodden: siste episode i år'],
  hedda: [
    ['hedda', 'Velkommen til årets siste episode! Denne gangen skal du sammenligne to tradisjoner.'],
    ['hedda', 'Den ene er hinduismen, som vi var innom i høst. Den andre velger du selv.'],
    ['hedda', 'Og som alltid: Jeg skal ikke fortelle deg hva som er sant. Jeg skal hjelpe deg å spørre godt.'],
    ['sander', 'Kan jeg velge «ingen ting»? Jeg vet jo ikke hva jeg tror.'],
    ['hedda', 'Livssynshumanisme er et livssyn uten gud, Sander. Det kan også sammenlignes. Det viktigste er at du er nysgjerrig.'],
  ],
  choose: { by: 'hedda', text: 'Hva vil du sammenligne hinduismen med? Alle valg er like gode. Kristendom står først fordi den har preget Norge lengst.' },
  chosen: {
    kristendom: [['hedda', 'Kristendom. Da intervjuer du Torunn, farmora til Tiril, og sokneprest Marit Aune i Nyvik kyrkje.']],
    jodedom:    [['hedda', 'Jødedom. Rakel og Noa Stern har sagt ja til å bli intervjuet hjemme.']],
    humanisme:  [['hedda', 'Livssynshumanisme. Karin, mora til Kaja, er seremonileder og tar imot deg hjemme.']],
    samisk:     [['hedda', 'Samisk religion. Ánde vil gjerne fortelle om familien sin – men husk at han bare snakker for seg selv.']],
  },
  prefilled: [
    ['hedda', 'Du laget mye om hinduismen i høst. Jeg har fylt inn den kolonnen fra arbeidet ditt i akt 2. Se over den.'],
  ],
  notPrefilled: [
    ['hedda', 'Vi begynner med hinduismen. Kortene her er fra Begrepsboka og fra det Abi og familien hennes fortalte i høst. Legg hvert kort i riktig rad.'],
  ],
  grid: {
    by: 'hedda', title: 'Hinduismekolonnen',
    prompt: 'Trykk på et kort, og så på raden der det hører hjemme i kolonnen Hinduisme.',
    hindu: [
      { id: 'h_gud', row: 'gud', text: 'Brahman er den ene virkeligheten bak alt. Mange ser gudene, som Vishnu, Shiva og Devi, som sider ved Brahman. Andre dyrker én gud som den høyeste.', src: 'Begrepsboka (akt 2)' },
      { id: 'h_menneske', row: 'menneske', text: 'Hvert menneske har en atman, et indre selv, som blir født på nytt i et nytt liv.', src: 'Begrepsboka (akt 2)' },
      { id: 'h_tekster', row: 'tekster', text: 'Vedaene er de eldste tekstene. Mange kjenner Ramayana og Mahabharata, med Bhagavad Gita.', src: 'Begrepsboka (akt 2)' },
      { id: 'h_hoytider', row: 'hoytider', text: 'Deepavali, lysfesten om høsten, og mange andre fester som varierer fra sted til sted.', src: 'Abi (akt 2)' },
      { id: 'h_livsriter', row: 'livsriter', text: 'Samskaraer markerer livet: navnegiving, bryllup rundt ilden og kremasjon når noen dør.', src: 'Begrepsboka (akt 2)' },
      { id: 'h_etikk', row: 'etikk', text: 'Dharma: plikten og den rette måten å leve på. Karma: handlinger får følger. Ahimsa: ikke skade.', src: 'Begrepsboka (akt 2)' },
      { id: 'h_doden', row: 'doden', text: 'Kroppen blir kremert. Atman blir født på nytt (samsara) til den kan bli fri (moksha).', src: 'Begrepsboka (akt 2)' },
    ],
    wrong: 'Ikke helt. Les kortet en gang til: hva handler det om?',
    done: 'Hinduismekolonnen er fylt ut. Hvert kort viser hvor opplysningen kommer fra.',
  },
  q_nytte: {
    by: 'hedda', q: 'Hvorfor kan det være nyttig å sammenligne to tradisjoner?',
    options: ['Du ser begge tydeligere når du ser hva som er likt og hva som er ulikt', 'For å finne ut hvilken som er best', 'For å vise at alle religioner er like', 'For å slippe å lære om dem hver for seg'],
    correct: 0,
    explain: 'En sammenligning skal ikke kåre en vinner. Den skal gjøre begge tydeligere.',
    why: [null,
      'Det finnes ingen nøytral målestokk for hvilken religion som er «best». En sammenligning i skolen skal forstå, ikke rangere.',
      'Det er ikke målet – og det stemmer heller ikke. Tradisjoner kan ligne på noen punkter og være svært ulike på andre.',
      'En sammenligning krever at du kjenner begge godt. Du må lære om hver av dem for å se hva som er likt og ulikt.'],
  },
  q_rettferdig: {
    by: 'hedda', q: 'Hva gjør en sammenligning rettferdig?',
    options: ['Du bruker de samme spørsmålene for begge, og du sier hvor opplysningene kommer fra', 'Du bruker bare det du synes er spennende', 'Du lar den du liker best, få mest plass', 'Du skriver det de fleste i klassen mener'],
    correct: 0,
    explain: 'De samme radene for begge, og en kilde for hvert kort – da kan andre sjekke det du sier.',
    why: [null,
      'Da får den ene tradisjonen kanskje bare det rare og spennende, og den andre det vanlige. Bildet blir skjevt.',
      'Da blir sammenligningen skjev fra starten. Begge skal få like mye plass og de samme spørsmålene.',
      'Det klassen mener, er ikke en kilde. Du må vise hvor opplysningene kommer fra, for eksempel et intervju eller Begrepsboka.'],
  },
  outro: [
    ['hedda', 'Bra. Nå trenger den andre kolonnen innenfraperspektiv: ekte svar fra noen som lever med tradisjonen.'],
    ['hedda', 'Husk regelen fra intervjuene: Spør, ikke gjett.'],
  ],
  clip: ['hedda', 'En sammenligning skal ikke kåre en vinner. Den skal gjøre begge tydeligere.', 'Hedda om å sammenligne'],
  choiceText: 'Du valgte å sammenligne hinduismen med {partner}.',
  obj: {
    step_skole: 'Gå til skolebiblioteket. Hedda venter.',
    step_hedda: 'Snakk med Hedda ved tavla.',
    step_ute: 'Gå inn på skolebiblioteket.',
  },
};
