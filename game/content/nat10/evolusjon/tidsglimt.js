// Tidsglimt for naturfag 10. trinn, akt 3 – Slektstreet (valgfrie fordypninger ved de blå steinene).
// Årstall og tall står på faktalista (docs/fakta/nat10_evolusjon.json) og må faktasjekkes.
// Røya: Mari skriv nynorsk; fortelleren skriver bokmål.
export default {
  darwin: {
    year: '1835', place: 'Galápagos',
    slides: [
      ['forteller', 'Steinen lyser. Du står på en svart lavastrand langt ute i Stillehavet. Et skip ligger for anker i bukta: HMS Beagle. Det er september 1835.'],
      ['forteller', 'En ung naturforsker, Charles Darwin, samler fugler, planter og steiner. Han er 26 år og har vært på reise i nesten fire år.'],
      ['forteller', 'På øyene ser han spottefugler som er litt ulike fra øy til øy. Folk på øyene sier at de kan se hvilken øy en kjempeskilpadde kommer fra, bare på skallet.'],
      ['forteller', 'Hjemme i England ser fugleeksperten John Gould at mange av småfuglene Darwin tok med seg, er beslektede arter – i dag kalt darwinfinker. De har ulike nebb: noen knekker frø, noen tar insekter.'],
      ['forteller', 'Darwin begynner å lure: kan én art ha kommet til øyene og blitt til mange? Han tenker og skriver i over tjue år.'],
      ['forteller', 'I 1858 får han et brev fra Alfred Russel Wallace, som samler dyr i Sørøst-Asia. Wallace har kommet fram til den samme ideen! Året etter gir Darwin ut boka «Artenes opprinnelse».'],
    ],
    q: {
      by: 'forteller', q: 'Hva fikk Darwin til å tenke at arter kan forandre seg?',
      options: [
        'At beslektede dyr var litt ulike fra øy til øy, som om de hadde utviklet seg hver for seg',
        'At alle dyrene på øyene var helt like',
        'At skilpaddene kunne svømme mellom kontinentene',
        'At han så en art forandre seg mens han var der',
      ],
      correct: 0,
      explain: 'Dyrene på hver øy lignet hverandre, men var tilpasset sin øy. Det passet best med at de hadde felles stamformer og hadde utviklet seg hver for seg – isolert på hver sin øy.',
      why: [null,
        'Det var tvert imot: Fuglene og skilpaddene var litt ulike fra øy til øy.',
        'Kjempeskilpaddene var ulike fra øy til øy, og det var det som var interessant, ikke hvor langt de svømte.',
        'Evolusjon går for sakte til at Darwin kunne se det på noen uker. Han måtte tenke ut forklaringen ut fra det han fant.'],
    },
    term: 'felles_stamform',
  },
  bjorkemalar: {
    year: '1850-årene', place: 'Manchester',
    slides: [
      ['forteller', 'Steinen lyser. Du står i en by full av fabrikker i Nord-England. Røyk fra kull legger sot på husveggene – og på trærne.'],
      ['forteller', 'På en bjørkestamme sitter en lys nattsommerfugl med små svarte prikker: bjørkemåleren. På lyse, lavkledde stammer er den nesten usynlig.'],
      ['forteller', 'Men på svarte, sotete stammer synes den godt – og fugler spiser den. Rundt byene ble en mørk variant mer og mer vanlig. Den første mørke ble funnet i 1848.'],
      ['forteller', 'Mot slutten av 1800-tallet var nesten alle bjørkemålerne rundt Manchester mørke. Den mørke fargen skyldes en mutasjon i ett gen.'],
      ['forteller', 'Så kom lover mot luftforurensning på 1950-tallet. Trærne ble lysere igjen – og i dag er de lyse bjørkemålerne vanlige igjen.'],
      ['forteller', 'Forskere har gjort forsøk der de satte ut sommerfugler og så hvilke fuglene tok. Det er et av de mest kjente eksemplene på naturlig utvalg som mennesker har sett skje.'],
    ],
    q: {
      by: 'forteller', q: 'Hvorfor ble de mørke bjørkemålerne vanligere i industribyene?',
      options: [
        'På sotete trær ble de mørke sjeldnere spist av fugler, så de fikk flere unger',
        'Soten farget sommerfuglene svarte',
        'Sommerfuglene ble mørke for å kamuflere seg',
        'De lyse sommerfuglene flyttet fra byen',
      ],
      correct: 0,
      explain: 'Den mørke varianten fantes allerede. Utvalget – fuglene – gjorde at den ble vanligere der den var best kamuflert. Ingen sommerfugl bestemte seg for å bli mørk.',
      why: [null,
        'Fargen satt i genene, ikke i sot på vingene. Den mørke varianten skyldtes en mutasjon.',
        'Sommerfuglene kan ikke velge farge. Den mørke varianten fantes allerede før byene ble sotete.',
        'De lyse ble spist av fugler, ikke flyttet. Derfor fikk de færre unger enn de mørke.'],
    },
    term: 'naturlig_utvalg',
  },
  roya: {
    slides: [
      ['mari', 'Røya er den ferskvassfisken i Noreg som lever lengst nord og høgast til fjells. Ho kom inn i vatna frå havet då isen smelta.'],
      ['mari', 'I mange norske innsjøar finst det fleire former av røye i same vatn: ei som et plankton ute i vatnet, ei som lever djupt nede og et smådyr på botnen, og av og til ei stor som et fisk.'],
      ['mari', 'Forskarar har studert slike vatn i fleire tiår. I nokre av dei held formene seg for seg sjølve når dei gyter, på ulike stader og til ulike tider.'],
      ['mari', 'Er dei ulike artar? Forskarane er ikkje heilt samde. Det er det fine med det: her ser vi artsdanning medan ho held på.'],
      ['mari', 'Difor er kvar bestand verdt å ta vare på. Ein demning, ein ny fiskeart som blir sett ut, eller varmare vatn kan vere nok til at ei form forsvinn.'],
    ],
    q: {
      by: 'forteller', q: 'Hvorfor kan flere former av røye leve i samme innsjø?',
      options: [
        'De bruker ulike deler av innsjøen og spiser ulik mat, og noen gyter hver for seg',
        'De er egentlig samme fisk i ulike aldre',
        'Fiskere har satt dem ut der',
        'Det er bare plass til én form i hver innsjø',
      ],
      correct: 0,
      explain: 'Når formene bruker ulike nisjer og gyter hver for seg, blir genene lite blandet. Da kan de gå hver sin vei – selv i samme innsjø.',
      why: [null,
        'Formene er voksne røyer med ulik størrelse, kropp og levevis. En liten form forblir liten hele livet.',
        'Røya kom inn i vatna fra havet da isen smeltet. Formene ble til i innsjøene etter det.',
        'Mange norske innsjøer har flere former av røye, fordi de bruker ulike deler av vannet.'],
    },
    term: 'artsdannelse',
  },
};
