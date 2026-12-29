// Oppdrag 1: Mange roller
// Replikker er [hvem, tekst]. Spørsmål og sorteringsoppgaver har «by» = hvem som spør.
// Husk: Målformen følger personens familie (se folk.js).
export default {
  title: 'Mange roller',
  intro: [
    ['forteller', 'Nyvik, flere hundre år etter stormnatten.'],
    ['forteller', 'Flokken som overlevde stormen sammen, har slått seg ned ved fjorden. Leiren er blitt en bygd, med hus, åkrer, en brygge og en smie.'],
    ['forteller', 'Du har nettopp flyttet hit for å bo hos Gunhild og datteren hennes, Ylva. Alt er nytt – og alle ser ut til å forvente noe av deg.'],
  ],
  gunhild1: [
    ['gunhild', 'Der er du jo! Velkommen hjem – for det er hjemmet ditt nå.'],
    ['gunhild', 'I dette huset er du storesøsken for Ylva. Hun ser opp til deg, og jeg regner med at du passer på henne.'],
    ['gunhild', 'Smeden Ivar trenger forresten en lærling, og jeg har lovet at du kan begynne i dag. Og ungdommene nede på brygga har spurt etter deg.'],
  ],
  roleTutorial: ['forteller', 'Du har fått din første rolle: Storesøsken! Rollene dine vises nede til venstre. Bytt rolle med tastene 1–4 eller ved å klikke på dem.'],
  ivar1: [
    ['ivar', 'So du er den nye lærlingen? Bra.'],
    ['ivar', 'Ein lærling møter tidleg, gjer det meisteren seier, og lærer av feila sine. Det er det eg ventar av deg.'],
    ['ivar', 'Her er forkleet ditt. Når du har det på, er du lærling her i smia.'],
  ],
  sindre1: [
    ['sindre', 'Hei! Du er den nye, ikke sant? Du kan henge med oss på brygga.'],
    ['maja', 'Velkomen! Ikkje bry deg om at Sindre bestemmer så mykje. Vi er her nede kvar kveld.'],
    ['sindre', 'I gjengen stiller vi opp for hverandre. Alltid. Det er regelen.'],
  ],
  ivarWrongRole: ['ivar', 'Du kjem hit som {rolle}? Her i smia er du lærling. Byt rolle før du snakkar med meg.'],
  ivarTask: ['ivar', 'Bra, no er du lærling. Første oppgåve: Essa treng ved. Hent eit fang frå vedstabelen og legg det i essa.'],
  ivarWaiting: ['ivar', 'Essa ventar på ved, lærling.'],
  woodTake: ['forteller', 'Du tar et fang med ved. Det er tyngre enn det ser ut.'],
  woodDone: ['ivar', 'Godt gjort. Du møtte, du lytta, og du gjorde jobben. Slik er ein god lærling.'],
  gunhildYlva: ['gunhild', 'Å nei, nå er Ylva borte igjen! Hun sa noe om kornåkeren. Kan du finne henne?'],
  ylvaWrongRole: ['ylva', 'Nei! Du er ikke sjefen min. Bare storesøsken får bestemme at jeg skal gå hjem!'],
  ylvaFound: [
    ['ylva', 'Hei! Jeg fant en mus i åkeren! … Må jeg gå hjem nå?'],
    ['ylva', 'Ok, siden du er storesøsken min. Men du må holde meg i hånda!'],
  ],
  ylvaHome: ['gunhild', 'Takk og lov! Takk for at du passet på henne.'],
  quizIntro: [
    ['gunhild', 'La du merke til én ting i dag? Ivar, Ylva og Sindre forventet helt forskjellige ting av deg.'],
    ['gunhild', 'Det er fordi du hadde forskjellige roller. Alle har mange roller samtidig.'],
  ],
  q_rolle: {
    by: 'gunhild', q: 'Hva er en rolle?',
    options: ['Et kostyme man har på seg i et teaterstykke', 'Forventningene til hvordan man skal oppføre seg i en bestemt posisjon, for eksempel som elev, venn eller storesøsken', 'Personligheten man er født med', 'Det samme som en jobb'],
    correct: 1, hint: 'Tenk på hva Ivar og Ylva forventet av deg.',
    explain: 'En rolle er knyttet til en posisjon vi har, og hver rolle kommer med forventninger fra andre.',
    why: ['I teateret spiller man en rolle, men i samfunnsfag betyr ordet mer. Tenk på hva andre venter av deg som storesøsken eller lærling.',
      null,
      'Personligheten er den samme uansett hvor du er. En rolle skifter etter hvilken posisjon du har, og hva andre forventer.',
      'En jobb kan være én rolle, men du har mange flere: i familien, blant venner og på skolen.'],
  },
  sort_forventning: {
    by: 'gunhild', prompt: 'Hvilken rolle hører forventningene til? Sorter kortene.',
    categories: ['Lærling', 'Storesøsken', 'Venn'],
    items: [['Møte presis om morgenen', 0, 'Ivar sa at en lærling møter tidlig i smia.'], ['Gjøre det mesteren sier', 0, 'Det er lærlingen som skal lytte til mesteren i smia.'], ['Passe på at lillesøster kommer trygt hjem', 1, 'Gunhild regner med at storesøsken passer på Ylva.'], ['Være et godt forbilde', 1, 'Ylva ser opp til deg, så som storesøsken lærer hun av det du gjør.'], ['Stille opp når gjengen trenger deg', 2, 'Gjengen på brygga venter at venner stiller opp for hverandre.'], ['Holde på en hemmelighet', 2, 'Venner stoler på at du ikke sprer det de har fortalt deg.']],
    explain: 'Det samme mennesket kan ha mange roller – og forventningene kan være helt ulike.',
  },
  // Rollene eleven har i sitt eget liv. Ingen fasit; valget brukes igjen i oppdrag 5 (rollekonflikt).
  egneRoller: {
    by: 'gunhild', text: 'Her i Nyvik er du storesøsken, lærling og venn. Men hvilke roller har du i ditt eget liv? Velg alle som passer.',
    options: ['Elev', 'Venn', 'Sønn eller datter', 'Søsken', 'Barnebarn', 'Lagkamerat', 'Nabo', 'Kunde i butikken', 'Gamer eller nettbruker', 'Medlem i korps, kor eller klubb', 'Barnevakt eller avisbud'],
    replyOne: 'Bare én? Tenk etter – du er nok mer enn du tror. Hver rolle har sine forventninger.',
    reply: 'Se der – {n} roller bare i ditt eget liv. Og hver av dem har sine forventninger.',
    choiceText: 'Rollene dine i ditt eget liv:',
  },
  outro: ['gunhild', 'Du er både storesøsken, lærling og venn – og snart mye mer. Slik er det for alle i Nyvik.'],
  // Teksten i oppdragsboksen øverst til venstre
  obj: {
    meet: 'Gå hjem og snakk med Gunhild',
    ivar: 'Møt smeden Ivar ved smia',
    ivarAgain: 'Snakk med Ivar igjen',
    switchRole: 'Bytt til rollen «Lærling» (tast 2) og snakk med Ivar',
    wood: 'Hent ved fra vedstabelen',
    hearth: 'Legg veden i essa i smia',
    venn: 'Hils på ungdommene nede på brygga',
    home: 'Gå hjem til Gunhild',
    find: 'Finn Ylva ved kornåkeren',
    findRole: 'Finn Ylva ved kornåkeren – i riktig rolle',
    bring: 'Følg Ylva hjem til Gunhild',
  },
};
