// Oppdrag 4 – Trommene. Vandreutstillingen «Sápmi i dag» i kulturhuset: en tromme bak glass (bare beskrevet,
// aldri tatt på), en tidslinje over kristningen av Sápmi, og museumsverten Inga. Etterpå, på kjøkkenet hjemme
// hos Biret: hva bedehuset betydde for henne, og hva det betyr for Ánde nå.
// UTKAST: historiske opplysninger må faktasjekkes (k10-1-05 til k10-1-08). Birets og Åndes fortellinger er
// oppdiktet og skal gjennomgås av en samisk fagperson.
export default {
  call: [
    ['forteller', 'Kulturhuset i Nyvik har fått besøk av en vandreutstilling fra samiske museer: «Sápmi i dag». Ánde har lovet å vise deg rundt.'],
  ],
  enterFade: 'Du går inn i utstillingen. Lyset er dempet, og midt i rommet står en glassmonter.',
  inga: [
    ['inga', 'Velkommen! Jeg heter Inga, og jeg er sørsamisk. Utstillingen er laget sammen med flere samiske museer.'],
    ['ande', 'Inga, kan du fortelle om trommen?'],
    ['inga', 'Gjerne. Men først: Gå bort og se på den. Den skal ikke tas ut av monteren, og den skal ikke røres.'],
  ],
  tromme: [
    ['forteller', 'I monteren ligger en samisk tromme, en ⟨goavddis⟩: en oval treramme med skinn spent over. Skiltet ved siden av forteller at mønsteret på skinnet ikke vises på bilder i denne utstillingen.'],
    ['inga', 'Trommen var et redskap for ⟨noaidien⟩ og for familier. Den ble brukt for å få vite ting og for å finne veien – i livet og i landskapet. Mye av det vi vet, kommer fra kilder skrevet av dem som tok trommene.'],
    ['inga', 'Derfor viser vi den med respekt, og vi forteller ikke mer enn vi vet.'],
  ],
  tidslinje: {
    by: 'inga',
    prompt: 'Tidslinjen på veggen er blandet sammen. Legg hendelsene i riktig rekkefølge, eldst først.',
    from: 1500, to: 2050, step: 100,
    cards: [
      { year: 1550, when: 'Før 1600', short: 'egen religion', text: 'Samisk religion lever i familiene: hellige steder, noaider og trommer.' },
      { year: 1640, when: '1600-tallet', short: 'kristning', text: 'Kongen og kirka vil kristne samene. Prester reiser rundt i Sápmi.' },
      { year: 1716, when: '1716', short: 'misjonen', text: 'Thomas von Westen leder misjonen. Mange trommer blir tatt og brent, og noaider blir forfulgt.' },
      { year: 1723, when: '1723', short: 'trommen tatt', text: 'En sørsamisk tromme blir tatt fra eierne i Namdalen og sendt til København.' },
      { year: 1844, when: 'Rundt 1845', short: 'læstadianismen', text: 'Presten Lars Levi Læstadius starter en vekkelse som sprer seg i Sápmi.' },
      { year: 2023, when: '2023', short: 'trommen hjem', text: 'Trommen fra 1723 kommer hjem til et samisk museum.' },
    ],
    wrong: 'Ikke helt. Hva må ha skjedd først?',
    done: 'Tidslinjen er i orden. Det gikk 300 år fra trommen ble tatt til den kom hjem.',
  },
  q_trommer: {
    by: 'inga', q: 'Hvorfor tok misjonærene trommene?',
    options: [
      'De så på samisk religion som hedenskap som måtte bort, og trommen var et viktig redskap i den',
      'De ville samle på kunst til museer',
      'Kongen ville gi dem bort som gaver',
      'Trommene var laget av verdifulle materialer',
    ],
    correct: 0,
    explain: 'Kirka og staten ville gjøre samene kristne. Trommene ble tatt, brent eller sendt bort, og mange noaider ble straffet. I dag er noen trommer levert tilbake.',
    why: [null,
      'Mange trommer ble brent, ikke tatt vare på. Målet var å få slutt på samisk religion, ikke å bygge opp samlinger.',
      'Noen trommer havnet i kongens samlinger, men de ble ikke tatt for å bli gaver. De ble tatt for å få slutt på det de ble brukt til.',
      'Trommene var laget av tre og skinn. Det var hva de ble brukt til, ikke materialene, som gjorde at misjonærene ville ha dem bort.'],
  },
  museumOut: [
    ['ande', 'Kom, bestemor har kokt kaffe. Hun bor rett bortenfor. Jeg vil at du skal høre hennes side også.'],
  ],
  kitchenFade: 'Hos Biret lukter det kaffe og nystekt brød. Hun sitter ved kjøkkenbordet med et svart hefte foran seg.',
  biret: [
    ['biret', 'Kom inn, kom inn. Ánde sier dere har sett trommen. Ja. Det er en sår historie.'],
    ['biret', 'Jeg er vokst opp læstadianer. Læstadius var prest, og han snakket til folk på et språk de forsto. For mange ble bedehuset et sted å høre til.'],
    ['biret', 'Bedehuset ga oss fellesskap. Det fikk mange til å slutte å drikke. Salmene synger jeg ennå – noen på samisk.'],
    ['biret', 'Men jeg vet at noen i familien synes kristendommen tok noe fra oss. Vi er ikke enige om det. Det er lov.'],
    ['ande', 'For meg er det litt av begge. Jeg går ikke på bedehuset. Men jeg liker å høre bestemor synge, og jeg er stolt av det vi har tatt tilbake: språket, trommene på museene.'],
    ['ande', 'Bestemor har fortalt om internatskolen også. Det er en annen historie – den hørte vi i samfunnsfag.'],
  ],
  q_laest: {
    by: 'biret', q: 'Hva er læstadianismen?',
    options: [
      'En kristen vekkelsesbevegelse som startet med presten Lars Levi Læstadius på 1800-tallet og fikk mange tilhengere i Sápmi',
      'Den gamle samiske religionen fra før kristendommen',
      'En lov som forbød samisk språk',
      'Et museum for samisk kultur',
    ],
    correct: 0,
    explain: 'Læstadianismen er en kristen bevegelse innenfor kirka i Norden. Den har vært viktig for mange samer og finnes fortsatt i dag – med ulike retninger.',
    why: [null,
      'Læstadianismen kom mye senere og er kristen. Den samiske religionen fra før kristendommen hadde blant annet noaider og trommer.',
      'Læstadianismen er ikke en lov, men en religiøs bevegelse. Biret forteller om bedehuset, salmer og fellesskap.',
      'Det var et museum dere besøkte før dere gikk til Biret. Læstadianismen handler om tro og fellesskap.'],
  },
  outro: [
    ['biret', 'Skal dere lage podkast om dette? Da må dere huske å spørre hvem som har skrevet det dere leser.'],
  ],
  clip: ['biret', 'Vi er ikke enige om det. Det er lov.', 'Biret om bedehuset'],
  choiceText: 'Du så en samisk tromme bak glass, satte kristningen av Sápmi på en tidslinje, og hørte Biret og Ánde fortelle hva læstadianismen betyr for dem.',
  obj: {
    step_museum: 'Gå til vandreutstillingen «Sápmi i dag» i kulturhuset.',
    step_inga: 'Snakk med museumsverten Inga.',
    step_tromme: 'Se på trommen i glassmonteren.',
    step_vegg: 'Legg tidslinjen på veggen i rekkefølge.',
    step_biret: 'Gå hjem til Biret, Åndes bestemor.',
    step_kjokken: 'Sett deg ved kjøkkenbordet hos Biret.',
    step_ute_museum: 'Gå inn i utstillingen igjen.',
  },
};
