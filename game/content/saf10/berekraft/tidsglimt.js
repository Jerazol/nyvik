// Tidsglimt i 10. trinn, akt 3: valgfrie dypdykk. Begge er virkelige hendelser – kilder og status
// i docs/fakta/saf10_berekraft.json.
export default {
  brundtland: {
    year: '1987', place: 'Vår felles framtid',
    slides: [
      ['forteller', 'Steinen lyser, og du står i en stor konferansesal i 1987. En FN-kommisjon for miljø og utvikling legger fram rapporten sin.'],
      ['forteller', 'Lederen for kommisjonen er Gro Harlem Brundtland, som også var Norges statsminister. Derfor kalles rapporten ofte Brundtland-rapporten. Den heter «Vår felles framtid».'],
      ['forteller', 'Rapporten sier at verden ikke kan fortsette som før. Fattigdom og miljøproblemer henger sammen og må løses sammen.'],
      ['forteller', 'Her blir bærekraftig utvikling definert: utvikling som dekker dagens behov, uten å ødelegge mulighetene for at kommende generasjoner skal få dekket sine behov.'],
    ],
    q: {
      by: 'forteller', q: 'Hva er Brundtland-rapporten kjent for?',
      options: ['Den definerte begrepet bærekraftig utvikling', 'Den var Norges første grunnlov', 'Den bestemte at Norge skulle bygge vindkraft', 'Den startet FN'],
      correct: 0, explain: 'Definisjonen fra 1987 brukes fortsatt. FNs bærekraftsmål fra 2015 bygger videre på den.',
      why: [null,
        'Grunnloven er fra 1814. Rapporten kom i 1987 og handlet om miljø og utvikling i hele verden.',
        'Rapporten bestemte ingenting for Norge alene. Den handlet om hele verden og en ny måte å tenke utvikling på.',
        'FN ble startet i 1945. Rapporten kom mye senere, fra en kommisjon i FN.'],
    },
    term: 'brundtland',
  },
  alta: {
    year: '1979–1982', place: 'Altaelva i Finnmark',
    slides: [
      ['forteller', 'Steinen lyser. Du står ved en stor elv i Finnmark. Det er slutten av 1970-tallet.'],
      ['forteller', 'Staten vil demme opp Altaelva for å bygge et kraftverk. Mange samer og miljøvernere protesterer: Utbyggingen truer reinbeite, laksefiske og natur.'],
      ['forteller', 'Noen samer sultestreiker utenfor Stortinget i Oslo. Ved anleggsveien lenker demonstranter seg fast for å stoppe arbeidet. Politiet bærer dem bort.'],
      ['forteller', 'Kraftverket ble bygd likevel. Men Alta-saken fikk mange til å se at samene hadde rettigheter som var blitt oversett. Etter saken kom en samelov, og i 1989 ble Sametinget åpnet.'],
    ],
    q: {
      by: 'forteller', q: 'Hvorfor ble Alta-saken viktig?',
      options: ['Den fikk mange til å ta samenes rettigheter mer på alvor', 'Den stoppet all kraftutbygging i Norge', 'Den ga Norge stemmerett for kvinner', 'Den ga samene vetorett over all utbygging'],
      correct: 0, explain: 'Alta-saken er et eksempel på en interessekonflikt mellom naturinngrep, næring og urfolks rettigheter – det samme temaet som striden om Storfjellet.',
      why: [null,
        'Kraftverket i Alta ble bygd likevel, og Norge har bygd ut mye kraft etterpå.',
        'Kvinner fikk stemmerett i Norge i 1913, lenge før Alta-saken.',
        'Samene har ikke vetorett. Men saken ga dem sterkere rett til å bli hørt i saker som angår dem.'],
    },
    term: 'altasaken',
  },
};
