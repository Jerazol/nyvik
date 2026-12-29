// Tidsglimt for naturfag 8. trinn, akt 2 (valgfrie fordypninger ved de blå steinene).
// Tallene står på faktalista (docs/fakta/nat8_forskar.json) og må faktasjekkes.
export default {
  semmelweis: {
    year: '1847', place: 'Wien',
    slides: [
      ['forteller', 'Steinen lyser. Du står i en lang sykehuskorridor i Wien i 1847. Den unge legen Ignaz Semmelweis er bekymret.'],
      ['forteller', 'Sykehuset har to fødeavdelinger. På den der legestudentene jobber, dør mange flere mødre av barselfeber enn på den der jordmødrene jobber. Hvorfor?'],
      ['forteller', 'Så dør en kollega av Semmelweis etter å ha skåret seg i fingeren under en obduksjon. Han får de samme tegnene på sykdom som mødrene.'],
      ['forteller', 'Semmelweis lager en hypotese: Legene og studentene går rett fra obduksjoner til fødsler og bærer med seg noe fra de døde på hendene.'],
      ['forteller', 'Han tester den: Alle må vaske hendene i klorkalk før de undersøker en fødende. Dødeligheten på avdelingen faller kraftig, til omtrent samme nivå som hos jordmødrene.'],
      ['forteller', 'Likevel ble han ikke trodd. Mange leger likte ikke tanken på at de selv spredte sykdom, og Semmelweis kunne ikke forklare hva «noe» var. Det skjønte man først senere, da forskere viste at bakterier gir sykdom.'],
    ],
    q: {
      by: 'forteller', q: 'Hvordan testet Semmelweis hypotesen sin?',
      options: ['Han lot alle vaske hendene i klorkalk og sammenlignet dødeligheten før og etter', 'Han spurte legene hva de trodde', 'Han leste om det i en bok', 'Han stengte den ene avdelingen'],
      correct: 0,
      explain: 'Han endret én ting – håndvasken – og målte hva som skjedde. Dataene var tydelige, men det tok tid før andre godtok forklaringen.',
      why: [null,
        'Mange leger trodde ikke på ham, så det hjalp ikke å spørre dem. En hypotese testes med målinger, ikke meninger.',
        'Ingen hadde skrevet om dette før. Han måtte finne ut av det selv med et forsøk.',
        'Begge avdelingene var i drift. Han endret noe legene gjorde, og sammenlignet tallene.'],
    },
    term: 'hypotese',
  },
  forskning: {
    slides: [
      ['forteller', 'Steinen viser deg en sirkel av bilder. Slik blir forskning til – omtrent som det dere har gjort i høst, bare større.'],
      ['forteller', '1. Noen undrer seg og stiller et spørsmål. 2. De leser hva andre har funnet ut før. 3. De lager en hypotese og planlegger et forsøk eller en undersøkelse.'],
      ['forteller', '4. De samler data og ser om dataene støtter hypotesen. 5. De skriver en artikkel med metode, resultater og feilkilder – som en stor labrapport.'],
      ['forteller', '6. Før artikkelen blir publisert, leser andre forskere den og leter etter svake punkter. Det kalles fagfellevurdering.'],
      ['forteller', '7. Andre gjentar forsøket. Får de samme svar, blir vi sikrere. Får de et annet svar, blir det nye spørsmål – og sirkelen starter på nytt.'],
    ],
    q: {
      by: 'forteller', q: 'Hva er en fagfellevurdering?',
      options: ['At andre forskere vurderer en undersøkelse før den blir publisert', 'At forskeren selv sier at alt er riktig', 'At en avis skriver om forskningen', 'At forsøket blir gjort én gang'],
      correct: 0,
      explain: 'Fagfeller er andre forskere på samme fagfelt. De kan finne feil og svakheter som forskeren selv ikke så.',
      why: [null,
        'Det er nettopp poenget at noen andre enn forskeren selv sjekker arbeidet.',
        'En avis skriver ofte om forskning etter at den er publisert. Vurderingen gjøres av andre forskere.',
        'Fagfellevurdering handler om at noen leser og vurderer arbeidet. Å gjøre forsøket én gang er noe annet.'],
    },
    term: 'fagfellevurdering',
  },
  fullmane: {
    slides: [
      ['forteller', 'Steinen lyser blått, og over deg står en stor, rund fullmåne. Mange tror at fullmånen gjør folk og dyr urolige.'],
      ['forteller', 'Forskere har undersøkt dette mange ganger: antall pasienter på legevakter, ulykker, fødsler og uro på skoler på dager med og uten fullmåne.'],
      ['forteller', 'De fleste store undersøkelsene finner ingen tydelig sammenheng. Noen enkelte studier har funnet små forskjeller, men de har ofte ikke latt seg gjenta.'],
      ['forteller', 'Hvorfor tror så mange likevel på det? Vi legger lettere merke til en urolig kveld når det er fullmåne – og glemmer alle de urolige kveldene uten.'],
      ['forteller', 'Derfor teller forskere i stedet for å huske: mange dager, med og uten fullmåne, og samme måte å telle på.'],
    ],
    q: {
      by: 'forteller', q: 'Hvorfor tror mange at fullmånen gjør folk urolige, selv om de fleste undersøkelser ikke finner noen sammenheng?',
      options: ['Vi husker urolige dager med fullmåne bedre enn urolige dager uten', 'Fordi månen trekker i blodet vårt', 'Fordi alle undersøkelsene er feil', 'Fordi det er mørkere når det er fullmåne'],
      correct: 0,
      explain: 'Hukommelsen vår plukker ut det som passer med det vi tror. Derfor trenger vi målinger – mange av dem.',
      why: [null,
        'Tidevannskraften fra månen merkes bare på store hav, ikke i en liten kropp. Og den er like sterk ved nymåne som ved fullmåne.',
        'Mange store undersøkelser fra ulike land har kommet til samme svar. Det er lite trolig at alle er feil.',
        'Det er motsatt: fullmånen lyser opp natta, så det er lysere enn ellers.'],
    },
    term: 'observasjon',
  },
};
