// Oppdrag 2 – Intervjuet. Eleven intervjuer innsidere fra tradisjonen hen valgte: Torunn og sokneprest Marit
// Aune i Nyvik kyrkje, Rakel og Noa Stern hjemme, Karin på kjøkkenet sitt eller Ánde på skolebiblioteket.
// «Spør, ikke gjett»: i hver runde er ett spørsmål åpent og godt; de andre gjetter eller legger svaret i munnen
// på den som blir spurt, og da svarer innsideren vennlig at det ikke stemmer for henne eller ham.
// Svarene blir kort i den andre kolonnen i rutenettet, med kilde. Til slutt skriver eleven om en urettferdig
// setning fra en gammel lærebok, slik at både innsider og utsider kan godta den.
// Hver person snakker bare for seg selv, og det blir alltid sagt at andre i samme tradisjon kan mene noe annet.
// UTKAST: «samisk» skal gjennomgås av en samisk fagperson, som resten av akt 1.
export default {
  call: [['hedda', 'Intervjuobjektene dine venter. Ta med notatblokka, og husk: Spør, ikke gjett.']],
  partners: {
    kristendom: {
      where: 'kyrkje', label: 'Gå inn i Nyvik kyrkje', host: 'marit',
      enterFade: 'Du går inn i Nyvik kyrkje. Det lukter stearin og granbar. Torunn står på en gardintrapp og henger opp en adventsstjerne.',
      intro: [
        ['marit', 'Velkomen! Eg er Marit, presten her. Torunn hjelper oss med pyntinga til advent.'],
        ['torunn', 'Hei igjen! Spør i veg. Men hugs at eg berre kan svare for meg sjølv. Det finst mange slags kristne.'],
      ],
      rounds: [
        { by: 'du', text: 'Hva vil du spørre om først?', options: [
          { q: 'Hva betyr Gud for deg?', ok: true, a: [
            ['marit', 'For meg er Gud skaparen, som elskar alt som lever. Kristne seier at Gud er treeinig: Far, Son og Den heilage ande.'],
            ['marit', 'Det er vanskeleg å forklare. Eg tenkjer på Gud som ein eg kan snakke med, sjølv når eg ikkje får svar.'],
          ] },
          { q: 'Dere tror vel at Gud er en gammel mann med skjegg?', ok: false, a: [
            ['marit', 'Haha, nei! Det er ein gammal måte å teikne på. Eg vil ikkje teikne Gud i det heile. Spør heller kva Gud betyr for meg?'],
          ] },
          { q: 'Er kristendommen bedre enn hinduismen?', ok: false, a: [
            ['marit', 'Det spørsmålet set opp ein konkurranse. Eg trur på det eg trur på, men eg vil ikkje rangere andre si tru. Kva vil du eigentleg vite?'],
          ] },
        ] },
        { by: 'du', text: 'Neste spørsmål – til Torunn.', options: [
          { q: 'Alle kristne går vel i kirken hver søndag?', ok: false, a: [
            ['torunn', 'Nei då. Eg går kanskje to gonger i månaden. Mange går berre i jula. Spør heller kva eg gjer og kvifor!'],
          ] },
          { q: 'Hva gjør du i adventstida, og hvorfor?', ok: true, a: [
            ['torunn', 'Eg tenner eitt lys i adventsstaken kvar søndag. For meg er advent ei ventetid: vi ventar på at Jesus skal fødast.'],
            ['torunn', 'Jesus er Guds Son for meg. Det kallar vi inkarnasjon: at Gud vart menneske. Og det at alle menneske er skapte og like mykje verdt.'],
          ] },
          { q: 'Synes du jula har blitt for kommersiell?', ok: false, a: [
            ['torunn', 'Det kan eg godt meine noko om, men det fortel deg ikkje så mykje om trua mi. Prøv eit anna spørsmål!'],
          ] },
        ] },
        { by: 'du', text: 'Siste spørsmål.', options: [
          { q: 'Dere er vel redde for å dø?', ok: false, a: [
            ['marit', 'Somme er det, somme er ikkje. Du gjettar på kva eg kjenner. Spør heller kva eg trur.'],
          ] },
          { q: 'Hva skjer med kristen dåp – er det bare for babyer?', ok: false, a: [
            ['marit', 'Mange blir døypte som små, men vaksne kan òg bli døypte. Men spørsmålet ditt veit svaret før du har spurt. Prøv opnare!'],
          ] },
          { q: 'Hva tror du skjer når vi dør, og hvordan markerer dere livets overganger?', ok: true, a: [
            ['marit', 'Eg trur at døden ikkje er slutten. Kristne trur på oppstoda, at Gud gjev nytt liv, slik Jesus stod opp att påskemorgon.'],
            ['marit', 'Livet blir markert med dåp, konfirmasjon, vigsel og gravferd. Og Bibelen er den heilage teksten vår. Men kristne les han ulikt.'],
          ] },
        ] },
      ],
      cards: [
        { id: 'p_gud', row: 'gud', text: 'Én Gud, skaper av alt. Gud er treenig: Far, Sønn og Den hellige ånd.', src: 'Intervju med Marit Aune' },
        { id: 'p_menneske', row: 'menneske', text: 'Alle mennesker er skapt av Gud og like mye verdt.', src: 'Intervju med Torunn' },
        { id: 'p_tekster', row: 'tekster', text: 'Bibelen: Det gamle og Det nye testamentet. Kristne leser den ulikt.', src: 'Intervju med Marit Aune' },
        { id: 'p_hoytider', row: 'hoytider', text: 'Advent, jul, påske og pinse. Kirkeåret begynner første søndag i advent.', src: 'Intervju med Torunn' },
        { id: 'p_livsriter', row: 'livsriter', text: 'Dåp, konfirmasjon, vigsel og gravferd.', src: 'Intervju med Marit Aune' },
        { id: 'p_etikk', row: 'etikk', text: 'Nestekjærlighet: elsk din neste som deg selv. Den gylne regel.', src: 'Intervju med Torunn' },
        { id: 'p_doden', row: 'doden', text: 'Døden er ikke slutten: Gud gir nytt liv (oppstandelsen). Ett liv, ikke mange.', src: 'Intervju med Marit Aune' },
      ],
      textbook: {
        by: 'hedda', q: 'En gammel lærebok skrev: «De kristne tror at hinduene tilber avguder.» Hvilken omskriving kan både en kristen og en hindu godta?',
        options: [
          'Kristne tror på én Gud. Mange hinduer tilber Brahman gjennom flere guder og bilder (murti). De ser ulikt på det guddommelige.',
          'Hinduer tilber mange avguder, mens kristne tilber den sanne Gud.',
          'Kristne og hinduer tror egentlig på det samme.',
          'Hinduer har ingen ordentlig religion.',
        ],
        correct: 0,
        explain: 'Den gode setningen forteller hva hver tradisjon sier om seg selv, uten å kalle den andres tro falsk – og uten å late som de er like.',
        why: [null,
          'Her bestemmer setningen hvilken tro som er sann. Det kan en kristen kanskje mene, men en hindu kan ikke godta det, og en lærebok skal ikke ta side.',
          'Det er å late som forskjellene ikke finnes. Mange kristne og hinduer ville sagt at de ser ulikt på Gud.',
          'Hinduismen er en av verdens største religioner, med eldgamle tekster, templer og ritualer. Setningen er nedsettende, ikke en beskrivelse.'],
      },
      surprise: 'Torunn og Marit Aune',
    },
    jodedom: {
      where: 'heim', props: 'stern', label: 'Gå hjem til familien Stern', host: 'rakel',
      enterFade: 'Rakel Stern åpner døra. I vinduet står en hanukkia, en lysestake med ni armer. Noa sitter ved bordet med en skål smultringer.',
      intro: [
        ['rakel', 'Velkommen! Sett deg. Jeg svarer gjerne, men husk at jeg bare snakker for familien vår. Jøder er veldig forskjellige.'],
        ['noa', 'Mamma er mer religiøs enn pappa. Og jeg … jeg vet ikke helt ennå. Spør oss begge!'],
      ],
      rounds: [
        { by: 'du', text: 'Hva vil du spørre om først?', options: [
          { q: 'Hanukka er vel den jødiske jula?', ok: false, a: [
            ['noa', 'Nei! Alle tror det fordi den er i desember. Hanukka er en helt annen fest. Spør heller hva den handler om!'],
          ] },
          { q: 'Hva betyr Gud og Torahen for deg?', ok: true, a: [
            ['rakel', 'For meg er Gud én, skaperen som har inngått en pakt med det jødiske folket. Det er kjernen.'],
            ['rakel', 'Torahen, de fem Mosebøkene, er den viktigste teksten. Den er en del av Tanakh. Talmud forklarer og diskuterer den.'],
          ] },
          { q: 'Jøder spiser vel ikke svinekjøtt fordi det er usunt?', ok: false, a: [
            ['rakel', 'Det er ikke grunnen for meg. Jeg holder kosher fordi Torahen sier det, ikke fordi noe er usunt. Spør hva jeg gjør, og hvorfor!'],
          ] },
        ] },
        { by: 'du', text: 'Neste spørsmål – til Noa.', options: [
          { q: 'Hva gjør dere i Hanukka, og hva betyr det for deg?', ok: true, a: [
            ['noa', 'Vi tenner ett lys mer hver kveld i åtte dager. Det minner om da tempelet i Jerusalem ble innviet igjen, og oljen varte lenger enn den skulle.'],
            ['noa', 'Det betyr at et lite lys kan holde ut i mørket. Og at vi er jøder, selv i Nyvik. Shabbat hver uke er nesten viktigere hjemme hos oss.'],
          ] },
          { q: 'Synes du det er vanskelig å være jøde i Norge?', ok: false, a: [
            ['noa', 'Det er et stort og personlig spørsmål, og svaret mitt er ikke svaret til alle jøder. Kan du spørre om festen i stedet?'],
          ] },
          { q: 'Dere får vel åtte gaver?', ok: false, a: [
            ['noa', 'Haha, noen gjør det, vi gjør det ikke. Gjett mindre, spør mer!'],
          ] },
        ] },
        { by: 'du', text: 'Siste spørsmål.', options: [
          { q: 'Jøder tror vel ikke på livet etter døden?', ok: false, a: [
            ['rakel', 'Noen gjør det og noen ikke. Du gjetter. Spør heller hva jeg tenker, og hvordan vi markerer livet.'],
          ] },
          { q: 'Hvordan markerer dere livets overganger, og hva tenker du om døden?', ok: true, a: [
            ['rakel', 'Gutter blir omskåret som små. Bar mitzva og bat mitzva markerer at du blir religiøst voksen. Så bryllup og begravelse.'],
            ['rakel', 'Jødedommen er mest opptatt av dette livet: å gjøre det rette, å reparere verden. Om det kommer noe etter, er det ulike syn på. Jeg vet ikke.'],
            ['rakel', 'Og hvert menneske er skapt i Guds bilde. Derfor teller hvert liv.'],
          ] },
          { q: 'Er dere strengere enn de kristne?', ok: false, a: [
            ['rakel', 'Den sammenligningen gjør du best selv, etter at du har spurt oss begge. Prøv et annet spørsmål!'],
          ] },
        ] },
      ],
      cards: [
        { id: 'p_gud', row: 'gud', text: 'Én Gud, skaperen, som har inngått en pakt med det jødiske folket.', src: 'Intervju med Rakel Stern' },
        { id: 'p_menneske', row: 'menneske', text: 'Hvert menneske er skapt i Guds bilde. Derfor teller hvert liv.', src: 'Intervju med Rakel Stern' },
        { id: 'p_tekster', row: 'tekster', text: 'Tanakh med Torahen. Talmud forklarer og diskuterer.', src: 'Intervju med Rakel Stern' },
        { id: 'p_hoytider', row: 'hoytider', text: 'Shabbat hver uke, Hanukka, pesach, jom kippur og flere.', src: 'Intervju med Noa Stern' },
        { id: 'p_livsriter', row: 'livsriter', text: 'Omskjæring av gutter, bar og bat mitzva, bryllup og begravelse.', src: 'Intervju med Rakel Stern' },
        { id: 'p_etikk', row: 'etikk', text: 'Følge budene i Torahen og «reparere verden» (tikkun olam).', src: 'Intervju med Rakel Stern' },
        { id: 'p_doden', row: 'doden', text: 'Mest opptatt av dette livet. Ulike syn på hva som skjer etter døden.', src: 'Intervju med Rakel Stern' },
      ],
      textbook: {
        by: 'hedda', q: 'En gammel lærebok skrev: «Jødene har en streng lov med mange forbud.» Hvilken omskriving kan både en jøde og en som ikke er jøde, godta?',
        options: [
          'Mange jøder følger buder fra Torahen, for eksempel om mat og shabbat. Jøder praktiserer budene ulikt, og mange opplever dem som en gave mer enn et forbud.',
          'Jødene har heldigvis sluttet å følge loven.',
          'Alle jøder følger nøyaktig de samme reglene.',
          'Jødedommen handler bare om forbud.',
        ],
        correct: 0,
        explain: 'Den gode setningen sier hva mange gjør, viser at jøder er forskjellige – og lar innsidere fortelle hva budene betyr for dem.',
        why: [null,
          'Mange jøder følger budene i dag, på ulike måter. Ordet «heldigvis» gjør dessuten setningen til en dom over troen deres.',
          'Jøder praktiserer ulikt: Noen følger budene strengt, andre velger ut noen, og noen er ikke religiøse i det hele tatt.',
          'Jødedommen handler også om fellesskap, fester, studier og å gjøre verden bedre. Mange jøder ser budene som noe som gir livet mening.'],
      },
      surprise: 'Rakel og Noa',
    },
    humanisme: {
      where: 'heim', props: null, label: 'Gå hjem til Karin', host: 'karin',
      enterFade: 'Karin har kaffe på kjøkkenbordet og et ark med notater til en tale. Kaja sitter i sofaen og later som hun ikke hører etter.',
      intro: [
        ['karin', 'Kom inn! Eg er livssynshumanist og seremonileiar. Men hugs: eg snakkar for meg sjølv. Vi humanistar er usamde om mykje.'],
      ],
      rounds: [
        { by: 'du', text: 'Hva vil du spørre om først?', options: [
          { q: 'Du tror altså ikke på noe?', ok: false, a: [
            ['karin', 'Jau, eg trur på masse! Eg trur berre ikkje på nokon gud. Spør heller kva eg byggjer livet mitt på.'],
          ] },
          { q: 'Hva bygger du livet ditt på, når du ikke tror på en gud?', ok: true, a: [
            ['karin', 'På mennesket, på fornuft og vitskap, og på ansvaret vi har for kvarandre. Eg trur ikkje at nokon gud har skapt verda.'],
            ['karin', 'Vi har ingen heilag tekst. Men eg har lese mykje som betyr mykje for meg, frå filosofar til forfattarar. Det kan eg vere usamd med.'],
          ] },
          { q: 'Er ikke det litt trist å ikke ha en religion?', ok: false, a: [
            ['karin', 'Ikkje for meg. Men det spørsmålet har svaret i seg. Kan du spørre meir ope?'],
          ] },
        ] },
        { by: 'du', text: 'Neste spørsmål.', options: [
          { q: 'Humanister feirer vel ikke jul?', ok: false, a: [
            ['karin', 'Eg feirar jul med familien, med ribbe og pynt, berre ikkje som ein kristen høgtid. Spør kva eg markerer og kvifor!'],
          ] },
          { q: 'Hvordan vet du hva som er rett og galt?', ok: true, a: [
            ['karin', 'Eg tenkjer på kva som skadar eller hjelper andre. Menneskeverd og menneskerettar er viktige for meg. Den gylne regel kan eg godt bruke.'],
            ['karin', 'Kvart menneske har verdi i seg sjølv, ikkje fordi ein gud seier det.'],
          ] },
          { q: 'Hva synes du om kristne?', ok: false, a: [
            ['karin', 'Eg har mange gode kristne vener, mellom anna Torunn. Men det handlar meir om meg enn om livssynet. Prøv eit anna spørsmål!'],
          ] },
        ] },
        { by: 'du', text: 'Siste spørsmål.', options: [
          { q: 'Hvilke seremonier har dere, og hva tenker du om døden?', ok: true, a: [
            ['karin', 'Humanistisk namnefest, konfirmasjon, vigsel og gravferd. Eg leier slike seremoniar sjølv. Og eg skal halde tale ved solkvervbålet!'],
            ['karin', 'Eg trur livet sluttar når vi døyr. Difor er dette livet så viktig: det vi gjer for kvarandre, lever vidare i andre.'],
          ] },
          { q: 'Du er vel redd for å dø, siden du ikke tror på himmelen?', ok: false, a: [
            ['karin', 'Det gjettar du. Eg er ikkje meir redd enn andre. Spør heller kva eg tenkjer.'],
          ] },
          { q: 'Er livssynshumanisme en religion?', ok: false, a: [
            ['karin', 'Nei, det er eit livssyn. Men det svaret kunne du funne i Begrepsboka. Spør meg om noko berre eg kan svare på!'],
          ] },
        ] },
      ],
      cards: [
        { id: 'p_gud', row: 'gud', text: 'Ingen gud eller noe overnaturlig. Fornuft og vitenskap.', src: 'Intervju med Karin' },
        { id: 'p_menneske', row: 'menneske', text: 'Hvert menneske har verdi i seg selv.', src: 'Intervju med Karin' },
        { id: 'p_tekster', row: 'tekster', text: 'Ingen hellige tekster. Bøker som betyr mye, men som en kan være uenig med.', src: 'Intervju med Karin' },
        { id: 'p_hoytider', row: 'hoytider', text: 'Jul som familiefest, vintersolverv. Ingen faste religiøse høytider.', src: 'Intervju med Karin' },
        { id: 'p_livsriter', row: 'livsriter', text: 'Humanistisk navnefest, konfirmasjon, vigsel og gravferd.', src: 'Intervju med Karin' },
        { id: 'p_etikk', row: 'etikk', text: 'Menneskeverd, menneskerettigheter og ansvar for hverandre.', src: 'Intervju med Karin' },
        { id: 'p_doden', row: 'doden', text: 'Livet slutter når vi dør. Det vi har gjort, lever videre i andre.', src: 'Intervju med Karin' },
      ],
      textbook: {
        by: 'hedda', q: 'En gammel lærebok skrev: «Humanister er mennesker uten tro og verdier.» Hvilken omskriving kan både en humanist og en religiøs person godta?',
        options: [
          'Livssynshumanister tror ikke på noen gud, men bygger livet sitt på verdier som menneskeverd, fornuft og ansvar for hverandre.',
          'Humanister er mennesker som er imot religion.',
          'Humanister har egentlig også en gud.',
          'Humanister bryr seg ikke om etikk.',
        ],
        correct: 0,
        explain: 'Å ikke tro på en gud er ikke det samme som å mangle verdier. Den gode setningen sier hva humanister tror på.',
        why: [null,
          'Livssynshumanister har et livssyn uten gud, men det betyr ikke at de er imot religion. Mange samarbeider med trossamfunn om felles saker.',
          'Livssynshumanister tror ikke på noen gud. Setningen sier noe om dem som de selv ikke kan kjenne seg igjen i.',
          'Livssynshumanister legger stor vekt på etikk, for eksempel menneskeverd og menneskerettigheter. Det er kjernen i livssynet.'],
      },
      surprise: 'Karin',
    },
    samisk: {
      where: 'skolebibliotek', label: 'Gå til skolebiblioteket – Ánde venter', host: 'ande',
      enterFade: 'Ánde sitter i podkasthjørnet med lua i fanget. Hedda har satt fram to kopper te.',
      intro: [
        ['ande', 'Jeg sier det igjen: Jeg kan bare fortelle om familien min. Den gamle samiske religionen ble nesten borte, og samer i dag tror veldig forskjellig.'],
        ['ande', 'Mange samer er kristne, mange er læstadianere, noen tar opp igjen gamle tradisjoner. Mye ble fortalt muntlig, ikke skrevet.'],
      ],
      rounds: [
        { by: 'du', text: 'Hva vil du spørre om først?', options: [
          { q: 'Samer tilber vel naturen?', ok: false, a: [
            ['ande', 'Det er sånt folk sier om oss. Det er ikke helt feil og ikke helt riktig. Spør heller hva naturen betyr for familien min.'],
          ] },
          { q: 'Hva betyr naturen og det hellige for familien din?', ok: true, a: [
            ['ande', 'For besteforeldrene mine er naturen levende. Det er steder vi går stille forbi. Før i tida hadde folk mange makter og guder knyttet til sol, vind og jord.'],
            ['ande', 'Mennesket er en del av naturen, ikke over den. Du tar ikke mer enn du trenger. Det har farmor sagt så lenge jeg kan huske.'],
          ] },
          { q: 'Har du en tromme hjemme?', ok: false, a: [
            ['ande', 'Det er et privat spørsmål. Trommer betyr mye for noen. Spør meg om noe som handler om det du vil sammenligne.'],
          ] },
        ] },
        { by: 'du', text: 'Neste spørsmål.', options: [
          { q: 'Hvordan ble kunnskapen gitt videre, og hvordan markerer dere livet?', ok: true, a: [
            ['ande', 'Muntlig. Gjennom joik og fortellinger. Joik handler ikke om noen, den er noen. Det er ingen hellig bok.'],
            ['ande', 'I familien min blir barn døpt i kirken, og de får gjerne et navn etter noen som er død. Det betyr mye for farmor.'],
          ] },
          { q: 'Alle samer bor vel i lavvo?', ok: false, a: [
            ['ande', 'Hehe, jeg bor i en leilighet i Nyvik. Gjett mindre, spør mer.'],
          ] },
          { q: 'Er samisk religion utdødd?', ok: false, a: [
            ['ande', 'Det kommer an på hvem du spør. Det er et stort spørsmål med mange svar. Spør heller hva jeg vet om.'],
          ] },
        ] },
        { by: 'du', text: 'Siste spørsmål.', options: [
          { q: 'Dere har vel ingen fester?', ok: false, a: [
            ['ande', 'Jo da! Påske i Kautokeino, for eksempel, med konfirmasjoner og bryllup. Men spør hva det betyr, ikke om vi har det.'],
          ] },
          { q: 'Tror samer på reinkarnasjon, som hinduene?', ok: false, a: [
            ['ande', 'Du lager sammenligningen for meg. Spør først hva vi tenker, så kan du sammenligne etterpå.'],
          ] },
          { q: 'Hva tenker familien din om døden og om det å leve riktig?', ok: true, a: [
            ['ande', 'Farmor sier at de døde ikke er helt borte. Det er en del av det gamle. Samtidig er hun kristen. Det går fint for henne.'],
            ['ande', 'Å leve riktig er å ta vare på familien, på språket og på landet. Og så feirer vi samefolkets dag 6. februar.'],
          ] },
        ] },
      ],
      cards: [
        { id: 'p_gud', row: 'gud', text: 'Før: mange makter og guder knyttet til naturen. I dag tror samer svært ulikt.', src: 'Intervju med Ánde' },
        { id: 'p_menneske', row: 'menneske', text: 'Mennesket er en del av naturen, ikke over den.', src: 'Intervju med Ánde' },
        { id: 'p_tekster', row: 'tekster', text: 'Ingen hellig bok. Muntlig tradisjon: fortellinger og joik.', src: 'Intervju med Ánde' },
        { id: 'p_hoytider', row: 'hoytider', text: 'Samefolkets dag 6. februar, påske i Kautokeino (kristen høytid).', src: 'Intervju med Ánde' },
        { id: 'p_livsriter', row: 'livsriter', text: 'Dåp i kirken, med navn etter noen som er død. Konfirmasjon og bryllup.', src: 'Intervju med Ánde' },
        { id: 'p_etikk', row: 'etikk', text: 'Ta vare på familien, språket og landet. Ikke ta mer enn du trenger.', src: 'Intervju med Ánde' },
        { id: 'p_doden', row: 'doden', text: 'De døde er ikke helt borte (familiens fortelling).', src: 'Intervju med Ánde' },
      ],
      textbook: {
        by: 'hedda', q: 'En gammel lærebok skrev: «Samene var hedninger som tilba trommer og steiner.» Hvilken omskriving kan både en same og en som ikke er same, godta?',
        options: [
          'Den gamle samiske religionen så naturen som levende og hadde hellige steder. Trommer ble brukt av noen. Kristne misjonærer kalte det hedenskap.',
          'Samene var heldigvis blitt kristne.',
          'Samene tilber fortsatt trommer og steiner.',
          'Samene hadde ingen religion før kristendommen.',
        ],
        correct: 0,
        explain: 'Den gode setningen forteller hva religionen gikk ut på, og den sier hvem som kalte den «hedensk» – det er et utenfraord.',
        why: [null,
          'Ordet «heldigvis» tar side. Mange samer ble presset til å gå bort fra den gamle religionen, og trommer ble tatt eller brent.',
          'Trommene var hellige redskaper, ikke guder som noen tilba. I dag er de fleste samer kristne, mens noen tar opp igjen deler av de gamle tradisjonene.',
          'Samene hadde en egen religion med hellige steder, ritualer og noaider lenge før kristendommen kom.'],
      },
      surprise: 'Ánde',
    },
  },
  grid: {
    by: 'hedda', title: 'Den andre kolonnen',
    prompt: 'Svarene fra intervjuet er blitt til kort. Trykk på et kort, og så på riktig rad i den andre kolonnen.',
    wrong: 'Ikke helt. Hva handler kortet om: gud, mennesket, tekster, høytider, livsriter, etikk eller døden?',
    done: 'Begge kolonnene er fylt ut. Hvert kort viser hvor opplysningen kommer fra.',
  },
  wrongTry: [['forteller', 'Det spørsmålet ga ikke et ærlig svar om hva tradisjonen betyr for personen. Prøv igjen.']],
  goodQ: [['forteller', 'Godt spørsmål! Du skriver ned svaret.']],
  thanks: {
    marit: [['marit', 'Takk for gode spørsmål. Kom gjerne på adventsgudstenesta på søndag – berre for å sjå og lytte.']],
    rakel: [['rakel', 'Takk! Vi står med hanukkia på lysfesten på torget. Kom og se.']],
    karin: [['karin', 'Takk for at du spurde, i staden for å gjette. Det er ikkje alle vaksne som klarer det heller!']],
    ande:  [['ande', 'Takk. Du spurte om meg, ikke om «samene». Det merket jeg.']],
  },
  q_god: {
    by: 'hedda', q: 'Hva gjorde et spørsmål godt i intervjuet?',
    options: ['Det var åpent og spurte hva tradisjonen betyr for personen', 'Det viste at jeg allerede visste svaret', 'Det fikk personen til å forsvare seg', 'Det var kort, så det kunne besvares med ja eller nei'],
    correct: 0,
    explain: 'Åpne spørsmål om «hva betyr det for deg» gir innenfraperspektiv. Gjetninger gir bare dine egne fordommer tilbake.',
    why: [null,
      'Et spørsmål som viser at du allerede «vet», er ofte en gjetning. Da lærer du ikke noe nytt om personen.',
      'Den som må forsvare seg, forteller sjelden åpent hva troen betyr for henne eller ham. Målet er å forstå, ikke å vinne.',
      'Et ja eller nei sier lite. Et åpent spørsmål gir personen rom til å forklare med egne ord.'],
  },
  overrasket: {
    by: 'hedda', key: 'overrasket', min: 25, need: 1,
    prompt: 'Skriv to–tre setninger til podkasten: Hva overrasket deg i intervjuet med {who}? Hvorfor?',
    concepts: [
      { label: 'innenfraperspektiv', stems: ['innenfra', 'for henne', 'for ham', 'for seg selv', 'personlig', 'mente', 'tror'] },
      { label: 'mangfold', stems: ['forskjellig', 'ulik', 'mange', 'ikke alle', 'mangfold', 'varier'] },
    ],
    hint: 'Fint! Kan du også si noe om {missing}? For eksempel at ikke alle i tradisjonen tror det samme.',
    praise: 'Takk! Det er sånne tanker som gjør en episode god.',
    thanks: 'Takk! Det tar vi med i episoden.',
  },
  outro: [
    ['hedda', 'Nå har du to kolonner med kilder. Om noen dager er det lysfest på Brønntorget. Da får du se hvordan tradisjonene møter mørketida.'],
  ],
  clip: ['hedda', 'Et godt spørsmål spør hva noe betyr for deg. En gjetning gir bare mine egne fordommer tilbake.', 'Hedda om å spørre godt'],
  choiceText: 'Intervju med {who}. Spurte godt i første forsøk: {good} av 3. Valgt omskriving av lærebokssetningen: «{fix}»',
  obj: {
    step_besok: 'Gå til intervjuet. {label}.',
    step_intervju: 'Snakk med {who}.',
    step_rutenett: 'Fyll ut rutenettet ved bordet.',
    step_skole: 'Gå tilbake til skolebiblioteket og vis Hedda rutenettet.',
  },
};
