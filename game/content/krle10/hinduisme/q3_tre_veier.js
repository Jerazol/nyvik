// Oppdrag 3 – Tre veier. Tre mennesker, tre veier: Kumaran deler ut mat (handlingens vei), en lese- og
// meditasjonskveld på skolebiblioteket (kunnskapens vei) og paatis kveldspuja (hengivenhetens vei).
// Eleven ser på og spør – eleven blir aldri bedt om å be eller meditere selv. Til slutt sorterer eleven
// ni handlinger i de tre veiene.
export default {
  call: [
    ['abi', '«Pappa står på matutdelinga ved Kremmer\'n hver lørdag. Han sier det er religion. Jeg sier det er dugnad. Gå og spør ham selv!»'],
  ],
  stand: [
    ['kumaran', 'Hei igjen! Ta gjerne en kasse. Vi deler ut mat som butikken ellers måtte kaste, til alle som trenger det.'],
    ['forteller', 'Du hjelper Kumaran med å bære kasser. En eldre mann får brød og egg, en mor med to barn får frukt og melk. Kumaran smiler til alle og spør ikke hvorfor de kommer.'],
    ['du', 'Abi sier at dette er dugnad, og at du sier det er religion.'],
    ['kumaran', 'Vi har begge rett. I Bhagavad Gita sier Krishna at man skal gjøre plikten sin uten å tenke på hva man får igjen. Det kalles ⟨karma-marga⟩ – handlingens vei.'],
    ['kumaran', 'Jeg står ikke her for å få god karma. Det ville vært juks. Jeg står her fordi det er rett. Men for meg er det også en måte å komme nærmere det guddommelige.'],
    ['kumaran', 'På torsdag leser vi i Upanishadene på skolebiblioteket. Hedda låner oss rommet. Kom gjerne – det er en annen vei.'],
  ],
  libFade: 'Torsdag kveld. Lysene i skolebiblioteket er dempet.',
  board: ['Lesekveld: Upanishadene', 'Stille først – samtale etterpå'],
  study: {
    by: 'kumaran',
    text: 'Fem voksne og Abi sitter i sirkelen. Kumaran ber alle sitte stille en stund før de leser. Noen lukker øynene.',
    look: [
      ['forteller', 'Det er helt stille. Du hører ventilasjonen og noen som puster langsomt. Abi har øynene åpne og ser i taket. Ingen ser ut til å bry seg om det.'],
    ],
    ask: [
      ['du', '(hvisker) Hva gjør de?'],
      ['abi', '(hvisker) De mediterer. Prøver å bli stille inni seg, så de kan forstå det de skal lese. Det er ⟨jnana-marga⟩ – kunnskapens vei. Jeg bare sitter. Det er lov.'],
    ],
    wait: [
      ['kumaran', 'Takk. Vi leser en setning fra Upanishadene i kveld: «Det er du.» Den betyr at ditt innerste selv, atman, er det samme som Brahman.'],
      ['kumaran', 'Hvordan kan det stemme? Vi skal ikke bli enige. Vi skal tenke.'],
      ['hedda', 'Jeg skal ikke fortelle dere hva som er sant. Men jeg synes det er et godt spørsmål å ta med seg hjem.'],
    ],
  },
  homeFade: 'Søndag kveld hos familien Sivakumar. Paati gjør seg klar til kveldens puja.',
  puja: {
    by: 'paati',
    text: 'Paati står foran husalteret med et lite fat: blomster, et stykke frukt, røkelse og en lampe. Hun nikker til deg: Du kan se på, eller spørre.',
    look: [
      ['forteller', 'Paati tenner røkelsen og ringer i bjella. Hun synger lavt på tamil. Så fører hun lampa i sirkler foran bildet av Murugan – tre ganger, sakte.'],
      ['forteller', 'Til slutt holder hun hendene over flammen og fører dem over ansiktet sitt, som om hun tar varmen fra lyset med seg.'],
    ],
    ask: [
      ['du', 'Hva synger du?'],
      ['paati', 'En gammel sang til Murugan. Ordene sier at han er nær, og at jeg er hans. Det er ⟨bhakti⟩ – kjærlighet. Jeg leser ikke så mye. Jeg elsker.'],
    ],
    wait: [
      ['forteller', 'Du venter til sangen er ferdig. Paati gir Abi og deg hver en bit frukt fra fatet.'],
      ['paati', 'Det er ⟨prasadam⟩ – det guden har fått først. Du trenger ikke spise den. Men du får den, fordi du er gjest.'],
    ],
  },
  sort: {
    by: 'abi',
    prompt: 'Abi har laget en oversikt til podkasten. Sorter handlingene i de tre veiene. (Noen kunne passet i to – velg den som passer best.)',
    categories: ['Handlingens vei', 'Kunnskapens vei', 'Hengivenhetens vei'],
    items: [
      ['Dele ut mat uten å ville ha noe igjen', 0, 'Kumaran gjør dette som en plikt, uten å tenke på hva han får igjen. Det er kjernen i handlingens vei.'],
      ['Gjøre jobben sin godt fordi det er plikten', 0, 'I Bhagavad Gita er det å gjøre plikten sin uten tanke på belønning selve handlingens vei.'],
      ['Ta vare på foreldrene sine når de blir gamle', 0, 'Å ta vare på familien er en plikt man gjør for andre. Det handler om handling mer enn om studier eller bønn.'],
      ['Lese Upanishadene og diskutere dem', 1, 'Upanishadene er filosofiske tekster. Å lese og tenke over dem er en måte å søke innsikt på.'],
      ['Meditere for å forstå hvem man er', 1, 'Målet er å forstå forholdet mellom atman og Brahman. Det er innsikt man søker, slik lesekvelden viste.'],
      ['Studere sanskrit hos en lærer', 1, 'Sanskrit er språket i de gamle tekstene. Man lærer det for å kunne lese og forstå dem.'],
      ['Synge sanger til Murugan', 2, 'Paati synger at Murugan er nær og at hun er hans. Det er kjærlighet til en gud, bhakti.'],
      ['Gi blomster til guden på husalteret', 2, 'Blomstene er en gave til guden, gitt med kjærlighet og respekt. Det er en del av puja.'],
      ['Gå på pilegrimsreise til et tempel', 2, 'Mange reiser langt for å komme nær guden sin i et hellig tempel. Det er et uttrykk for hengivenhet.'],
    ],
    hint: 'Spør deg selv: Handler det om å gjøre noe for andre, om å forstå, eller om å vise kjærlighet til en gud?',
    explain: 'Kumaran går mest handlingens og kunnskapens vei, paati hengivenhetens vei. Mange hinduer blander veiene – det ene utelukker ikke det andre.',
  },
  q_veier: {
    by: 'forteller', q: 'Hva er de tre veiene i hinduismen?',
    options: [
      'Handlingens vei, kunnskapens vei og hengivenhetens vei',
      'Barndom, voksenliv og alderdom',
      'Prestens vei, kongens vei og bondens vei',
      'Bønn, faste og pilegrimsreise',
    ],
    correct: 0,
    explain: 'Karma-marga, jnana-marga og bhakti-marga. Det er en modell som brukes mye i skolen. Ikke alle hinduer deler inn slik, og mange går flere veier samtidig.',
    why: [null,
      'Det ligner mer på livsfasene. Veiene handler om hvordan man kan komme nær det guddommelige, ikke om alder.',
      'Det ligner mer på gamle samfunnsgrupper. Veiene er åpne for alle, uansett yrke – tenk på Kumaran, paati og lesekvelden.',
      'Dette er religiøse handlinger, men ikke de tre veiene. Tenk på hva Kumaran, lesegruppa og paati gjorde.'],
  },
  q_paati: {
    by: 'forteller', q: 'Hvilken vei følger paati, og hvordan kan du se det?',
    options: [
      'Hengivenhetens vei – hun synger, ofrer blomster og lys og snakker med Murugan som en hun er glad i',
      'Kunnskapens vei – hun leser Vedaene hver kveld',
      'Handlingens vei – hun står på matutdelinga hver lørdag',
      'Ingen vei – hun gjør det bare av vane',
    ],
    correct: 0,
    explain: 'Paati sier selv: «Jeg leser ikke så mye. Jeg elsker.» Puja, sang og hengivenhet til en gud er bhakti-marga.',
    why: [null,
      'Paati sier selv at hun ikke leser så mye. Det var Kumaran og lesegruppa som studerte tekstene.',
      'Det var Kumaran som sto på matutdelinga. Paati var hjemme ved husalteret.',
      'Paati synger, ber og ofrer med stor omtanke. Hun sier selv at det handler om kjærlighet, ikke vane.'],
  },
  clip: ['kumaran', 'Jeg står ikke her for å få god karma. Det ville vært juks. Jeg står her fordi det er rett.', 'Kumaran på matutdelinga'],
  choiceText: 'Du hjalp Kumaran på matutdelinga, satt med på en lesekveld om Upanishadene og så paati gjøre kveldspuja. Du sorterte handlinger i handlingens, kunnskapens og hengivenhetens vei.',
  obj: {
    step_bod: 'Gå til matutdelinga ved Kremmer\'n.',
    step_skole: 'Gå til lesekvelden på skolebiblioteket (døra på skolen).',
    step_studie: 'Sett deg i sirkelen på skolebiblioteket.',
    step_ute_studie: 'Gå inn på skolebiblioteket igjen (døra på skolen).',
    step_hjem: 'Gå hjem til familien Sivakumar.',
    step_puja: 'Gå bort til husalteret der paati står.',
    step_ute_puja: 'Gå inn hos familien Sivakumar igjen.',
  },
};
