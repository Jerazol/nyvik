// Norsk 10. trinn, akt 3, Q5 – Folkemøtet. Et oppdiktet folkemøte i kommunestyresalen om hvilken målform Nyvik
// skal ha. Ordfører Solveig Lie leder møtet. Eleven velger side, bygger innlegget av tre av seks argumenter og
// svarer på et motargument. Utfallet (a–d) avhenger av hvor sterkt eleven argumenterer, ikke av hvilken side
// eleven velger. Alle sider får si hva de mener etterpå. Fakta: En kommune kan velge nynorsk, bokmål eller være
// nøytral (språkloven, faktalista n10n-3-…). Vektene (w) er 0 (svakt/usaklig), 1 (greit) eller 2 (sterkt).
export default {
  outside: [
    ['solveig', 'Velkomen! Salen er nesten full. Eg har aldri sett så mange folk på eit folkemøte.'],
    ['solveig', 'Eg leier møtet, og då må eg vere nøytral, sjølv om alle veit kva eg meiner. Kom inn.'],
  ],
  fadeIn: 'Du går inn i kommunestyresalen. Det summer av stemmer …',
  inside: [
    ['forteller', 'Salen er full. Kaja og Sander sitter på første rad. Bjørn Aasen står ved vinduet. Bakerst, ved døra, sitter oldemor Gudrun med stokken over knærne, og Even og Ánde står ved siden av henne.'],
    ['forteller', 'Dette møtet er oppdiktet, men saken er ekte nok: Norske kommuner kan velge nynorsk eller bokmål, eller være nøytrale.'],
  ],
  opening: [
    ['solveig', 'Velkomne til folkemøte. I dag skal vi høyre kva folk i Nyvik meiner om målforma til kommunen. Kommunestyret vedtek saka etterpå.'],
    ['solveig', 'Reglane er enkle: Ein snakkar om gongen, og vi går etter saka, ikkje etter personen.'],
    ['kaja', 'Nynorsk ligg nær dialekten vår og treng at nokon brukar det. Om ikkje Nyvik gjer det, kven skal då?'],
    ['sander', 'Jeg skriver bokmål, og de fleste jeg kjenner, gjør det samme. Kommunen må skrive slik folk forstår best.'],
    ['aasen', 'Jeg mener vi bør være nøytrale. Da slipper vi å velge en vinner og en taper.'],
    ['gudrun', 'Jeg var tretten år da far min strøk ut ordene i leseboka mi. Jeg vil bare be om én ting: at dere er snille med hverandre.'],
    ['solveig', 'Takk. No vil eg gje ordet til ein av elevane frå Skuleavisa.'],
  ],
  sidePrompt: 'Du går opp på talerstolen. Hvilken side vil du tale for?',
  argPrompt: 'Velg de tre argumentene du vil bruke.',
  replyPrompt: 'Hvordan svarer du?',
  q_motsvar: {
    by: 'solveig', q: 'Før du svarar: Kva er det beste svaret på eit motargument?',
    options: ['Å vise at du har forstått poenget, og så gje ein grunn til at ditt syn likevel held', 'Å seie at motparten ikkje veit kva han snakkar om', 'Å ignorere det og snakke om noko anna', 'Å snakke høgare'],
    correct: 0,
    explain: 'Eit godt svar tek motargumentet på alvor og svarar på saka. Å gå etter personen er ein hersketeknikk.',
    why: [null,
      'Då går du etter personen i staden for etter saka. Det er ein hersketeknikk, og publikum merkar det.',
      'Ignorerer du motargumentet, ser det ut som du ikkje har noko godt svar.',
      'Stemmevolumet gjer ikkje argumentet sterkare. Det er grunnane dine som overtyder.'],
  },
  sides: [
    {
      id: 'nynorsk', name: 'Nynorsk',
      args: [
        { t: 'Nynorsk ligger nær dialektene langs kysten, også i Nyvik.', w: 2 },
        { t: 'Bare om lag tolv prosent av elevene i landet har nynorsk som hovedmål. Et lite skriftspråk trenger brukere.', w: 2 },
        { t: 'Nynorsk er en del av historien vår, helt tilbake til Ivar Aasen og ordsamlerne.', w: 1 },
        { t: 'En nynorskkommune nekter ingen å skrive bokmål.', w: 1 },
        { t: 'Nynorsk er rett og slett finere enn bokmål.', w: 0 },
        { t: 'De som ikke vil ha nynorsk, kan bare flytte.', w: 0 },
      ],
      counter: { by: 'sander', text: 'Men de fleste i Nyvik skriver jo bokmål. Hvorfor skal kommunen skrive et språk som flertallet ikke bruker?' },
      replies: [
        { t: 'Det er et godt poeng. Men alle kan fortsatt skrive bokmål til kommunen, og nynorsk trenger flere steder der det brukes.', w: 2 },
        { t: 'Det er fordi du ikke har prøvd skikkelig, Sander.', w: 0 },
        { t: 'Flertallet har ikke alltid rett.', w: 1 },
      ],
    },
    {
      id: 'bokmal', name: 'Bokmål',
      args: [
        { t: 'De fleste i Nyvik skriver bokmål til daglig, også mange av dem som har flyttet hit.', w: 2 },
        { t: 'Nynorsk er vanskelig, så det er like greit å slutte med det.', w: 0 },
        { t: 'Brev fra kommunen er lettere å forstå for mange når de er på bokmål.', w: 1 },
        { t: 'Skolen og kulturlivet kan fortsatt bruke mye nynorsk, selv om kommunen skriver bokmål.', w: 2 },
        { t: 'Ifølge Språkrådet har de fleste elevene i Norge bokmål som hovedmål.', w: 2 },
        { t: 'Bokmål er mer moderne.', w: 0 },
      ],
      counter: { by: 'kaja', text: 'Men om alle gjer som flest, forsvinn nynorsken. Er det det du vil?' },
      replies: [
        { t: 'Nei. Derfor vil jeg at skolen og kulturlivet fortsatt skal bruke nynorsk. Men kommunen må skrive slik flest forstår.', w: 2 },
        { t: 'Det er ikke mitt problem.', w: 0 },
        { t: 'Nynorsk klarer seg nok uansett.', w: 1 },
      ],
    },
    {
      id: 'noytral', name: 'Nøytral',
      args: [
        { t: 'Folk i Nyvik skriver begge målformene. En nøytral kommune gir plass til alle.', w: 2 },
        { t: 'Ifølge språkloven kan en kommune velge å være nøytral.', w: 1 },
        { t: 'Kommunen kan bestemme at en viss del av tekstene skal være på nynorsk, og telle etter.', w: 2 },
        { t: 'En kommune skal samle folk, ikke dele dem.', w: 1 },
        { t: 'Hele saken er bare tull, det spiller ingen rolle.', w: 0 },
        { t: 'Da slipper vi å tenke mer på det.', w: 0 },
      ],
      counter: { by: 'kaja', text: 'Nøytral betyr bokmål i praksis. Bokmål vinn alltid når ingen vel.' },
      replies: [
        { t: 'Det kan skje. Derfor bør vi bestemme at en del av tekstene skal være på nynorsk, og sjekke det hvert år.', w: 2 },
        { t: 'Det sier du bare fordi du er sur, Kaja.', w: 0 },
        { t: 'Det vet vi ikke før vi har prøvd.', w: 1 },
      ],
    },
  ],
  // utfall: a – din side vinner tydelig · b – et kompromiss nær ditt syn · c – saken utsettes · d – den andre siden vinner
  verdict: [
    ['forteller', 'Det blir stille i salen. Etterpå møtes kommunestyret, og noen uker senere kommer vedtaket.'],
  ],
  outcomes: {
    nynorsk: {
      a: ['solveig', 'Kommunestyret har vedteke at Nyvik skal vere nynorskkommune. Innbyggjarane kan framleis skrive bokmål til kommunen.'],
      b: ['solveig', 'Kommunestyret har vedteke at Nyvik skal vere nøytral, men at minst halvparten av tekstane frå kommunen skal vere på nynorsk.'],
      c: ['solveig', 'Kommunestyret var ikkje samde og har utsett saka eitt år. Dei vil ha fleire innspel.'],
      d: ['solveig', 'Kommunestyret har vedteke at Nyvik skal vere nøytral. Argumenta for nynorsk overtydde ikkje fleirtalet denne gongen.'],
    },
    bokmal: {
      a: ['solveig', 'Kommunestyret har vedteke at Nyvik skal vere bokmålskommune. Skulen og kulturlivet skal framleis bruke nynorsk.'],
      b: ['solveig', 'Kommunestyret har vedteke at Nyvik skal vere nøytral, men at kommunen skal skrive bokmål i dei fleste breva.'],
      c: ['solveig', 'Kommunestyret var ikkje samde og har utsett saka eitt år. Dei vil ha fleire innspel.'],
      d: ['solveig', 'Kommunestyret har vedteke at Nyvik skal vere nøytral. Argumenta for bokmål overtydde ikkje fleirtalet denne gongen.'],
    },
    noytral: {
      a: ['solveig', 'Kommunestyret har vedteke at Nyvik skal vere nøytral, og at ein fast del av tekstane skal vere på nynorsk.'],
      b: ['solveig', 'Kommunestyret har vedteke at Nyvik skal vere nøytral i ei prøvetid på fire år.'],
      c: ['solveig', 'Kommunestyret var ikkje samde og har utsett saka eitt år. Dei vil ha fleire innspel.'],
      d: ['solveig', 'Kommunestyret har vedteke at Nyvik skal vere nynorskkommune. Argumenta for nøytral overtydde ikkje fleirtalet denne gongen.'],
    },
  },
  reactions: {
    a: [
      ['kaja', 'Uansett kva eg meinte: Du argumenterte best i heile salen.'],
      ['aasen', 'Godt argumentert. Du svarte på motargumentet uten å gå etter personen. Det var mer enn mange voksne klarte.'],
      ['sander', 'Det blir forsidesaken. Igjen.'],
    ],
    b: [
      ['aasen', 'Et kompromiss. Ingen er helt fornøyde, og det er kanskje et godt tegn.'],
      ['kaja', 'Eg fekk ikkje alt eg ville. Men argumenta dine flytta faktisk noko.'],
      ['sander', 'Du fikk med deg flere enn jeg trodde.'],
    ],
    c: [
      ['sander', 'Utsatt. Det skjer oftere enn man tror. Neste gang trenger du kanskje sterkere argumenter.'],
      ['aasen', 'Ikke gi opp. De beste argumentene holder seg til saken og har en grunn. Det kan du øve på.'],
      ['kaja', 'Det var modig å stå der oppe. Det er meir enn dei fleste gjer.'],
    ],
    d: [
      ['kaja', 'Det gjekk ikkje vegen din. Men no veit du kva som må til neste gong.'],
      ['aasen', 'Sånn er demokratiet. Man vinner ikke alltid, men man blir hørt.'],
      ['sander', 'Et godt innlegg trenger sterke argumenter og et saklig svar. Det er lov å lære av et tap.'],
    ],
  },
  gudrun: [
    ['gudrun', 'Uansett hva de bestemte: Ingen kranglet med stokken i dag. Det er bedre enn i 1951.'],
    ['ande', 'Og ingen glemte samisk. Jeg sa det i pausen, så Solveig skrev det ned.'],
  ],
  q_respekt: {
    by: 'aasen', q: 'Hva er det beste eksempelet på å vise respekt for den andre siden i en debatt?',
    options: ['Å si hva den andre siden har rett i, før du forklarer hvorfor du er uenig', 'Å kalle dem dårlige navn', 'Å avbryte når de snakker', 'Å late som du ikke hører dem'],
    correct: 0,
    explain: 'Når du sier hva motparten har rett i, viser du at du har lyttet. Det gjør det lettere å bli enige om noe, og det styrker din egen troverdighet.',
    why: [null,
      'Å kalle noen dårlige navn er hets, ikke argumentasjon. Det svekker din egen troverdighet.',
      'Når du avbryter, viser du at du ikke vil høre på motparten. Det er en hersketeknikk.',
      'Å overse motparten er det motsatte av respekt. Da får du heller ikke svart på argumentene deres.'],
  },
  outro: [
    ['forteller', 'Ute er det mørkt. Lovsteinen står der den alltid har stått. Den har sett mange krangler om språk, og den kommer til å se flere.'],
    ['sander', 'Tentamen nærmer seg. Det er neste store sak, og den kan ingen utsette.'],
  ],
  obj: {
    start: 'Gå til folkemøtet i Kommunehuset.',
    mote: 'Snakk med ordfører Solveig Lie ved talerstolen.',
  },
};
