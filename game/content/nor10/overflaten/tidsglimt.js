// Tidsglimt for norsk 10. trinn, akt 1 (valgfrie fordypninger ved de blå steinene).
// Årstall og påstander står på faktalista (docs/fakta/nor10_overflaten.json) og må faktasjekkes.
export default {
  novella: {
    year: '1842', place: 'Philadelphia, USA',
    slides: [
      ['forteller', 'Steinen lyser, og du står i et trangt trykkeri. Det lukter blekk og papir. En mann med mørk bart leser korrektur på et tidsskrift.'],
      ['forteller', 'Det er forfatteren Edgar Allan Poe. Han skriver om en samling korte fortellinger, og han har en idé om hva en god kort fortelling skal være.'],
      ['forteller', 'Den skal kunne leses i én omgang. Den skal ha én virkning på leseren, og hvert ord skal hjelpe til – ingenting er med bare for å fylle.'],
      ['forteller', 'Mange av kjennetegnene vi lærer om novella i dag, ligner på Poes idé: få personer, kort tid, rett inn i handlingen, et vendepunkt og ofte en åpen slutt.'],
      ['forteller', 'Novella kom til Norge på 1800-tallet, og den er fortsatt en av de vanligste sjangrene i skolen – kanskje fordi den er kort nok til å leses mange ganger.'],
    ],
    q: { by: 'forteller', q: 'Hva er typisk for en novelle?', options: ['Få personer, kort tid og ofte et vendepunkt', 'Mange personer over mange generasjoner', 'At den alltid ender lykkelig', 'At den alltid er skrevet på rim'], correct: 0,
      explain: 'Novella er kort og konsentrert. Den starter ofte rett i handlingen og har få personer.',
      why: [null,
        'Mange personer over mange generasjoner passer bedre til en roman. Novella er kort og konsentrert.',
        'Mange noveller har en trist eller åpen slutt. Det finnes ingen regel om lykkelig slutt.',
        'Rim hører til dikt og sanger. Noveller er skrevet på prosa.'] },
  },
  unge: {
    year: '1970-åra', place: 'Norge',
    slides: [
      ['forteller', 'Steinen lyser, og du står i et bibliotek med oransje stoler og brune hyller. På et bord ligger en bunke nye bøker for ungdom.'],
      ['forteller', 'I disse årene begynte flere forfattere å skrive realistisk om livet til unge: skole, venner, familie, kjærlighet og vanskelige ting som ingen snakket om.'],
      ['forteller', 'Ungdomslitteraturen fikk plass i bibliotekene, og etter hvert fikk den egne priser og egne hyller.'],
      ['forteller', 'I dag skriver også mange unge selv: i skoleaviser, på nett og i skrivekonkurranser. Unge lesere kjenner seg ofte igjen når forfatteren vet hvordan det er å være ung.'],
      ['forteller', 'Når Tiril skriver om en fest i et naust, skriver hun om noe hun kjenner. Det er en gammel skriveregel: Skriv om det du vet – og vis det.'],
    ],
    q: { by: 'forteller', q: 'Hvorfor kjenner mange unge lesere seg igjen i ungdomslitteratur?', options: ['Den handler om ting unge selv opplever', 'Den er alltid kort', 'Den har alltid bilder', 'Den er skrevet på dialekt'], correct: 0,
      explain: 'Ungdomslitteratur handler om livet som ung: venner, familie, skole og det å finne seg selv.',
      why: [null,
        'Ungdomsbøker kan være både korte og lange. Lengden er ikke grunnen til at lesere kjenner seg igjen.',
        'De fleste ungdomsromaner har ikke bilder. Det er innholdet leserne kjenner seg igjen i.',
        'Ungdomslitteratur er skrevet på bokmål og nynorsk, sjelden på dialekt. Det er temaene som treffer.'] },
  },
};
