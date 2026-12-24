// Oppdrag 2: Arrestasjonen (politiet, påtalemyndigheten, rettighetene til en mistenkt, bevis)
// Fakta og kilder: docs/fakta/saf10_rettsstat.json
export default {
  title: 'På politistasjonen',
  intro: [
    ['forteller', 'Neste morgen, i det første friminuttet.'],
    ['tiril', 'Har du høyrt? Politiet henta Ánde til avhøyr i dag tidleg. Han sit på politistasjonen no.'],
    ['tiril', 'Mora hans er oppe på fjellet med reinen. Ho er på veg ned, men det tek fleire timar.'],
  ],
  door: ['forteller', 'Du går inn på politistasjonen. Ánde sitter alene på benken i venterommet.'],
  hallgeir: [
    ['hallgeir', 'Du er venen til Ánde? Du kan sitje på venterommet med han. Avhøyret startar når advokaten hans kjem.'],
    ['ande', 'De sier at jeg er mistenkt. Men jeg har ikke gjort noe!'],
    ['hallgeir', 'Ánde er ikkje dømd for noko. Han er mistenkt, og då må vi etterforske saka. Det er to heilt ulike ting.'],
    ['hallgeir', 'Mora hans har fått beskjed. Når nokon under 18 år er mistenkt, skal foreldra varslast.'],
  ],
  q_rettar: {
    by: 'hallgeir', q: 'Kva rettar har Ánde no? (Vel alle som passar)',
    options: ['Å få vite kva han er mistenkt for', 'Å ha ein forsvarar', 'Å la vere å svare på spørsmåla til politiet', 'Å bli halden i arresten så lenge politiet vil', 'Å måtte bevise at han er uskuldig'],
    correct: [0, 1, 2], hint: 'Tenk på nøklane frå lovsteinen. Kven må bevise skuld?',
    explain: 'Ein mistenkt har rett til å vite kva saka gjeld, rett til forsvarar og rett til å teie. Ingen har plikt til å hjelpe politiet med å bevise at dei sjølve er skuldige.',
  },
  q_ransaking: {
    by: 'hallgeir', q: 'Kan politiet ransake rommet til Ánde berre fordi folk på torget meiner han er skuldig?',
    options: ['Nei. Det må vere skjellig grunn til mistanke, og som hovudregel må retten ha avgjort det', 'Ja, politiet kan ransake kven dei vil', 'Ja, viss ordføraren seier ja', 'Nei, politiet får aldri ransake noko'],
    correct: 0, explain: 'Politiet har makt, men makta har grenser. Vil politiet halde nokon i varetekt – fengsel før ein eventuell dom – må retten avgjere det innan tre dagar. For dei under 18 år, som Ánde, er fristen kortare: som hovudregel dagen etter.',
  },
  berg: [
    ['berg', 'Hei, Ánde. Jeg er Nora Berg, forsvareren din. Jobben min er å passe på at rettighetene dine blir respektert.'],
    ['berg', 'Så langt har politiet ett «bevis»: et innlegg som deles over hele Nyvik. Du kjenner Ánde – hjelp meg å vurdere det.'],
  ],
  post: {
    kind: 'post', from: '@nyvik_sier', date: 'i dag kl. 06.50',
    body: [{ t: 'ALLE VET', q: 'Hvor kommer opplysningene fra?', clue: '«Alle vet» er ikke en kilde. Ingen sier at de har sett noe – de har bare hørt det fra andre.' },
      ' hvem som sprayet kommunehuset 👀 ',
      { t: 'Reindriftsgutten har jo alt å tjene på det.', q: 'Hvorfor ble det laget?', clue: 'Innlegget peker ut en person på grunn av hvem familien hans er. Det er en fordom, ikke et bevis.' },
      ' ', { t: 'DEL hvis du er enig!!', q: 'Hvorfor ble det laget?', clue: 'Innlegget vil få folk til å dele – ikke til å finne ut hva som skjedde.' },
      ' ', { t: '(anonym profil, opprettet i går)', q: 'Hvem står bak?', clue: 'Vi vet ikke hvem som står bak, og ingen kan stilles til ansvar for det som står der.' }],
    rate: 0, explain: 'Et rykte er ikke et bevis. Retten kan bare dømme på bevis som kan kontrolleres – og her finnes det ingen.',
  },
  sort_bevis: {
    by: 'berg', prompt: 'Hva kan brukes som bevis i saken, og hva er bare mistanke?',
    categories: ['Kan være bevis', 'Ikke bevis – bare rykter eller fordommer'],
    items: [['Video fra et overvåkingskamera, med klokkeslett', 0], ['Kvittering for kjøp av sprayboks', 0], ['Et vitne som så hvem som sprayet', 0],
      ['Et anonymt innlegg der det står «alle vet»', 1], ['At familien hans er imot vindkraft', 1], ['At han «ser skyldig ut»', 1]],
    explain: 'At noen har et motiv eller er upopulær, beviser ingenting. Bevis må kunne kontrolleres – og forsvareren skal få se dem.',
  },
  q_paatale: {
    by: 'berg', q: 'Hvem bestemmer om noen skal tiltales, slik at saken går til retten?',
    options: ['Påtalemyndigheten – politijuristene og statsadvokatene', 'Politibetjenten som hentet den mistenkte', 'Ordføreren', 'Dommeren'],
    correct: 0, explain: 'Politiet etterforsker, påtalemyndigheten bestemmer om noen skal tiltales, og domstolen dømmer. Slik er makta delt også i en straffesak.',
  },
  release: [
    ['hallgeir', 'Nora, Ánde – ein augeblink. Elias i butikken har nett levert oss video frå kameraet ved inngangen sin.'],
    ['hallgeir', 'Klokka halv to i natt går ein person med to sprayboksar forbi. Det er ikkje Ánde. Du kan gå, Ánde. Og takk for at du var tolmodig.'],
    ['ande', 'Tusen takk. For at du kom. Og for at du ikke trodde på det alle sa.'],
    ['berg', 'Husk dette neste gang «alle vet» hvem som har gjort noe.'],
  ],
  obj: {
    politi: 'Gå til politistasjonen',
    hallgeir: 'Snakk med Hallgeir i skranken',
    berg: 'Snakk med forsvareren, Nora Berg',
  },
};
