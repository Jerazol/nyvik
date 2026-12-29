// Tidsglimt for KRLE 8. trinn, akt I – Undringa (valgfrie fordypninger ved de blå steinene).
// Årstall og opplysninger står på faktalista (docs/fakta/krle8_undring.json) og må faktasjekkes.
export default {
  hule: {
    year: 'Rundt 380 fvt', place: 'Akademiet i Athen',
    pics: ['img/g_hule.svg'],
    slides: [
      ['forteller', 'Steinen lyser. Du sitter i en olivenlund utenfor Athen, ved skolen som Platon grunnla: Akademiet. Sokrates har vært død i mange år.'],
      ['forteller', 'Platon var elev av Sokrates. Han skrev samtaler der Sokrates er hovedpersonen. En av de mest kjente er en lignelse om en hule.'],
      ['forteller', 'Tenk deg mennesker som har sittet lenket i en hule hele livet, med ansiktet mot veggen. Bak dem brenner et bål. Alt de ser, er skygger på veggen.'],
      ['forteller', 'For dem er skyggene hele virkeligheten. Så blir én av dem sluppet fri. Han ser bålet, går ut av hulen og blir blendet av sola. Langsomt skjønner han at skyggene bare var skygger.'],
      ['forteller', 'Når han går tilbake for å fortelle de andre, ler de av ham. De vil ikke ut. Platon mente at filosofien er veien ut av hulen – og at den kan være ubehagelig.'],
    ],
    q: {
      by: 'forteller', q: 'Hva står skyggene på veggen for i hulelignelsen?',
      options: [
        'Det vi tar for gitt uten å ha undersøkt det',
        'Mareritt som folk har om natta',
        'Hvordan man laget kino i oldtiden',
        'At det er farlig å gå inn i huler',
      ],
      correct: 0,
      explain: 'Lignelsen handler om forskjellen på å tro at man vet og å undersøke. Den som stiller spørsmål, kan oppdage at bildet var for lite.',
      why: [null,
        'Fangene i hula sover ikke – de er våkne og tror skyggene er hele virkeligheten. Det handler om hva vi tror vi vet.',
        'Platon levde lenge før kino fantes. Skyggene er et bilde på noe, ikke en beskrivelse av en teknikk.',
        'Hula er ikke en advarsel om ekte huler. Den er et bilde på hvordan vi kan være «fanget» i det vi tar for gitt.'],
    },
    term: 'hulelignelsen',
  },
  filosofer: {
    year: '469–322 fvt', place: 'Athen',
    pics: ['img/g_filosofer.svg'],
    slides: [
      ['forteller', 'Steinen lyser. Tre generasjoner filosofer i Athen står foran deg, som en stafett der hver gir pinnen videre.'],
      ['forteller', 'Sokrates skrev ingenting. Han spurte folk på torget og ble dømt til døden i 399 fvt.'],
      ['forteller', 'Platon var elev av Sokrates. Han skrev ned samtalene og grunnla Akademiet, en av de første skolene for filosofi og vitenskap i Europa.'],
      ['forteller', 'Aristoteles var elev av Platon, men var uenig med læreren sin om mye. Han studerte alt fra dyr og planter til politikk og logikk, og var lærer for den unge Aleksander den store.'],
      ['forteller', 'Tankene deres ble tatt vare på og diskutert av lærde i den muslimske verden, blant jøder og blant kristne i Europa. De har preget vestlig filosofi helt fram til i dag.'],
    ],
    q: {
      by: 'forteller', q: 'I hvilken rekkefølge levde de tre filosofene?',
      options: ['Sokrates, Platon, Aristoteles', 'Aristoteles, Platon, Sokrates', 'Platon, Sokrates, Aristoteles', 'De levde samtidig og møttes aldri'],
      correct: 0,
      explain: 'Sokrates var læreren til Platon, og Platon var læreren til Aristoteles.',
      why: [null,
        'Det er baklengs. Aristoteles var den yngste – han ble født etter at Sokrates var død.',
        'Platon var elev av Sokrates, så Sokrates må ha levd først.',
        'De møttes faktisk: Platon gikk i lære hos Sokrates, og Aristoteles studerte hos Platon i Akademiet.'],
    },
    term: 'platon',
  },
};
