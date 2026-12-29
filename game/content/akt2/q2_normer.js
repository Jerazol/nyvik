// Oppdrag 2: Uskrevne regler (normer, formelle og uformelle)
export default {
  title: 'Uskrevne regler',
  sigrid1: [
    ['sigrid', 'Så du er den nye i huset til Gunhild. Velkomen til Nyvik. Eg er Sigrid, den eldste her.'],
    ['sigrid', 'Ser du steinen? Her har vi rissa inn lovene våre. Dei er skrivne reglar – vi kallar dei formelle normer.'],
    ['sigrid', 'Bryt du ei lov, kan vakta Halvor gje deg bot. Det er ein formell straff.'],
    ['sigrid', 'Men dei fleste reglane i Nyvik er ikkje skrivne ned nokon stad. Dei lærer du berre ved å sjå på andre – eller ved å trø feil.'],
    ['sigrid', 'No er du innbyggjar i Nyvik. Gå rundt i bygda og finn fire uskrivne reglar. Så snakkar vi saman igjen.'],
  ],
  laws: [
    ['forteller', 'Du leser runene på lovsteinen. Lovene i Nyvik:'],
    ['forteller', '1. Den som stjeler, skal betale bot.\n2. Alle skal hjelpe til når kornet skal i hus.\n3. Ingen skal tenne bål i skogen når det er tørt.'],
  ],
  oldRules: 'Øverst på steinen, nesten slitt bort av vær og vind, står de eldste tegnene – reglene flokken hogg inn etter stormnatten:',
  lawCards: ['Den som stjeler, skal betale bot.', 'Alle skal hjelpe til når kornet skal i hus.', 'Ingen skal tenne bål i skogen når det er tørt.'],
  lawsChoice: 'Lovene på lovsteinen:',
  tips: 'Tips: Prøv brønnen, døra til Halvor, høgsetet ved bålet og bordet hos Gunhild.',
  // De fire uskrevne normene. «follow» = du fulgte normen, «break» = du brøt den.
  // Sanksjonene du opplever havner i notatboka di og brukes senere.
  norms: {
    well: {
      card: 'Vi venter på tur i kø.',
      prompt: 'To naboer står og venter ved brønnen. Hva gjør du?',
      options: ['Stiller meg bakerst i køen', 'Går rett frem og fyller bøtta mi'],
      follow: [['per', 'Takk for at du venter. Det er ikke alle som gjør det.']],
      break: [['per', 'Hei! Det er kø her, vet du!'], ['kari', 'Nokon har visst ikkje lært å vente på tur.']],
      sanctionFollow: 'Per takket deg for at du ventet i køen',
      sanctionBreak: 'Folk i brønnkøen kjeftet på deg',
    },
    door_vakt: {
      card: 'Vi banker på før vi går inn i andres hus.',
      prompt: 'Du står ved døra til Halvor. Hva gjør du?',
      options: ['Banker på og venter', 'Går rett inn'],
      follow: [['halvor', 'Kom inn! Takk for at du banka på.']],
      break: [['halvor', 'Hei! Her bankar ein på før ein går inn i huset til folk!']],
      sanctionFollow: 'Halvor ønsket deg hjertelig velkommen',
      sanctionBreak: 'Halvor ble sur fordi du ikke banket på',
    },
    seat: {
      good: 1, // her er det svar nr. 2 som følger normen
      card: 'Vi gir de eldste de beste plassene.',
      prompt: 'Den flotteste stolen ved bålet er ledig. Hva gjør du?',
      options: ['Setter meg i den flotte stolen', 'Spør om plassen er ledig'],
      follow: [['sigrid', 'Takk for at du spurde. Det er høgsetet – der sit den eldste. Men benken er god nok for oss andre.']],
      break: [['sigrid', 'Hm! Det er høgsetet, det. Der sit berre den eldste i bygda. Reis deg, er du snill.']],
      sanctionFollow: 'Sigrid smilte og takket deg for at du spurte',
      sanctionBreak: 'Sigrid så strengt på deg og ba deg reise deg',
    },
    table: {
      card: 'Vi sier «takk for maten».',
      prompt: 'Gunhild har laget kveldsmat: fisk og flatbrød. Når du er ferdig, …',
      options: ['… sier jeg «takk for maten»', '… reiser jeg meg og går'],
      follow: [['gunhild', 'Velbekomme! Du har gode manerer, ser jeg.']],
      break: [['ylva', 'Du sa ikke takk for maten!'], ['gunhild', 'Hos oss sier vi takk for maten. Det viser at man setter pris på det.']],
      sanctionFollow: 'Gunhild roste manerene dine',
      sanctionBreak: 'Gunhild irettesatte deg ved middagsbordet',
    },
  },
  sigrid2: [
    ['sigrid', 'Du har funne fire uskrivne reglar. Og nokre av dei fann du kanskje ved å trø litt feil?'],
    ['sigrid', 'Det er slik dei fleste lærer normer. Lat oss sjå om du kan skilje dei frå lovene.'],
  ],
  sort_normer: {
    by: 'sigrid', prompt: 'Sorter normene frå notatboka di: Er dei skrivne ned (formelle) eller uskrivne (uformelle)?',
    categories: ['Formell – skriven', 'Uformell – uskriven'],
    explain: 'Formelle normer er skrivne ned i lover og reglar. Uformelle normer er uskrivne – men vi følgjer dei likevel.',
  },
  q_norm: {
    by: 'sigrid', q: 'Kva er ei norm?',
    options: ['Ein regel eller ei forventing om korleis vi bør oppføre oss', 'Ein straff for å gjere noko gale', 'Eit anna ord for ei lov', 'Ein vane berre éin person har'],
    correct: 0, explain: 'Normer er reglar for oppførsel. Nokre er skrivne lover, men dei fleste er uskrivne.',
    why: [null,
      'Ein straff er det som kan skje når nokon bryt ei norm. Sjølve norma er noko anna.',
      'Lover er berre dei skrivne normene. Mange normer er uskrivne, som å seie takk for maten.',
      'Ei norm er noko mange i ein gruppe er samde om, ikkje noko berre éin person gjer.'],
  },
  outro: [
    ['sigrid', 'Godt. Hugs: Lovene står i steinen. Resten står i hjarta til folk.'],
    ['sigrid', 'Ser du den blå steinen som lyser ved skogkanten i vest? Han viser glimt frå andre tider. Gå dit om du vil sjå korleis normer har endra seg.'],
  ],
  obj: {
    start: 'Snakk med gamle Sigrid ved lovsteinen',
    hunt: 'Finn fire uskrevne regler i bygda',
    laws: 'Les lovsteinen',
    tips: 'Tips: brønnen, døra til Halvor, høgsetet og bordet hos Gunhild',
    back: 'Gå tilbake til Sigrid',
  },
};
