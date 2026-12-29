// Oppdrag 3: Revider (uke 49). Ragna lærer skriveklubben å revidere: sammenligne to versjoner, så skrive om
// et avsnitt i egen tekst ved skrivepulten. Ragna skriver nynorsk; du og Petter skriver bokmål.
export default {
  title: 'Revider',
  ragna: [
    ['ragna', 'Før teksten dykkar kjem i Nyvik-boka, skal han reviderast. Det betyr ikkje berre å rette skrivefeil.'],
    ['ragna', 'Å revidere er å lese med nye auge: Kva kan strykast? Kva er uklart? Kva manglar?'],
    ['petter', 'Jeg har skrevet åpningen min to ganger. Ragna sier den ene er mye bedre. Jeg skjønner ikke hvorfor.'],
  ],
  apning: {
    prompt: 'Petters åpning i to versjoner. Hvilken fanger leseren best?',
    options: [
      'Versjon 2: «Det første jeg hørte, var glasset som knuste.»',
      'Versjon 1: «Det var en helt vanlig dag. Jeg sto opp og spiste frokost. Så gikk jeg til skolen.»',
    ],
    right: 0, keepOrder: true,
    wrong: 'Les begge høyt. Hvilken gjør deg nysgjerrig fra første setning?',
    done: 'Ja! Versjon 2 kaster leseren rett inn i noe som skjer.',
  },
  apningHvorfor: {
    prompt: 'Hvorfor er versjon 2 bedre?',
    options: ['Den begynner midt i en hendelse og vekker spørsmål', 'Den er lengre og forklarer mer', 'Den forteller hva klokka var', 'Den har flere vanskelige ord'],
    right: 0,
    wrong: 'Tenk på hva leseren lurer på etter første setning.',
    done: 'Riktig. Leseren vil vite: Hvilket glass? Hvem knuste det?',
  },
  slutt: {
    prompt: 'Og to versjoner av slutten. Hvilken viser følelsen i stedet for bare å si den?',
    options: [
      'Versjon B: «Hun la hånden på den kalde ruten og ble stående lenge.»',
      'Versjon A: «Hun var veldig, veldig lei seg.»',
    ],
    right: 0, keepOrder: true,
    wrong: 'Hvilken lar deg se det for deg?',
    done: 'Akkurat. Versjon B viser følelsen. Leseren skjønner selv at hun er lei seg.',
  },
  tilPc: [['ragna', 'Bra. No gjer du det same med din eigen tekst. Set deg ved skrivepulten.']],
  pcIntro: 'Teksten din står på skjermen. Det som kan bli bedre, er merket. Skriv om teksten og se hva som endrer seg.',
  revider: {
    prompt: 'Revider teksten din. Velg minst én ting å forbedre: en bedre åpning, mer variasjon i setningsstartene, eller vis en følelse i stedet for å si den.',
    words: [40, 260], sentences: [4], capitals: true, openings: true,
    tips: [
      'Stryk ord som ikke trengs, for eksempel «veldig», «liksom» og «på en måte».',
      'Bytt ut en setning som sier en følelse, med en som viser den.',
      'Begynn setningene på ulike måter: med en person, et sted, en tid eller en lyd.',
    ],
    ticks: ['Jeg har endret noe mer enn skrivefeil', 'Teksten er lettere å lese nå', 'Jeg har lest teksten høyt for meg selv'],
    // the test hook adds a sentence and changes the start of one, so the text is really revised
    auto: tekst => `Det første Hanna hørte, var stormen. ${tekst} Lykta lyste fortsatt da morgenen kom.`,
  },
  reserve: 'Da hun så hvem det var, ble hun glad. Hun ble veldig glad. Hun løp ned til båten. Hun ropte på far. Hun var veldig lettet.',
  reserveNote: 'Du har ikke skrevet noe ennå, så du får et utkast fra skriveklubben å revidere.',
  outro: [
    ['ragna', 'Sjå på før og etter. Slik jobbar forfattarar òg – ein redaktør les, og forfattaren skriv om. Mange gonger.'],
  ],
  q_revisjon: {
    by: 'ragna', q: 'Kva er revisjon?',
    options: ['Å arbeide vidare med teksten: lese på nytt, stryke, flytte og skrive om', 'Å berre rette skrivefeil', 'Å skrive ein heilt ny tekst om noko anna', 'Å lese teksten til ein annan'],
    correct: 0,
    explain: 'Revisjon er meir enn retting. Du ser på heilskapen: opning, oppbygging, ord og setningar.',
    why: [null,
      'Retting av skrivefeil er berre ein liten del. Ved revisjon ser du òg på opninga, rekkjefølgja og orda du har valt.',
      'Når du reviderer, arbeider du vidare med den same teksten. Han skal bli betre, ikkje bytast ut.',
      'Det er respons. Ved revisjon arbeider du med din eigen tekst.'],
  },
  choiceText: 'Du reviderte teksten din: sammenlignet to versjoner, endret et avsnitt og så hva som ble bedre.',
  obj: { step_inn: 'Gå inn i biblioteket.', step_ragna: 'Snakk med Ragna – hun har Petters to versjoner.', step_pc: 'Sett deg ved skrivepulten og revider teksten din.' },
};
