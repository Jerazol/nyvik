// Oppdrag 2: Midt i teksten (uke 36–37). VØL-skjema, så Vikens tekst om hvorfor vi glemmer: merk fem
// nøkkelord, skriv et spørsmål i margen og finn ut hva et ukjent ord betyr ut fra sammenhengen.
// Viken og du skriver bokmål.
export default {
  title: 'Midt i teksten',
  meet: [
    ['viken', 'Nå skal du få en tekst jeg har skrevet til skriveklubben: om hvorfor vi glemmer det vi leser.'],
    ['viken', 'Før du leser: fyll ut de to første kolonnene i et VØL-skjema. Hva vet du om å glemme – og hva lurer du på?'],
  ],
  volFor: { phase: 'for', prompt: 'VØL-skjema før du leser: Skriv én ting du vet om å glemme og huske, og ett spørsmål du vil ha svar på.', auto: { v: 'Jeg vet at jeg glemmer mye av det jeg leser før prøver.', o: 'Hvordan kan jeg huske mer av det jeg leser?' } },
  beforeRead: [
    ['viken', 'Mens du leser: merk fem nøkkelord – ordene som bærer innholdet. Skriv også ett spørsmål i margen.'],
    ['viken', 'Og møter du et ord du ikke kjenner, så ikke hopp over det. Se på setningene rundt.'],
  ],
  les: {
    prompt: 'Les teksten. Merk fem nøkkelord og skriv ett spørsmål i margen.',
    mark: { unit: 'word', explain: 'Trykk på et ord for å merke det. Trykk en gang til for å fjerne merket.', hint: 'Nøkkelord er ofte substantiver og verb som handler om temaet: å huske og å glemme.',
      cats: [{ id: 'nokkel', label: 'Nøkkelord', color: '#ffe680', need: 5, accept: ['husk', 'hjerne', 'glem', 'minne', 'gjenkall', 'repeter', 'søvn', 'sove', 'spørsmål', 'anstreng', 'lukk', 'informasjon'] }] },
    note: { prompt: 'Skriv ett spørsmål til teksten (med spørsmålstegn).', min: 12, question: true, auto: 'Hvor mye glemmer vi egentlig etter en uke?' },
  },
  q_ord: {
    by: 'viken', q: 'Hva betyr «gjenkalle» i teksten?',
    options: ['Å hente fram fra minnet det du har lest', 'Å ringe noen tilbake', 'Å lese teksten høyt for noen', 'Å slette noe fra minnet'],
    correct: 0,
    explain: 'Setningen etter forklarer det: Du lukker boka og prøver å fortelle, skrive eller tegne det du husker.',
    why: [null,
      'I telefonspråk kan «kalle» bety å ringe, men se på setningen etterpå: Den handler om å lukke boka og prøve å huske.',
      'Teksten sier ingenting om å lese høyt for andre. «Gjen-» betyr «igjen» – du henter noe tilbake.',
      'Det er nesten det motsatte. Å gjenkalle er å hente fram fra minnet, ikke å fjerne noe.'],
  },
  volEtter: {
    phase: 'etter', prompt: 'VØL-skjema etter lesingen: Hva har du lært? Velg det som faktisk står i teksten.',
    learned: {
      options: ['Vi glemmer mye av det nye i løpet av de første dagene', 'Det hjelper å prøve å huske uten å se i boka', 'Søvn hjelper hjernen å ta vare på det vi har lært', 'Det beste er å lese den samme siden mange ganger på rad', 'Vi husker best når vi leser fort'],
      right: [0, 1, 2], done: 'Riktig! Det står i teksten.',
    },
  },
  q_strategi: { speaker: 'viken', text: 'Hvilken lesestrategi hjalp deg mest denne gangen?', options: ['Nøkkelordene', 'Spørsmålet i margen', 'VØL-skjemaet', 'Å finne ordet ut fra sammenhengen'] },
  strategiReply: [['viken', 'Godt å vite. Ulike strategier passer for ulike lesere og tekster. Det viktigste er at du gjør noe med teksten mens du leser.']],
  choiceText: kw => `I lesefasen merket du nøkkelordene ${kw}, skrev et spørsmål i margen og fant ut hva «gjenkalle» betyr ut fra sammenhengen.`,
  obj: { step_viken: 'Snakk med Viken i lesekroken.' },
};
