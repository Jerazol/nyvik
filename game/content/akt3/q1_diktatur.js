// Oppdrag 1: Hvis Brand bestemte (diktatur) – et «hva om»-scenario.
export default {
  title: 'Hvis Brand bestemte',
  intro: [
    ['forteller', 'Brand står fortsatt ved bålet. Ingen sier noe.'],
    ['forteller', 'Tenk deg at Brand fikk viljen sin. Hvordan ville Nyvik sett ut da?'],
    ['brand', 'Fra nå av bestemmer jeg. Jeg lager lovene. Jeg passer på at de blir fulgt. Og jeg dømmer dem som bryter dem.'],
    ['brand', 'Grim, mannen min, sørger for orden. Gå hjem og gjør som dere får beskjed om.'],
    ['forteller', 'Gå rundt i bygda og se hva som skjer når én person har all makt.'],
  ],
  // Tre hendelser, i valgfri rekkefølge
  tavle: {
    read: [['forteller', 'På tavla står det: «PÅBUD FRA BRAND. 1. Alt korn tilhører Brand. 2. Mer enn tre personer får ikke samles. 3. Den som sier imot Brand, straffes.»']],
    prompt: 'Grim står ved tavla og følger med. Hva gjør du?',
    options: ['River ned plakaten', 'Lar den henge og går videre'],
    tear: [['grim', 'Det der var dumt. Den som sier imot Brand – eller river ned påbudene hans – blir straffet.'], ['forteller', 'Under Brand er det forbudt å si hva du mener.']],
    leave: [['forteller', 'Du går videre. Ingen tør å si noe om påbudene – alle vet hva som skjer med dem som gjør det.']],
  },
  arrest: {
    see: [
      ['forteller', 'Ved brønnen holder Grim Sindre hardt i armen.'],
      ['sindre', 'Jeg sa bare at Brand ikke burde bestemme alt alene!'],
      ['grim', 'Brand har dømt deg. Du skal bære korn til stabburet hans hele vinteren.'],
      ['sindre', 'Uten rettssak? Uten at noen har hørt min side av saken?'],
    ],
    prompt: 'Hva gjør du?',
    options: ['Protesterer: Han har rett til en rettssak!', 'Sier ingenting'],
    protest: [['grim', 'Rettssak? Brand ER retten. Vil du ha samme straff?']],
    silent: [['forteller', 'Du sier ingenting. Sindre ser på deg da han blir ført bort.']],
    // Hvis du stjal eplet i akt II:
    apple: [['grim', 'Og du – du stjal et eple i fjor. Brand har allerede bestemt straffen din også. Du skal hogge ved for ham i hele vinter.']],
  },
  korn: {
    see: [
      ['forteller', 'Ved stabburet deler Grim ut korn.'],
      ['gunhild', 'Vi fikk bare en halv sekk. Brands venner fikk fem sekker hver.'],
      ['halvor', 'Eg er vakt, men no lyder eg berre Brand. Eg har ikkje noko val.'],
    ],
    prompt: 'Hva gjør du?',
    options: ['Spør hvem som bestemte fordelingen', 'Går stille videre'],
    ask: [['grim', 'Brand. Han bestemmer alt. Det er ingen andre å klage til.']],
    walk: [['forteller', 'Ingen å klage til. Ingen valg. Ingen rettssak.']],
  },
  wake: [
    ['forteller', 'Du skvetter til. Bålet knitrer. Det var bare noe du så for deg – Brand har ikke fått viljen sin. Ennå.'],
    ['sigrid', 'Du ser bleik ut. Tenkjer du på kva som kunne skjedd om Brand fekk all makt?'],
    ['sigrid', 'Det har eit namn: diktatur. Lat oss sjå på skilnaden mellom det og det vi vil ha i Nyvik.'],
  ],
  sort_styreform: {
    by: 'sigrid', prompt: 'Kva høyrer til eit diktatur, og kva høyrer til eit demokrati?',
    categories: ['Diktatur – éin bestemmer alt', 'Demokrati – folket bestemmer'],
    items: [['Éin person lagar lovene, styrer og dømmer', 0, 'Når éin person har alle tre maktene, er det ingen som kan stoppe han.'], ['Det er forbode å kritisere leiaren', 0, 'I eit diktatur blir kritikk stoppa, fordi leiaren ikkje vil miste makta.'], ['Folk blir straffa utan rettssak', 0, 'Utan rettssak kan leiaren straffe kven han vil – slik Brand gjorde med Sindre.'],
      ['Folk vel leiarane sine i frie val', 1, 'Frie val gjer at folket kan byte ut leiarar som gjer ein dårleg jobb.'], ['Alle kan seie meininga si', 1, 'Ytringsfridom er ein grunnstein i demokratiet – òg når du er ueinig med dei som styrer.'], ['Makta er delt mellom fleire', 1, 'Når makta er delt, kan dei som har ho, passe på kvarandre.']],
    explain: 'I eit diktatur har éin person eller ei lita gruppe all makt. I eit demokrati styrer folket gjennom frie val.',
  },
  q_diktatur: {
    by: 'sigrid', q: 'Kva er eit diktatur?',
    options: ['Ei styreform der éin person eller ei lita gruppe har all makt, utan frie val', 'Eit land som har ein konge', 'Eit land der folket stemmer over alt', 'Eit land utan lover'],
    correct: 0, explain: 'I eit diktatur kan ikkje folket velje leiarane sine, og det er ofte farleg å seie imot.',
    why: [null,
      'Ein konge kan ha mykje eller nesten inga makt. Noreg har konge og er likevel eit demokrati. Det viktige er om folket får velje fritt.',
      'Når folket stemmer, er det folkestyre – det motsette av diktatur. Tenk på kven som bestemte alt då Brand tok makta.',
      'Diktatur har ofte mange lover. Men det er éin leiar eller ei lita gruppe som lagar dei, slik Brand gjorde med påboda sine.'],
  },
  outro: ['sigrid', 'Vi skal ikkje la Brand bestemme. I morgon held vi ting – og då får alle seie sitt.'],
  choices: {
    tear: 'Under Brand rev du ned påbudet hans.', leave: 'Under Brand lot du påbudet henge.',
    protest: 'Du protesterte da Sindre ble straffet uten rettssak.', silent: 'Du sa ingenting da Sindre ble straffet uten rettssak.',
  },
  obj: { events: 'Se hva som skjer når Brand bestemmer alt', sigrid: 'Snakk med Sigrid ved bålet' },
  eventNames: { tavle: 'oppslagstavla', arrest: 'brønnen', korn: 'stabburet' },
};
