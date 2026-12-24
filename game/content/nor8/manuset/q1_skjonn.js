// Oppdrag 1: Skjønn eller sak? (uke 41). Biblioteket er stengt for maling, så skriveklubben er flyttet ned
// i arkivkjelleren. På bordet ligger ti bøker fra et dødsbo. Sorter dem i skjønnlitteratur og sakprosa,
// og finn sjangertrekkene. Alle bøkene og utdragene er oppdiktet for spillet.
// Ragna og Tiril skriver nynorsk; du, Petter og fortelleren skriver bokmål.
export default {
  title: 'Skjønn eller sak?',
  intro: [
    ['forteller', 'Oktober i Nyvik. Biblioteket er fortsatt stengt for oppussing – nå maler de taket.'],
    ['forteller', 'Skriveklubben møtes likevel. Forrige gang fant dere et gammelt manus i arkivet: «Lykta», fra rundt 1920, uten navn og med sider som mangler.'],
    ['forteller', 'Ragna har sendt en melding: «Møt meg ved bakdøra. Vi flyttar ned i kjellaren.»'],
  ],
  meet: [
    ['ragna', 'Hei! Oppe luktar det måling, så vi held til i arkivkjellaren nokre veker.'],
    ['ragna', 'Og eg har nyheiter om «Lykta». Men først treng eg hjelp med noko anna. Kom!'],
  ],
  fadeIn: 'Dere går ned den bratte trappa til arkivkjelleren …',
  bokbord: [
    ['ragna', 'Biblioteket har fått ti bøker frå eit dødsbu. Før dei kan lånast ut, må vi vite kvar dei skal stå.'],
    ['ragna', 'Skjønnlitteratur står på éin vegg, sakprosa på ein annan. Sjå på omslaget og første setning, og sorter.'],
  ],
  sort_boker: {
    by: 'forteller',
    prompt: 'Skjønnlitteratur eller sakprosa? Se på tittelen og første setning.',
    categories: ['Skjønnlitteratur', 'Sakprosa'],
    items: [
      ['«Ulvesommer»: «Ingen trodde Mira da hun sa at hun hadde sett en ulv i hagen.»', 0],
      ['«Tre eventyr fra fjorden»: «Det var en gang en fattig gutt som ikke eide annet enn en fiskestang.»', 0],
      ['«Regn på taket» (dikt): «Regnet trommer på taket / som om det vil inn»', 0],
      ['«Robot 7»: «Klokka var seks da roboten våknet og bestemte seg for å rømme.»', 0],
      ['«Fyret som lyste igjen»: «Fyrlykta hadde vært slukket i tretti år. I natt lyste den.»', 0],
      ['«Fugler i norske hager»: «Kjøttmeisen er en av de vanligste fuglene vi har.»', 1],
      ['«Vafler for alle»: «Du trenger tre egg, fem desiliter melk og fire desiliter mel.»', 1],
      ['«Slik virker lynet»: «Et lyn er en kjempestor elektrisk gnist mellom en sky og bakken.»', 1],
      ['«Et liv bak kamera» (biografi): «Hun fikk sitt første kamera i bursdagsgave da hun var ti.»', 1],
      ['«Nyvik før og nå»: «Den første skolen i Nyvik ble bygd av tømmer og hadde ett klasserom.»', 1],
    ],
    hint: 'Spør deg selv: Er det diktet opp, eller handler det om virkeligheten – noe som kan sjekkes?',
    explain: 'Romaner, eventyr, dikt og noveller er skjønnlitteratur. Fagbøker, oppskrifter, biografier og historiebøker er sakprosa.',
  },
  q_dagbok: {
    by: 'ragna', q: 'Er ei dagbok skjønnlitteratur eller sakprosa?',
    options: ['Vanlegvis sakprosa, fordi ho handlar om verkelege hendingar. Men ein roman skriven som dagbok er skjønnlitteratur.', 'Alltid skjønnlitteratur, fordi ho er personleg', 'Alltid sakprosa, sjølv om alt er dikta opp', 'Verken skjønnlitteratur eller sakprosa'],
    correct: 0,
    explain: 'Det avgjerande er om innhaldet er dikta opp eller handlar om verkelegheita – ikkje om teksten er personleg.',
  },
  ragnaDone: [
    ['ragna', 'Fint! Tiril og Petter er ved bordet. Dei krangla om kva som skil ein roman frå ei fagbok.'],
  ],
  petter: [
    ['petter', 'Jeg sier at forskjellen er at fagbøker er kjedelige.'],
    ['tiril', 'Det er ikkje eit sjangertrekk, Petter. Kom igjen, vi finn dei skikkelege kjenneteikna.'],
  ],
  sort_trekk: {
    by: 'tiril',
    prompt: 'Kva kjenneteiknar skjønnlitteratur, og kva kjenneteiknar sakprosa? Sorter sjangertrekka.',
    categories: ['Skjønnlitteratur', 'Sakprosa'],
    items: [
      ['Oppdikta personar og hendingar', 0], ['Skildringar av kjensler og stemningar', 0], ['Spenning som byggjer seg opp mot eit høgdepunkt', 0],
      ['Fakta som kan sjekkast', 1], ['Kjelder, tal og datoar', 1], ['Overskrifter og mellomtitlar som gjer det lett å finne fram', 1],
    ],
    hint: 'Kva prøver teksten å gjere: få deg til å leve deg inn i noko, eller informere deg om verkelegheita?',
    explain: 'Skjønnlitteratur vil gi deg ei oppleving. Sakprosa vil informere, forklare eller overtyde om noko verkeleg.',
  },
  q_oppdiktet: {
    by: 'petter', q: 'Hva forteller deg at en tekst er oppdiktet?',
    options: ['Personene og handlingen finnes bare i teksten, og forfatteren vil at vi skal leve oss inn i den', 'Den har mange lange ord', 'Den handler om et sted vi kjenner', 'Den har bilder'],
    correct: 0,
    explain: 'En oppdiktet tekst kan godt foregå på et ekte sted. Det som avgjør, er om handlingen og personene er diktet opp.',
  },
  outro: [
    ['tiril', 'Og «Lykta»? Er det skjønnlitteratur?'],
    ['ragna', 'Det er nyheita mi. Eg mista eska i trappa i går, og arka flaug over heile kjellaren. Hjelp meg å finne dei.'],
  ],
  choiceText: 'Du sorterte ti bøker i skjønnlitteratur og sakprosa og fant sjangertrekkene som skiller dem.',
  obj: { step_dor: 'Møt Ragna ved bakdøra til biblioteket.', step_bokbord: 'Sorter bøkene på bordet med Ragna.', step_petter: 'Finn sjangertrekkene med Tiril og Petter.' },
};
