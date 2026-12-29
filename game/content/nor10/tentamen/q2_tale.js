// Oppdrag 2: Talen og artikkelen (uke 45). Ordfører Solveig Lies tale på 17. mai (nynorsk) og Evens
// personlige artikkel i Skuleavisa (bokmål): tema og budskap, retoriske virkemidler og appellformer.
export default {
  title: 'Talen og artikkelen',
  solveig: [
    ['solveig', 'Hei! Viken sa at du ville spørje om talen min. Det er ikkje kvar dag ein tale blir pensum.'],
    ['solveig', 'Eg skreiv han til 17. mai i fjor. Les han, og sjå om du finn kva eg ville seie.'],
  ],
  lesTale: {
    prompt: 'Les talen. Merk ett retorisk spørsmål og én gjentakelse.',
    mark: { unit: 'sentence', explain: 'Velg virkemiddel øverst, og trykk på en setning.', hint: 'Et retorisk spørsmål venter ikke på svar. En gjentakelse starter flere setninger på samme måte.',
      cats: [
        { id: 'ret', label: 'Retorisk spørsmål', color: '#f8e0a0', need: 1, accept: ['t2', 't3', 't4', 't5'] },
        { id: 'gje', label: 'Gjentakelse', color: '#c8ecc0', need: 1, accept: ['t3', 't4', 't5', 't7', 't8', 't9'] },
      ] },
  },
  budskap: {
    prompt: 'Hva er budskapet i talen? Først finner du det, så forklarer du hvorfor.',
    options: [
      'Alle som vil være med, hører til i Nyvik – og vi har alle et ansvar for å inkludere.',
      'Grunnloven ble skrevet i 1814.',
      'Det er viktig å gå i 17. mai-toget.',
    ],
    right: 0,
    wrongs: { 1: 'Det står i talen, men det er en opplysning, ikke budskapet. Hva vil Solveig at tilhørerne skal tenke?', 2: 'Toget nevnes, men talen handler om noe større enn toget.' },
    done: 'Riktig! Hun sier det rett ut: «Alle som vil vere med, høyrer til.» Og hun ber oss gå bort og si hei.',
  },
  solveigDone: [
    ['solveig', 'Nettopp. Temaet er kven som høyrer til. Bodskapen er at det er alle som vil vere med.'],
    ['solveig', 'Even har skrive om det same frå ein annan kant. Han sit i redaksjonen til Skuleavisa.'],
  ],
  even: [
    ['even', 'Du har lest talen til ordføreren? Da skal du lese artikkelen min også. Den handler om det samme, men fra innsiden.'],
    ['even', 'Jeg skrev den etter første året her. Det var skummelt å trykke den.'],
  ],
  lesArtikkel: {
    prompt: 'Les Evens artikkel. Merk et personlig eksempel og en sammenligning.',
    mark: { unit: 'sentence', explain: 'Velg virkemiddel øverst, og trykk på en setning.', hint: 'Et personlig eksempel er noe Even selv har opplevd. En sammenligning bruker ofte «som».',
      cats: [
        { id: 'per', label: 'Personlig eksempel', color: '#d8e8f8', need: 1, accept: ['a0', 'a1', 'a2', 'a3', 'a4'] },
        { id: 'sam', label: 'Sammenligning', color: '#f4c8d8', need: 1, accept: ['a5'] },
      ] },
  },
  q_appell: {
    by: 'even', q: 'Hvilken appellform bruker jeg mest i artikkelen?',
    options: ['Patos – jeg vekker følelser med min egen historie', 'Logos – jeg bruker mest tall og fakta', 'Etos – jeg viser at jeg er ekspert på språk', 'Ingen appellformer'],
    correct: 0,
    explain: 'Even forteller om da folk lo, og om bestemor og vennene. Det vekker følelser hos leseren: patos.',
    why: [null,
      'Artikkelen har nesten ingen tall. Even forteller sin egen historie.',
      'Even skriver ikke som ekspert. Han skriver om det han selv opplevde.',
      'Even forteller om da folk lo av ham, og om bestemor. Det er valgt for å treffe leseren.'],
  },
  q_felles: {
    by: 'even', q: 'Hva har talen og artikkelen felles?',
    options: ['Begge handler om å høre til, og begge ber leseren gjøre noe', 'Begge er skrevet på nynorsk', 'Begge bruker mest tall og statistikk', 'Begge handler om 17. mai'],
    correct: 0,
    explain: 'Temaet er det samme, og begge slutter med en oppfordring: «gå bort og sei hei» og «Si hallo tilbake».',
    why: [null,
      'Solveigs tale er på nynorsk, men Even skriver bokmål.',
      'Ingen av tekstene bygger på statistikk. Begge bruker eksempler fra folk i Nyvik.',
      'Talen ble holdt på 17. mai, men Evens artikkel handler om dialekten hans. Se heller på temaet de deler.'],
  },
  outro: [
    ['even', 'Solveig skriver «sei hei». Jeg skriver «si hallo». Samme budskap – men jeg brukte meg selv som eksempel.'],
    ['even', 'Viken sier at tentamen er i klasserommet. Han venter på deg der når du er klar.'],
  ],
  choiceText: 'Du fant tema, budskap, retoriske virkemidler og appellformer i Solveigs tale og Evens artikkel.',
  obj: {
    step_solveig: 'Snakk med ordfører Solveig Lie ved kommunehuset.',
    step_even: 'Snakk med Even i Skuleavisa.',
  },
};
