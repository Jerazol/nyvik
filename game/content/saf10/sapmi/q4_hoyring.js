// Oppdrag 4: Høringa – rollespill i kommunestyret om vindkraftverket på Storfjellet.
// Eleven velger én part, bygger saken sin av 3 av 6 argumenter og svarer på ett motargument.
// Utfallet avhenger av hvor sterke argumentene er og om rettsvernet («skjoldene» fra oppdrag 3) blir brukt –
// det finnes ikke ett «riktig» svar. Hvert utfall følges av reaksjonene fra alle partene.
// Vekting: w 2 = sterkt og saklig, 1 = relevant, men svakere, 0 = vanskelig å underbygge. shield = bruker rettsvernet.
// Konflikten og vindkraftverket er oppdiktet. Ingen svake argumenter skal latterliggjøres (faktasjekk, del 6).
// Merk (forenkling): I virkeligheten gir staten konsesjon til vindkraftverk, og kommunen bestemmer arealplanen. Se note i slutten.
export default {
  title: 'Høringa',
  solveigOut: [
    ['solveig', 'I dag held kommunestyret open høyring om vindkraftverket på Storfjellet. Alle partane får seie si meining før vi røystar.'],
    ['solveig', 'Klassen din har fått lov til å vere med. Kom inn!'],
  ],
  inside: [
    ['forteller', 'Salen er full. Rundt bordene sitter kommunestyret. På benkene bak sitter folk fra hele Nyvik.'],
    ['forteller', 'Elle Sara sitter for siidaen. Terje Holm er der for kraftselskapet, Vilde Myren for naturvernerne. Even fra klassen din har tatt med seg faren sin.'],
  ],
  rolePrompt: 'Ordføreren gir deg ordet. Hvilken part vil du tale for?',
  argPrompt: 'Velg de tre argumentene du vil bruke. Velg dem du tror er sterkest.',
  // Rekkefølgen er blandet med vilje, så de sterkeste argumentene ikke alltid står først.
  roles: [
    {
      id: 'reindrift', name: 'Reindriftsutøver (siidaen til familien Sara)', side: 'mot',
      args: [
        { t: 'Familien vår har brukt fjellet i generasjoner.', w: 1 },
        { t: 'Storfjellet er kalvingsland og flyttlei. Rein er sky dyr og kan slutte å bruke hele området hvis det kommer veier og turbiner.', w: 2 },
        { t: 'Vindturbiner er stygge.', w: 0 },
        { t: 'Grunnloven § 108 og FN-konvensjonen om sivile og politiske rettigheter verner retten til samisk kulturutøvelse, og reindrift er en del av den. I Fosen-saken kom Høyesterett fram til at en vindkraftutbygging krenket denne retten.', w: 2, shield: true },
        { t: 'Alle i Nyvik er egentlig imot dette.', w: 0 },
        { t: 'Flyttleia over fjellet kan ikke flyttes. Uten den kommer ikke flokken fram til sommerbeitet.', w: 2 },
      ],
      counter: { by: 'terje', text: 'Vi trenger fornybar energi for å kutte utslipp. Er ikke klimaet viktigere enn et beiteområde?' },
      replies: [
        { t: 'Det finnes jo andre steder å bygge.', w: 1 },
        { t: 'Det er ikke vårt problem.', w: 0 },
        { t: 'Klimaet er viktig, og vi er ikke imot fornybar energi. Men det grønne skiftet kan ikke bygges på at urfolks rettigheter blir krenket. Bygg der det ikke er kalvingsland og flyttlei.', w: 2 },
      ],
    },
    {
      id: 'kraft', name: 'Kraftselskapet', side: 'for',
      args: [
        { t: 'Hvis ikke vi bygger her, gjør noen andre det.', w: 0 },
        { t: 'Vindkraftverket gir fornybar strøm, og det trengs mer kraft for å kutte utslipp.', w: 2 },
        { t: 'Utbyggingen gir arbeidsplasser mens anlegget bygges.', w: 1 },
        { t: 'Kommunen får skatteinntekter som kan brukes på skole og helse.', w: 2 },
        { t: 'Vi har konsultert Sametinget og siidaen tidlig. Vi foreslår ingen anleggsarbeid i kalvingstida, og flyttleia skal være fri.', w: 2, shield: true },
        { t: 'Reinen venner seg sikkert til turbinene.', w: 0 },
      ],
      counter: { by: 'elle', text: 'Hvordan kan dere vite at flokken vil bruke fjellet etter at turbinene står der?' },
      replies: [
        { t: 'Vi kan ikke vite det sikkert. Derfor vil vi følge med på flokken sammen med siidaen og endre planene hvis det trengs.', w: 2 },
        { t: 'Det er ikke vårt ansvar.', w: 0 },
        { t: 'Andre steder har det gått bra.', w: 1 },
      ],
    },
    {
      id: 'ordforer', name: 'Ordføreren (kommunen)', side: 'for',
      args: [
        { t: 'Kommunen trenger inntekter og arbeidsplasser, og mange unge flytter fra Nyvik.', w: 2 },
        { t: 'Det er få folk som bruker fjellet i dag.', w: 0 },
        { t: 'Norge trenger mer kraft.', w: 1 },
        { t: 'Kommunen kan stille vilkår: mindre område, pause i kalvingstida og erstatning til reindrifta.', w: 2 },
        { t: 'Kommunestyret har uansett flertall for dette.', w: 0 },
        { t: 'Vi har plikt til å konsultere Sametinget og reindrifta, og vi tar dem med før vi bestemmer oss.', w: 2, shield: true },
      ],
      counter: { by: 'vilde', text: 'Er ikkje urørt natur viktigare enn pengar til kommunen?' },
      replies: [
        { t: 'Pengene kan brukes til mye bra.', w: 1 },
        { t: 'Natur er viktig. Derfor vil vi gjøre området mindre og la de viktigste delene av fjellet være urørt.', w: 2 },
        { t: 'Det får bli kommunestyrets sak.', w: 0 },
      ],
    },
    {
      id: 'natur', name: 'Naturvernorganisasjonen', side: 'mot',
      args: [
        { t: 'Samene har et vern i Grunnloven § 108 og ILO-konvensjon 169. Kommunen må konsultere dem før noe blir bestemt.', w: 2, shield: true },
        { t: 'Turbinene ødelegger utsikten fra hytta mi.', w: 0 },
        { t: 'Storfjellet er et av de siste store naturområdene uten inngrep i kommunen. Veier og turbiner deler opp leveområdene til dyr og fugler.', w: 2 },
        { t: 'Turbinene lager støy, og folk får kanskje mindre lyst til å gå tur der.', w: 1 },
        { t: 'Vindkraft er alltid dårlig for miljøet.', w: 0 },
        { t: 'Det er bedre å spare energi og bygge ut der naturen allerede er brukt, for eksempel solceller på tak og i industriområder.', w: 2 },
      ],
      counter: { by: 'terje', text: 'Klimaendringene truer naturen mer enn et vindkraftverk gjør. Er det ikke bedre med fornybar kraft?' },
      replies: [
        { t: 'Det er ikke vår oppgave å løse klimakrisen.', w: 0 },
        { t: 'Vi trenger både klimavern og naturvern. Fornybar kraft bør bygges der den gjør minst skade.', w: 2 },
        { t: 'Det finnes andre energikilder.', w: 1 },
      ],
    },
    {
      id: 'ungdom', name: 'Ungdom som trenger jobb', side: 'for',
      args: [
        { t: 'Mange av vennene mine har allerede flyttet.', w: 1 },
        { t: 'Alle unge vil ha vindkraft.', w: 0 },
        { t: 'Jeg vil bo i Nyvik når jeg blir voksen, men da må det finnes jobber her.', w: 2 },
        { t: 'Det er uansett ikke så mange som driver med rein.', w: 0 },
        { t: 'Kraftverket trenger folk til drift og vedlikehold i mange år, ikke bare mens det bygges.', w: 2 },
        { t: 'Jeg vil ha jobbene, men ikke på bekostning av samenes rettigheter. Kommunen må konsultere reindrifta, så vi finner en løsning sammen.', w: 2, shield: true },
      ],
      counter: { by: 'elle', text: 'Hvis reindrifta forsvinner, forsvinner også arbeidsplasser – og en del av samisk kultur. Hva da?' },
      replies: [
        { t: 'Kanskje noen i siidaen kan få jobb i kraftverket.', w: 1 },
        { t: 'Det har du rett i. Jobbene må ikke komme ved at reindrifta blir presset ut. Da må dere være med og bestemme hvordan.', w: 2 },
        { t: 'Det får dere ordne selv.', w: 0 },
      ],
    },
  ],
  replyPrompt: 'Hva svarer du?',
  // Nøytral tilbakemelding før avstemningen – ingen latterliggjøring av svake argumenter
  verdict: {
    strong: 'Kommunestyret noterer: {n} av argumentene dine var sterke og godt begrunnet.',
    shieldYes: 'Du brukte rettsvernet til samene i saken din.',
    shieldNo: 'Du brukte ikke rettsvernet til samene – Grunnloven § 108, ILO 169, sameloven eller konsultasjonsplikten.',
    replyGood: 'Du svarte saklig på motargumentet.',
    replyWeak: 'Svaret på motargumentet var svakt begrunnet.',
  },
  vote: ['forteller', 'Kommunestyret trekker seg tilbake. Etter en lang time kommer de inn igjen og stemmer.'],
  // Fire mulige utfall (a–d), med reaksjoner fra alle partene
  outcomes: {
    a: {
      title: 'Ja – vindkraftverket bygges som planlagt',
      lines: [
        ['solveig', 'Kommunestyret seier ja til planen slik han ligg føre.'],
        ['elle', 'Da mister vi kalvingslandet og flyttleia. Jeg vet ikke hva vi gjør nå.'],
        ['terje', 'Vi er glade. Vi skal holde det vi har lovet om anleggstid og veier.'],
        ['vilde', 'Dette er ein trist dag for naturen på Storfjellet.'],
        ['even', 'Pappa sier det kan bli jobb. Men Ánde har ikke sagt et ord siden avstemningen.'],
      ],
    },
    b: {
      title: 'Ja, med vilkår etter konsultasjon',
      lines: [
        ['solveig', 'Kommunestyret seier ja, men med vilkår: Planområdet blir mindre, det blir ikkje anleggsarbeid i kalvingstida, flyttleia skal vere fri, og reindrifta får erstatning.'],
        ['elle', 'Det er ikke det vi ville. Men vi ble hørt, og flyttleia blir fri. Vi får se om flokken fortsatt bruker fjellet.'],
        ['terje', 'Det blir mindre og dyrere enn vi håpet. Men det går an å bygge.'],
        ['vilde', 'Betre enn det første forslaget. Vi kjem til å følgje med på at vilkåra blir haldne.'],
        ['even', 'Et kompromiss. Ingen er helt fornøyd. Kanskje det er sånn det ofte blir?'],
      ],
    },
    c: {
      title: 'Nei – planen blir avvist',
      lines: [
        ['solveig', 'Kommunestyret seier nei. Planen tek for lite omsyn til reindrifta og naturen på Storfjellet.'],
        ['elle', 'Giitu. Flokken kan bruke fjellet også neste sommer. Men vi vet at saken kan komme tilbake.'],
        ['terje', 'Vi er skuffet. Strømmen må komme fra et sted, så nå må vi lete etter et annet område.'],
        ['vilde', 'Storfjellet får vere i fred. Men vi må finne ut kvar fornybar kraft kan byggjast utan så store inngrep.'],
        ['even', 'Pappa er skuffet. Han håpet på jobb her.'],
      ],
    },
    d: {
      title: 'Ja – men siidaen går til retten',
      lines: [
        ['solveig', 'Kommunestyret seier ja til planen.'],
        ['forteller', 'Men saken stopper ikke der. Siidaen mener vedtaket bryter retten til samisk kulturutøvelse, og tar saken til domstolene – slik reindriftssamene på Fosen gjorde.'],
        ['elle', 'Vi vil ikke krangle i mange år. Men vi ser ikke noe annet valg.'],
        ['terje', 'Nå kan det ta flere år før vi vet om vi får bygge.'],
        ['vilde', 'Fosen-saka viste at rettane til samane må takast på alvor – før ein byggjer.'],
        ['even', 'Så de kan bygge, og etterpå kan retten si at det var ulovlig? Det skjønner jeg ikke.'],
      ],
    },
  },
  // forenklingen – se faktafila
  realNote: ['forteller', 'Visste du? I virkeligheten er det staten som gir konsesjon, altså tillatelse, til store vindkraftverk. Men kommunen må først avklare området i arealplanen sin. I spillet har vi gjort det enklere.'],
  ande: [
    ['ande', 'For en dag. Uansett hva de stemte – alle partene hadde noe de ville beskytte.'],
  ],
  q_interessekonflikt: {
    by: 'ande', q: 'Hva er en interessekonflikt?',
    options: ['Når grupper vil ha ulike ting fra det samme – for eksempel bruke et område på hver sin måte', 'Når noen er uinteressert i politikk', 'En krangel som bare handler om penger', 'Når alle er enige om hva som er best'],
    correct: 0, hint: 'Tenk på Storfjellet: Hvem ville bruke fjellet, og til hva?',
    explain: 'På Storfjellet ville reindrifta, kraftselskapet, naturvernerne og kommunen bruke det samme fjellet på ulike måter. Det er en interessekonflikt.',
    why: [null,
      'Ordet «interesse» betyr her hva noen ønsker eller trenger – ikke om de er interessert i politikk.',
      'Penger kan være en del av det, men på Storfjellet handlet det også om natur, kultur og reindrift.',
      'Når alle er enige, er det ingen konflikt. Tenk på partene i høringa.'],
  },
  write: {
    by: 'ande', key: 'Drøfting – Storfjellet', min: 80,
    prompt: 'Skriv en kort drøfting: Hva taler for og hva taler mot vindkraftverket på Storfjellet? Hva mener du selv – og hvorfor? (Ta med minst ett argument fra en annen part enn din egen.)',
  },
  outro: ['ande', 'Takk. Det betyr mye at du prøvde å forstå alle sider.'],
  choiceText: 'I høringa talte du for {role}. Utfall: {outcome}.',
  obj: {
    start: 'Gå til rådhuset – kommunestyret holder høring om Storfjellet',
    inne: 'Snakk med ordfører Solveig Lie i kommunestyresalen',
    ute: 'Gå ut av kommunestyresalen',
    snakk: 'Snakk med Ánde utenfor rådhuset',
  },
};
