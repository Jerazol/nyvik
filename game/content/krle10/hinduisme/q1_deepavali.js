// Oppdrag 1 – Deepavali. Abi og familien hennes forbereder lysfesten. Eleven setter fram oljelamper, tegner
// en kolam ved døra og bærer søtsaker til naboene. Abi og paati forteller hver sin fortelling om hvorfor
// festen feires. Fortellingene er gjenfortalt for spillet (se docs/fakta/krle10_hinduisme.json).
export default {
  call: [
    ['forteller', 'Høst i Nyvik, 10. klasse. Mørket kommer tidlig nå. Telefonen din plinger.'],
    ['abi', '«Hei! Det er Deepavali på søndag, og paati er på besøk. Kan du hjelpe oss med forberedelsene? Ta med telefonen – kanskje vi får et klipp til Undringspodden.»'],
  ],
  abi1: [
    ['abi', 'Der er du! Velkommen. Dette er huset vårt – og snart det mest opplyste huset i Nyvik.'],
    ['du', 'Hva er egentlig Deepavali?'],
    ['abi', 'Lysfesten. Den er om høsten, når det er nymåne og mørkest. Vi tenner lys, tegner mønstre ved døra, har på oss nye klær og spiser altfor mye søtt.'],
    ['abi', 'Mange kaller den Diwali. Vi er tamiler, og hos oss heter den ⟨Deepavali⟩ – «rekke av lys».'],
    ['abi', 'Kan du sette fram de tre oljelampene på trappa? De er av leire. Paati har tatt dem med hjemmefra.'],
  ],
  lamp: [
    ['forteller', 'Du setter lampa forsiktig ned. Abi tenner veken med en fyrstikk. Flammen er liten, men den lyser opp hele trappesteinen.'],
    ['forteller', 'Én til. Lysene blafrer i høstvinden, men holder seg tent.'],
    ['forteller', 'Den tredje lampa står på plass. Huset ser varmere ut nå, som om det smiler.'],
  ],
  abi2: [
    ['abi', 'Perfekt! Nå mangler bare kolamen ved døra. Paati tegner en hver morgen hjemme. I dag får du prøve.'],
    ['abi', 'Først setter man prikker i et rutenett. Så trekker man linjer rundt prikkene uten å løfte hånda. Det er mer matte enn kunst, sier pappa.'],
  ],
  kolam: {
    by: 'abi',
    prompt: 'Tegn kolamen: Klikk prikkene i den rekkefølgen streken går (den neste lyser svakt). Først den store sirkelen, så de fire små løkkene.',
    wrong: 'Ikke den. Følg den svake streken – hvor fortsetter den?',
    done: 'Ferdig! En kolam med fire løkker inne i en stor sirkel. Paati kommer nok til å si noe om den.',
  },
  paati1: [
    ['forteller', 'Døra går opp. En liten dame i grønn sari kommer ut på trappa. Hun ser lenge på kolamen.'],
    ['paati', 'Hmm. Litt skjev her. Men god. En kolam skal ønske gjestene velkommen. Og maurene får litt rismel til frokost – også de er gjester.'],
    ['abi', 'Dette er paati, bestemora mi. Hun er på besøk fra Sri Lanka i hele høst.'],
    ['du', 'Hvorfor feirer dere Deepavali?'],
    ['paati', 'Hos oss forteller vi om Krishna. En grusom konge, Narakasura, plaget folket. Krishna kjempet mot ham og vant tidlig om morgenen. Folket tente lys og feiret.'],
    ['paati', 'Derfor står vi opp før sola på Deepavali, bader i varm olje og vann og tar på oss nye klær. Som om vi også blir nye.'],
    ['abi', 'Men på skolen i fjor hørte jeg en helt annen fortelling, fra en venninne med familie fra Nord-India. Der handler det om Rama.'],
    ['abi', 'Rama hadde vært i eksil i fjorten år og vunnet over demonkongen Ravana. Da han kom hjem til byen sin, tente folk lys langs alle veiene for å ønske ham velkommen.'],
    ['paati', 'Begge fortellingene er gode. Lyset vinner over mørket, og det gode vinner over det onde. Det er det viktige.'],
  ],
  q_fest: {
    by: 'forteller', q: 'Hva er Deepavali en fest for?',
    options: [
      'Lyset som seirer over mørket, og det gode som seirer over det onde',
      'At sommeren begynner og det blir lyse netter',
      'Minnet om den første hinduen som kom til Norge',
      'Slutten på en lang fasteperiode der man ikke spiser søtt',
    ],
    correct: 0,
    explain: 'Deepavali er en lysfest om høsten. Fortellingene varierer, men de handler om at lyset og det gode vinner.',
    why: [null,
      'Deepavali feires om høsten, ved nymåne, når nettene er mørkest. Lampene tennes nettopp fordi det er mørkt.',
      'Festen er mye eldre enn hinduer i Norge. Den har vært feiret i India og Sri Lanka i flere hundre år.',
      'Deepavali er ingen slutt på en faste. Tvert imot hører søtsaker med på selve festen, og de deles med naboene.'],
  },
  sweets: [
    ['paati', 'Og nå: søtsaker til naboene. Det gjør vi alltid. En fest er ikke en fest hvis man spiser alene.'],
    ['abi', 'Kan du ta denne boksen til Kaja, og så til Petter? Det er ⟨laddu⟩ og ⟨murukku⟩ – søte kuler og sprø kringler. Paati har stått på kjøkkenet siden i går.'],
  ],
  kaja: [
    ['kaja', 'Å, så snilt! Er det frå Abi og familien? Eg har sett lysa på trappa dykkar heile kvelden.'],
    ['du', 'Det er Deepavali på søndag. Abi og bestemora hennes fortalte to ulike historier om hvorfor de feirer.'],
    ['kaja', 'Interessant. Korleis kan ein fest ha fleire forklaringar? Hos oss er jul jul.'],
    ['kaja', 'Eller … Det stemmer kanskje ikkje heilt. Bestefar min feirar jul for Jesus, mamma for familien og lyset midt i mørkret. Kanskje det er likt?'],
  ],
  q_historier: {
    by: 'kaja', q: 'Kvifor finst det fleire forteljingar bak Deepavali?',
    options: [
      'Hinduismen har vakse fram i mange regionar over lang tid, og ulike grupper har sine eigne tradisjonar',
      'Fordi ein av forteljingane er feil og den andre er rett',
      'Fordi det står i ei lov at alle familiar må velje si eiga forteljing',
      'Fordi Deepavali eigentleg ikkje er ein religiøs fest',
    ],
    correct: 0,
    explain: 'Hinduismen har ingen felles leiar som bestemmer éi forteljing. Ulike regionar og familiar har eigne skikkar – og kan likevel feire den same festen.',
    why: [null,
      'Paati seier at begge forteljingane er gode. Det viktige for dei som feirar, er bodskapen om at lyset og det gode vinn.',
      'Ingen lov styrer kva forteljing ein familie fortel. Forteljingane er tradisjonar som har gått i arv i ulike område.',
      'For mange hinduar er Deepavali ein religiøs fest med bøn, puja og forteljingar om gudar som Krishna og Rama.'],
  },
  petter: [
    ['petter', 'Søtsaker på døra? Jeg flytter inn hos dere.'],
    ['petter', 'Takk! Si til Abi at vi også setter et lys i vinduet på søndag. Mamma sier det er hyggelig å være med, selv om vi ikke er hinduer.'],
  ],
  back: [
    ['abi', 'Levert? Bra. Paati blir glad.'],
    ['du', 'Kan jeg ta opp et klipp til Undringspodden? Hva betyr Deepavali for deg?'],
    ['abi', 'Ja. Hmm … For meg betyr det familie. Jeg vet ikke helt hva jeg tror om Krishna og Narakasura. Men når paati tenner lampene, kjenner jeg at jeg hører til et sted.'],
  ],
  clip: ['abi', 'For meg betyr Deepavali familie. Jeg vet ikke helt hva jeg tror om fortellingene. Men når paati tenner lampene, kjenner jeg at jeg hører til et sted.', 'Abi om Deepavali'],
  choiceText: 'Du hjalp familien Sivakumar før Deepavali: Du satte fram oljelamper, tegnet en kolam ved døra og bar søtsaker til naboene. Du hørte to fortellinger om hvorfor festen feires.',
  obj: {
    step_abi: 'Gå hjem til familien Sivakumar og snakk med Abi.',
    step_lamper: 'Sett fram de tre oljelampene på trappa',
    step_kolam: 'Tegn kolamen ved døra.',
    step_paati: 'Snakk med paati på trappa.',
    step_kaja: 'Gi søtsaker til Kaja (det blå huset).',
    step_petter: 'Gi søtsaker til Petter (det røde huset vest i sentrum).',
    step_tilbake: 'Gå tilbake til Abi.',
  },
};
