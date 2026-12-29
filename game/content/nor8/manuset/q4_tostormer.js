// Oppdrag 4: To tekster om samme storm (uke 42). Oldemor Gudrun har funnet et avisutklipp fra 1920 på
// loftet. Sammenlign arket om stormen fra «Lykta» med nyhetsnotisen, og planlegg din egen fortelling til
// Nyvik-boka: person, sted og problem. Planen tar du med til neste akt.
// Ragna og Tiril skriver nynorsk; du, Gudrun, Petter og fortelleren skriver bokmål.
export default {
  title: 'To tekster om samme storm',
  goIn: [['forteller', 'Gå ned i arkivkjelleren igjen. Ragna har besøk.']],
  fadeIn: 'Du går ned trappa til arkivkjelleren …',
  gudrun: [
    ['gudrun', 'Hei, vennen. Ragna fortalte om manuset deres. Og så kom jeg på noe jeg har liggende på loftet.'],
    ['gudrun', 'Et gammelt avisutklipp. Mor tok vare på det, og bestemor før henne. Det handler om en storm i 1920.'],
    ['ragna', 'Same storm, same båt – «Svanen». Men to heilt ulike tekstar. Les begge.'],
  ],
  lesStorm: { prompt: 'Arket om stormen fra «Lykta». Hvordan får teksten deg til å kjenne det Hanna kjenner?' },
  lesAvis: { prompt: 'Nyhetsnotisen fra 1920. Hva får du vite, og hva får du ikke vite?' },
  sort_tekster: {
    by: 'forteller',
    prompt: 'Hva passer om fortellingen, hva passer om nyhetsnotisen – og hva passer om begge?',
    categories: ['Fortellingen', 'Nyhetsnotisen', 'Begge'],
    items: [
      ['Forteller hva Hanna tenker og føler', 0, 'En nyhetsnotis forteller hva som skjedde, ikke hva noen tenker inni seg. Tanker og følelser hører til fortellingen.'], ['Har replikker: «Se hit, far»', 0, 'Replikker gjør at vi hører personene snakke, slik som i en fortelling. Notisen har ingen dialog.'], ['Bygger opp spenning steg for steg', 0, 'En nyhetsnotis gir det viktigste med en gang. Spenning steg for steg er et trekk ved fortellinger.'],
      ['Oppgir dag og klokkeslett', 1, 'Nøyaktige tidspunkt er typisk for nyheter, som skal fortelle når noe skjedde.'], ['Forteller det viktigste kort og saklig', 1, 'En nyhetsnotis er kort og saklig. Fortellingen bruker god tid og skildrer stemningen.'], ['Skal informere om hva som skjedde', 1, 'Å informere er formålet med en nyhetsnotis. Fortellingen vil gi en opplevelse.'],
      ['Handler om stormen og båten «Svanen»', 2, 'Begge tekstene handler om den samme stormen og den samme båten. Det er det som gjør dem verdt å sammenligne.'], ['Har en tittel', 2, 'Både fortellinger og nyhetsnotiser har titler. Det er ikke et trekk som skiller dem.'],
    ],
    hint: 'Fortellingen vil at du skal leve deg inn. Nyhetsnotisen vil fortelle hva som skjedde.',
    explain: 'Fortellingen er skjønnlitteratur og vil gi en opplevelse. Nyhetsnotisen er sakprosa og skal informere.',
  },
  q_forskjell: {
    by: 'tiril', q: 'Kva gjer forteljinga som nyheitsnotisen ikkje gjer?',
    options: ['Ho lèt oss kjenne det Hanna kjenner, og byggjer opp spenning', 'Ho gir fleire tal og klokkeslett', 'Ho fortel kva som verkeleg skjedde', 'Ho er kortare og meir sakleg'],
    correct: 0,
    explain: 'Nyheitsnotisen fortel kva som skjedde. Forteljinga får deg til å vere der – i regnet, på odden, saman med Hanna.',
    why: [null,
      'Tal og klokkeslett er typisk for nyheitsnotisen. Forteljinga skildrar heller kva Hanna ser og kjenner.',
      'Det er nyheitsnotisen som skal fortelje kva som verkeleg skjedde. Forteljinga er dikta opp.',
      'Det er nyheitsnotisen som er kort og sakleg. Forteljinga tek seg tid til å skildre.'],
  },
  gudrunHint: [
    ['gudrun', '«Et lys fra land» … Og den håndskriften på arkene deres. Jeg har sett den før. Men jeg husker ikke hvor.'],
    ['petter', 'Avisa sier at «Svanen» kom inn. Men hvem stod i båten? Det sier den ikke.'],
  ],
  plan: [
    ['ragna', 'No er det din tur. Alle i skriveklubben skal skrive ei eiga forteljing til Nyvik-boka.'],
    ['ragna', 'Start med dei tre tinga: ein person, ein stad og eit problem. Resten skriv du seinare.'],
  ],
  person: { prompt: 'Hvem skal være hovedpersonen i fortellingen din?', options: ['En gutt eller jente på din alder', 'En gammel fisker', 'En hund som har gått seg bort', 'En som nettopp har flyttet til Nyvik'] },
  sted: { prompt: 'Hvor skal det skje?', options: ['På fjellet over Nyvik', 'På fjorden i en liten båt', 'I et gammelt hus som står tomt', 'På skolen en kveld når alle har gått hjem'] },
  problem: { prompt: 'Hva er problemet?', options: ['Noen er savnet', 'En hemmelighet blir avslørt', 'Uværet stenger alle veier', 'En venn trenger hjelp og ingen andre vet det'] },
  verksted: {
    prompt: 'Skriv to til fire setninger om planen din. Få med hvem hovedpersonen er, hvor det skjer og hva problemet er.',
    sentences: [2, 5], words: [15, 90], capitals: true,
    concepts: { need: 3, list: [{ label: 'hovedperson / person', stems: ['person', 'hovedperson'] }, { label: 'sted', stems: ['sted', 'skjer på', 'skjer i'] }, { label: 'problem', stems: ['problem'] }] },
    ticks: ['Problemet skaper spenning', 'Jeg vet hvordan fortellingen kan begynne'],
    peers: [
      { by: 'tiril', name: 'Tiril', stars: { concepts: 'Du har med alle tre: person, stad og problem. Då har du ei forteljing!', sentences: 'Kort og klart. Eg skjønar kva det skal handle om.' },
        wish: { concepts: 'Kva er problemet? Utan problem skjer det ingenting.' }, wishDefault: 'Kva vil hovudpersonen aller mest?', starDefault: 'Eg vil lese denne.' },
      { by: 'petter', name: 'Petter', stars: { capitals: 'Ryddig skrevet.', concepts: 'Problemet høres spennende ut.' },
        wish: { sentences: 'Kan du skrive én setning til om stedet?' }, wishDefault: 'Kan det være en hund med? Det er alltid bra med en hund.', starDefault: 'Jeg skjønte planen.' },
    ],
    model: 'Hovedpersonen er en jente på tretten år som nettopp har flyttet til Nyvik. Det skjer på fjellet over byen en kveld i oktober. Problemet er at lillebroren hennes er savnet, og tåka kommer.',
  },
  outro: [
    ['ragna', 'Ta vare på planen. Neste gong skal vi skrive – og lære korleis ein fortel.'],
    ['gudrun', 'Og jeg skal lete mer på loftet. Den håndskriften gir meg ikke fred.'],
  ],
  mappa: { speaker: 'forteller', text: 'Alt du har skrevet i denne akten, ligger i Skrivemappa. Vil du lagre den som en fil du kan levere til læreren?', options: ['Ja, last ned Skrivemappa', 'Ikke nå'] },
  endFade: 'Dere går opp trappa og ut i oktoberkvelden …',
  choiceText: 'Du sammenlignet en fortelling og en nyhetsnotis om den samme stormen i 1920: Fortellingen vil gi en opplevelse, nyhetsnotisen vil informere.',
  obj: { step_inn: 'Gå inn bakdøra til arkivkjelleren.', step_gudrun: 'Snakk med Gudrun og Ragna ved arbeidsbordet.', step_plan: 'Planlegg din egen fortelling med Ragna.' },
};
