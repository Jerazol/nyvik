// Oppdrag 3: Spleiselaget (kommunen, skatt, prioritering og omfordeling)
// Replikker er [hvem, tekst]. Spørsmål og sorteringsoppgaver har «by» = hvem som spør.
// Husk: Målformen følger familien (Solveig er nynorsk, Gudrun og Guro bokmål).
export default {
  title: 'Spleiselaget',
  intro: [
    ['forteller', 'Neste dag skal klassen din på besøk hos kommunen. Ordfører Solveig Lie venter utenfor kommunehuset.'],
  ],
  solveig1: [
    ['solveig', 'Velkomne! I dag får de vere kommunestyret i Nyvik for ein dag.'],
    ['solveig', 'Kommunen har ansvar for mykje av velferda: skule, barnehage, helsehus, sjukeheim og sosialhjelp. Men pengane strekk ikkje til alt.'],
    ['solveig', 'Først: Kvar kjem pengane frå – og kva går dei til?'],
  ],
  sort_kasse: {
    by: 'solveig', prompt: 'Inntekt eller utgift for kommunen? Sorter.',
    categories: ['Inntekt for kommunen', 'Utgift for kommunen'],
    items: [['Skatt frå innbyggjarane', 0], ['Rammetilskot frå staten', 0], ['Eigedomsskatt på hus og hytter', 0],
      ['Løn til lærarane', 1], ['Drifta av sjukeheimen', 1], ['Sosialhjelp', 1]],
    explain: 'Det meste av pengane til kommunen kjem frå skatt og frå staten. Det meste går til skule, barnehage og helse og omsorg.',
  },
  prioritering: {
    by: 'solveig', text: 'Nyvik har pengar til to nye tiltak neste år. Fire ting trengst. Vel to.',
    options: [
      'Ein ny plass på sjukeheimen – oldemor Gudrun treng han no',
      'Ein lærar til i 10. klasse, så klassane blir mindre',
      'Helsesjukepleiar på skulen kvar dag, ikkje berre på tysdagar',
      'Ny leikeplass og ballbinge ved barnehagen',
    ],
    short: ['en sykehjemsplass til Gudrun', 'en lærer til i 10. klasse', 'helsesykepleier på skolen hver dag', 'ny lekeplass ved barnehagen'],
    // det som ikke blir valgt, får konsekvenser
    left: [
      ['forteller', 'Gudrun må vente på sykehjemsplass. Guro og resten av familien må hjelpe henne hjemme i mellomtida – og Guro må ta fri fra jobben.'],
      ['forteller', 'Klassen din blir fortsatt 30 elever. Læreren har mindre tid til hver av dere.'],
      ['forteller', 'Helsesykepleieren kommer fortsatt bare på tirsdager. Den som trenger noen å snakke med en onsdag, må vente.'],
      ['forteller', 'Barnehagebarna leker fortsatt på den gamle, slitte lekeplassen.'],
    ],
  },
  afterPick: ['solveig', 'Slik er det å sitje i kommunestyret. Kvart år må vi velje – og nokon blir alltid skuffa.'],
  skattValg: {
    text: 'Solveig spør: Skal Nyvik innføre eiendomsskatt for å få råd til ett tiltak til? Her finnes det ikke noe fasitsvar.',
    options: ['Ja – da får vi mer velferd, men alle som eier hus, må betale mer', 'Nei – folk betaler nok skatt fra før'],
    react: [
      [['petter', 'Mamma kommer til å klage over regningen. Men hun klager mer over at bestemor ikke får sykehjemsplass.'], ['solveig', 'Meir velferd kostar meir skatt. Det er sjølve spleiselaget.']],
      [['kaja', 'Eg er einig. Mange her har dårleg råd frå før.'], ['solveig', 'Mindre skatt gjev meir att i lommeboka – men mindre til fellesskapet. Begge delar har ein pris.']],
    ],
  },
  choiceText: 'Som kommunestyre i Nyvik valgte du',
  choiceSkatt: ['Du stemte for eiendomsskatt.', 'Du stemte mot eiendomsskatt.'],
  // Hos Gudrun
  gudrun1: [
    ['gudrun', 'Nå, hvordan gikk det å styre kommunen?'],
    ['du', 'Vanskelig. Pengene rakk ikke til alt.'],
    ['gudrun', 'Nei, det gjør de aldri. Jeg har betalt skatt i over femti år. Nå er jeg gammel, og nå får jeg hjelp tilbake. Slik er spleiselaget.'],
  ],
  q_omfordeling: {
    by: 'gudrun', q: 'Hva kalles det når skatt fra noen blir til velferd for andre – fra dem som har mye, til dem som trenger det?',
    options: ['Omfordeling', 'Rasjonering', 'Privatisering', 'Sparing'],
    correct: 0, explain: 'Gjennom skatt og velferd flyttes penger fra dem som har mye, til dem som trenger det – og fra de friske årene i livet til de syke og gamle.',
  },
  q_trinnskatt: {
    by: 'gudrun', q: 'Hvorfor betaler den som tjener mye, mer skatt enn den som tjener lite?',
    options: ['Fordi skatten er bygd slik at den som tjener mer, betaler en større del av inntekten (trinnskatt)', 'Fordi de bruker mer av velferden', 'Fordi det er frivillig å betale mer', 'Det gjør de ikke – alle betaler like mange kroner'],
    correct: 0, explain: 'I Norge betaler man en høyere skattesats på den delen av inntekten som er over visse grenser. Det kalles trinnskatt, og det gjør at skatten jevner ut forskjeller.',
  },
  outro: ['gudrun', 'Et spleiselag virker bare hvis nesten alle er med. Husk det, du.'],
  obj: { solveig: 'Møt ordfører Solveig Lie utenfor kommunehuset', gudrun: 'Fortell oldemor Gudrun hvordan det gikk' },
};
