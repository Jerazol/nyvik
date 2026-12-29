// Oppdrag 4: Nynorskdetektiven (uke 40). Even har skrive oppslaget til opninga på «nynorsk» – men det er fullt
// av bokmålsformer. Eleven finn og rettar dei (teksten: content/nor/tekster/nor10_smia_oppslag.js, nolint med
// vilje). Even skriv bokmål, Olav nynorsk. Dei ni formene er sjekka mot ordlista (n10n-2-15).
export default {
  title: 'Nynorskdetektiven',
  even: [
    ['even', 'Jeg har skrevet oppslaget til åpningen. På nynorsk! Det tok meg en hel kveld.'],
    ['even', 'Men Olav sier at det er noen bokmålsord som har sneket seg inn. Kan du se over det?'],
  ],
  detektiv: {
    prompt: 'Finn bokmålsformene i oppslaget og klikk på dem. Det er ni stykker.',
    remainAt: 3, remainPrompt: 'Bra! Finn de tre siste bokmålsformene.',
    okWord: 'Sjekk dette: «{w}» er riktig på nynorsk. Let etter et annet ord.',
    done: 'Alle ni er funnet! Oppslaget er rettet.',
  },
  q_kvifor: {
    by: 'olav', q: 'Even skreiv «kniver». Kvifor er det «knivar» på nynorsk?',
    options: ['Kniv er hankjønn, og hankjønnsorda får -ar i ubunden fleirtal', 'Alle substantiv får -ar i fleirtal på nynorsk', 'Det er berre ei vanleg skrivemåte, begge er rette'],
    correct: 0,
    explain: 'Hankjønn får -ar (knivar), hokjønn -er (økser), og inkjekjønn får inga ending (armband).',
    why: [null,
      'Berre hankjønnsorda får -ar. Hokjønn får -er (økser), og inkjekjønn får inga ending (armband).',
      '«Kniver» er bokmål. På nynorsk følgjer fleirtalsendinga kjønnet til ordet, og då er berre éi form rett.'],
  },
  q_vanleg: {
    nolint: true, // svaralternativa viser bokmålsformer med vilje
    by: 'olav', q: 'Kva for eit ord er rett nynorsk?',
    options: ['ikkje', 'ikke', 'hvordan', 'hele'],
    correct: 0,
    explain: '«Ikkje» er nynorsk. «Ikke», «hvordan» og «hele» er bokmål – på nynorsk: ikkje, korleis, heile.',
    why: [null,
      '«Ikke» er bokmålsforma. Nynorsk har ein j i ordet, slik mange dialektar uttalar det.',
      '«Hvordan» er bokmål. Nynorske spørjeord byrjar ofte på k-: kva, kven, korleis.',
      '«Hele» er bokmål. Nynorsk har diftongen ei, som i «heim» og «stein».'],
  },
  outro: [
    ['olav', 'Det der var godt detektivarbeid. Vi heng det retta oppslaget opp att.'],
    ['even', 'Jeg skal huske det til neste gang. Kanskje.'],
    ['forteller', 'Det banker på døra. Ordføreren står utenfor med et ark i hånda.'],
  ],
  choiceText: 'Du fant og rettet ni bokmålsformer i Evens oppslag – kniver, hvordan, se, hele, egen, koster, ikke, mye og fra.',
  obj: { step_even: 'Se over Evens oppslag ved tavla.' },
};
