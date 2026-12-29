// Oppdrag 1: Hva er et urfolk? – Ánde viser reinflokken og familiens år. Urfolk og nasjonale minoriteter.
// Replikker er [hvem, tekst]. Spørsmål og sorteringsoppgaver har «by» = hvem som spør.
// Faktapunktene står i docs/fakta/saf10_sapmi.json. Samiske ord: se begreper.js (alle til språkgjennomgang).
export default {
  title: 'Hva er et urfolk?',
  // Kort repetisjon, så akten kan spilles uten 8. trinn og uten de andre 10.-trinnsaktene
  intro: [
    ['forteller', 'Nyvik, en liten by ved fjorden. Midt på torget står den gamle lovsteinen – den som rører ved den, kan se tilbake i tida.'],
    ['forteller', 'Du går i 10. klasse. Bak byen ligger Storfjellet. Der vil et kraftselskap bygge et vindkraftverk, og snart skal kommunestyret holde høring om saken.'],
    ['forteller', 'Klassekameraten din Ánde Sara er samisk. Familien hans driver med rein, og Storfjellet er kalvingslandet og flyttleia til flokken. Ánde har spurt om du vil bli med ut til familien etter skolen.'],
  ],
  ande1: [
    ['ande', 'Bures! Det betyr «hei» på nordsamisk. Kom, jeg skal vise deg flokken. Gjerdet ligger like ved hytta vår.'],
    ['ande', 'Ikke tenk på gamle bilder av samer med telt og ski. Vi har snøscooter, firehjuling og hus i byen. Men vi er samer like fullt.'],
  ],
  flokken: [
    ['forteller', 'I gjerdet står en liten flokk rein. Noen av simlene har et halsbånd med en liten boks.'],
    ['ande', 'GPS-halsbånd. På telefonen ser vi hvor dyrene går. Se – her er resten av flokken, oppe på fjellet.'],
    ['ande', 'Reindrift er en næring, akkurat som fiske eller jordbruk. Vi har regnskap, regler for hvor mange dyr vi kan ha, og mye papirarbeid.'],
    ['ande', 'Og bare en liten del av samene driver med rein. Søskenbarnet mitt bor i Oslo og har aldri hatt et reinsdyr. Hun er like samisk for det.'],
  ],
  elle1: [
    ['elle', 'Giitu – takk for at du kom. Ánde snakker mye om klassen.'],
    ['elle', 'Rein heter boazu på nordsamisk. Lávvuen der borte bruker vi fortsatt når vi følger flokken på fjellet – den er lett å ta med.'],
    ['elle', 'Reindrifta følger årstidene. Om vinteren er flokken på vinterbeitet langt inne i landet. Om våren flytter vi over Storfjellet, og der kalver simlene. Om sommeren går dyrene på sommerbeitet ved kysten.'],
    ['elle', 'Vi er en del av en siida – noen familier som driver med rein sammen. Og ja, vi er uenige om mye, også om vindkraftverket. Noen i siidaen vil forhandle. Jeg er mest bekymret.'],
    ['elle', 'Kalvingsland og flyttleier kan ikke bare flyttes. Rein er sky dyr. Hvis det blir veier og turbiner, kan de slutte å bruke et stort område.'],
  ],
  quizIntro: [
    ['ande', 'I samfunnsfag spurte læreren hva som gjør samene til et urfolk. Halve klassen trodde det handlet om rein.'],
  ],
  q_urfolk: {
    by: 'ande', q: 'Hva kjennetegner et urfolk? (Velg alle som passer)',
    options: ['De stammer fra folk som bodde i området før dagens statsgrenser ble trukket', 'De har beholdt noe av sitt eget språk, sin kultur og sine samfunnsordninger', 'De ser selv på seg som et eget folk', 'Alle i folket driver med naturbaserte næringer', 'De er den største folkegruppen i landet'],
    correct: [0, 1, 2], hint: 'Det handler om historie, kultur og hvordan folket ser på seg selv – ikke om yrke eller størrelse.',
    explain: 'Samene er urfolk i Norge, Sverige, Finland og Russland. Det følger av historien deres i området, at de har sin egen kultur og at de selv ser seg som et folk – ikke av hvilket yrke de har.',
    why: [null, null, null,
      'Yrke avgjør ikke om noen er urfolk. Bare en liten del av samene driver med rein, og alle er like samiske.',
      'Urfolk er ofte en minoritet i landet de bor i. Samene er en liten del av befolkningen i Norge.'],
  },
  sort_grupper: {
    by: 'ande', prompt: 'Norge har ett urfolk og fem nasjonale minoriteter. Sorter gruppene.',
    categories: ['Urfolk', 'Nasjonal minoritet'],
    items: [['Samer', 0, 'Samene bodde i området før statsgrensene ble trukket, og er urfolk i Norge.'], ['Kvener/norskfinner', 1, 'Kvener/norskfinner har lang tilknytning til Norge og er en nasjonal minoritet.'], ['Skogfinner', 1, 'Skogfinner kom til Norge fra 1600-tallet og er en nasjonal minoritet.'], ['Jøder', 1, 'Jøder har lang tilknytning til Norge og er en nasjonal minoritet.'], ['Rom', 1, 'Rom har lang tilknytning til Norge og er en nasjonal minoritet.'], ['Romanifolk/tatere', 1, 'Romanifolk/tatere har bodd i Norge i flere hundre år og er en nasjonal minoritet.']],
    explain: 'De nasjonale minoritetene har lang tilknytning til Norge. Samene har en annen stilling: De er et urfolk, med egne rettigheter.',
  },
  outro: ['ande', 'Bra. Nå vet du mer enn halve klassen. Bestemor Biret vil gjerne treffe deg – hun bor i det hvite huset nord for torget.'],
  obj: {
    ande: 'Snakk med Ánde på torget',
    camp: 'Følg Ánde ut til hytta og reingjerdet ved foten av Storfjellet',
    flokken: 'Se på reinflokken i gjerdet',
    elle: 'Snakk med Elle, mora til Ánde',
    quiz: 'Snakk med Ánde igjen',
  },
  choiceText: 'Ánde viste deg reinflokken med GPS-halsbånd, og Elle fortalte om reindriftsåret.',
};
