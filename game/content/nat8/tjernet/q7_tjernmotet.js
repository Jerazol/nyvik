// Oppdrag 7: Tjernmøtet – repetisjon før prøva i veke 42, og avgjerda. Kommunen held møte ved
// tjernet. Fire stasjonar i valfri rekkjefølgje (næringsnettet, biotisk/abiotisk, krinsløpet,
// samspel). Så les du opp tilrådinga, og ordføraren bestemmer seg – avgjerda følgjer tilrådinga til
// klassen, og oppsummeringa viser begge sider.
// Replikker er [hvem, tekst]. Ingvild, Vilde, Kaja og Solveig skriv nynorsk; Sander, Even og fortelleren skriv bokmål.
export default {
  title: 'Tjernmøtet',
  intro: [
    ['forteller', 'Neste ettermiddag står det benker og plakater ved Myrtjernet. Folk fra kommunen, foreldre og naboer har kommet. Ordføreren også.'],
    ['solveig', 'Velkomne til tjernmøtet! Før eg bestemmer meg, vil eg høyre kva klassen har funne ut.'],
    ['ingvild', 'Klassen har laga fire stasjonar. Gå innom alle – så les du opp tilrådinga til slutt.'],
  ],
  stationNames: { nett: 'Næringsnettet', faktorar: 'Biotisk eller abiotisk?', krinslop: 'Krinsløpet', samspel: 'Kampen om plassen' },

  // --- Stasjon 1: Næringsnettet (Ingvild) ---
  nettIntro: ['ingvild', 'Kven et kven i tjernet? Vis ordføraren at du kan rollene i næringsnettet.'],
  sort_roller: {
    by: 'ingvild',
    prompt: 'Produsent, konsument eller nedbrytar?',
    categories: ['Produsent', 'Konsument', 'Nedbrytar'],
    items: [['Vasspest', 0, 'Vasspesten er ei grøn plante som lagar si eiga næring med lys.'],
      ['Blåbærlyng', 0, 'Blåbærlyngen er grøn og lagar næringa si sjølv med lys.'],
      ['Vassloppe', 1, 'Vassloppa kan ikkje lage mat sjølv. Ho et algar.'],
      ['Gråhegre', 1, 'Hegren et levande fisk og frosk.'],
      ['Sopp på den råtne stokken', 2, 'Soppen lagar ikkje mat av lys. Han lever av å bryte ned den døde stokken.'],
      ['Bakteriar i botnslammet', 2, 'Bakteriane i slammet lever av døde plantar og dyr og gjer dei om til næringsstoff.']],
    hint: 'Produsentar lagar næring med lys. Konsumentar et andre. Nedbrytarar et det som er dødt.',
    explain: 'Produsentane står først i næringskjeda, nedbrytarane lukkar krinsløpet.',
  },
  q_frosk: {
    by: 'ingvild', q: 'Kva skjedde i næringsnettet då froskane forsvann?',
    options: [
      'Det vart fleire mygg og sniglar, og hegren åt meir abbor',
      'Ingenting – frosken var ikkje med i nettet',
      'Alle dei andre artane døydde ut',
      'Det vart fleire froskar etterpå',
    ],
    correct: 0,
    explain: 'Ei endring éin stad i nettet merkast mange stader: byttedyra blir fleire, og rovdyra må finne anna mat.',
    why: [null,
      'Frosken var med i nettet: han åt mygg og sniglar, og hegren åt han.',
      'Dei fleste artane har fleire matkjelder, så dei klarar seg. Men tala på dei endrar seg.',
      'Det var ein sjukdom som tok froskane. Utan froskar kan det ikkje bli fleire froskar med ein gong.'],
  },

  // --- Stasjon 2: Biotisk eller abiotisk? (Vilde) ---
  faktorIntro: ['vilde', 'Hugsar du feltarbeidet? Sorter det vi målte og fann.'],
  sort_faktorar: {
    by: 'vilde',
    prompt: 'Biotisk eller abiotisk faktor?',
    categories: ['Biotisk', 'Abiotisk'],
    items: [['Torvmosen langs breidda', 0, 'Torvmosen er ein levande plante.'],
      ['Ein daud frosk på botnen', 0, 'Frosken har levd, og no blir han mat for nedbrytarane.'],
      ['Vasspesten', 0, 'Vasspesten er ein levande plante – sjølv om han er ein framand art.'],
      ['Surleiken (pH) i vatnet', 1, 'pH er ein eigenskap ved vatnet som vi måler. Han har aldri levd.'],
      ['Lyset under grana', 1, 'Lyset kjem frå sola og har aldri vore levande, sjølv om grana avgjer kor mykje som slepp ned.'],
      ['Temperaturen i vatnet', 1, 'Temperatur er ei måling av kor varmt det er. Ho har aldri levd.']],
    hint: 'Biotisk: lever eller har levd. Abiotisk: har aldri levd.',
    explain: 'Biotiske faktorar er levande eller har vore det. Abiotiske er ikkje-levande, som lys, temperatur og pH.',
  },
  q_okosystem: {
    by: 'vilde', q: 'Kva er eit økosystem?',
    options: [
      'Alt som lever i eit område, saman med dei abiotiske faktorane der',
      'Berre dyra i eit område',
      'Eit anna ord for næringskjede',
      'Ei liste over trua artar',
    ],
    correct: 0,
    explain: 'Eit økosystem er både det levande og det ikkje-levande i eit område – og samspelet mellom dei.',
    why: [null,
      'Dyra er berre ein del av det. Plantar, sopp og bakteriar høyrer med – og lys, vatn og temperatur.',
      'Ei næringskjede viser berre kven som et kven. Eit økosystem omfattar òg det ikkje-levande rundt.',
      'Ei slik liste heiter ei raudliste. Eit økosystem er noko heilt anna: eit område med alt som lever der.'],
  },

  // --- Stasjon 3: Krinsløpet (Kaja) ---
  krinsIntro: ['kaja', 'Eg har teikna krinsløpet på plakaten. Men pilene er borte! Kan du hjelpe meg?'],
  kretslop: {
    by: 'kaja',
    prompt: 'Karbonkrinsløpet ved tjernet',
    nodes: {
      luft:   { name: 'Lufta', icon: '☁️' },
      plante: { name: 'Vasspesten', icon: '🌿' },
      dyr:    { name: 'Abboren', icon: '🐟' },
      stokk:  { name: 'Botnslammet', icon: '🪵' },
    },
    moves: [
      { token: 'CO₂', from: 'luft', to: 'plante', via: 'fotosyntese', q: 'Karbondioksid. Kven brukar det til å lage sukker?', hint: 'Fotosyntesen skjer i plantar.' },
      { token: 'O₂', from: 'plante', to: 'dyr', via: 'gjellene', q: 'Vasspesten lagar oksygen i vatnet. Kven pustar det inn?', hint: 'Kven har gjeller?' },
      { token: 'CO₂', from: 'dyr', to: 'luft', via: 'celleånding', q: 'Abboren lagar karbondioksid. Kvar går det til slutt?', hint: 'Karbondioksidet går ut i vatnet og vidare til lufta.' },
      { token: 'Daude ting', badge: '🍂', from: 'dyr', to: 'stokk', via: 'døyr', q: 'Abboren døyr. Kvar hamnar han?', hint: 'Kvar endar alt som døyr i eit tjern?' },
      { token: 'CO₂', from: 'stokk', to: 'luft', via: 'nedbrytarar', q: 'Nedbrytarane i slammet lagar karbondioksid. Kvar går det?', hint: 'Nedbrytarane driv med celleånding, akkurat som abboren.' },
    ],
    done: 'Pilene er tilbake! Karbonet går i krinsløp gjennom heile tjernet.',
  },
  q_celleanding: {
    by: 'kaja', q: 'Kva er ordlikninga for celleåndinga?',
    options: [
      'Glukose + oksygen → karbondioksid + vatn + energi',
      'Karbondioksid + vatn + lysenergi → glukose + oksygen',
      'Oksygen + vatn → glukose + lys',
      'Glukose + karbondioksid → oksygen + vatn',
    ],
    correct: 0,
    explain: 'Celleåndinga bryt ned glukose med oksygen. Det er fotosyntesen motsett veg.',
    why: [null,
      'Denne treng lysenergi og lagar sukker. Det er prosessen som byggjer opp, ikkje den som bryt ned.',
      'Celler lagar ikkje lys når dei bryt ned sukker. Og glukosen skal brukast opp, ikkje lagast.',
      'Celleåndinga brukar oksygen og lagar karbondioksid, ikkje omvendt.'],
  },

  // --- Stasjon 4: Kampen om plassen (Even) ---
  samspelIntro: [
    ['even', 'Min stasjon er den vanskeligste! Hvem konkurrerer med hvem?'],
  ],
  sort_samspel: {
    by: 'even',
    prompt: 'Hva slags samspill er dette?',
    categories: ['Konkurranse', 'En spiser en annen', 'Begge tjener på det'],
    items: [
      ['Tette karseplanter strekker seg mot det samme lyset', 0, 'Plantene vil ha det samme lyset, og det er ikke nok til alle. Ingen spiser den andre.'],
      ['Vasspest og norske vannplanter kjemper om lyset', 0, 'Begge trenger det samme lyset. Vasspesten tar det meste, men spiser ikke de andre plantene.'],
      ['Abboren spiser mygglarver', 1, 'Mygglarva blir mat for abboren. Larva taper, så det er ikke et samarbeid.'],
      ['Gråhegren fanger en frosk', 1, 'Frosken blir mat for hegren. De slåss ikke om noe felles – den ene blir spist.'],
      ['Lav: en sopp og en alge lever sammen', 2, 'Algen lager sukker med lys, og soppen gir ly og vann. Begge får noe de trenger.'],
      ['Humla pollinerer blåbærlyngen', 2, 'Humla får nektar, og lyngen får spredt pollenet sitt. Ingen av dem taper.'],
    ],
    hint: 'Konkurranse: begge vil ha det samme. Spising: den ene taper alt. Samarbeid: begge vinner.',
    explain: 'Konkurranse, predasjon og samarbeid – arter påvirker hverandre på mange måter.',
  },
  q_fremmed: {
    by: 'even', q: 'Hva er en fremmed art?',
    options: [
      'En art som mennesker har flyttet til et nytt sted der den ikke fantes før',
      'En art som ingen har sett før',
      'En art som bare finnes i utlandet',
      'Et dyr som har rømt fra en dyrehage',
    ],
    correct: 0,
    explain: 'Vasspesten er en fremmed art i Norge. Uten naturlige fiender kan en fremmed art utkonkurrere artene som var der fra før.',
    why: [null,
      'Vasspesten er velkjent for forskere. Det som gjør en art fremmed, er hvordan den kom dit den er.',
      'En fremmed art er nettopp en art som finnes her i Norge nå, men som ikke hørte hjemme her fra før.',
      'Et rømt dyr kan bli en fremmed art, men det må ikke komme fra en dyrehage. Vasspest kom trolig med båter eller fra akvarier.'],
  },

  lockedSolveig: ['solveig', 'Gå innom alle stasjonane først – så vil eg gjerne høyre tilrådinga.'],
  stationDone: 'Stasjon ferdig: {name}',
  // --- Tilrådinga og avgjerda (Solveig) ---
  present: [
    ['forteller', 'Alle snur seg mot deg. Du går fram og leser opp anbefalingen fra klassen.'],
  ],
  read: 'Du leser: «{text}»',
  q_solveig: {
    by: 'solveig', q: 'Eit siste spørsmål før eg bestemmer meg: Kva skjer med karbonet i plantane om tjernet blir fylt igjen?',
    options: [
      'Plantane døyr, og nedbrytarane gjer karbonet om til karbondioksid',
      'Karbonet forsvinn heilt',
      'Karbonet blir til oksygen',
      'Ingenting – karbonet blir verande i plantane for alltid',
    ],
    correct: 0,
    explain: 'Karbon blir aldri borte. Det går vidare i krinsløpet – som karbondioksid frå nedbrytarane.',
    why: [null,
      'Atom forsvinn ikkje. Karbonet må hamne ein annan stad i krinsløpet.',
      'Karbon kan ikkje bli til oksygen – det er to ulike grunnstoff. Karbonet går vidare i andre stoff.',
      'Døde plantar blir brotne ned av sopp og bakteriar. Karbonet blir ikkje liggjande i dei for alltid.'],
  },
  bothSides: [
    ['solveig', 'Takk. Eg har høyrt begge sider. Hallen treng parkering, og folk parkerer langs vegen i dag – det er farleg for dei som syklar.'],
    ['solveig', 'Men klassen har vist at tjernet er eit heilt økosystem: produsentar, konsumentar, nedbrytarar – og artar som ikkje finst i granplantasjen ved sida av.'],
  ],
  // the decision follows the class's recommendation (q6: 0 keep, 1 build and make a new pond, 2 build)
  decision: [
    [
      ['solveig', 'Eg går for tilrådinga til klassen. Myrtjernet blir verande. Vi lagar ein mindre parkeringsplass på andre sida av hallen, og fleire sykkelstativ.'],
      ['sander', 'Færre parkeringsplasser … men greit. Jeg sykler uansett.'],
      ['vilde', 'Og vi tek opp vasspesten frå sørbreidda, så dei norske vassplantene får lyset tilbake.'],
    ],
    [
      ['solveig', 'Eg går for tilrådinga til klassen. Vi byggjer parkeringsplassen, men kommunen lagar eit nytt tjern lenger inne i skogen.'],
      ['vilde', 'Eit nytt tjern blir ikkje det same på mange år. Men det er betre enn ingenting – og vi kan flytte litt botnslam og plantar over.'],
      ['ingvild', 'Og klassen kan gjere feltarbeid ved det nye tjernet kvart år, og sjå kven som flyttar inn. Det er ekte forsking.'],
    ],
    [
      ['solveig', 'Eg går for tilrådinga til klassen. Vi byggjer parkeringsplassen. Men takk til klassen: no veit alle kva som går tapt.'],
      ['vilde', 'Då forsvinn tjernet og alt som bur der. Men kartlegginga de gjorde, blir sendt til kommunen og lagra – slik at vi veit kva som var her.'],
      ['kaja', 'Vi har iallfall tala. Dei kan ingen ta frå oss.'],
    ],
  ],
  outro: [
    ['ingvild', 'Same kva ein bestemmer: de har gjort det forskarar gjer. De har målt, telt, gjort forsøk og forklart det for andre.'],
    ['ingvild', 'Fakta åleine bestemmer ikkje – verdiar og behov tel òg. Men no veit alle kva som står på spel. Lukke til på prøva!'],
  ],
  decisionText: [
    'Tjernmøtet: Ordføreren fulgte klassens anbefaling. Myrtjernet blir bevart, og parkeringsplassen blir mindre og legges på den andre siden av hallen.',
    'Tjernmøtet: Ordføreren fulgte klassens anbefaling. Parkeringsplassen blir bygget, og kommunen lager et nytt tjern lenger inne i skogen.',
    'Tjernmøtet: Ordføreren fulgte klassens anbefaling. Parkeringsplassen blir bygget, og kartleggingen av tjernet blir tatt vare på.',
  ],
  sidesText: 'For parkeringsplassen: hallen trenger plass, og parkering langs veien er farlig for syklister. For tjernet: et helt økosystem med næringsnett, nedbrytere og arter som ikke finnes i granplantasjen – og et nytt tjern blir ikke det samme på mange år.',
  // objectives (keys are step_<step>, so they are not read as speakers)
  obj: {
    step_stations: 'Besøk stasjonene',
    step_solveig: 'Les opp anbefalingen for ordføreren.',
  },
};
