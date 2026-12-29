// Oppdrag 5: Puslespillet – Wegener og kontinentaldriften (uke 38). I utstillingsrommet på biblioteket
// har Tiril funnet et gammelt kart. Legg Sør-Amerika inntil Afrika og finn de samme fossilene,
// bergartene og isskuringen på begge sider (ui/nat/jorda_pusle.js, runWegener). Kaja: Hvorfor trodde
// ingen på Wegener? Tidslinje over oppdagelsene (runTidslinje) og ett spørsmål.
// Replikker er [hvem, tekst]. Ingvild, Tiril og Kaja skriv nynorsk; Kristian, Even og fortelleren skriver bokmål.
export default {
  title: 'Puslespillet',
  call: [
    ['tiril', 'Kristian har lånt oss eit gammalt kart til utstillinga. Kom til biblioteket – eg har funne noko rart.'],
  ],
  enterFade: 'Du går inn på biblioteket og videre inn i utstillingsrommet …',
  tiril1: [
    ['forteller', 'Midt i rommet har Tiril brettet ut et stort verdenskart på lesebenken.'],
    ['tiril', 'Sjå på kysten av Sør-Amerika og Afrika. Passar dei ikkje saman som to bitar i eit puslespel?'],
    ['kaja', 'Det same tenkte ein tysk forskar, Alfred Wegener, i 1912. Han meinte at kontinenta ein gong hadde hengt saman.'],
    ['tiril', 'Prøv sjølv!'],
  ],
  wegener: {
    by: 'tiril',
    names: ['Sør-Amerika', 'Afrika'],
    fit: 'Dra Sør-Amerika over havet til kysten passar inntil Afrika.',
    fitted: 'Dei passar! Men ein kystlinje er ikkje nok. Wegener leita etter fleire bevis.',
    match: 'På Afrika har vi funne: {name}. Klikk der vi finn det same på Sør-Amerika.',
    wrong: 'Ikkje der. Med kontinenta inntil kvarandre ligg funna rett overfor kvarandre.',
    done: 'Alle fire bevisa ligg på rad der kontinenta møtest. Det er vanskeleg å forklare om kontinenta alltid har lege der dei ligg i dag.',
    evidence: [
      { icon: '▲', name: 'Like bergartar', fact: 'Om lag to milliardar år gamle bergartar i Brasil og Vest-Afrika er av same slag og same alder.' },
      { icon: '🌿', name: 'Fossil av Glossopteris', fact: 'Ei plante med frø som ikkje kunne spreiast over eit hav – likevel finst ho i Sør-Amerika, Afrika, India, Antarktis og Australia.' },
      { icon: '🦎', name: 'Fossil av Mesosaurus', fact: 'Eit lite krypdyr som levde i ferskvatn og grunne innsjøar for om lag 280 millionar år sidan. Det kunne ikkje symje over Atlanterhavet.' },
      { icon: '↘', name: 'Isskuring', fact: 'Riper etter isbrear frå ei istid for om lag 300 millionar år sidan – på stader som i dag er varme, og retningen peikar ut mot havet.' },
    ],
  },
  q_wegener: {
    by: 'tiril', q: 'Kva for observasjonar støtta Wegener?',
    options: [
      'Like fossil, like bergartar og spor etter isbrear på kontinent som i dag ligg langt frå kvarandre',
      'Satellittmålingar av korleis kontinenta flyttar seg',
      'At det finst vulkanar på Island',
      'At havet er salt',
    ],
    correct: 0,
    explain: 'Wegener sette saman mange slags spor: kystlinjene, fossila, bergartane og isskuringa. Satellittar fanst ikkje før lenge etter.',
    why: [null,
      'Wegener la fram idéen sin i 1912. Den første satellitten kom først i 1957, lenge etter at han var død.',
      'Vulkanar på Island seier ingenting om at Sør-Amerika og Afrika ein gong hang saman.',
      'Saltet i havet kjem frå stoff som elvane fører med seg frå land. Det seier ingenting om at kontinenta flyttar seg.'],
  },
  kaja1: [
    ['kaja', 'Men det rare er: Nesten ingen trudde på Wegener. Dei fleste geologane lo av han.'],
    ['tiril', 'Kvifor det? Han hadde jo så mange bevis!'],
    ['kaja', 'Han kunne ikkje forklare kva som fekk kontinenta til å flytte seg. Han trudde dei pløgde gjennom havbotnen – og det gjekk ikkje i hop med det fysikarane visste.'],
    ['kaja', 'Eg har skrive kvar oppdaging på ein lapp. Kan du leggje dei i rett rekkjefølgje?'],
  ],
  tidslinje: {
    by: 'kaja',
    prompt: 'Legg oppdagingane i rett rekkjefølgje: trykk på den eldste først.',
    items: [
      '1912: Wegener legg fram idéen om at kontinenta har flytta seg',
      '1930: Wegener døyr på ein ekspedisjon på Grønlandsisen',
      '1950-talet: Marie Tharp teiknar kart over havbotnen og finn ein djup kløft midt i den midtatlantiske ryggen',
      '1960-talet: Magnetiske striper på havbotnen viser at ny havbotn blir laga ved ryggane',
      'Slutten av 1960-talet: Teorien om platetektonikk blir godteken',
      'I dag: GPS måler at platene flyttar seg nokre centimeter i året',
    ],
    wrong: 'Ikkje den enno. Kva skjedde før det?',
    done: 'Rett rekkjefølgje! Wegener fekk rett – men det tok over femti år.',
  },
  q_1960: {
    by: 'kaja', q: 'Kvifor vart teorien godteken først etter 1960?',
    options: [
      'Då fann forskarane mekanismen: ny havbotn blir laga ved midthavsryggane og skyv platene frå kvarandre',
      'Då døydde alle som hadde vore imot teorien',
      'Då vart det funne fleire fossil i Afrika',
      'Då kom dei første satellittbileta av kontinenta',
    ],
    correct: 0,
    explain: 'Kart over havbotnen og magnetiske striper viste korleis kontinenta kan flytte seg. Med ein mekanisme vart bevisa til ein teori.',
    why: [null,
      'Mange av motstandarane levde framleis. Dei skifte meining fordi dei fekk nye bevis.',
      'Fossila i Afrika og Sør-Amerika var kjende alt på Wegener si tid. Det som mangla, var noko anna.',
      'Eit bilete viser kvar kontinenta ligg, ikkje at dei flyttar seg. Rørslene var for små til å sjåast frå verdsrommet.'],
  },
  outro: [
    ['tiril', 'Så Pangea, det store kontinentet, vart delt opp, og Atlanterhavet vart til. Og det veks framleis?'],
    ['kaja', 'Med nokre centimeter i året – omtrent like fort som neglene dine veks.'],
    ['tiril', 'Wegener fortener ein eigen plass i utstillinga.'],
  ],
  exitFade: 'Dere bretter sammen kartet og går ut av biblioteket.',
  waitTiril: ['kaja', 'Tiril har kartet. Prøv puslespelet hennar først.'],
  choiceText: 'På biblioteket la du Sør-Amerika inntil Afrika som Wegener, fant de samme fossilene, bergartene og isskuringen på begge sider – og fant ut hvorfor teorien først ble godtatt etter 1960.',
  obj: {
    step_bibliotek: 'Gå til biblioteket (utstillingsrommet).',
    step_tiril: 'Snakk med Tiril ved lesebenken.',
    step_kaja: 'Snakk med Kaja om Wegener.',
    step_ute: 'Gå inn i biblioteket igjen.',
  },
};
