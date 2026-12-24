// Oppdrag 1 – Undringsposten. På skolebiblioteket har Hedda satt opp en spørrekasse til podkasten. Du leser
// lappene, sorterer dem i eksistensielle spørsmål og andre spørsmål, og legger din egen lapp i kassa.
export default {
  call: [
    ['forteller', 'Høsten har kommet til Nyvik. Klassen lager podkasten «Undringspodden – Nyvik tenker, tror og tviler» sammen med skolebibliotekar Hedda Brekke.'],
    ['forteller', 'Denne gangen skal podkasten handle om et stort spørsmål: Hvem er jeg? Hedda venter på skolebiblioteket.'],
  ],
  enterFade: 'Du går inn på skolebiblioteket. Ved skranken står en trekasse med en sprekk i lokket.',
  hedda: [
    ['hedda', 'Velkommen tilbake! Ser du kassa? Det er Undringsposten. Hvem som helst kan legge en lapp med et spørsmål i den.'],
    ['hedda', 'I samfunnsfag lærte dere hva identitet er bygd av. Her spør vi: Er du den samme hele livet? Og hvem bestemmer hvem du er?'],
    ['hedda', 'Jeg skal ikke fortelle deg hva som er sant. Jeg skal hjelpe deg å spørre godt. Vil du lese lappene først?'],
  ],
  notes: [
    ['forteller', 'Du åpner kassa. Lappene er skrevet med ulik håndskrift. Noen er pene, noen er krøllete, én er tegnet med fargestifter.'],
    ['forteller', 'Oldemor Gudrun har skrevet med skjelvende, fin skrift: «Hva skjer når vi dør?»'],
    ['forteller', 'Et barn har tegnet en katt med glorie: «Hvorfor må katter dø?»'],
    ['forteller', 'Even har skrevet: «Hvor kommer jeg fra egentlig?» Under står det med mindre bokstaver: «Jeg har bodd fem steder.»'],
  ],
  sort: {
    by: 'hedda',
    prompt: 'Noen lapper spør om livet selv. Andre kan besvares med en klokke, et kart eller en oppslagsbok. Sorter lappene.',
    categories: ['Eksistensielt spørsmål', 'Annet spørsmål'],
    items: [
      ['Hva skjer når vi dør?', 0], ['Hvorfor må katter dø?', 0], ['Hvor kommer jeg fra egentlig?', 0],
      ['Har livet en mening?', 0], ['Hvorfor er jeg meg, og ikke noen andre?', 0],
      ['Når stenger biblioteket?', 1], ['Hvor mange bøker er det her?', 1], ['Hvem vant fotballkampen i går?', 1],
      ['Hvordan låner jeg en lydbok?', 1], ['Hvor høyt er Storfjellet?', 1],
    ],
    hint: 'Kan du finne svaret ved å slå det opp eller måle det? Da er det ikke et eksistensielt spørsmål.',
    explain: 'De eksistensielle spørsmålene handler om livet, døden, mening og hvem vi er. De har ikke ett svar som alle er enige om.',
  },
  q_eksistensiell: {
    by: 'hedda', q: 'Hva gjør et spørsmål eksistensielt?',
    options: [
      'Det handler om livet selv – om mening, død, frihet eller hvem vi er – og angår alle mennesker',
      'Det er et spørsmål som bare prester og filosofer kan svare på',
      'Det er et spørsmål om noe som har skjedd for lenge siden',
      'Det er et spørsmål som er vanskelig å stave',
    ],
    correct: 0,
    explain: 'Eksistensielle spørsmål angår alle, uansett hvem man er. Religioner og livssyn gir ulike svar på dem.',
  },
  q_kulturer: {
    by: 'hedda', q: 'Hvorfor stiller mennesker eksistensielle spørsmål i alle kulturer?',
    options: [
      'Fordi alle mennesker blir født, lever og skal dø, og lurer på hva det betyr',
      'Fordi skolen sier at man må',
      'Fordi spørsmålene ble funnet opp i Norge og spredte seg derfra',
      'Fordi det er en ny trend på sosiale medier',
    ],
    correct: 0,
    explain: 'Fødsel, kjærlighet, sorg og død er felles for alle mennesker. Derfor finnes spørsmålene overalt – men svarene varierer.',
  },
  write: {
    by: 'hedda', prompt: 'Skriv ditt eget eksistensielle spørsmål til Undringsposten. (Lappen kan være anonym.)', min: 12,
  },
  heddaEnd: [
    ['hedda', 'Takk. Den lappen legger vi i kassa sammen med de andre.'],
    ['hedda', 'Neste uke skal vi spørre folk i Nyvik. Men først: Mari nede ved naustet har et prosjekt du bør se. Hun lurer på noe om identitet over tid.'],
  ],
  clip: ['hedda', 'Undringsposten: «Hva skjer når vi dør?», «Hvorfor må katter dø?», «Hvor kommer jeg fra egentlig?» Lappene fra Nyvik viser at alle lurer på de store spørsmålene.', 'Undringsposten'],
  exitFade: 'Du går ut av skolebiblioteket.',
  choiceText: 'På skolebiblioteket sorterte du lappene i Undringsposten og skrev ditt eget eksistensielle spørsmål.',
  obj: {
    step_skole: 'Gå til skolebiblioteket. Hedda har noe å vise deg.',
    step_ute: 'Gå inn på skolebiblioteket.',
    step_hedda: 'Snakk med Hedda ved skranken.',
    step_posten: 'Les lappene i Undringsposten.',
  },
};
