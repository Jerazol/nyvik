// Tidsglimt for 10. trinn, akt 1 (valgfrie fordypninger ved de blå steinene).
export default {
  gerhardsen: {
    year: '1945–1965', place: 'Gjenreisingen',
    slides: [
      ['forteller', 'Steinen lyser. Du står i en byggegrop i 1950. Overalt bygges det: boliger, skoler, sykehus og kraftverk.'],
      ['forteller', 'Statsministeren heter Einar Gerhardsen. Han var statsminister i til sammen 17 år, og mange kalte ham «landsfaderen».'],
      ['forteller', 'Etter krigen tok staten en mye større rolle. Mange mente at fellesskapet skulle sørge for at ingen falt utenfor – ikke bare familien og fattigkassa.'],
      ['forteller', 'Barnetrygden kom i 1946. Senere kom folketrygden i 1967. Velferdsstaten ble bygd bit for bit, gjennom mange år og av mange regjeringer.'],
    ],
    q: {
      by: 'forteller', q: 'Hvem var statsminister i de fleste årene etter andre verdenskrig?',
      options: ['Einar Gerhardsen', 'Gro Harlem Brundtland', 'Christian Michelsen', 'Erna Solberg'],
      correct: 0, explain: 'Einar Gerhardsen ledet regjeringen i til sammen 17 år, i perioden fra 1945 til 1965.',
      why: [null,
        'Gro Harlem Brundtland var statsminister på 1980- og 1990-tallet, mye senere.',
        'Christian Michelsen var statsminister da unionen med Sverige ble oppløst i 1905.',
        'Erna Solberg var statsminister fra 2013 til 2021.'],
    },
    term: 'gerhardsen',
  },
  oljefondet: {
    year: 'Oljefondet', place: 'Norges Bank',
    slides: [
      ['forteller', 'Steinen lyser. Du står foran en skjerm med et tall som aldri står stille. Det er verdien av oljefondet.'],
      ['forteller', 'Oljefondet – egentlig Statens pensjonsfond utland – ble opprettet i 1990. De første pengene ble satt inn i 1996.'],
      ['forteller', 'Pengene fra olje og gass blir ikke brukt med en gang. De investeres i aksjer, obligasjoner og eiendom over hele verden. I 2024 var fondet verdt rundt 19 000 milliarder kroner.'],
      ['forteller', 'Handlingsregelen sier at staten hvert år kan bruke omtrent det fondet forventes å tjene – i dag tre prosent av verdien.'],
    ],
    interactive: 'oljefond',
    choice: {
      text: 'Du er finansminister for en dag. Hvor mye av fondet vil du bruke på statsbudsjettet i år?',
      options: ['Tre prosent – som handlingsregelen sier', 'Ti prosent – vi trenger pengene nå'],
      results: [
        [['forteller', 'Fondet vokser videre, og også barnebarna dine får glede av oljepengene.']],
        [['forteller', 'Det blir penger til mye nå. Men fondet krymper, prisene kan stige når så mye penger kommer ut i økonomien på en gang, og om noen tiår er det lite igjen til dem som kommer etter.']],
      ],
    },
    after: [['forteller', 'Oljefondet er spart for framtidige generasjoner. Derfor er reglene for hvor mye vi kan bruke, strenge.']],
    q: {
      by: 'forteller', q: 'Hva sier handlingsregelen?',
      options: ['At staten hvert år kan bruke omtrent det fondet forventes å tjene, i dag tre prosent', 'At alle oljepengene skal brukes med en gang', 'At fondet aldri kan brukes', 'At hver innbygger får utbetalt sin del av fondet'],
      correct: 0, explain: 'Slik skal også framtidige generasjoner få glede av inntektene fra olje og gass.',
      why: [null,
        'Da ville pengene raskt vært brukt opp, og de som kommer etter oss, ville fått lite.',
        'Fondet brukes litt hvert år på statsbudsjettet. Regelen sier hvor mye.',
        'Ingen får utbetalt penger fra fondet direkte. Pengene går inn i statsbudsjettet.'],
    },
    term: 'oljefondet',
  },
  verden: {
    year: 'Velferd i verden', place: 'Tre land',
    slides: [
      ['forteller', 'Steinen lyser, og du ser tre familier i tre land. Alle tre har et barn som brekker beinet.'],
      ['forteller', 'I Norge går familien til legevakta. Behandlingen betales i hovedsak av fellesskapet gjennom skatt. Den nordiske modellen bygger på at mye av velferden er for alle.'],
      ['forteller', 'I USA har mange helseforsikring gjennom jobben. De som ikke har god forsikring, kan få en stor regning. Skattene er lavere, men mer må man betale selv.'],
      ['forteller', 'I land med lite offentlig velferd må familien betale alt selv – eller låne. Har man ikke penger og ingen familie som kan hjelpe, får man kanskje ingen behandling.'],
    ],
    q: {
      by: 'forteller', q: 'Hva kjennetegner den nordiske velferdsmodellen?',
      options: ['Mye av velferden gjelder alle, og den betales i hovedsak med skatt', 'Alle må kjøpe sin egen forsikring', 'Bare familien har ansvar for de syke og gamle', 'Velferden betales av private veldedige organisasjoner'],
      correct: 0, explain: 'Høy skatt og brede, universelle ordninger er kjernen i den nordiske modellen.',
      why: [null,
        'Det ligner mer på USA, der mange har helseforsikring gjennom jobben.',
        'Slik er det i land med lite offentlig velferd. I Norden tar fellesskapet et stort ansvar.',
        'Frivillige organisasjoner gjør mye godt, men i Norden betales det meste av velferden på en annen måte.'],
    },
    term: 'nordisk_modell',
  },
};
