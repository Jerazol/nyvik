// Oppdrag 4: Isolert – hvordan én art kan bli til to (uke 48–49). Mari viser to røyer fra hvert sitt
// vann på Storfjellet. Gjennom lovsteinen til Storfjellet for om lag 10 000 år siden, like etter isen:
// røya svømmer inn, elva mellom vatna tørker ut, og bestandene går hver sin vei. Tilbake i dag: en
// planlagt dam truer det grunne vannet. Røyeformene i Storfjellet er oppdiktet, men bygger på
// virkelige norske innsjøer (docs/fakta/nat10_evolusjon.json, åpen).
// Replikker er [hvem, tekst]. Mari skriv nynorsk; du og fortelleren skriver bokmål.
export default {
  title: 'Isolert',
  call: [
    ['forteller', 'Mari har sendt deg en melding. Hun vil vise deg noe nede på kaia.'],
  ],
  mari1: [
    ['mari', 'Sjå her. To røyer frå Storfjellvatna. Dei har lege i frysaren sidan prøvefisket i haust.'],
    ['forteller', 'I bøtta ligger to fisker. Den ene er stor og grønnaktig, med en knallrød buk. Den andre er liten, mørk på ryggen og blek under.'],
    ['mari', 'Den store er frå Grunnvatnet. Den vesle er frå Djupvatnet. Og den vesle er vaksen – ho blir aldri større.'],
    ['mari', 'Same art, same fjell, berre ein kilometer imellom. Korleis vart dei så ulike?'],
    ['forteller', 'Lovsteinen på torget. Folk i Nyvik sier at den som legger hånda på den, kan se hvordan det var før.'],
    ['mari', 'Skal vi prøve? Eg vil sjå kva som skjedde med røya.'],
  ],
  atStone: [
    ['forteller', 'Du legger hånda på den kalde steinen. Mari legger hånda si ved siden av.'],
  ],
  portal: ['For 10 000 år siden', 'Storfjellet like etter istida'],
  arrive: [
    ['forteller', 'Det er kaldt og stille. Ingen hus, ingen trær – bare grå stein, grus og et blått bånd av smeltevann. På ryggen i nord ligger det siste av isbreen.'],
    ['mari', 'Isen har nett smelta. Sjå – vatna er der allereie, og elva frå breen renn mellom dei.'],
    ['mari', 'Røya må ha symt opp frå havet. Etter istida låg havet mykje høgare enn i dag, så fjorden gjekk langt lenger inn.'],
  ],
  innsjo: {
    by: 'mari',
    prompt: 'Dette er ein modell av dei to vatna. Slepp røya inn frå havet, og følg med på lengda til fisken i kvart vatn.',
    colonise: 'Røya sym inn frå havet',
    run: '▶ Køyr 1000 generasjonar',
    dry: 'Elva tørkar ut',
    afterColonise: 'Éin bestand: fisken sym fritt mellom vatna. Køyr 1000 generasjonar.',
    afterRun1: 'Ingen stor skilnad: så lenge elva renn, sym fisken fram og tilbake og får ungar saman. Gena blir blanda heile tida. La no elva tørke ut.',
    afterDry: 'No er vatna skilde. Fisken i Djupvatnet møter aldri fisken i Grunnvatnet. Køyr 1000 generasjonar igjen.',
    done: 'To bestandar som går kvar sin veg: små røyer i det djupe, kalde vatnet, store røyer i det grunne. Isolasjon, ulikt miljø – og tid.',
    deep: 'Djupvatnet', shallow: 'Grunnvatnet', axis: 'lengd som vaksen (cm)', model: 'Modell – ikkje røynda',
  },
  afterInnsjo: [
    ['mari', 'I Djupvatnet er det kaldt og mørkt, og lite mat. Der klarar dei små seg best. I Grunnvatnet er det insekt og småfisk, og der lønner det seg å vere stor.'],
    ['mari', 'Om dei blir skilde lenge nok, kan dei til slutt ikkje få ungar saman lenger. Då har éin art blitt til to.'],
  ],
  q_art: {
    by: 'mari', q: 'Korleis kan éin art bli til to?',
    options: [
      'To bestandar blir isolerte frå kvarandre, og over mange generasjonar blir dei så ulike at dei ikkje lenger kan få ungar saman',
      'Ein fisk bestemmer seg for å bli ein ny art',
      'Alle fiskane i eitt vatn muterer på same dag',
      'Fisk frå to vatn blir blanda, og då blir det to artar',
    ],
    correct: 0,
    explain: 'Det kallar vi artsdanning. Isolasjon stoppar blandinga av gen. Så verkar utval, mutasjonar og tilfeldigheiter kvar for seg i dei to bestandane.',
    why: [null,
      'Eitt dyr kan ikkje velje gena sine. Nye artar oppstår i heile bestandar, over mange generasjonar.',
      'Mutasjonar er tilfeldige og skjer i enkeltindivid, ikkje i alle på ein gong. Endringa tek svært lang tid.',
      'Når fisk blir blanda, får dei ungar saman, og gena blir blanda. Det held bestandane like, ikkje ulike.'],
  },
  portalBack: ['I dag', 'Grunnvatnet på Storfjellet'],
  back: [
    ['forteller', 'Lyset blir borte. Du står ved bredden av Grunnvatnet, i dag. Isen på vannet er tynn, og det står en rad med oransje stikker langs utløpet.'],
  ],
  damObj: 'Se på skiltet ved Grunnvatnet.',
  dam: [
    ['mari', 'Sjå skiltet. Kraftselskapet vil demme opp Grunnvatnet til eit lite kraftverk.'],
    ['mari', 'Vasstanden vil gå opp og ned. Gyteplassane til den store røya ligg grunt, langs land. Dei kan tørke ut om vinteren.'],
    ['forteller', 'Den store, rødbukede røya finnes bare her. Hvis bestanden forsvinner, er det fortsatt røye i Djupvatnet – men noe er borte for alltid.'],
  ],
  q_mangfald: {
    by: 'mari', q: 'Kvifor kan tap av ein bestand vere tap av biologisk mangfald?',
    options: [
      'Bestanden har sine eigne gen og eigenskapar, tilpassa sitt vatn – dei finst ingen andre stader',
      'Fordi arten då er utdøydd over heile verda',
      'Det er ikkje tap av mangfald så lenge arten finst andre stader',
      'Fordi demninga lagar meir straum',
    ],
    correct: 0,
    explain: 'Biologisk mangfald er òg variasjonen innanfor ein art. Ein bestand med sine eigne gen kan ikkje lagast på nytt – det tok 10 000 år.',
    why: [null,
      'Arten finst framleis i Djupvatnet og mange andre stader. Det er noko anna som går tapt.',
      'Biologisk mangfald handlar òg om variasjonen innanfor ein art. Den store røya har gen og eigenskapar som berre finst i Grunnvatnet.',
      'Straumen frå kraftverket har ingenting med mangfaldet å gjere. Tenk på kva som er spesielt med den store røya.'],
  },
  stanceQ: ['mari', 'Kraftselskapet held ope møte neste veke. Kva vil du seie der?'],
  stanceOptions: {
    du: [
      'Grunnvatnet bør vernes – den store røya finnes ikke noe annet sted.',
      'Bygg kraftverket, men sørg for at vannstanden holdes jevn og gyteplassene sikres.',
      'Fornybar energi er viktigst – kraftverket bør bygges som planlagt.',
    ],
  },
  stanceReply: [
    [['mari', 'Det skal eg skrive under på. Og eg tek med bøtta.']],
    [['mari', 'Eit kompromiss. Då må nokon passe på at dei held det dei lovar.']],
    [['mari', 'Det er òg eit argument. Men då må vi vite kva vi gir opp – og seie det høgt.']],
  ],
  travelHome: 'Dere går ned fra fjellet i skumringen …',
  choiceText: 'Gjennom lovsteinen så du røya komme inn i Storfjellvatna etter istida, og hvordan bestandene gikk hver sin vei da elva tørket ut.',
  stanceText: ['Om dammen ved Grunnvatnet: du ville verne vannet.', 'Om dammen ved Grunnvatnet: du ville bygge, men sikre gyteplassene.', 'Om dammen ved Grunnvatnet: du ville bygge som planlagt.'],
  obj: {
    step_mari: 'Gå ned på kaia til Mari.',
    step_stein: 'Gå til lovsteinen på torget.',
    step_innsjo: 'Snakk med Mari ved vatnet.',
    step_dam: 'Se på skiltet ved Grunnvatnet.',
  },
};
