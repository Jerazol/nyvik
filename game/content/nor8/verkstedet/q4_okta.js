// Oppdrag 4: Skriveøkta (uke 45–46). Eleven velger person, plass og problem, skriver sin egen fortelling
// (250–500 ord) i Skriveverkstedet, og merker selv én setning med hver fortellermåte og høydepunktet.
// Merkingen er både læring og sjekk. Viken og fortelleren skriver bokmål.
export default {
  title: 'Skriveøkta',
  viken: [
    ['viken', 'Hei! Ragna har lånt meg en time av skriveøkta. I dag skriver dere den fortellingen som skal stå i Nyvik-boka.'],
    ['viken', 'Først: person, plass og problem. Hvem handler det om, hvor er vi, og hva er det som går galt?'],
  ],
  ppp: {
    prompt: 'Velg person, plass og problem for fortellingen din.',
    rows: [
      { id: 'person', label: 'Person', options: ['To søsken', 'En jente på tolv år', 'En gammel fisker', 'En hund som har gått seg bort', 'Egen idé'], own: 'Egen idé' },
      { id: 'plass', label: 'Plass', options: ['En kjeller uten lys', 'Et naust i storm', 'Fotballbanen en sen kveld', 'Fjellet i tåke', 'Egen idé'], own: 'Egen idé' },
      { id: 'problem', label: 'Problem', options: ['Noen er savnet', 'En hemmelighet kommer fram', 'Det begynner å brenne', 'En venn sier noe sårende', 'Egen idé'], own: 'Egen idé' },
    ],
  },
  vikenPlan: [['viken', 'Godt valg. Husk: avsnitt, alle fire fortellermåtene, et høydepunkt – og ny linje for hver replikk. Skriv i vei!']],
  verksted: {
    prompt: 'Skriv fortellingen din: 250–500 ord, med avsnitt.',
    brief: 'Bruk planen din. Begynn med den åpningen du skrev, eller en ny. Ha med alle fire fortellermåtene, et høydepunkt og en slutt. Sett en tom linje mellom avsnittene, og gi hver replikk ny linje.',
    standard: 'nb', words: [250, 500], paragraphs: 3, dialogue: true, openings: true,
    ticks: ['Fortellingen har et tydelig høydepunkt', 'Jeg har vist hvordan personen har det, ikke bare sagt det', 'Jeg har lest gjennom teksten og rettet det jeg fant'],
    peers: [
      { by: 'even', name: 'Even', stars: { dialogue: 'Replikkene gjør at jeg hører personene.', paragraphs: 'Avsnittene gjør teksten lett å følge.', words: 'Den er akkurat passe lang.', openings: 'Setningene starter forskjellig, det flyter fint.' },
        wish: { paragraphs: 'Del den opp i flere avsnitt – en tom linje mellom.', dialogue: 'Kan noen si noe? En replikk eller to gjør det levende.', words: 'Den er litt kort. Hva skjer på høydepunktet?' },
        wishDefault: 'Kanskje du kan gjøre høydepunktet litt lengre? Jeg ville vært der lenger.', starDefault: 'Jeg ville vite hvordan det gikk.' },
      { by: 'tiril', name: 'Tiril', stars: { capitals: 'Teiknsettinga er ryddig.', dialogue: 'Replikkane står på kvar si linje, så eg skjønar kven som snakkar.', paragraphs: 'Eg likar avsnitta dine.' },
        wish: { capitals: 'Sjekk stor bokstav etter punktum.', openings: 'Fleire setningar på rad byrjar likt. Prøv å variere.' },
        wishDefault: 'Kva med endå eit sanseinntrykk? Ei lukt kan gjere mykje.', starDefault: 'Eg såg det føre meg.' },
    ],
    model: [
      'Lyset gikk akkurat da jeg åpnet døra til kjelleren. Det var helt mørkt, og et sted der nede dryppet det. Jeg hadde lovet meg selv at jeg aldri skulle gå ned dit igjen.',
      'Men lillebror var borte. Mamma hadde lett i hele huset, og nå sto jeg her med lommelykta i hånda. Jeg gikk ned trappa, ett trinn om gangen. Hvert trinn knirket under føttene mine.',
      'Nede i mørket skrapte noe mot betongen. Det kunne være en mus. Det kunne være noe verre. Jeg stoppet og holdt pusten, og lommelykta skalv i hånda mi.',
      '– Jonas? ropte jeg.\n– Her nede! svarte en tynn stemme.',
      'Kjelleren luktet jord og gamle poteter, og lufta var kald og fuktig mot kinnene. Lyset fra lykta flakket over hyllene med syltetøyglass. Jeg tenkte at han kunne ha falt og slått seg, og hjertet hamret i brystet.',
      'Da så jeg ham! Han satt helt innerst, bak den gamle sykkelen til pappa, med en katt i fanget. Katten hadde gått seg vill, og Jonas hadde fulgt etter den ned. Nå satt han og strøk den over ryggen, rolig, som om ingenting hadde skjedd. Jeg ble så lettet at beina nesten ga etter.',
      '– Den var redd, sa han. – Den trengte noen.',
      'Vi bar katten opp sammen. Etterpå satt vi på kjøkkenet og delte en skål med melk, han og jeg og katten. Mamma lo og gråt på en gang da hun fikk høre hvor han hadde vært. Katten fikk bli hos oss, og Jonas kalte den Mørke. Jeg gikk ned i kjelleren mange ganger etter det, og jeg var aldri redd igjen.',
    ].join('\n\n'),
  },
  merk: { prompt: 'Merk én setning i fortellingen din for hver fortellermåte – og høydepunktet.' },
  type: {
    by: 'forteller', prompt: 'Hvilken åpning har fortellingen din?',
    options: ['Kronologisk', 'In medias res', 'Retrospektiv'],
  },
  vikenDone: [
    ['viken', 'Der har du en fortelling! Og du vet selv hvor fortellermåtene er – det er det viktigste.'],
    ['viken', 'Ragna har bedt Petter og Tiril om å dele utkastene sine. Gi dem respons, så gjør de det samme for deg.'],
  ],
  capsNote: ['viken', 'Sjekk dette: jeg fant en liten bokstav etter punktum. Rett det når du reviderer fortellingen.'],
  missingNote: 'Du fant ikke alle fortellermåtene i teksten din. Det er lov – men skriv dem inn når du reviderer fortellingen.',
  choiceText: 'Du skrev din egen fortelling til Nyvik-boka og merket selv handlingsreferat, tankereferat, replikk, skildring og høydepunktet.',
  obj: { step_viken: 'Skriv fortellingen din sammen med Viken ved arbeidsbordet.' },
};
