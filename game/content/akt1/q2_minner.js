// Oppdrag 2: Minnebitene (hva bygger identiteten vår?)
// Hver minnebit er et minne fra livet ditt i vår tid – og en byggestein i identiteten din.
export default {
  title: 'Minnebitene',
  // Minnebitene: id → kategori, bilde og tekst (rekkefølgen her er rekkefølgen i lista)
  shards: [
    { id: 'familie',    label: 'Familie',               img: 'img/m_familie.svg',    text: 'Du husker en som synger en gammel sang for deg om kvelden, og en som lærer deg å sykle. Familien er de første som former oss – med språk, vaner, verdier og tradisjoner.' },
    { id: 'venner',     label: 'Venner',                img: 'img/m_venner.svg',     text: 'Du husker bestevennen din og alle de interne vitsene dere har. Venner påvirker hva vi liker, hvordan vi snakker og hva vi tør å gjøre.' },
    { id: 'sprak',      label: 'Språk og dialekt',      img: 'img/m_sprak.svg',      text: 'Du husker dialekten din, og at bestemor snakker et annet språk enn deg. Språket vårt viser hvor vi kommer fra og hvem vi hører sammen med.' },
    { id: 'kultur',     label: 'Kultur og tradisjoner', img: 'img/m_kultur.svg',     text: 'Du husker høytidene dere feiret – maten, klærne og musikken. Tradisjoner gir oss tilhørighet og en følelse av å være en del av noe større.' },
    { id: 'interesser', label: 'Interesser og hobbyer', img: 'img/m_interesser.svg', text: 'Du husker følelsen av å score mål på trening, og gitaren på rommet ditt. Det vi liker å holde på med, sier mye om hvem vi er – og hvem vi blir kjent med.' },
    { id: 'livssyn',    label: 'Religion og livssyn',   img: 'img/m_livssyn.svg',    text: 'Du husker lange samtaler om hva som er rett og galt, og om hva livet handler om. Det vi tror på, og verdiene våre, påvirker valgene vi tar.' },
    { id: 'hjemsted',   label: 'Hjemsted',              img: 'img/m_hjemsted.svg',   text: 'Du husker utsikten fra rommet ditt og lukten av havet. Stedet vi vokser opp – by eller bygd, Norge eller et annet land – setter spor i oss.' },
    { id: 'erfaringer', label: 'Erfaringer',            img: 'img/m_erfaringer.svg', text: 'Du husker første dag på ny skole: hvor nervøs du var, og hvor glad du ble da noen spurte om du ville sitte sammen. Både gode og vonde opplevelser former oss.' },
    { id: 'digitalt',   label: 'Digitale fellesskap',   img: 'img/m_digitalt.svg',   text: 'Du husker bildene du har lagt ut, og hvor mye du brydde deg om hva andre skrev. På nett viser vi fram en side av oss selv – og andres reaksjoner kan påvirke selvbildet vårt.' },
  ],
  pickup: 'Du tar opp minnebiten. Den er varm i hånda, og et minne strømmer tilbake:',
  notDone: ['gyda', 'Du har ikke funnet alle minnebitene ennå. Se etter det som lyser!'],
  back: [
    ['gyda', 'Du har funnet alle minnebitene! Ser du hvor mange ting som er med på å bygge identiteten din?'],
    ['gyda', 'Noe er vi født inn i, noe velger vi selv, og mye formes i møte med andre mennesker.'],
  ],
  q_amir: {
    by: 'gyda', q: 'Amir kom til leiren fra et folk langt mot øst. Han snakker morsmålet sitt med mora si og vårt språk med oss, og han er den beste båtbyggeren i leiren. Hva stemmer best?',
    options: ['Amir må velge om han hører til her eller der han kom fra', 'Amir kan ha flere tilhørigheter samtidig – det er helt vanlig', 'Det er bare morsmålet som teller for identiteten hans', 'Båtbyggingen har ingenting med identiteten hans å gjøre'],
    correct: 1, explain: 'De fleste av oss har mange tilhørigheter samtidig: familie, sted, språk, venner og interesser. De utelukker ikke hverandre. Men det kan også være krevende – for eksempel hvis man føler at man må velge, eller at man ikke helt passer inn noen av stedene. Det gjelder også i vår tid.',
    why: ['Mange mennesker hører til flere steder samtidig. Tilhørighet er ikke noe man bare kan ha én av.',
      null,
      'Morsmålet er viktig, men identiteten bygges av mange biter – også arbeid, venner og stedet man bor.',
      'Det vi er gode til og liker å holde på med, er en viktig del av hvem vi er.'],
  },
  q_byggesteiner: {
    by: 'gyda', q: 'Hvilke av disse er eksempler på noe som kan bygge identiteten vår? (Velg alle som passer)',
    options: ['Familien vi vokser opp i', 'Språket og dialekten vi snakker', 'Hvordan været blir i morgen', 'Fellesskap vi er med i, som et lag eller et kor'],
    correct: [0, 1, 3], hint: 'Ett av alternativene har ingenting med hvem du er å gjøre.',
    explain: 'Familie, språk og fellesskap er viktige byggesteiner. Værmeldingen for i morgen sier lite om hvem du er!',
    why: [null, null,
      'Været i morgen er tilfeldig og forandrer seg fra dag til dag. Det sier ingenting om hvem du er.',
      null],
  },
  pickPrompt: 'Velg de TRE byggesteinene som du tror betyr mest for din egen identitet. Her finnes det ingen feil svar!',
  choiceText: 'De tre viktigste byggesteinene i identiteten din:',
  outro: [
    ['gyda', 'Takk for at du delte. Nå begynner du å huske hvem du er.'],
    ['gyda', 'Men ingen er seg selv helt alene … Aslak ved bålet ser bekymret ut. Gå og snakk med ham.'],
  ],
  obj: { shards: 'Finn minnebitene', back: 'Gå tilbake til Gyda ved fjorden' },
};
