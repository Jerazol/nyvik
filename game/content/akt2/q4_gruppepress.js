// Oppdrag 4: Eplene til Edvard (gruppepress og sanksjoner)
export default {
  title: 'Eplene til Edvard',
  needVenn: ['sindre', 'Kom du som venn, eller som noe annet? Bytt til venn-rollen, så snakker vi.'],
  dare: [
    ['sindre', 'Endelig! Hør her: Edvard har de beste eplene i hele bygda. Vi tar et par hver – bare for moro skyld.'],
    ['maja', 'Sindre, eg veit ikkje heilt …'],
  ],
  pressure: [
    ['sindre', 'Kom igjen, alle gjør det. Det er bare noen epler.'],
    ['sindre', 'Er du feig, eller? Vi trodde du var en av oss.'],
    ['sindre', 'Siste sjanse. Blir du ikke med, kan du bare glemme gjengen.'],
  ],
  answers: [
    { du: 'Greit, jeg blir med.', kind: 'ja' },
    { du: 'Nei. Edvard lever av de eplene. Det er å stjele.', kind: 'nei' },
    { du: 'Skal vi ikke heller ta båten ut og fiske?', kind: 'annet' },
    { du: 'Jeg må hjem nå.', kind: 'ga' },
  ],
  replies: {
    nei: ['sindre', 'Stjele? Det er jo bare noen epler. Du er så kjedelig.'],
    annet: ['sindre', 'Fiske kan vi gjøre etterpå. Ikke vær kjedelig nå.'],
    ga: ['sindre', 'Hjem? Nå? Du er jo nettopp kommet. Så kjedelig.'],
  },
  majaSupport: [
    ['maja', 'Eg er einig med deg. Vi treng ikkje stele for å ha det kjekt.'],
    ['sindre', '… Greit, greit. Vi tar båten ut i stedet.'],
  ],
  stealObjective: 'Ta et eple fra boden til Edvard – eller ombestem deg',
  standPrompt: 'Eplene ligger rett foran deg. Edvard ser den andre veien.',
  standOptions: ['Ta et eple', 'Ombestem meg og gå tilbake'],
  caught: [
    ['edvard', 'Hei! Tyv! HALVOR!'],
    ['halvor', 'Eg såg det. Lova i steinen er klar: Den som stel, skal betale bot. Det blir tre skilling.'],
    ['sindre', 'Haha, du gjorde det faktisk! Du er en av oss nå.'],
  ],
  backedOut: [
    ['sindre', 'Feiging!'],
    ['maja', 'Ikkje høyr på han. Det var modig gjort å snu.'],
  ],
  edvardGift: ['edvard', 'Jeg hørte hva som skjedde nede på brygga. Her – et eple, helt gratis. Ærlighet skal lønne seg.'],
  sanctions: {
    kjedelig:  { text: 'Sindre kalte deg kjedelig', formal: false, positive: false },
    maja:      { text: 'Maja støttet deg', formal: false, positive: true },
    gave:      { text: 'Edvard ga deg et eple fordi du var ærlig', formal: false, positive: true },
    bot:       { text: 'Halvor ga deg bot for tyveri', formal: true, positive: false },
    gjengen:   { text: 'Gjengen klappet deg på skulderen', formal: false, positive: true },
    feiging:   { text: 'Sindre kalte deg feiging', formal: false, positive: false },
  },
  halvorIntro: [
    ['halvor', 'Eg har høyrt kva som skjedde ved brygga. Både gode og dårlege handlingar får følgjer – det kallar vi sanksjonar.'],
    ['halvor', 'Ein sanksjon kan vere ei straff eller ei løn. Og han kan vere formell, frå lova, eller uformell, frå folk rundt deg.'],
  ],
  sort_sanksjon: {
    by: 'halvor', prompt: 'Sorter sanksjonane. Dei med 📝 har du opplevd sjølv i Nyvik!',
    categories: ['Formell positiv', 'Formell negativ', 'Uformell positiv', 'Uformell negativ'],
    items: [['Bygda gjev deg ein pris for innsatsen i onna', 0, 'Ein pris er ei løn som bygda gjev deg på ein offisiell måte.'], ['Bot frå vakta for tjuveri', 1, 'Ei bot er ei straff som vakta gjev etter reglane i bygda.'], ['Fengsel for eit alvorleg brotsverk', 1, 'Fengsel er ei straff som blir gjeven etter lova.'], ['Nokon smiler og seier «bra jobba»', 2, 'Eit smil og ros er ei løn frå folk rundt deg, ikkje frå lova.'], ['Nokon himlar med auga', 3, 'Å himle med auga er ein liten straff frå folk rundt deg, ikkje frå lova.']],
    explain: 'Formelle sanksjonar kjem frå lover og styresmakter. Uformelle sanksjonar kjem frå folk rundt oss – og dei er ofte like sterke.',
  },
  q_press: {
    by: 'halvor', q: 'Kva er gruppepress?',
    options: ['Når ei gruppe får deg til å gjere noko du kanskje ikkje ville gjort åleine', 'Når ein lærar gjev deg lekser', 'Når du bestemmer deg heilt åleine', 'Når ei gruppe er veldig stor'],
    correct: 0, explain: 'Gruppepress kan vere negativt, men òg positivt. Når éin seier nei, tør ofte fleire å gjere det same.',
    why: [null,
      'Lekser er noko læraren bestemmer. Gruppepress kjem frå jamaldringar eller ein gjeng du er med i.',
      'Når du bestemmer heilt åleine, er det ingen som pressar deg. Gruppepress handlar om korleis andre påverkar valet ditt.',
      'Det handlar ikkje om kor stor gruppa er. Tenk på korleis Sindre og gjengen prøvde å få deg med.'],
  },
  outro: ['halvor', 'Det krev mot å seie nei når alle andre seier ja. Hugs det.'],
  choices: {
    nei: 'Du sa nei da Sindre ville stjele epler – tre ganger.',
    stjal: 'Du ga etter for gruppepresset og stjal et eple.',
    snudde: 'Du ble med for å stjele epler, men snudde i siste liten.',
  },
  obj: {
    start: 'Snakk med Sindre på brygga',
    startRole: 'Gå til brygga som venn (bytt rolle med tast 1–4)',
    gift: 'Gå forbi boden til Edvard',
    halvor: 'Snakk med Halvor ved vaktstua',
  },
};
