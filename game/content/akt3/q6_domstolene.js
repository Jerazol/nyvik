// Oppdrag 6: Rettssaken (domstolene, uskyldig til det motsatte er bevist, anke)
export default {
  title: 'Rettssaken',
  intro: [
    ['forteller', 'Noen måneder senere. Du er i tingretten – og i dag er du meddommer.'],
    ['rod', 'Velkomen. Eg er dommaren. Du og Petter er meddommarar – vanlege folk som dømmer saman med meg. Vi tre avgjer saka i lag.'],
    ['rod', 'Saka gjeld Sander. Han er tiltalt for å ha stole ei kasse eple frå butikken til Elias.'],
    ['moe', 'Påtalemyndigheten mener at Sander er skyldig. Vi skal legge fram bevisene.'],
    ['berg', 'Sander nekter. Han sier at han var på fotballtrening da kassen forsvant.'],
    ['rod', 'Hugs: Sander er uskuldig heilt til det motsette er bevist. Er du i tvil, skal tvilen kome han til gode.'],
  ],
  evidenceIntro: ['forteller', 'Nå legges bevisene fram. Hør på alle fire.'],
  evidence: {
    moe: [['moe', 'Bevis 1: Overvåkingskameraet i butikken viser en person i blå hettegenser som bærer ut kassen klokka halv seks. Ansiktet synes ikke.'],
      ['moe', 'Bevis 3: På nettet skriver mange at «alle vet at Sander stjeler».']],
    kaja: [['kaja', 'Bevis 2: Eg såg Sander gå forbi butikken litt før halv seks. Men eg såg ikkje at han tok noko.']],
    berg: [['berg', 'Bevis 4: Treneren har ført liste. Sander var på trening fra klokka fem til halv sju.'], ['sander', 'Og jeg er ikke den eneste i Nyvik med blå hettegenser!']],
  },
  sort_bevis: {
    by: 'rod', prompt: 'Vurder bevisa. Kva seier dei om saka?', ove: false,   // bare i saka mot Sander
    categories: ['Styrkjer at Sander er skuldig', 'Svekkjer at Sander er skuldig', 'Ikkje bevis i det heile'],
    items: [['Kameraet viser ein person i blå hettegenser', 0], ['Kaja såg Sander gå forbi butikken', 0], ['Treningslista viser at Sander var på trening', 1], ['Mange skriv på nettet at «alle veit at Sander stel»', 2]],
    explain: 'Rykte er ikkje bevis. Ein domstol må byggje på bevis som kan prøvast – ikkje på kva folk trur.',
  },
  verdictPrompt: 'Dommeren spør hva du mener. Er Sander skyldig?',
  verdictOptions: ['Skyldig', 'Ikke skyldig – det er rimelig tvil'],
  verdictGuilty: [['rod', 'Eg forstår at du tenkjer slik. Men treningslista gjev rimeleg tvil, og då skal tvilen kome den tiltalte til gode.'], ['petter', 'Jeg er enig med dommeren. Vi kan ikke dømme noen når vi er i tvil.'], ['rod', 'Vi er tre som dømmer, og fleirtalet avgjer.']],
  verdictFree: [['rod', 'Einig. Det er rimeleg tvil.'], ['petter', 'Jeg også. Vi kan ikke dømme noen når vi er i tvil.']],
  judgement: [
    ['rod', 'Retten har kome fram til at Sander blir frifunnen.'],
    ['sander', 'Takk!'],
    ['moe', 'Påtalemyndigheten er uenig. Vi anker dommen til lagmannsretten.'],
    ['forteller', 'Lagmannsretten behandler saken på nytt, med nye dommere. De kommer til samme resultat: Sander blir frifunnet.'],
    ['forteller', 'Aktor vurderer å anke videre til Høyesterett. Men Høyesterett tar bare inn et fåtall saker – først og fremst saker som er viktige for hvordan loven skal forstås. Denne saken slipper ikke inn.'],
    ['elias', 'Jeg må si noe. I går fant jeg eplekassen. Varebilen hadde satt den bak lageret. Unnskyld, Sander.'],
    ['sander', 'Tenk om dere hadde dømt meg …'],
  ],
  sort_domstoler: {
    by: 'rod', prompt: 'Kva høyrer til kva domstol?',
    categories: ['1. Tingretten', '2. Lagmannsretten', '3. Høgsterett'],
    items: [['Her startar dei fleste saker', 0], ['I straffesaker dømmer ein dommar og to meddommarar', 0], ['Her blir ei sak behandla på nytt etter ei anke', 1],
      ['Ein kan anke hit om ein er ueinig i dommen frå tingretten', 1], ['Den høgaste domstolen i landet', 2], ['Avgjer berre saker som er prinsipielt viktige', 2]],
    explain: 'Tingretten, lagmannsretten og Høgsterett. Ei sak kan ankast oppover – men Høgsterett tek berre dei viktigaste sakene.',
  },
  q_anke: {
    by: 'rod', q: 'Kvifor kan ein anke ein dom?',
    options: ['Fordi domstolar kan ta feil, og ei sak bør kunne prøvast på nytt', 'For at saka skal ta lengre tid', 'Fordi alle dommar alltid er feil', 'Fordi Stortinget bestemmer utfallet i kvar sak'],
    correct: 0, explain: 'Retten til å anke er ein tryggleik mot feil. Og domstolane er uavhengige: Verken Stortinget eller regjeringa kan bestemme utfallet av ei rettssak.',
  },
  outro: ['rod', 'Takk for innsatsen, meddommar. Døra bak deg fører deg heim att.'],
  home: [
    ['forteller', 'Du går gjennom døra – og står ved lovsteinen i Nyvik igjen.'],
    ['sigrid', 'Velkomen heim. Du har sett framtida, har du ikkje?'],
    ['sigrid', 'Lovgjevande, utøvande og dømmande makt – delt mellom fleire, valt av folket. Det var det vi bygde her i Nyvik.'],
  ],
  cliff: [
    ['forteller', 'Mange hundre år senere vibrerer en mobil i lomma til en elev i Nyvik.'],
    ['forteller', '«Noen har helt gift i fontena på Brønntorget! Alle vet hvem det var …»'],
    ['forteller', 'Fortsettelse følger i akt IV: Nettet.'],
  ],
  choiceGuilty: 'I tingretten mente du først at Sander var skyldig – men tvilen kom ham til gode.',
  choiceFree: 'I tingretten mente du at det var rimelig tvil, og Sander ble frifunnet.',
  obj: { rod: 'Snakk med dommeren', evidence: 'Hør bevisene: aktor, vitnet Kaja og forsvareren', judge: 'Snakk med dommeren igjen', home: 'Gå tilbake til Nyvik', sigrid: 'Snakk med Sigrid' },
};
