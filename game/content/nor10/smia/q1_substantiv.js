// Oppdrag 1: Substantiv (uke 38). Møt Tiril og Even ved Smia, og smi substantiva til prisskilta saman med Olav:
// kjønn og dei fire formene (ubestemt og bestemt form, eintal og fleirtal). Olav og Tiril skriv nynorsk;
// du, Even og forteljaren skriv bokmål. Bøyingane følgjer nynorskrettskrivinga frå 2012 (n10n-2-01–05).
export default {
  title: 'Substantiv',
  intro: [
    ['forteller', 'To år har gått. Du går i 10. klasse, og om noen uker har dere kortprøve i nynorsk.'],
    ['forteller', 'Det gamle sykkelverkstedet ved torget har fått nytt skilt: SMIA. Tirils bestefar, Olav, har gjort det om til verksted og butikk.'],
    ['tiril', 'Hei! Bestefar opnar butikken på laurdag, og han vil ha alle skilta på nynorsk.'],
    ['tiril', 'Eg sa at du kunne hjelpe. Vi skal ha kortprøve uansett – så dette blir øving med ekte tekstar.'],
    ['even', 'Jeg er med. Jeg flyttet hit i 8. klasse, og nynorsk er fortsatt litt som et fremmedspråk for meg.'],
    ['tiril', 'Kom inn, så får de helse på bestefar. Han står ved essa.'],
  ],
  olav: [
    ['olav', 'Velkomne til Smia! Her har det vore smie i over hundre år. Først hesteskor, så syklar – og no knivar og krokar igjen.'],
    ['olav', 'Ord er som jern. Du tek stammen, legg han i elden og smir på den endinga som passar.'],
    ['olav', 'På nynorsk har substantiva tre kjønn: hankjønn, hokjønn og inkjekjønn. Kjønnet avgjer endingane.'],
    ['olav', 'Vi byrjar med varene mine. Kniv, øks, armband … Kom hit til essa, så smir vi.'],
  ],
  ordsmia: {
    prompt: 'Smi substantivene til prisskiltene: Velg kjønn, og smi så på endingene i de fire formene.',
    mode: 'noun', slots: ['ubestemt entall', 'bestemt entall', 'ubestemt flertall', 'bestemt flertall'],
    chips: ['', 'e', 'en', 'a', 'et', 'ar', 'er', 'ane', 'ene'],
    words: [
      { show: 'kniv', stem: 'kniv', forms: ['', 'en', 'ar', 'ane'], gender: 'm', hint: 'Kniv er hankjønn: ein kniv – kniven – knivar – knivane. Hankjønn får -ar og -ane i flertall.' },
      { show: 'øks', stem: 'øks', forms: ['', 'a', 'er', 'ene'], gender: 'f', hint: 'Øks er hokjønn: ei øks – øksa – økser – øksene. Hokjønn får -a i bestemt entall og -er/-ene i flertall.' },
      { show: 'armband', stem: 'armband', forms: ['', 'et', '', 'a'], gender: 'n', hint: 'Armband er inkjekjønn: eit armband – armbandet – armband – armbanda. Inkjekjønn får ingen ending i ubestemt flertall.' },
      { show: 'krok', stem: 'krok', forms: ['', 'en', 'ar', 'ane'], gender: 'm', hint: 'Krok er hankjønn, som kniv: ein krok – kroken – krokar – krokane.' },
      { show: 'bjølle', stem: 'bjøll', forms: ['e', 'a', 'er', 'ene'], gender: 'f', hint: 'Bjølle er hokjønn: ei bjølle – bjølla – bjøller – bjøllene. Ordet ender på -e i ubestemt entall.' },
      { show: 'beslag', stem: 'beslag', forms: ['', 'et', '', 'a'], gender: 'n', hint: 'Beslag er inkjekjønn, som armband: eit beslag – beslaget – beslag – beslaga.' },
    ],
    hammer: { title: 'Smi prisskiltet', strikes: 3 },
    done: 'Seks substantiv er smidd, og prisskiltet er ferdig!',
  },
  prices: ['Knivar – 450 kr', 'Økser – 890 kr', 'Armband – 250 kr', 'Krokar – 60 kr', 'Bjøller – 120 kr', 'Beslag – 40 kr'],
  q_bok: {
    by: 'olav', q: 'Ei bok – boka – bøker – … ?',
    options: ['bøkene', 'bøkane', 'bokene', 'bøkerne'],
    correct: 0,
    explain: 'Bok er hokjønn, men skiftar vokal i fleirtal: bøker – bøkene. Hokjønnsorda får -ene i bunden form fleirtal.',
    why: [null,
      'Endinga -ane høyrer til hankjønnsord, som hestane og knivane. Bok er hokjønn.',
      'Bok skiftar vokal i fleirtal, frå o til ø. Sjå på den ubundne fleirtalsforma framfor.',
      '-erne er ei dansk eller gammal bokmålsending. På nynorsk får hokjønnsorda ei anna ending.'],
  },
  q_sol: {
    by: 'tiril', q: 'Kva kjønn er «sol» på nynorsk?',
    options: ['Hokjønn: ei sol – sola', 'Hankjønn: ein sol – solen', 'Inkjekjønn: eit sol – solet'],
    correct: 0,
    explain: 'Det heiter ei sol – sola. Mange ord for ting i naturen er hokjønn på nynorsk: ei sol, ei elv, ei øy.',
    why: [null,
      '«Solen» er bokmål med hankjønnsending. På nynorsk er sol eit hokjønnsord – prøv med «ei» framfor.',
      'Sol er ikkje inkjekjønn. Seier du «eit sol», høyrest det feil ut på alle dialektar.'],
  },
  outro: [
    ['olav', 'Fint smidd! Prisskiltet heng over hylla no.'],
    ['tiril', 'Neste steg er merkelappane på varene. Kom bort til hylla.'],
  ],
  choiceText: 'I Smia smidde du substantiv i hankjønn, hokjønn og inkjekjønn – og laget prisskiltet til butikken.',
  obj: { step_tiril: 'Møt Tiril ved Smia på torget.', step_olav: 'Snakk med Olav ved essa inne i Smia.' },
};
