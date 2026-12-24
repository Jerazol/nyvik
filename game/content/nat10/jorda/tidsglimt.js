// Tidsglimt for naturfag 10. trinn, akt 1 – Jorda (valgfrie fordypninger ved de blå steinene).
// Tallene og årstallene står på faktalista (docs/fakta/nat10_jorda.json) og må faktasjekkes.
export default {
  lemaitre: {
    year: '1927', place: 'Belgia og USA',
    slides: [
      ['forteller', 'Steinen lyser. Du står i et arbeidsrom i Belgia i 1927. En prest og fysiker, Georges Lemaître, regner på Albert Einsteins likninger for tyngdekraften.'],
      ['forteller', 'Lemaître kommer fram til at universet ikke kan stå stille – det må utvide seg. Og hvis det utvider seg nå, må det ha vært mindre før. Han kaller begynnelsen «uratomet».'],
      ['forteller', 'I USA måler Edwin Hubble avstander til galakser. Han bygger på Henrietta Leavitt, som fant en måte å måle avstander med stjerner som pulserer, og på Vesto Slipher, som målte rødforskyvningen i lyset.'],
      ['forteller', 'I 1929 viser Hubble at jo lenger unna en galakse er, desto fortere fjerner den seg. Lemaître hadde regnet seg fram til den samme sammenhengen to år før.'],
      ['forteller', 'Navnet «Big Bang» kom først i 1949, fra astronomen Fred Hoyle – som ikke trodde på teorien. Siden 2018 anbefaler astronomene navnet Hubble–Lemaître-loven.'],
    ],
    q: {
      by: 'forteller', q: 'Hva fant Lemaître og Hubble ut?',
      options: ['At universet utvider seg', 'At sola er midt i universet', 'At jorda går rundt sola', 'At Melkeveien er den eneste galaksen'],
      correct: 0,
      explain: 'Lemaître regnet seg fram til det, og Hubble målte det: galaksene fjerner seg fra hverandre fordi universet utvider seg.',
    },
    term: 'bigbang',
  },
  wegener: {
    year: '1930', place: 'Innlandsisen på Grønland',
    slides: [
      ['forteller', 'Steinen lyser. Du står på innlandsisen på Grønland høsten 1930. Det er bitende kaldt. En mann i pelsklær sjekker hundene sine: Alfred Wegener.'],
      ['forteller', 'Wegener var meteorolog og polarforsker. Han var på Grønland for å måle været og isen. Men han er mest kjent for en helt annen idé.'],
      ['forteller', 'I 1912 la han fram at kontinentene en gang hadde hengt sammen i ett stort kontinent, som han senere kalte Pangea – og at de siden har drevet fra hverandre.'],
      ['forteller', 'Mange geologer avviste ideen. Hvordan skulle kontinenter kunne pløye seg gjennom havbunnen? Wegener hadde ikke noe godt svar.'],
      ['forteller', 'I november 1930 kom Wegener ikke tilbake fra en tur over isen. Han ble 50 år. Først rundt tretti år senere fikk forskerne bevisene som viste at han i hovedsak hadde hatt rett.'],
    ],
    q: {
      by: 'forteller', q: 'Hvorfor ble Wegeners idé avvist mens han levde?',
      options: ['Han kunne ikke forklare hva som fikk kontinentene til å flytte seg', 'Han hadde ingen observasjoner i det hele tatt', 'Han var ikke forsker', 'Det var forbudt å skrive om kontinenter'],
      correct: 0,
      explain: 'Wegener hadde mange gode observasjoner, men ingen mekanisme. Uten en forklaring på hvordan, trodde de fleste ikke på at det hadde skjedd.',
    },
    term: 'kontinentaldrift',
  },
  tharp: {
    year: '1950-tallet', place: 'New York',
    slides: [
      ['forteller', 'Steinen lyser. Du står på et kontor i New York tidlig på 1950-tallet. Bordet er dekket av lange papirremser med målinger av havdypet.'],
      ['forteller', 'Geologen Marie Tharp får ikke være med på forskningsskipene – det er ikke vanlig at kvinner får det ennå. Hun tegner kart ut fra målingene skipene tar med hjem.'],
      ['forteller', 'Midt i den midtatlantiske ryggen finner hun en dyp kløft som følger hele ryggen. Kanskje er det her havbunnen revner og glir fra hverandre?'],
      ['forteller', 'Kollegaen hennes, Bruce Heezen, trodde først ikke på henne. Men da de sammenlignet kartet med hvor jordskjelvene skjedde, passet det: skjelvene lå langs kløfta.'],
      ['forteller', 'Kartene til Tharp og Heezen lot folk se havbunnen for første gang. De ble et viktig bevis for platetektonikken.'],
    ],
    q: {
      by: 'forteller', q: 'Hva fant Marie Tharp midt i den midtatlantiske ryggen?',
      options: ['En dyp kløft der havbunnen glir fra hverandre', 'Et sunket kontinent', 'En stor innsjø under havbunnen', 'Ingenting – havbunnen var flat'],
      correct: 0,
      explain: 'Kløfta midt i ryggen er stedet der to plater glir fra hverandre og ny havbunn blir laget.',
    },
    term: 'midthavsrygg',
  },
  kaledon: {
    year: '420 millioner år siden', place: 'Over Nyvik',
    slides: [
      ['forteller', 'Steinen lyser. Du svever høyt over det som en gang skal bli Nyvik. Under deg ligger et smalt hav, Iapetushavet, mellom to kontinenter.'],
      ['forteller', 'Kontinentene nærmer seg hverandre med noen centimeter i året. Havbunnen synker ned under kanten av kontinentet, og det blir vulkaner langs kysten.'],
      ['forteller', 'Til slutt kolliderer de. Store flak av stein blir skjøvet langt inn over Baltika, lagt oppå hverandre som dyner. Geologene kaller dem skyvedekker.'],
      ['forteller', 'Fjellkjeden strekker seg gjennom det som i dag er Norge, Skottland og Øst-Grønland. Navnet kommer fra Caledonia, det latinske navnet på Skottland.'],
      ['forteller', 'Mye senere åpnet Atlanterhavet seg omtrent der det gamle havet lå, og delte fjellkjeden i to. Derfor finner geologer de samme bergartene i Norge og på Grønland.'],
    ],
    q: {
      by: 'forteller', q: 'Hvorfor finner geologer like bergarter i Norge og på Øst-Grønland?',
      options: ['De ble laget i den samme fjellkjeden før Atlanterhavet åpnet seg', 'Isen fraktet steinene over havet', 'Vikingene tok med seg stein hjem', 'Det er bare tilfeldig'],
      correct: 0,
      explain: 'Norge og Øst-Grønland var en gang deler av den samme fjellkjeden. Atlanterhavet åpnet seg og delte den.',
    },
    term: 'fjellkjede',
  },
};
