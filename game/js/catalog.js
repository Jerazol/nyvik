// The catalogue behind start.html: subjects → grades → terms → acts.
// Playable acts live in each subject's act registry (for samfunnsfag: js/acts.js) and are
// placed here by their own subject / grade / term fields. This file only describes the
// shape of the school year and what is known about each part of it, so the start page
// can say honestly what is ready, what is being made and what nobody has planned yet.
//
// To add …
//   … an act:     add it to the subject's registry with subject, grade and term. Done.
//   … a subject:  add an entry to SUBJECTS (status 'kommer' shows it greyed out) and, when
//                 it has acts, a `registry` that lazy-loads its act list.
//   … a period:   set the term's status and, if useful, a note.
//
// Statuses:  'klar'     – playable acts exist
//            'arbeid'   – being made; a work plan exists (shown as «under arbeid»)
//            'ukjent'   – no work plan yet; shown as an empty slot, nothing invented
//            'kommer'   – (subjects only) planned for later, not selectable

export const GRADES = [8, 9, 10];

export const TERMS = [
  { id: 'haust', name: 'Høst', weeks: 'uke 34–1' },
  { id: 'var',   name: 'Vår',  weeks: 'uke 2–25' },
];

export const SUBJECTS = [
  {
    id: 'saf', name: 'Samfunnsfag', icon: '🏘️', status: 'klar',
    curriculum: 'SAF01-05',            // LK20, læreplan i samfunnsfag
    world: 'Nyvik',
    play: 'game.html',                 // the page that runs this subject's acts
    registry: () => import('./acts.js'),
    grades: {
      8: {
        title: 'Nyvik – et samfunn blir til',
        blurb: 'Følg Nyvik fra en liten leir ved fjorden til et moderne lokalsamfunn – og lær hvordan et samfunn fungerer underveis.',
        terms: {
          haust: { status: 'klar' },
          var:   { status: 'ukjent' },
        },
      },
      9: {
        terms: {
          haust: { status: 'ukjent' },
          var:   { status: 'ukjent' },
        },
      },
      10: {
        blurb: 'Nyvik-verdenen utvides til 10. trinn.',
        terms: {
          haust: { status: 'klar' },
          var:   { status: 'ukjent' },
        },
      },
    },
  },
  {
    id: 'nat', name: 'Naturfag', icon: '🌿', status: 'klar',
    curriculum: 'NAT01-05',            // LK20, læreplan i naturfag
    world: 'Nyvik',
    play: 'game.html',
    registry: () => import('./acts/nat.js'),
    grades: {
      8: {
        title: 'Nyvik – forskarlaget',
        blurb: 'Klassen er Nyviks forskarlag. Kommunen vil fylle igjen Myrtjernet – men hva lever der egentlig?',
        terms: {
          haust: { status: 'arbeid', note: 'Akt 1 (Myrtjernet) og Akt 2 (Forskarlaget) er ferdige som utkast og må faktasjekkes.' },
          var:   { status: 'ukjent' },
        },
      },
      9:  { terms: { haust: { status: 'ukjent' }, var: { status: 'ukjent' } } },
      10: {
        title: 'Nyvik – utstillinga',
        blurb: 'Klassen lager ei utstilling på biblioteket: kvar kjem Nyvik frå, kvifor liknar vi kvarandre, og korleis heng alt levande saman?',
        terms: {
          haust: { status: 'arbeid', note: 'Akt 1 (Jorda), Akt 2 (Arven) og Akt 3 (Slektstreet) er ferdige som utkast og må faktasjekkes.' },
          var:   { status: 'ukjent' },
        },
      },
    },
  },
  // Placeholders: shown greyed out as «kommer». Delete a line to hide that subject.
  {
    id: 'krle', name: 'KRLE', icon: '🕊️', status: 'klar',
    curriculum: 'RLE01-04',
    world: 'Nyvik',
    play: 'game.html',
    registry: () => import('./acts/krle.js'),
    grades: {
      8:  { title: 'Nyvik – Undringspodden', blurb: 'Klassen lager en podkast: Nyvik tenker, tror og tviler. Hva betyr det for deg?', terms: { haust: { status: 'arbeid', note: 'Akt I–IV er ferdige som utkast og må faktasjekkes. Akt IV (Minnet) er låst til læreren åpner den.' }, var: { status: 'ukjent' } } },
      9:  { terms: { haust: { status: 'ukjent' }, var: { status: 'ukjent' } } },
      10: { title: 'Nyvik – Undringspodden', blurb: 'Undringspodden fortsetter to år etter: urfolk, hinduisme og lysfester i Nyvik.', terms: { haust: { status: 'arbeid', note: 'Akt 1–3 er ferdige som utkast og må faktasjekkes. Akt 1 venter på samisk gjennomgang.' }, var: { status: 'ukjent' } } },
    },
  },
  {
    id: 'nor', name: 'Norsk', icon: '📜', status: 'klar',
    curriculum: 'NOR01-08',
    world: 'Nyvik',
    play: 'game.html',
    registry: () => import('./acts/nor.js'),
    grades: {
      8:  { title: 'Nyvik forteller', blurb: 'Biblioteket åpner igjen, og klassen skriver Nyvik-boka. I arkivet ligger et uferdig manus fra 1920.', terms: { haust: { status: 'arbeid', note: 'Akt 1–4 er ferdige som utkast og må faktasjekkes. Tekstene er skrevet for spillet og bør leses av læreren før bruk.' }, var: { status: 'ukjent' } } },
      9:  { terms: { haust: { status: 'ukjent' }, var: { status: 'ukjent' } } },
      10: { title: 'Nyvik – Skuleavisa', blurb: 'Klassen lager skoleavisa, Nyvik krangler om målform, og tentamen nærmer seg.', terms: { haust: { status: 'arbeid', note: 'Akt 1–4 er ferdige som utkast og må faktasjekkes. Tekstene er skrevet for spillet og bør leses av læreren før bruk.' }, var: { status: 'ukjent' } } },
    },
  },
];

export const subjectById = id => SUBJECTS.find(s => s.id === id);

// The acts of one subject, grade and term, in play order.
export async function actsFor(subject, grade, term) {
  if (!subject.registry) return [];
  const { ACTS, ACT_ORDER } = await subject.registry();
  return ACT_ORDER.map(id => ACTS[id]).filter(a => a.subject === subject.id && a.grade === grade && a.term === term);
}

// Overall status of a grade: the best status among its terms (klar > arbeid > ukjent).
export function gradeStatus(subject, grade) {
  const terms = Object.values(subject.grades?.[grade]?.terms ?? {}).map(t => t.status);
  return ['klar', 'arbeid'].find(s => terms.includes(s)) ?? 'ukjent';
}
