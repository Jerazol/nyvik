// Tidsglimt for norsk 8. trinn, akt 1 (valgfrie fordypninger ved de blå steinene).
// Årstall og påstander står på faktalista (docs/fakta/nor8_biblioteket.json) og må faktasjekkes.
export default {
  runer: {
    year: 'ca. 400', place: 'Østlandet',
    slides: [
      ['forteller', 'Steinen lyser, og ripene i den begynner å gløde. Du står ved en stor stein et sted på Østlandet for rundt 1600 år siden.'],
      ['forteller', 'En mann hugger tegn inn i steinen: rette streker og skrå kvister. Det er runer – den eldste skriften vi kjenner fra Norge.'],
      ['forteller', 'Runene ble ikke brukt til bøker. De ble hugget i stein, risset i bein og tre, ofte bare noen få ord: et navn, et minne, en hilsen.'],
      ['forteller', 'Den eldste runerekka hadde 24 tegn. Hvert tegn sto for en lyd – akkurat som bokstavene våre.'],
      ['forteller', 'Å lese runer krever øvelse også i dag. Forskere leser dem tegn for tegn, gjetter, sjekker og gjetter på nytt. Det er lesestrategier, de også.'],
    ],
    q: { by: 'forteller', q: 'Hva brukte folk runer til?', options: ['Korte tekster i stein, bein og tre, som navn og minner', 'Lange romaner', 'Avisartikler', 'Brev på papir'], correct: 0,
      explain: 'Runene var en skrift for korte tekster. Papir og bøker kom til Norge mye senere.',
      why: [null,
        'Runer ble hugget og risset i hardt materiale, så det ble bare plass til noen få ord – ikke hele bøker.',
        'Aviser kom mange hundre år senere. Runer ble brukt til korte tekster.',
        'Papir kom til Norge mye senere. Runer ble risset i stein, bein og tre.'] },
  },
  bokbuss: {
    year: '1960-åra', place: 'Nyvik',
    slides: [
      ['forteller', 'Steinen lyser, og gata blir til grus. En blank buss svinger inn mellom gårdene. På siden står det «BOKBUSSEN».'],
      ['forteller', 'Barn kommer løpende fra alle kanter. En gutt har bøkene sine i en sekk og har gått i en halvtime for å rekke bussen.'],
      ['forteller', 'Inne i bussen er det hyller fra gulv til tak. Bibliotekaren stempler lånekortene og anbefaler bøker til hver enkelt.'],
      ['forteller', 'I et langt land med spredt bosetting kunne mange ikke komme til et bibliotek. Derfor kom biblioteket til dem.'],
      ['forteller', 'Bokbusser og bokbåter kjører fortsatt i mange norske kommuner, særlig der det er langt mellom folk.'],
    ],
    q: { by: 'forteller', q: 'Hvorfor har mange kommuner bokbuss?', options: ['Fordi mange bor langt fra et bibliotek', 'Fordi bøker blir ødelagt i hyller', 'Fordi det er forbudt å låne bøker i sentrum', 'Fordi busser er billigere enn bøker'], correct: 0,
      explain: 'Bokbussen gjør at også de som bor langt unna, kan låne bøker.',
      why: [null,
        'Bøker tar ikke skade av å stå i hyller. Bokbussen handler om hvor folk bor.',
        'Det er ikke forbudt å låne bøker noe sted. Bussen kjører til steder der det er langt til biblioteket.',
        'En buss er dyr i drift. Kommunene har den fordi den når folk som bor spredt.'] },
  },
  hjernen: {
    slides: [
      ['forteller', 'Steinen lyser blått, og du ser en hjerne fra innsiden, full av blinkende lys. Dette er hjernen din mens du leser.'],
      ['forteller', 'Skrift er en ung oppfinnelse – bare noen tusen år gammel. Hjernen har ikke et eget lesesenter fra naturens side. Den låner områder som vi bruker til å se og til språk.'],
      ['forteller', 'Derfor må alle lære å lese, mens vi lærer å snakke nesten av oss selv.'],
      ['forteller', 'Øynene glir ikke jevnt over linjene. De hopper i små rykk og stopper kort på ordene. Gode lesere hopper over noen småord, fordi hjernen gjetter dem.'],
      ['forteller', 'Når du stopper og spør «Hva betyr dette?», kobler hjernen det nye til det du vet fra før. Det er derfor lesestrategier virker.'],
    ],
    q: { by: 'forteller', q: 'Hvorfor må vi lære å lese, mens vi lærer å snakke nesten av oss selv?', options: ['Skrift er en ny oppfinnelse, og hjernen må øve for å klare den', 'Fordi bøker er vanskelige', 'Fordi øynene er for svake', 'Fordi lesing bare skjer i den ene hjernehalvdelen'], correct: 0,
      explain: 'Hjernen må «bygge om» områder for syn og språk til å lese. Det tar øvelse.',
      why: [null,
        'Også lette bøker må vi lære å lese. Det handler om hjernen, ikke om hvor vanskelig boka er.',
        'De fleste ser godt nok til å lese. Det er hjernen som må øve, ikke øynene.',
        'Hvor i hjernen lesingen skjer, er ikke poenget. Tenk på hvor lenge mennesker har snakket, og hvor lenge vi har hatt skrift.'] },
    term: 'lesestrategi',
  },
};
