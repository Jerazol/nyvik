// Oppdrag 2 – Snublesteinene. En stille gate i byen med tre snublesteiner. Steinene i spillet har ikke navn:
// De ekte steinene har navnene til virkelige mennesker, og dem finner klassen sammen med læreren (se
// lærersiden). Ingen poeng, ingen tidtaking, ingen spørsmål med fasit. Ruth forteller om livet i dag.
export default {
  call: [
    ['forteller', 'Noen dager senere. Ruth har spurt om du vil bli med inn til byen en ettermiddag. Hun venter utenfor huset sitt.'],
  ],
  ruth: [
    ['ruth', 'Takk for at du blir med. Vi tar bussen inn til byen. Jeg skal vise deg en gate.'],
  ],
  tripFade: 'Bussen kjører inn til byen. Dere går av og går et stykke i stillhet.',
  arrive: [
    ['forteller', 'En helt vanlig gate. Folk går forbi med handleposer. En sykkel suser forbi.'],
    ['ruth', 'Se ned i fortauet, foran huset der borte. Ser du de små messingsteinene?'],
  ],
  stones: {
    gate_stein1: [
      ['forteller', 'En liten messingplate er felt ned i fortauet, ikke større enn en hånd. Det står «HER BODDE» øverst.'],
      ['ruth', 'Det heter snublesteiner. Du snubler ikke med føttene, men med tankene. Du stopper opp.'],
    ],
    gate_stein2: [
      ['forteller', 'Den neste steinen ligger tett inntil. Den forteller når mennesket ble arrestert, og når det ble deportert.'],
      ['ruth', 'Den 26. november 1942 ble over 500 jøder sendt fra Oslo med skipet Donau. Norsk politi var med på arrestasjonene.'],
    ],
    gate_stein3: [
      ['forteller', 'Den tredje steinen er for et barn.'],
      ['ruth', 'På de ekte steinene står navnet og fødselsåret. Her i spillet står det ikke navn. Navnene hører til virkelige mennesker, og dem skal dere finne sammen med læreren deres.'],
      ['ruth', 'Over 770 jøder ble deportert fra Norge. De fleste ble drept i Auschwitz. Bare noen få kom tilbake.'],
    ],
  },
  stonesDone: [
    ['ruth', 'Mange jøder i Norge kom seg unna. Rundt tusen flyktet til Sverige, ofte hjulpet av helt vanlige folk og av motstandsfolk.'],
    ['ruth', 'Ved muren der borte pleier folk å legge små steiner. Det er en jødisk skikk når man besøker en grav eller et minnested.'],
  ],
  minne: {
    by: 'forteller', text: 'Du står ved den lave muren. Det ligger allerede noen små steiner der. Hva gjør du?',
    options: ['Jeg legger en liten stein på muren', 'Jeg står stille en stund', 'Jeg spør Ruth hvorfor man legger steiner'],
  },
  minneReply: [
    [['forteller', 'Du finner en liten, glatt stein og legger den forsiktig ved siden av de andre.'], ['ruth', 'Takk. Det betyr at noen har vært her og husket.']],
    [['forteller', 'Du står stille. Trafikken går forbi. Ruth står ved siden av deg uten å si noe.'], ['ruth', 'Det er også en måte å huske på.']],
    [['ruth', 'Blomster visner, men steiner blir liggende. Det er en gammel skikk. Mange forklarer det slik: Minnet skal vare.'], ['forteller', 'Ruth legger en liten stein på muren. Du gjør det samme.']],
  ],
  benk: [
    ['ruth', 'Kom, la oss sette oss litt.'],
    ['ruth', 'Jeg kommer hit av og til. Ikke for å være trist hele tiden, men fordi jeg vil at noen skal huske.'],
    ['ruth', 'Jeg er født lenge etter krigen. Jeg har et godt liv i Norge. Men jeg kjenner folk som fortsatt ikke vil at andre skal vite at de er jøder.'],
  ],
  sporsmal: {
    by: 'forteller', text: 'Hva vil du si til Ruth?',
    options: ['Hvorfor er det viktig å huske?', 'Er det fortsatt fordommer mot jøder i dag?', 'Jeg vet ikke helt hva jeg skal si.'],
  },
  sporsmalReply: [
    [['ruth', 'Fordi det skjedde her, blant vanlige folk, i en vanlig gate. Hvis vi glemmer det, blir det lettere å la det skje igjen. Det gjelder alle minoriteter, ikke bare jøder.']],
    [['ruth', 'Ja, dessverre. Det kalles antisemittisme. Det kan være stygge ord på nettet, konspirasjonsteorier, eller at noen må ha vakt utenfor synagogen. Men jeg opplever også mye godhet.']],
    [['ruth', 'Det er helt i orden. Det er ikke alltid man trenger å si noe. At du ble med, er nok.']],
  ],
  home: [
    ['ruth', 'Takk for at du ble med i dag. Neste gang skal dere til museet med klassen, sier Noa.'],
  ],
  homeFade: 'Dere tar bussen tilbake til Nyvik. Det er blitt mørkt.',
  choiceText: 'Gikk til snublesteinene sammen med Ruth og snakket med henne på benken.',
  obj: {
    step_ruth: 'Snakk med Ruth utenfor huset til familien Stern.',
    step_steiner: 'Se på snublesteinene i fortauet ({n} av 3).',
    step_minne: 'Gå til den lave muren.',
    step_benk: 'Sett deg på benken sammen med Ruth.',
  },
};
