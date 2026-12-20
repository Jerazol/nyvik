// Oppdrag 3: Arv eller valg? (monarki, republikk, konstitusjonelt monarki)
export default {
  title: 'Arv eller valg?',
  intro: [
    ['sigrid', 'Eg er gammal. Kven skal leie bygda når eg ikkje orkar meir?'],
    ['sigrid', 'Snakk med Solrun, Edvard og Halvor. Dei har kvar sitt forslag.'],
  ],
  solrun: [['solrun', 'I mange bygder arvar barnebarnet makta etter den gamle leiaren. Det ville i så fall vere meg.'], ['solrun', 'Då veit alle alltid kven som skal ta over. Men eg har ikkje bede om det.']],
  edvard: [['edvard', 'Jeg mener vi bør velge en leder for fire år om gangen.'], ['edvard', 'Gjør lederen en dårlig jobb, velger vi en ny. Ingen er født til å bestemme over andre.']],
  halvor: [['halvor', 'Eller kva med dette: Solrun arvar tittelen og er leiar ved høgtider.'], ['halvor', 'Men det er tinget som bestemmer. Då har vi både tradisjon og folkestyre.']],
  choosePrompt: 'Hva mener du at Nyvik bør gjøre?',
  options: ['Solrun arver makta', 'Vi velger en leder hvert fjerde år', 'Solrun arver tittelen, men tinget har makta'],
  consequences: [
    [['forteller', 'Tenk deg Nyvik om hundre år: Makta har gått i arv fra forelder til barn i fire generasjoner.'],
      ['forteller', 'Noen av lederne var kloke. Én var grusom – og ingen kunne bytte ham ut. Dette kalles monarki. Når kongen har all makt, kalles det enevelde.']],
    [['forteller', 'Tenk deg Nyvik om hundre år: Hvert fjerde år velger folket en leder. Det er ingen konge.'],
      ['forteller', 'Et land uten konge, der lederen velges eller utnevnes, kalles en republikk.']],
    [['forteller', 'Tenk deg Nyvik om hundre år: Solruns etterkommere har fortsatt tittelen, og åpner tinget hvert år.'],
      ['forteller', 'Men det er de folkevalgte som bestemmer. Dette kalles konstitusjonelt monarki – og det er slik Norge styres i dag.']],
  ],
  sigridExplain: [
    ['sigrid', 'Monarki betyr at statsoverhovudet er ein konge eller dronning som arvar tittelen. Ein republikk har ingen konge.'],
    ['sigrid', 'I Noreg i dag har vi ein konge – men det er Stortinget og regjeringa som styrer. Kongen har tittelen, ikkje makta.'],
    ['sigrid', 'Eit land kan vere både monarki og demokrati. Og eit land kan vere ein republikk utan å vere eit demokrati. Sjå sjølv:'],
  ],
  sort_land: {
    by: 'sigrid', prompt: 'Sorter landa. Kva styreform har dei?',
    categories: ['Demokrati og monarki', 'Demokrati og republikk', 'Ikkje demokrati – monarki', 'Ikkje demokrati – republikk'],
    items: [['Noreg', 0], ['Sverige', 0], ['Storbritannia', 0], ['Finland', 1], ['Tyskland', 1], ['USA', 1], ['Saudi-Arabia', 2], ['Eswatini', 2], ['Nord-Korea', 3], ['Eritrea', 3]],
    hint: 'Hugs: Har landet ein konge? Og har folket frie val?',
    explain: 'Saudi-Arabia og Eswatini blir styrte av kongar med nesten all makt. Nord-Korea og Eritrea har ingen konge, men heller ikkje frie val.',
  },
  q_nordkorea: {
    by: 'sigrid', q: 'Nord-Korea kallar seg «Den demokratiske folkerepublikken Korea». Er landet eit demokrati?',
    options: ['Nei – det finst ikkje frie val eller ytringsfridom, sjølv om namnet seier noko anna', 'Ja – det står jo i namnet', 'Ja – fordi landet er ein republikk'],
    correct: 0, explain: 'Eit namn er ikkje eit bevis. Ver kritisk til kva makthavarar seier om seg sjølve – det kjem du til å trenge seinare.',
  },
  outro: ['sigrid', 'Ved skogkanten i vest lyser steinen att. Han kan vise deg Eidsvoll i 1814 – då Noreg fekk grunnlova si.'],
  choiceText: 'Om lederen i Nyvik mente du:',
  obj: { start: 'Snakk med Sigrid', hear: 'Hør forslagene til Solrun, Edvard og Halvor', back: 'Gå tilbake til Sigrid' },
};
