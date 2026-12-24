// Oppdrag 5: Hobbykvelden (uke 38–39). Planlegg en tale på to minutter om hobbyen din i Scena: publikum,
// en åpning som fanger, tre punkter, en avslutning og to virkemidler. Huskekortet tar du med til den
// ekte talen i klassen. Til slutt: kassa i arkivet og manuset «Lykta».
// Ragna, Kaja og Tiril skriver nynorsk; du, Even, Petter, Sander og fortelleren skriver bokmål.
export default {
  title: 'Hobbykvelden',
  goIn: [['forteller', 'Gå inn i biblioteket igjen. Ragna venter ved skranken.']],
  ragna: [
    ['ragna', 'På fredag har vi open kveld på biblioteket – sjølv om det luktar måling. Alle i skriveklubben skal fortelje kort om hobbyen sin.'],
    ['ragna', 'Tenk på kven som sit i salen. Ein tale for besteforeldre er ikkje den same som ein tale for klassen.'],
    ['ragna', 'Gå bort til scena, så kan du prøve deg. Dei andre er publikum.'],
  ],
  ragnaWaiting: ['ragna', 'Scena er der borte. Publikum ventar!'],
  scene: [
    ['even', 'Vi er publikummet ditt. Og vi er strenge.'],
    ['kaja', 'Han tuller. Vi er snille. Men vi sovnar om det blir kjedeleg.'],
  ],
  scena: {
    prompt: 'Planlegg talen din om hobbyen din. Den skal vare i omtrent to minutter.',
    topicLabel: 'Hvilken hobby vil du snakke om?', topics: ['Fotball', 'Gaming', 'Tegning', 'Ridning', 'Musikk', 'Fiske'], other: true,
    audiences: [{ id: 'klasse', label: 'Andre 8.-klassinger' }, { id: 'besteforeldre', label: 'Besteforeldre og andre voksne' }],
    fit: {
      klasse: { prompt: 'Publikum er andre 8.-klassinger. Hva passer best?', options: ['Snakk naturlig, men forklar ord som ikke alle kjenner', 'Bruk så mange faguttrykk som mulig, så du virker flink', 'Les opp en lang tekst fra et ark uten å se opp', 'Snakk fort, så du blir fort ferdig'], right: 0,
        wrong: 'Tenk på publikum: Hva får dem til å forstå og følge med?', done: 'Ja! Jevnaldrende liker et naturlig språk – men ikke alle kan alt om hobbyen din.', short: 'Naturlig språk, men forklar vanskelige ord' },
      besteforeldre: { prompt: 'Publikum er besteforeldre og andre voksne. Hva passer best?', options: ['Forklar ord og uttrykk fra spill og sosiale medier', 'Gå ut fra at alle kjenner hobbyen din', 'Snakk lavt, så du ikke forstyrrer', 'Bruk mest engelske uttrykk'], right: 0,
        wrong: 'Tenk på publikum: Hva kjenner de til fra før?', done: 'Ja! Voksne kan mye, men ikke nødvendigvis om hobbyen din. Forklar ordene.', short: 'Forklar ord og uttrykk' },
    },
    openings: { prompt: 'Hvilken åpning fanger oppmerksomheten?', options: ['Et spørsmål til publikum: «Hvor mange av dere har prøvd …?»', 'Vis fram en ting fra hobbyen før du sier noe', 'En kort historie: «Første gang jeg prøvde, gikk alt galt …»', '«Hei, jeg heter … og jeg skal snakke om hobbyen min.»'],
      accept: [0, 1, 2], wrongs: { 3: 'Det er greit å si hvem du er, men det fanger ikke oppmerksomheten. Start med noe som gjør publikum nysgjerrige.' }, done: 'God åpning! Nå er publikum nysgjerrige.' },
    points: { prompt: 'Velg tre punkter, i den rekkefølgen du vil si dem.', options: ['Hva hobbyen går ut på', 'Hvordan jeg begynte', 'Det beste med hobbyen', 'Noe som er vanskelig', 'Et råd til den som vil prøve', 'Noe morsomt som har skjedd'], n: 3 },
    endings: { prompt: 'Hvordan vil du avslutte?', options: ['Si det viktigste én gang til, og takk for at de hørte på', 'Utfordre publikum: «Prøv selv – kanskje på lørdag?»', 'Knytt slutten til åpningen, for eksempel ved å svare på spørsmålet du stilte', '«Det var alt.»'],
      accept: [0, 1, 2], wrongs: { 3: 'Da bare stopper talen. En god avslutning gjør at publikum husker budskapet.' }, done: 'Fin avslutning!' },
    devices: { prompt: 'Velg to virkemidler du vil bruke.', options: ['En ting fra hobbyen', 'Et bilde på skjermen', 'Et spørsmål til publikum', 'En pause før det viktigste', 'En kort demonstrasjon'], n: 2 },
    minutes: 2, cardTitle: 'Huskekort',
  },
  afterTalk: [
    ['tiril', 'Eg ville høyrt på heile talen. Det er meir enn eg kan seie om dei fleste talane eg har høyrt.'],
    ['ragna', 'Ta med huskekortet når du held talen i klassen. Øv på opninga til du kan ho utan lapp.'],
    ['ragna', 'Og no: Kan du hjelpe meg med noko? Eg skal setje ei kasse med gamle papir frå loftet inn i arkivet.'],
  ],
  ragnaArkiv: ['ragna', 'Arkivdøra er i hjørnet bak plasten. Eg kjem etter.'],
  arkivFade: 'Du bærer kassa inn i det trange arkivet …',
  arkiv: [
    ['forteller', 'Bak døra står hyller med gamle esker. Øverst ligger en eske med falmet skrift på lokket: «Lykta».'],
    ['forteller', 'Inni ligger håndskrevne ark, gule i kantene. Ingen navn. Det første arket begynner slik:'],
  ],
  lykta: { prompt: 'Det første arket i esken. Legg merke til skrivemåten – den er over hundre år gammel.' },
  reveal: [
    ['ragna', 'Dette har eg aldri sett før. Ingen namn, og fleire sider manglar …'],
    ['ragna', 'Sjå: «Sne», «Aar», «hvad». Slik skreiv folk for hundre år sidan.'],
    ['ragna', 'Kanskje skriveklubben kan finne ut kven som skreiv det – og skrive slutten?'],
  ],
  endFade: 'Ragna låser esken inn i skapet sitt, og dere går ut i kveldslufta …',
  mappa: { speaker: 'forteller', text: 'Alt du har skrevet i denne akten, ligger i Skrivemappa. Vil du lagre den som en fil du kan levere til læreren?', options: ['Ja, last ned Skrivemappa', 'Ikke nå'] },
  choiceText: 'Du planla en tale om hobbyen din for et bestemt publikum, med en åpning som fanger, tre punkter, en avslutning og to virkemidler – og fikk et huskekort til talen i klassen.',
  lyktaText: 'I arkivet fant du det uferdige manuset «Lykta» fra rundt 1920 – uten navn, og med sider som mangler.',
  obj: { step_inn: 'Gå inn i biblioteket igjen.', step_ragna: 'Snakk med Ragna ved skranken.', step_scene: 'Planlegg talen din ved scenen.', step_arkiv: 'Bær kassa til arkivdøra.' },
};
