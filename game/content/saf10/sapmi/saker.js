// Aktuelle saker til oppdrag 5 – læreren kan bytte dem ut eller legge til nye.
// Sakene, avisene, navnene og stedene er OPPDIKTET (unntatt Sannhets- og forsoningskommisjonen, som er virkelig).
// Hver sak har to kilder som eleven sjekker i Kildelupen. rate: 0 = lite, 1 = delvis, 2 = troverdig.
export default [
  {
    id: 'sprak', name: 'Samisk på timeplanen',
    pitch: 'Nyvik skole vil tilby nordsamisk som fjernundervisning fra neste høst.',
    sources: [
      {
        kind: 'article', from: 'Nyvik Tidende', date: '3. november', title: 'Samisk på timeplanen fra høsten',
        body: ['', { t: 'Av journalist Kari Strand', q: 'Hvem står bak?', clue: 'En navngitt journalist i en redigert avis. Avisa har en redaktør som har ansvaret.' },
          '. Fra neste skoleår kan elever ved Nyvik skole få undervisning i nordsamisk på nett. ',
          { t: '– Vi har fått sju påmeldinger allerede, sier rektor Ingrid Aas.', q: 'Hvor kommer opplysningene fra?', clue: 'Opplysningen kommer fra en navngitt kilde som vet hva hun snakker om.' },
          ' Ánde Sara (15) er en av dem. ',
          { t: 'Artikkelen er publisert 3. november og oppdatert dagen etter.', q: 'Når ble det laget?', clue: 'Artikkelen er ny, og den viser når den ble endret.' }],
        rate: 2, explain: 'En redigert avis, navngitte kilder og tydelig dato – dette er en troverdig kilde.',
      },
      {
        kind: 'post', from: 'Anonym i gruppa «Nyvik i gamle dager»', date: 'i går',
        body: [{ t: 'NÅ MÅ ALLE LÆRE SAMISK!!!', q: 'Hvorfor ble det laget?', clue: 'Store bokstaver og utropstegn: Innlegget vil vekke sinne, ikke informere.' },
          ' Kommunen tvinger barna våre. ',
          { t: 'Har hørt det fra en som kjenner en i kommunen.', q: 'Hvor kommer opplysningene fra?', clue: 'Annenhåndsopplysninger. Ingen kan sjekke dem.' },
          ' Del før det blir slettet!'],
        rate: 0, explain: 'Avisa skriver at tilbudet er frivillig. Innlegget er anonymt, bygger på rykter og vil få deg til å dele i sinne.',
      },
    ],
  },
  {
    id: 'avtale', name: 'Avtale på fjellet',
    pitch: 'I nabokommunen Fjellvik har et kraftselskap og en siida inngått en avtale om et vindkraftverk.',
    sources: [
      {
        kind: 'notice', from: 'Fjellvik Kraft AS – pressemelding', date: '28. oktober', title: '«Historisk avtale med reindrifta»',
        body: [{ t: 'Fjellvik Kraft er stolte av å presentere', q: 'Hvem står bak?', clue: 'Kraftselskapet skriver selv. Det er en part i saken.' },
          ' en avtale som tar hensyn til alle. ',
          { t: 'Reindrifta er svært fornøyd.', q: 'Hvor kommer opplysningene fra?', clue: 'Påstanden om hva reindrifta mener, kommer ikke fra reindrifta selv.' },
          ' Byggingen starter til våren.'],
        rate: 1, explain: 'En pressemelding kan være riktig om fakta, som datoer. Men den forteller én parts side. Sjekk hva den andre parten sier.',
      },
      {
        kind: 'article', from: 'Fjellvik-posten', date: '29. oktober', title: 'Siida sier ja – men med vilkår',
        body: ['Siidaen og kraftselskapet har skrevet under på en avtale. ',
          { t: '– Vi er ikke jublende, men vi fikk flyttleia fri, sier siidaleder Máret Gaup.', q: 'Hvor kommer opplysningene fra?', clue: 'Avisa har snakket med begge partene, og de blir sitert med navn.' },
          ' ',
          { t: 'Kraftselskapet sier at de vil stanse anleggsarbeid i kalvingstida.', q: 'Hvorfor ble det laget?', clue: 'Artikkelen vil informere og viser flere sider av saken.' }],
        rate: 2, explain: 'Avisa lar begge parter komme til orde og bruker navngitte kilder – mer troverdig enn pressemeldingen alene.',
      },
    ],
  },
  {
    id: 'kommisjon', name: 'Etter sannhetskommisjonen',
    pitch: 'Hva skjer etter rapporten fra Sannhets- og forsoningskommisjonen?',
    sources: [
      {
        kind: 'post', from: 'Bloggen «Sannheten om alt»', date: 'uten dato',
        body: [{ t: 'Forfatteren skriver ikke under med navn.', q: 'Hvem står bak?', clue: 'Vi vet ikke hvem som har skrevet bloggen.' },
          ' ',
          { t: 'Kommisjonen fant ut at fornorskingen aldri skjedde.', q: 'Hvor kommer opplysningene fra?', clue: 'Påstanden er feil, og bloggen viser ikke til selve rapporten.' },
          ' ',
          { t: 'Ingen dato.', q: 'Når ble det laget?', clue: 'Uten dato kan vi ikke vite om innholdet er gammelt eller nytt.' }],
        rate: 0, explain: 'Bloggen er anonym, udatert og påstår det motsatte av det kommisjonen skrev. Gå til kilden selv.',
      },
      {
        kind: 'article', from: 'Sammendrag av rapporten til Stortinget', date: 'juni 2023', title: 'Sannhet og forsoning – grunnlag for et oppgjør med fornorskingspolitikk og urett mot samer, kvener/norskfinner og skogfinner',
        body: [{ t: 'Kommisjonen ble opprettet av Stortinget i 2018.', q: 'Hvem står bak?', clue: 'En kommisjon Stortinget opprettet. Rapporten er offentlig.' },
          ' Rapporten beskriver fornorskingspolitikken og følgene av den. ',
          { t: 'Mange hundre mennesker fortalte om sine erfaringer.', q: 'Hvor kommer opplysningene fra?', clue: 'Rapporten bygger på forskning og på mange personlige fortellinger.' }],
        rate: 2, explain: 'Rapporten er førstehåndskilden. Den er offentlig, og du kan lese den selv.',
      },
    ],
  },
];
