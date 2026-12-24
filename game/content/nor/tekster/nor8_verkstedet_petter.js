// Petters fortelling (norsk 8, akt 3, q5 «Les andres»). Skrevet for spillet med typiske svakheter for en
// 8.-klassing som liker replikker: mye prat, lite skildring, få avsnitt – og tre feil i midtpartiet som
// eleven skal finne (s6 mangler stor bokstav, s7 er en replikk uten tankestrek eller anførselstegn, s8 har
// to personer som snakker på samme linje). Bokmål, fordi Petter skriver bokmål.
export default {
  id: 'nor8_fotballkampen', title: 'Den siste kampen', byline: 'Petter, 8. trinn', by: 'petter', kind: 'skjønnlitteratur', genre: 'Fortelling (utkast)', standard: 'nb', words: 150, aims: [12],
  pages: [
    [
      { p: [['s1', '– Nå må vi vinne, sa treneren.']] },
      { p: [['s2', '– Vi vinner alltid, sa Jonas.']] },
      { p: [['s3', '– Ikke mot Nordvika, sa jeg.']] },
      { p: [['s4', 'Så gikk vi ut på banen.'], ['s5', 'Det var den siste kampen i serien, og hvis vi tapte, var sesongen over.']] },
      { p: [['s6', 'etter ti minutter scoret Nordvika.'], ['s7', 'Treneren ropte kom igjen gutter.']] },
      { p: [['s8', '– Pass til meg! – Jeg kan ikke, han står i veien!']] },
      { p: [['s9', 'Jonas løp alt han kunne, men ballen gikk rett i stolpen.']] },
      { p: [['s10', 'I andre omgang scoret jeg to mål, og vi vant 2–1.']] },
      { p: [['s11', '– Det var den beste kampen i hele mitt liv, sa jeg.']] },
      { p: [['s12', 'Så dro vi hjem og spiste pizza.']] },
    ],
  ],
  errors: ['s6', 's7', 's8'],
};
