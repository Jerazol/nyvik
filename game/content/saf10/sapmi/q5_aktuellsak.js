// Oppdrag 5: Aktuell sak – presentasjonen. Hos redaktøren i Nyvik Tidende: velg én av tre aktuelle saker
// (saker.js – oppdiktede, kan byttes av læreren), sjekk to kilder i Kildelupen og skriv en forside
// eller et presentasjonslysbilde med minst tre begreper fra akten.
export default {
  title: 'Aktuell sak',
  intro: [
    ['redaktor', 'Hei! Bente Moen, redaktør. Klassen din skal ha presentasjoner om aktuelle samiske saker, har jeg hørt.'],
    ['redaktor', 'Her i avisa sjekker vi kildene før vi trykker noe. Velg en sak, så går vi gjennom to kilder sammen.'],
  ],
  pickPrompt: 'Hvilken sak vil du presentere?',
  beforeLupe: ['redaktor', 'Bruk de fire spørsmålene: Hvem står bak? Når ble det laget? Hvor kommer opplysningene fra? Hvorfor ble det laget?'],
  afterLupe: ['redaktor', 'Bra. To kilder om samme sak kan gi helt ulike bilder. Nå skriver du.'],
  write: {
    by: 'redaktor', key: 'Aktuell sak', min: 120,
    prompt: 'Skriv forsiden eller presentasjonslysbildet om saken din: Hva har skjedd, hvem er partene, og hvorfor er saken viktig? Bruk minst tre begreper fra akten (f.eks. urfolk, fornorsking, Sametinget, konsultasjon, rettigheter, interessekonflikt, kilde).',
  },
  more: ['redaktor', 'Godt skrevet! Men jeg finner bare {n} begreper fra akten. Prøv å bruke minst tre, så forstår leserne saken bedre.'],
  done: [
    ['redaktor', 'Den kan vi bruke. Godt jobbet – du har sjekket kildene og forklart saken med egne ord.'],
    ['redaktor', 'Ta en tur innom lovsteinen før du går hjem. Ánde venter der.'],
  ],
  stone: [
    ['ande', 'Bestemor ba meg si takk. Hun sier det er første gang noen i klassen har spurt henne om internatet.'],
    ['ande', 'Rettigheter, kilder, Sametinget … det høres stort ut. Men for oss handler det om språket, fjellet og flokken. Og om å bli hørt.'],
    ['forteller', 'Lovsteinen er kald under hånda di. Under de gamle reglene står det nå også en linje om samenes rett til språk, kultur og samfunnsliv.'],
  ],
  obj: {
    redaktor: 'Gå til Nyvik Tidende og snakk med redaktøren',
    stone: 'Gå til lovsteinen på torget – Ánde venter',
  },
};
