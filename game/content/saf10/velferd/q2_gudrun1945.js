// Oppdrag 2: Gudruns 1945 – gjenreisingen, livet før velferdsstaten, og reformene som bygde den.
// Gudrun, Ingrid og spilleren er i vertsfamilien (bokmål). Marta (fiskarfamilien) og Tormod (smedfamilien)
// skriver nynorsk, Anton (tilflytterne) bokmål – slik slektene deres alltid har gjort.
export default {
  title: 'Gudruns 1945',
  atStone: [
    ['gudrun', 'Lovsteinen. Bestemor mi sa at den husker alt som har skjedd i Nyvik.'],
    ['gudrun', 'Legg hånda di på steinen. Så skal du få se Nyvik slik jeg husker det – sommeren 1945.'],
  ],
  portal: ['1945', 'Nyvik etter krigen'],
  arrive: [
    ['forteller', 'Krigen er over. Mange hus i Nyvik brant, og flere familier bor trangt i brakker mens byen bygges opp igjen.'],
    ['forteller', 'Det er fortsatt rasjonering. Sukker, kaffe og klær får du bare kjøpe med rasjoneringskort.'],
    ['gudrun_ung', 'Hei! Er du ny her? Jeg heter Gudrun. Mamma deler ut mat ved brakka. Kom!'],
  ],
  ingrid1: [
    ['ingrid', 'Godt at du kom. Vi har fått litt ekstra mat fra kaia, og noen trenger den mer enn andre.'],
    ['ingrid', 'Bær en matpakke til gamle Anton, til Marta og til Tormod. De har ingen andre som kan hjelpe dem.'],
  ],
  carry: 'Matpakker ({n})',
  // Hver mottaker viser hvordan livet var uten velferdsstat
  give: {
    anton: [
      ['anton', 'Til meg? Takk skal du ha.'],
      ['anton', 'Jeg var på sjøen i femti år. Nå er jeg for gammel, og jeg får bare litt alderstrygd. Den rekker ikke.'],
      ['anton', 'Resten må fattigkassa ta seg av. Jeg må stå med lua i hånda og be. Det er det verste.'],
    ],
    marta: [
      ['marta', 'Å, takk! Ungane har ikkje fått kjøt på ei veke.'],
      ['marta', 'Mannen min forsvann på havet i fjor vinter. No er det berre eg og fire ungar.'],
      ['marta', 'Eg vaskar golv for folk om kveldane. Men det rekk ikkje til både mat og sko.'],
    ],
    tormod: [
      ['tormod', 'Matpakke? Det trengst. Takk.'],
      ['tormod', 'Eg braut armen på anlegget i vår, då vi bygde opp att kaia. Sjukekassa betalar litt, men ikkje lenge.'],
      ['tormod', 'Om ikkje naboane hadde hjelpt oss, veit eg ikkje korleis det hadde gått.'],
    ],
  },
  gaveDone: ['forteller', 'Du har levert matpakkene. Gå tilbake til Ingrid ved brakka.'],
  ingrid2: [
    ['ingrid', 'Takk. Nå har du sett det selv: Den som blir gammel, syk eller alene, er avhengig av familie, naboer – eller fattigkassa.'],
    ['ingrid', 'Men det snakkes om noe nytt. At alle skal betale litt hver, så alle er trygge når noe skjer. Et samfunn der alle skal med.'],
  ],
  reforms: {
    by: 'forteller',
    text: 'Velferdsstaten ble bygd bit for bit etter krigen. Velg tre reformer, og se hva de betydde for Anton, Marta og Tormod.',
    options: [
      'Barnetrygd (1946)',
      'Syketrygd for alle arbeidstakere (1956)',
      'Alderstrygd for alle, uten behovsprøving (1957)',
      'Folketrygden samler trygdene (1967)',
      'Niårig skole for alle (1969)',
      'Lov om barnehager (1975)',
    ],
    effects: [
      ['forteller', 'Barnetrygd: Familier med barn får penger fra staten. Marta får råd til sko før vinteren – uten å be noen om hjelp.'],
      ['forteller', 'Syketrygd for alle: Arbeidstakere som blir syke, får sykepenger mens de er borte fra jobben. Tormod kan la armen gro i fred.'],
      ['forteller', 'Alderstrygd for alle: Alle gamle får pensjon, ikke bare de fattigste. Anton slipper å be fattigkassa om hjelp.'],
      ['forteller', 'Folketrygden: Pensjon, sykepenger og uføretrygd samles i én stor ordning som alle er med i – og alle betaler til.'],
      ['forteller', 'Niårig skole: Alle barn går ni år på skolen. Martas yngste kan ta utdanning, ikke bare begynne å jobbe på fiskebruket.'],
      ['forteller', 'Barnehager: Flere mødre kan jobbe. Familien får mer penger, og fellesskapet får mer skatt.'],
    ],
    after: ['forteller', 'I virkeligheten kom alle disse reformene – og mange flere. Velferdsstaten ble ikke bygd på én dag, men over flere tiår.'],
  },
  portalBack: ['I dag', 'Tilbake i Nyvik'],
  home: [
    ['gudrun', 'Nå har du sett det. Jeg var sju år den sommeren. Mamma delte ut mat til alle som trengte det.'],
    ['gudrun', 'Hun sa alltid: «Det er nok til alle hvis vi deler.» Det er vel det velferdsstaten er.'],
  ],
  q_hvorfor: {
    by: 'gudrun', q: 'Hvorfor ble velferdsstaten bygd ut etter 1945?',
    options: ['Etter krigen ville folk bygge et samfunn der ingen skulle falle utenfor – og økonomien vokste, så det var råd', 'Fordi Norge fant olje i 1945', 'Fordi kongen bestemte det alene', 'Fordi alle hadde blitt rike under krigen'],
    correct: 0, hint: 'Olja ble funnet mye senere, i 1969.',
    explain: 'Krigen hadde vist hvor mye folk trengte hverandre. Med vekst i økonomien kunne fellesskapet betale for trygghet for alle.',
    why: [null,
      'Olja ble funnet først i 1969, lenge etter at velferdsstaten begynte å bli bygd.',
      'Kongen bestemmer ikke politikken i Norge. Det var Stortinget og regjeringen som vedtok reformene.',
      'Krigen gjorde Norge fattigere – mange hus var brent, og det var rasjonering. Tenk på hva folk ønsket seg etter krigen.'],
  },
  outro: ['gudrun', 'Men husk: Velferdsstaten koster penger. Og det blir flere gamle som meg. Det er neste lekse sin det, tenker jeg.'],
  choiceText: 'I 1945 valgte du å se nærmere på:',
  obj: {
    stone: 'Bli med oldemor Gudrun til lovsteinen',
    ingrid: 'Snakk med Ingrid ved brakka',
    deliver: 'Lever matpakker til Anton, Marta og Tormod ({n} igjen)',
    reform: 'Gå tilbake til Ingrid ved brakka',
  },
};
