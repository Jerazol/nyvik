// Norsk 10. trinn, akt 3, Q2 – Lovsteinen husker. Oldemor Gudrun ved lovsteinen; steinen tar eleven med til
// smedfamilien i 1840-åra, der den oppdiktede ordsamleren Sjur skriver ned ord, og til Gudruns klasserom i
// 1951, der en forelder har rettet a-formene i leseboka (foreldreaksjonen mot samnorsk). Tilbake i dag forteller
// Ánde om samisk, og eleven setter språkhistorien i rekkefølge. Alle årstall står på faktalista.
export default {
  gudrun: [
    ['gudrun', 'Der er du. Sett deg ned litt. Jeg har sittet ved denne steinen siden jeg var liten.'],
    ['gudrun', 'Vet du at jeg lærte å skrive «boka» på skolen og «boken» hjemme? Far min strøk ut hver eneste a i leseboka mi.'],
    ['du', 'Hvorfor det?'],
    ['gudrun', 'Det er en lang historie. Den begynner lenge før meg. Legg hånda på steinen, du. Den husker mer enn jeg gjør.'],
  ],
  gudrunWaiting: ['gudrun', 'Legg hånda på steinen. Den husker.'],
  hopp1: 'Steinen blir varm under hånda di. Lyden av biler blir borte, og du kjenner lukten av røyk og tjære …',
  stue: [
    ['forteller', 'Du står i en lav stue med tømmervegger. Det knitrer i grua. Ved bordet sitter en mann med blekk på fingrene.'],
    ['forteller', 'Ved grua står en kvinne fra smedfamilien. Hun heter Tora.'],
  ],
  sjur: [
    ['sjur', 'God dag! Du ser ut som du har gått langt. Eg heiter Sjur, og eg reiser frå bygd til bygd og skriv ned ord.'],
    ['sjur', 'Alle bøker i Noreg er skrivne på dansk. Men ingen her snakkar dansk. Høyr berre på Tora.'],
    ['tora', 'Eg veit ikkje kva han vil med alle orda mine. Men han får skrive så mykje han vil, så lenge han et grauten.'],
    ['sjur', 'Les i notatboka mi, så forstår du kva eg meiner.'],
  ],
  les: {
    prompt: 'Les i notatboka til Sjur. Han skriver nynorsk slik vi skriver det i dag, så du kan lese det.',
    doneLabel: 'Ferdig ▸',
  },
  // nolint: the cards are bygdemål and Danish side by side on purpose
  sort: {
    by: 'sjur', nolint: true,
    prompt: 'Hjelp Sjur å sortere ordene: Hva sa Tora, og hva sto i de danske bøkene?',
    categories: ['Slik sa Tora', 'Slik sto det i bøkene'],
    items: [['eg', 0], ['jeg', 1], ['kva', 0], ['hvad', 1], ['heim', 0], ['hjem', 1], ['ikkje', 0], ['ikke', 1], ['kyrkje', 0], ['kirke', 1]],
    done: 'Rett! Ord som «eg», «kva» og «heim» kom med i Aasens landsmål. «Jeg», «hva» og «hjem» lever videre i bokmål.',
  },
  q_ordsamlar: {
    by: 'sjur', q: 'Kvifor skreiv ordsamlarar som Ivar Aasen ned dialektane?',
    options: ['Dei ville byggje eit skriftspråk på det folk faktisk sa', 'Dei ville forby dialektane', 'Dei ville lære folk å snakke dansk', 'Dei skulle lage ei svensk ordbok'],
    correct: 0,
    explain: 'Aasen reiste rundt, samla ord og bøyingar frå mange dialektar og bygde landsmålet på dei. Grammatikken kom i 1848, ordboka i 1850.',
  },
  sjurDone: [
    ['sjur', 'Ein dag skal folk her lese og skrive eit språk som liknar på det dei snakkar. Det trur eg fullt og fast.'],
    ['tora', 'Ta med deg ein bit flatbrød på vegen. Du ser svolten ut.'],
  ],
  sjurAgain: ['sjur', 'Kvart ord eg skriv ned, er eit ord som ikkje blir gløymt. Gå ut døra, så finn du vegen heim.'],
  ut1: 'Du går ut døra, og røyklukten blir borte. Du står ved lovsteinen igjen, men den lyser fortsatt …',
  hopp2: 'Steinen blir varm igjen. Du hører en skoleklokke ringe, og lukten av kritt og vedovn …',
  klasse: [
    ['forteller', 'Det er 1951. Du står bakerst i et klasserom med pulter i rekker. Ved vinduet sitter en jente med fletter og stirrer ned i leseboka si.'],
  ],
  gudrunUng: [
    ['gudrun_ung', 'Hei. Er du ny? Se her, pappa har skrevet i boka mi igjen.'],
    ['gudrun_ung', 'På skolen skal vi skrive «boka» og «sola». Men pappa sier det er «boken» og «solen», og at skolen prøver å lage et nytt språk som ingen snakker.'],
  ],
  bok: {
    prompt: 'Finn alle stedene der faren til Gudrun har strøket ut et ord og skrevet et annet over.',
    title: 'Lesebok for folkeskolen',
    sub: 'Lesestykke 12 – Om høsten',
    lines: [
      ['Gutten tok ', { was: 'boka', now: 'boken', note: 'I 1938-rettskrivningen kunne bokmål ha a-endinger, som i dialektene. Mange foreldre ville heller ha den gamle formen med -en.' }, ' sin og gikk ned til ', { was: 'brua', now: 'broen', note: '«Brua» lå nærmere talemålet mange steder. «Broen» var den eldre, mer danske formen.' }, '.'],
      ['Det var sent på høsten, og ', { was: 'sola', now: 'solen', note: 'Samnorsk-politikken ville få bokmål og nynorsk til å nærme seg hverandre, blant annet med a-endinger.' }, ' sto lavt over fjorden.'],
      ['Ved elva satt ', { was: 'jenta', now: 'piken', note: 'Her er det ikke bare endingen: Faren bytter ord. «Pike» var et eldre ord som mange syntes var finere.' }, ' og fisket.'],
      ['Hun hadde glemt ', { was: 'boka', now: 'boken', note: 'Mange foreldre i byene syntes skolen tok fra dem språket deres. I 1950-åra strøk foreldre ut former i bøkene i protest.' }, ' sin hjemme.'],
    ],
    done: 'Du fant alle rettelsene. For Gudrun var det ikke lett å vite hva som var «riktig».',
  },
  laerer: [
    ['laerer', 'Gudrun, er det din far som har skrevet i boka igjen?'],
    ['gudrun_ung', 'Ja, frøken.'],
    ['laerer', 'Det er ikke din skyld. Voksne er uenige om dette. Du skriver det som står i læreplanen på skolen, så kan far skrive som han vil hjemme.'],
    ['forteller', 'Gudrun ser på deg og trekker på skuldrene. Hun ser lettet ut.'],
  ],
  q_samnorsk: {
    by: 'laerer', q: 'Hva var samnorsk-politikken?',
    options: ['Et forsøk på å få bokmål og nynorsk til å nærme seg hverandre og bli ett skriftspråk', 'Et forbud mot nynorsk', 'Et forsøk på å innføre dansk igjen', 'En regel om at alle skulle snakke likt'],
    correct: 0,
    explain: 'Rettskrivningene i 1917 og 1938 førte de to skriftspråkene nærmere hverandre. I 1950-åra protesterte mange foreldre, og samnorsk ble til slutt lagt bort som offisiell politikk.',
  },
  ut2: 'Du går ut av klasserommet. Skoleklokka blir borte, og du hører biler og måker igjen …',
  andeHer: [
    ['ande', 'Der er du! Gudrun sa at du hadde reist med steinen. Hun ble sliten og gikk hjem.'],
    ['ande', 'Jeg har tenkt på én ting. Når folk krangler om bokmål og nynorsk, glemmer de ofte samisk.'],
    ['ande', 'Bestemor ble straffet for å snakke samisk på skolen. Nå sier loven at samiske språk og norsk er likeverdige.'],
    ['ande', 'Sett historien i rekkefølge, så får vi den med på tidslinja til temanummeret.'],
  ],
  rekke: {
    prompt: 'Sett hendelsene i språkhistorien i riktig rekkefølge, fra eldst til nyest.',
    items: [
      'Dansk er skriftspråket i Norge (unionen med Danmark)',
      'Ivar Aasen gir ut grammatikken over folkespråket (1848)',
      'Jamstillingsvedtaket: landsmålet blir likestilt (1885)',
      'Riksmål og landsmål får navnene bokmål og nynorsk (1929)',
      'Ny rettskrivning med mange a-endinger i bokmål (1938)',
      'Foreldre stryker ut a-formene i lesebøkene (1950-åra)',
      'Språkloven: samiske språk og norsk er likeverdige (2021)',
    ],
    wrong: 'Ikke helt. Hva må komme først for at noe annet skal kunne skje?',
    done: 'Riktig! Fra dansk til to norske skriftspråk – og samiske språk som likeverdige med norsk.',
  },
  q_to: {
    by: 'ande', q: 'Hvorfor har Norge to skriftspråk?',
    options: ['Fordi det på 1800-tallet var to veier til et norsk skriftspråk: et nytt bygd på dialektene, og et fornorsket dansk', 'Fordi Norge ble delt i to land', 'Fordi Stortinget ikke klarte å bestemme seg i 2021', 'Fordi samisk og norsk ble slått sammen'],
    correct: 0,
    explain: 'Aasen bygde landsmålet (nynorsk) på dialektene. Knudsen og andre fornorsket dansken, og det ble riksmål (bokmål). Begge fikk leve videre.',
  },
  q_offisielt: {
    by: 'ande', q: 'Hva sier språkloven om norsk og samiske språk?',
    options: ['Norsk er det nasjonale hovedspråket, og samiske språk er likeverdige med norsk', 'Bare bokmål er offisielt språk', 'Norsk og engelsk er hovedspråk, og samiske språk er fremmedspråk', 'Bare nynorsk og dansk er offisielle språk'],
    correct: 0,
    explain: 'Språkloven fra 2021 sier at norsk er det nasjonale hovedspråket, og at samiske språk er urfolksspråk og likeverdige med norsk. Norsk tegnspråk er også likeverdig med norsk, og kvensk, romani og romanes er nasjonale minoritetsspråk.',
  },
  outro: [
    ['ande', 'Da Gudrun var ung, var det skrivemåten folk kranglet om. Nå er det hvilken målform kommunen skal ha. Det er en lang krangel.'],
    ['ande', 'Kaja og Bjørn Aasen fra kommunestyret har sendt hvert sitt leserinnlegg til Skuleavisa. Sander vil at du skal lese dem.'],
  ],
  choiceText: 'Du reiste med lovsteinen til en ordsamler i 1840-åra og til Gudruns klasserom i 1951, og du satte språkhistorien i rekkefølge fra dansk til språkloven.',
  obj: {
    gudrun: 'Snakk med oldemor Gudrun ved lovsteinen.',
    hopp1: 'Legg hånda på lovsteinen.',
    sjur: 'Snakk med Sjur ved bordet.',
    ut1: 'Gå ut døra.',
    hopp2: 'Legg hånda på lovsteinen igjen.',
    gudrun_ung: 'Snakk med jenta med fletter.',
    ut2: 'Gå ut av klasserommet.',
    ande: 'Snakk med Ánde ved lovsteinen.',
  },
};
