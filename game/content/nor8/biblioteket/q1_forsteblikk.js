// Oppdrag 1: Første blikk (uke 36). Førlesing av Ragnas tekst om bibliotekets hundre år: bare tittel,
// overskrifter, bilder og ingress. Gjett hva teksten handler om, les den, og se om gjetningene holdt.
// Replikker er [hvem, tekst]. Ragna skriver nynorsk; Viken, du og fortelleren skriver bokmål.
export default {
  title: 'Første blikk',
  intro: [
    ['forteller', 'Det er første skoleuke i 8. klasse. Nyvik bibliotek er stengt for oppussing, men i dag får klassen din komme inn bakdøra.'],
    ['forteller', 'Norsklæreren din, Anders Viken, venter ved biblioteket sammen med den nye bibliotekaren.'],
  ],
  meet: [
    ['viken', 'Velkommen! I høst skal vi jobbe med lesing: hvordan vi leser, og hvordan vi husker det vi har lest.'],
    ['viken', 'Og biblioteket trenger hjelp. Dette er Ragna Lunde. Hun starter en skriveklubb for 8. trinn.'],
    ['ragna', 'Hei! Eg er Ragna. Biblioteket opnar igjen før jul, og då skal vi lage Nyvik-boka – ei bok med forteljingar skrivne av unge i Nyvik.'],
    ['ragna', 'Men gode skrivarar er først gode lesarar. Kom inn – og pass deg for malingsspanna!'],
  ],
  fadeIn: 'Dere går inn bakdøra til biblioteket …',
  ragnaWaiting: ['ragna', 'Eg ventar i lesekroken. Kom bort når du er klar.'],
  lesekrok: [
    ['ragna', 'Her er ein tekst eg har skrive om biblioteket. Men ikkje les han enno!'],
    ['ragna', 'Først skal du berre kikke: tittel, overskrifter, bilete og ingress. Det kallar vi førlesing.'],
  ],
  forlesing: { prompt: 'Førlesing: Se bare på tittelen, overskriftene, bildene og ingressen (den uthevede innledningen). Bla gjennom begge sidene.' },
  predict: {
    by: 'ragna', prompt: 'Kva trur du teksten handlar om? Vel to.',
    options: ['Historia til biblioteket i Nyvik', 'Korleis biblioteket har endra seg', 'Korleis du skriv ei god forteljing', 'Kva for bøker som er best'],
    right: [0, 1],
    wrong: 'Sjå på tittelen og overskriftene ein gong til. Står det noko om skriving eller om dei beste bøkene?',
    done: 'Godt gissa! Tittelen og ingressen fortel mykje.',
  },
  readAll: [['ragna', 'No kan du lese heile teksten. Sjå om gissingane dine heldt.']],
  les: { prompt: 'Les hele teksten. Holdt gjetningene dine?' },
  q_hint: {
    by: 'ragna', q: 'Kva for del av teksten gav deg det beste hintet før du las?',
    options: ['Tittelen og ingressen', 'Sidetalet', 'Kor lang teksten er', 'Skrifttypen'],
    correct: 0,
    explain: 'Tittelen og ingressen er laga for å fortelje kva teksten handlar om. Overskriftene viser kva kvar del handlar om.',
    why: [null,
      'Sidetalet seier berre kvar du er i boka, ikkje kva teksten handlar om.',
      'Lengda fortel kor lang tid du treng, men ikkje noko om innhaldet.',
      'Skrifttypen ser lik ut anten teksten handlar om bibliotek eller om fotball.'],
  },
  outro: [
    ['ragna', 'Det du nett gjorde, har eit namn: førlesefasen. Du førebudde hjernen på kva som kjem.'],
    ['ragna', 'Når du så les, er du i lesefasen. Og etterpå … det kjem vi til.'],
  ],
  choiceText: 'Du brukte førlesing (tittel, overskrifter, bilder og ingress) til å gjette hva en tekst handlet om – og sjekket gjetningene etterpå.',
  obj: {
    step_viken: 'Møt Viken og Ragna ved Nyvik bibliotek.',
    step_lesekrok: 'Gå til lesekroken, der Ragna venter.',
  },
};
