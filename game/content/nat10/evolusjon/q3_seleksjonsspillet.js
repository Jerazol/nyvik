// Oppdrag 3: Seleksjonsspillet – naturlig utvalg som programmering (uke 48, kompetansemål 7).
// Storfjellet tidlig på vinteren: fjellharene er allerede hvite, men snøen har bare kommet på toppene.
// Elevene programmerer en enkel simulering (ui/nat/kode.js) og endrer én ting om gangen.
// Replikker er [hvem, tekst]. Vilde skriv nynorsk; du, Even og fortelleren skriver bokmål.
// Forskningen om harer med feil farge står på faktalista (docs/fakta/nat10_evolusjon.json, åpen).
export default {
  title: 'Seleksjonsspelet',
  travel: 'Bussen svinger seg opp lia mot Storfjellet …',
  arrive: [
    ['forteller', 'Storfjellet i slutten av november. Snøen har lagt seg på toppene og i søkkene, men lyngen på vidda er fortsatt brun.'],
    ['forteller', 'Vilde Myren står ved viltkameraet sitt og vinker. Even har allerede gått bort til henne.'],
  ],
  vilde1: [
    ['vilde', 'Velkomne! Sjå der borte, i lyngen. Ser de haren?'],
    ['even', 'Den er jo kritthvit. Den lyser!'],
    ['vilde', 'Fjellharen skiftar til kvit vinterpels om hausten. Det er lengda på dagen som styrer når det skjer, ikkje snøen.'],
    ['even', 'Så den har kledd seg for snø som ikke er kommet ennå.'],
    ['vilde', 'Nettopp. Og ein kvit hare på brun lyng er lett å sjå – for ein rev eller ei kongeørn.'],
    ['vilde', 'Viltkameraet mitt har teke bilete her i mange haustar. Fleire av dei siste haustane har snøen kome seinare enn før.'],
    ['vilde', 'Kva skjer med harane om det held fram i mange generasjonar? Vi kan ikkje vente i hundre år. Men vi kan lage ein modell.'],
    ['vilde', 'Eg har eit lite program på nettbrettet. Det er berre åtte liner. Prøv sjølv!'],
  ],
  kode: {
    by: 'vilde',
    prompt: 'Programmet er nesten ferdig. Vel kva som skjer i hvis-blokka, og trykk ▶. Endre berre éin ting om gongen!',
    result: 'Etter {g} generasjonar blir harane kvite {d} dagar før snøen kjem.',
    again: 'Bra! Prøv no å endre berre mutasjonsraten – set han høgare – og køyr på nytt.',
    wrongRule: 'Tenk deg om: kva skjer med ein kvit hare på brun lyng når reven er ute?',
    tooMany: 'Du endra fleire ting på ein gong. Då veit du ikkje kva som verka. Set alt tilbake utanom éin ting.',
    small: 'Skilnaden vart liten. Set mutasjonsraten tilbake, gi rovdyret skarpare syn og køyr. Auk så mutasjonsraten åleine.',
    done: 'Sjå på grafen: med høgare mutasjonsrate kom harane berre {b} dagar for tidleg, ikkje {a}. Meir variasjon gir utvalet meir å velje mellom.',
  },
  q_mutasjon: {
    by: 'vilde', q: 'Kva skjedde då du auka mutasjonsraten?',
    options: [
      'Harane heldt betre følgje med snøen, fordi fleire ungar fekk nye variantar som utvalet kunne velje mellom',
      'Harane muterte fordi dei trong det',
      'Det vart færre harar med riktig farge',
      'Ingenting skjedde',
    ],
    correct: 0,
    explain: 'Mutasjonar er tilfeldige – dei skjer ikkje fordi haren treng dei. Men når det finst fleire variantar, overlever dei som passar best, og fører gena sine vidare.',
    why: [null,
      'Mutasjonar er tilfeldige. Dei kjem ikkje fordi haren treng dei, sjølv om nokre av dei kan vere nyttige.',
      'Det motsette skjedde: Med fleire nye variantar fekk utvalet fleire harar som passa til snøen.',
      'Sjå på grafen igjen: Harane vart kvite nærare tidspunktet då snøen kom.'],
  },
  skriv: {
    by: 'vilde',
    prompt: 'Nemn éin ting modellen vår ikkje tek med – og kvifor det kan ha noko å seie. (1–2 setningar)',
    min: 25, key: 'modell', need: 1,
    concepts: [
      { label: 'snøen som varierer frå år til år', stems: ['snø', 'vær', 'ver', 'klima', 'temperatur', 'år til år'] },
      { label: 'andre rovdyr eller fleire rovdyr', stems: ['rovdyr', 'rev', 'ørn', 'hauk', 'gaupe'] },
      { label: 'mat og sjukdom', stems: ['mat', 'beite', 'sjukdom', 'sykdom', 'parasitt'] },
      { label: 'at harane kan gøyme seg', stems: ['gjem', 'gøym', 'skjul', 'atferd', 'åtferd'] },
      { label: 'mange gen og storleiken på bestanden', stems: ['gen', 'arv', 'bestand', 'antall', 'talet', 'unger', 'ungar', 'parring'] },
    ],
    hint: 'Godt tenkt! Kan du knyte det til noko i naturen – til dømes {missing}?',
    praise: 'Bra – nettopp slike ting gjer at ein modell aldri blir heile sanninga. Teksten er lagra.',
    thanks: 'Takk! Teksten er lagra, og vi ser på han saman seinare.',
  },
  research: [
    ['vilde', 'Modellen vår tek ikkje med at snøen varierer frå år til år, at harar kan gøyme seg, at det er mange gen med i spelet, eller at rovdyra òg endrar seg. Alle modellar forenklar.'],
    ['vilde', 'Men forskarar har målt det i røynda. I USA følgde dei snøskoharar med radiohalsband i fleire år. Harane som var kvite på brun bakke, vart oftare tekne av rovdyr.'],
    ['vilde', 'Og nokre stader i verda finst det harar som held seg brune heile vinteren. Der har arten meir variasjon å byggje på – akkurat som når du auka mutasjonsraten.'],
    ['even', 'Så modellen var feil, men likevel nyttig?'],
    ['vilde', 'Forenkla, ikkje feil. Ein god modell viser éin ting tydeleg. Og han seier sjølv at han er ein modell.'],
  ],
  travelHome: 'Det mørkner tidlig. Bussen kjører ned igjen til Nyvik …',
  choiceText: 'På Storfjellet programmerte du en simulering av fjellharer: {runs}. Du så at mer mutasjon ga mer variasjon, slik at harene holdt bedre følge med snøen.',
  obj: {
    step_vilde: 'Gå til Vilde ved viltkameraet.',
  },
};
