// Oppdrag 2: Sidene i arkivet (uke 41). Arkene i «Lykta» ligger spredt over hele kjelleren. Finn alle åtte,
// legg dem i riktig rekkefølge og plasser dem på spenningskurven. Den siste siden mangler.
// Ragna og Tiril skriver nynorsk; du, Petter og fortelleren skriver bokmål.
export default {
  title: 'Sidene i arkivet',
  start: [['forteller', 'De løse arkene fra «Lykta» ligger spredt rundt i kjelleren: under hyllene, på eskene, ved trappa. Finn alle åtte.']],
  found: 'Du fant et ark ({n} av 8).',
  allFound: [['forteller', 'Du har funnet alle åtte arkene. Legg dem på arbeidsbordet.']],
  bord: [
    ['ragna', 'Åtte ark, og ingen sidetal. Vi må lese oss fram til rekkjefølgja.'],
    ['tiril', 'Ei forteljing har ei innleiing, ein hovuddel med eit høgdepunkt og ei avslutning. Det hjelper.'],
  ],
  rekke: {
    prompt: 'Legg arkene i riktig rekkefølge. Bruk glidebryteren til å vise hvor spennende hvert ark er.',
    wrong: 'Ikke helt. Hva må leseren vite først? Hva skjer før og etter det mest spennende?',
    done: 'Riktig rekkefølge! Spenningen stiger mot arket der Hanna står på odden.',
  },
  missing: [
    ['petter', 'Vent nå litt. Det siste arket slutter midt i en setning: «Da hun så hvem det var …»'],
    ['tiril', 'Den siste sida manglar! Vi veit ikkje kven som stod i båten.'],
  ],
  q_hoydepunkt: {
    by: 'tiril', q: 'Kvar er høgdepunktet i forteljinga?',
    options: ['Når Hanna står på odden og svingar lykta i stormen', 'Når Hanna ventar ved naustet i byrjinga', 'Når Mons seier at ingen kan ro ut', 'Når båten glir inn mot naustet'],
    correct: 0,
    explain: 'Høgdepunktet er der spenninga er størst og problemet må løysast: Ser faren lyset, eller ikkje?',
    why: [null,
      'Byrjinga er innleiinga. Der blir vi kjende med Hanna, men spenninga har ikkje byrja å stige enno.',
      'Her aukar spenninga, men problemet er ikkje løyst. Høgdepunktet kjem når alt står på spel.',
      'Då er det verste over. Det er avslutninga, der spenninga fell.'],
  },
  q_innledning: {
    by: 'petter', q: 'Hvorfor trenger fortellingen en innledning?',
    options: ['Så vi blir kjent med personen, stedet og problemet før spenningen stiger', 'Fordi alle tekster skal være lange', 'For å fortelle hvordan det går til slutt', 'For å vise hvem som har skrevet den'],
    correct: 0,
    explain: 'Uten innledning vet vi ikke hvem vi skal heie på, eller hva som står på spill.',
    why: [null,
      'Mange gode tekster er korte. Innledningen er ikke der for å fylle sider.',
      'Hvordan det går, får vi vite i avslutningen. Å røpe det i starten ville ødelagt spenningen.',
      'Navnet på forfatteren står på omslaget eller under tittelen. Innledningen er en del av selve fortellingen.'],
  },
  outro: [
    ['ragna', 'Hanna, odden, stormen … Det er nesten så eg kan sjå det.'],
    ['tiril', 'Kva om vi går ut til lovsteinen? Folk seier at han kan ta deg inn i gamle historier.'],
    ['petter', 'Folk sier mye. Men greit, jeg blir med.'],
  ],
  choiceText: 'Du fant de åtte arkene fra «Lykta», la dem i rekkefølge og fant høydepunktet på spenningskurven – og oppdaget at den siste siden mangler.',
  obj: { step_sider: 'Finn de åtte løse arkene i kjelleren ({n} av 8).', step_bord: 'Legg arkene på arbeidsbordet.' },
};
