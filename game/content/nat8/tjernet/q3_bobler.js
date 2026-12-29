// Oppdrag 3: Bobler i lyset – fotosyntese på naturfagrommet (uke 39–40). Vasspest i eit begerglas under
// ei lampe: endre berre avstanden, tel bobler, sjå tabell og graf. Så ordlikninga og ei kort forklaring.
// Replikker er [hvem, tekst]. Ingvild og Kaja skriv nynorsk; Sander og fortelleren skriv bokmål.
export default {
  title: 'Bobler i lyset',
  call: [
    ['ingvild', 'Vi har sett kven som et kven. Men kvar kjem energien frå i utgangspunktet? Vi går til naturfagrommet.'],
  ],
  enterFade: 'Dere går inn på naturfagrommet …',
  labIntro: [
    ['forteller', 'Naturfagrommet lukter av plantejord og kaffe. Fire laboratoriebenker, en vask med øyedusj, et avtrekkskap – og framme på lærerbenken står et begerglass med en kvist i vann, og ei lampe.'],
    ['ingvild', 'Før vi startar: vernebriller på, og langt hår i strikk. Brillene heng på veggen ved døra.'],
    ['ingvild', 'Og sjå deg rundt: Kvar er augedusjen? Kvar er avtrekkskapet? Det er vanane til ein forskar.'],
  ],
  brillerWaiting: ['ingvild', 'Ingen forsøk utan briller! Dei heng på veggen ved døra.'],
  briller: [
    ['forteller', 'Du tar på deg et par gule vernebriller. Verden blir litt gulere.'],
    ['ingvild', 'Bra. Kom fram til lærerbenken.'],
  ],
  bench: [
    ['ingvild', 'Dette er vasspest, ei vassplante. Når ho driv med fotosyntese, lagar ho oksygen. Det ser du som små bobler.'],
    ['ingvild', 'Spørsmålet vårt står på tavla: gir meir lys fleire bobler?'],
    ['sander', 'Vi bare setter lampa helt inntil og ser om det bobler. Ferdig.'],
    ['ingvild', 'Og korleis veit vi då at det var lyset? Lampa er ei LED-lampe, så vatnet blir ikkje varmt. Men vi må framleis gjere eit ordentleg forsøk.'],
  ],
  forsok: {
    by: 'ingvild',
    model: 'vasspest',
    change: {
      prompt: 'Gir meir lys fleire bobler? Kva skal du endre i forsøket?',
      options: ['Avstanden frå lampa til begerglaset', 'Mengda vatn i begerglaset', 'Kor stor vasspestkvisten er', 'Temperaturen i vatnet'],
      correct: 0,
      wrong: 'Vi vil finne ut om lyset verkar. Kva må vi då endre?',
      right: 'Rett! Då må alt anna vere likt kvar gong: same kvist, same vatn, same temperatur.',
    },
    run: {
      prompt: 'Set lampa på ein avstand og tel boblene i eitt minutt. Gjer minst fire målingar.',
      label: 'Avstand til lampa', unit: 'cm', values: [10, 20, 30, 40, 50], y: 'Bobler per minutt', counting: 'Tel …', minRuns: 4,
    },
    conclude: {
      prompt: 'Sjå på tabellen og grafen. Kva viser forsøket?',
      options: [
        'Jo nærare lampa, jo fleire bobler: meir lys gir meir fotosyntese',
        'Jo lenger unna lampa, jo fleire bobler',
        'Lyset har ingenting å seie for boblene',
        'Planta lagar bobler berre når lampa er av',
      ],
      correct: 0,
      wrong: 'Sjå på grafen: ved kva avstand er punkta høgast?',
      right: 'Nettopp. Meir lys gir meir fotosyntese – og meir oksygen.',
    },
  },
  q_uavhengig: {
    by: 'ingvild', q: 'Kva var den uavhengige variabelen i forsøket?',
    options: ['Avstanden til lampa – altså kor mykje lys planta fekk', 'Talet på bobler', 'Temperaturen i vatnet', 'Storleiken på begerglaset'],
    correct: 0,
    explain: 'Den uavhengige variabelen er den du endrar sjølv. Talet på bobler er den avhengige variabelen – den du måler.',
    why: [null,
      'Bobletalet er det vi måler for å sjå om lyset verkar. Det endrar seg som følgje av forsøket, vi bestemmer det ikkje sjølv.',
      'Temperaturen heldt vi lik heile tida, nettopp for at han ikkje skulle påverke resultatet.',
      'Vi brukte same begerglas heile vegen. Det var ein av tinga vi heldt konstant.'],
  },
  q_berre_lampa: {
    by: 'ingvild', q: 'Kvifor flytta vi berre lampa, og ikkje noko anna?',
    options: ['For at vi skal vite at det var lyset som gjorde skilnaden', 'Fordi det var lettast', 'Fordi planta ikkje toler at vi rører begerglaset', 'Det spelar inga rolle kva vi endrar'],
    correct: 0,
    explain: 'Endrar vi to ting samtidig, veit vi ikkje kva av dei som verka. Difor endrar vi berre éin variabel om gongen.',
    why: [null,
      'Det handlar ikkje om kva som er lettast. Hadde vi endra fleire ting, kunne vi ikkje vite kva som gav fleire bobler.',
      'Planta toler godt at glaset blir flytta. Grunnen har med korleis vi kan stole på resultatet å gjere.',
      'Endrar vi fleire ting samtidig, kan vi ikkje skilje verknaden av dei frå kvarandre. Då blir forsøket verdlaust.'],
  },
  ingvildWaiting: ['ingvild', 'Kaja har korta til ordlikninga. Ho sit ved benken ved vindauget.'],
  kaja1: [
    ['kaja', 'Eg har skrive alle målingane inn i tabellen. Men kva er det eigentleg planta gjer med lyset?'],
    ['ingvild', 'Fotosyntesen kan vi skrive som ei ordlikning. Kaja, har du korta?'],
    ['kaja', 'Her! Legg dei på rett side av pila.'],
  ],
  likning: {
    by: 'kaja',
    prompt: 'Lag ordlikninga for fotosyntesen. Kva går inn, og kva kjem ut?',
    cards: ['karbondioksid', 'vatn', 'lysenergi', 'glukose (sukker)', 'oksygen', 'nitrogen', 'salt'],
    left: ['karbondioksid', 'vatn', 'lysenergi'],
    right: ['glukose (sukker)', 'oksygen'],
    wrong: 'Den passar ikkje der. Tenk: kva tek planta inn, og kva lagar ho?',
    done: 'Karbondioksid + vatn + lysenergi → glukose + oksygen. Det er fotosyntesen!',
  },
  skriv: {
    by: 'ingvild',
    prompt: 'Forklar med eigne ord: Kva er fotosyntese, og kva viste forsøket vårt? (2–3 setningar)',
    min: 40, key: 'fotosyntese', need: 3,
    concepts: [
      { label: 'lys', stems: ['lys'] },
      { label: 'karbondioksid', stems: ['karbondioksid', 'co2', 'co₂'] },
      { label: 'vatn', stems: ['vann', 'vatn'] },
      { label: 'glukose (sukker)', stems: ['glukose', 'sukker', 'druesukker'] },
      { label: 'oksygen', stems: ['oksygen', 'o2', 'o₂'] },
    ],
    hint: 'Godt i gang! Kan du òg få med {missing}? Du kan endre teksten og sende han på nytt.',
    praise: 'Flott forklart – du brukte {n} fagord. Teksten er lagra i forskarloggen din.',
    thanks: 'Takk! Teksten er lagra i forskarloggen din, og vi ser på han saman seinare.',
  },
  outro: [
    ['ingvild', 'Algane og plantane i Myrtjernet lagar mat av lys, vatn og karbondioksid. Og dei lagar oksygen til alle dei andre.'],
    ['ingvild', 'Det er fotosyntesen som held heile næringsnettet i gang. Utan produsentane – ikkje noko tjern.'],
  ],
  exitFade: 'Timen er slutt. Dere tar av brillene og går ut i høstlufta.',
  choiceText: 'På naturfagrommet viste du at mer lys gir flere oksygenbobler fra vasspesten – og du forklarte fotosyntesen med egne ord.',
  // objectives per quest step (keys are step_<step>, so they are not read as speakers)
  obj: {
    step_skole: 'Gå til naturfagrommet på skolen.',
    step_briller: 'Ta på deg vernebriller – de henger ved døra.',
    step_benk: 'Gå fram til forsøksbenken.',
    step_kaja: 'Snakk med Kaja om ordlikningen.',
    step_ute: 'Gå inn på naturfagrommet igjen (døra på skolen).',
  },
};
