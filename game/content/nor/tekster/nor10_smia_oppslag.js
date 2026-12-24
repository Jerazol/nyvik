// Evens oppslag for Smia (norsk 10. trinn, akt 2, Q4 «Nynorskdetektiven»). Even skriver bokmål, men prøvde å
// skrive oppslaget på nynorsk. Teksten har MED VILJE ni bokmålsformer som eleven skal finne og rette, og er
// derfor merket nolint (språksjekken hopper over den). Den rettede teksten står i «rett».
export default {
  id: 'nor10_smia_oppslag', title: 'Smia opnar laurdag!', byline: 'Oppslag ved disken, skrive av Even', by: 'even',
  genre: 'oppslag', kind: 'sakprosa', standard: 'nn', nolint: true, words: 70, aims: [11],
  tekst: [
    'Smia opnar dørene laurdag klokka ti. Her kan du kjøpe handsmidde kniver, krokar og lysestakar.',
    'Bestefar Olav har smidd i over femti år, og han viser deg gjerne hvordan det blir gjort. Vi har òg ein kafékrok der du kan se på arbeidet.',
    'Ta med hele familien! Barn får smi sin egen spikar. Det koster ikke mye, og alt er laga her i Smia – fra jern til ferdig vare.',
  ],
  feil: { kniver: 'knivar', hvordan: 'korleis', se: 'sjå', hele: 'heile', egen: 'eigen', koster: 'kostar', ikke: 'ikkje', mye: 'mykje', fra: 'frå' },
  rett: [
    'Smia opnar dørene laurdag klokka ti. Her kan du kjøpe handsmidde knivar, krokar og lysestakar.',
    'Bestefar Olav har smidd i over femti år, og han viser deg gjerne korleis det blir gjort. Vi har òg ein kafékrok der du kan sjå på arbeidet.',
    'Ta med heile familien! Barn får smi sin eigen spikar. Det kostar ikkje mykje, og alt er laga her i Smia – frå jern til ferdig vare.',
  ],
};
