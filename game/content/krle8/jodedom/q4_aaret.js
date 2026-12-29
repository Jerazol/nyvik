// Oppdrag 4 – Året rundt. Noa viser deg det jødiske året på et hjul, forteller om sin egen bat mitzvah, og
// Lina og Kaja planlegger menyen til juleavslutningen sammen med deg: Den skal passe for alle.
export default {
  call: [
    ['forteller', 'Det er blitt desember snart. Noa har spurt om du vil hjelpe henne med en plakat om det jødiske året. Hun sitter på kafeen.'],
  ],
  noa: [
    ['noa', 'Hei! Til plakaten trenger jeg et årshjul. Det jødiske året begynner om høsten, ikke 1. januar.'],
    ['noa', 'Kalenderen følger både månen og sola. Derfor flytter høytidene seg litt fra år til år i den vanlige kalenderen vår.'],
    ['noa', 'Kan du sette kortene på riktig høytid? Hjulet begynner i september øverst.'],
  ],
  kalender: {
    prompt: 'Det jødiske året. Velg et kort og klikk på høytiden det hører til.',
    months: ['sep', 'okt', 'nov', 'des', 'jan', 'feb', 'mar', 'apr', 'mai', 'jun', 'jul', 'aug'],
    wrong: 'Ikke den. Les kortet en gang til og tenk på hva høytiden minnes.',
    done: 'Hele året på plass! Høytidene minner om fortellinger fra historien og om årstidene.',
    holidays: [
      { name: 'Rosh Hashana', icon: '🍎', a: -14, card: 'Nyttår. Man blåser i et værhorn og spiser eple dyppet i honning for et søtt nytt år.' },
      { name: 'Yom Kippur', icon: '🕊️', a: 16, card: 'Forsoningsdagen. Mange faster et døgn, ber om tilgivelse og prøver å bli forsonet med andre.' },
      { name: 'Sukkot', icon: '🌿', a: 44, card: 'Løvhyttefesten. Man bygger en hytte med tak av greiner og spiser der, til minne om ørkenvandringen.' },
      { name: 'Hanukka', icon: '🕎', a: 100, card: 'Lysfesten i åtte dager. Ett lys til tennes hver kveld, til minne om at tempelet ble tatt i bruk igjen.' },
      { name: 'Purim', icon: '🎭', a: 186, card: 'En glad fest med utkledning. Man leser fortellingen om dronning Ester, som reddet folket sitt.' },
      { name: 'Pesach', icon: '🍞', a: 222, card: 'Påsken. Man spiser usyret brød og forteller om utgangen fra slaveriet i Egypt.' },
    ],
  },
  bat: [
    ['noa', 'Det fineste året mitt var da jeg fylte tolv. Da hadde jeg bat mitzvah.'],
    ['noa', 'Bat mitzvah betyr «budets datter». Det betyr at jeg er religiøst myndig og selv har ansvar for å holde budene. For gutter heter det bar mitzvah, og da er de vanligvis tretten.'],
    ['noa', 'Jeg øvde i et helt år på å lese fra Torah på hebraisk. Etterpå var det stor fest. Bestemor gråt hele tiden.'],
  ],
  q_bat: {
    by: 'noa', q: 'Hva betyr det at Noa hadde bat mitzvah?',
    options: [
      'Hun ble religiøst myndig og har selv ansvar for å holde budene',
      'Hun giftet seg i synagogen',
      'Hun ble rabbiner',
      'Hun ble født inn i jødedommen',
    ],
    correct: 0,
    why: [null,
      'Bat mitzvah er ikke et bryllup. Noa var tolv år, og festen markerte at hun hadde blitt religiøst myndig.',
      'For å bli rabbiner må man studere i mange år. Ved bat mitzvah leste Noa fra Torah, men hun ble ikke lærer for andre.',
      'Noa var jøde lenge før hun hadde bat mitzvah. Festen kom da hun fylte tolv, ikke da hun ble født.'],
    explain: 'Bar og bat mitzvah er en overgangsrite. I mange synagoger leser den unge fra Torah for første gang. I ortodokse miljøer feirer jentene ofte på en annen måte enn guttene.',
  },
  meny: [
    ['lina', 'Hei! Vi i festkomiteen skal bestemme maten til juleavslutningen. Det skal passe for alle i klassen.'],
    ['kaja', 'Eg et ikkje kjøt i det heile. Lina et halal, og Noa et kosher – i alle fall nesten.'],
    ['noa', 'Hos oss spiser vi ikke svinekjøtt, og vi blander ikke kjøtt og melk i samme rett. Bestemor er strengere enn meg. Hun spiser bare kjøtt som er kosher slaktet.'],
    ['lina', 'Halal ligner litt: Jeg spiser ikke svin, og kjøttet skal være slaktet på en bestemt måte. Men kjøtt og ost sammen er helt greit for meg.'],
  ],
  q_meny: {
    by: 'lina', q: 'Hvilke retter passer for Noa, Lina og Kaja? Velg alle som passer.',
    options: ['Falafel med hummus og salat', 'Pizza med skinke', 'Grønnsaksuppe med brød', 'Grillpølser av svinekjøtt', 'Fruktsalat', 'Cheeseburger med biff og ost'],
    correct: [0, 2, 4],
    why: [null,
      'Skinke er svinekjøtt. Verken Noa eller Lina spiser svin, og Kaja spiser ikke kjøtt i det hele tatt.',
      null,
      'Pølsene er laget av svinekjøtt. Det spiser verken Noa eller Lina, og Kaja er vegetarianer.',
      null,
      'Kaja spiser ikke kjøtt. Og for Noa blandes ikke kjøtt og melk i samme rett, så biff og ost sammen passer ikke.'],
    explain: 'Falafel, grønnsaksuppe og fruktsalat har verken kjøtt eller svin, og blander ikke kjøtt og melk. Da passer de for vegetarianere og for de fleste som spiser kosher eller halal. Spør likevel – folk følger reglene ulikt.',
  },
  menyEnd: [
    ['kaja', 'Falafel! Eg sa det jo.'],
    ['noa', 'Takk for at dere spurte, i stedet for å bare bestille noe og håpe. Det er faktisk ikke så vanlig.'],
  ],
  clip: ['noa', 'Bat mitzvah betyr at jeg selv har ansvar for å holde budene.', 'Noa om bat mitzvah'],
  choiceText: 'Laget årshjulet med jødiske høytider sammen med Noa og en meny til juleavslutningen som passer for alle.',
  obj: {
    step_noa: 'Gå til kafeen. Noa trenger hjelp med plakaten.',
    step_meny: 'Snakk med Lina om maten til juleavslutningen.',
  },
};
