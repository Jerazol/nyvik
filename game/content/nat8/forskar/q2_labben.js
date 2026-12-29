// Oppdrag 2: Labben (uke 44). Ein tryggleiksrunde på naturfagrommet: finn seks farar, kople farepiktogram
// til flasker, vel verneutstyr og fyll ut eit enkelt risikoskjema. Skjemaet kjem att som ein kort
// sjekk med tre klikk før dei seinare forsøka.
// Replikker er [hvem, tekst]. Ingvild, Kaja og Tiril skriv nynorsk; Sander, du og fortelleren skriv bokmål.
export default {
  title: 'Labben',
  call: [
    ['forteller', 'Tirsdag. Ingvild og Kaja venter ved skoledøra.'],
    ['ingvild', 'I dag skal vi ikkje forske. I dag skal vi lære å vere trygge medan vi forskar. Kom inn på naturfagrommet!'],
  ],
  enterFade: 'Dere går inn på naturfagrommet …',
  labIntro: [
    ['forteller', 'Naturfagrommet ser ut som vanlig: fire benker, vasken med øyedusjen, avtrekkskapet og hyllene med flasker. Men noe er galt.'],
    ['ingvild', 'Eg har gøymt seks farar i rommet. Nokre av klassekameratane dine er med på leiken.'],
    ['ingvild', 'Gå rundt og finn dei. Kom til meg dersom du står fast, så får du eit hint.'],
  ],
  hint: [
    ['ingvild', 'Eit hint: sjå på golvet, ved vasken og på benkane – og sjå på kva folk held på med.'],
    ['forteller', 'Ingvild peker rundt i rommet. Nå ser du et utropstegn over hver fare du ikke har funnet.'],
  ],
  hunting: ['ingvild', 'Du har funne {n} av 6. Sjå deg rundt!'],
  hazards: {
    fare_haar: {
      label: 'Se på Tiril ved brenneren',
      lines: [
        ['forteller', 'Tiril lener seg over en gassbrenner med en liten blå flamme. Det lange, løse håret henger rett ned mot den.'],
        ['tiril', 'Eg ser berre etter om flammen er blå nok …'],
        ['ingvild', 'Langt hår i strikk – alltid, før du nærmar deg ein flamme. Og ikkje len deg over brennaren.'],
        ['forteller', 'Tiril setter opp håret, og Ingvild skrur av brenneren.'],
      ],
    },
    fare_flaske: {
      label: 'Se på flasken på benken',
      lines: [
        ['forteller', 'En flaske med klar væske står på benken ved Kaja. Ingen etikett, ikke noe navn.'],
        ['kaja', 'Eg trur det er vatn. Det ser i alle fall ut som vatn.'],
        ['ingvild', 'Det ser òg ut som mykje anna. Ei flaske utan etikett skal ingen bruke. Set ho til side og sei frå til læraren.'],
        ['forteller', 'Du setter flasken i skapet til Ingvild, med en lapp: «UKJENT – IKKE BRUK».'],
      ],
    },
    fare_dusj: {
      label: 'Se på eskene ved vasken',
      lines: [
        ['forteller', 'Tre pappesker står stablet foran vasken – rett foran øyedusjen.'],
        ['ingvild', 'Får du noko i auget, har du ikkje tid til å flytte esker. Augedusjen skal alltid vere fri.'],
        ['forteller', 'Du bærer eskene bort i et hjørne.'],
      ],
    },
    fare_veske: {
      label: 'Se på sekken i gangen',
      lines: [
        ['forteller', 'En skolesekk ligger midt i gangen mellom benkene.'],
        ['ingvild', 'Den som ber på varmt vatn eller eit glas, kan snuble i han. Sekker står under benken eller heng på knaggen.'],
        ['forteller', 'Du skyver sekken inn under benken.'],
      ],
    },
    fare_mat: {
      label: 'Se hva Sander driver med',
      lines: [
        ['forteller', 'Sander sitter med en brødskive og en juicekartong på labbenken.'],
        ['sander', 'Hva? Jeg er sulten. Benken er jo ren.'],
        ['ingvild', 'Det veit vi ikkje. Her har det stått kjemikaliar. Mat og drikke har vi aldri på labben – berre utanfor.'],
        ['forteller', 'Sander sukker og legger matpakken i sekken.'],
      ],
    },
    fare_glass: {
      label: 'Se på glasskårene',
      lines: [
        ['forteller', 'Det ligger glasskår på gulvet ved avtrekkskapet – et knust begerglass.'],
        ['ingvild', 'Ikkje plukk med fingrane. Bruk kost og feiebrett, og legg glaset i boksen for knust glas. Sei alltid frå når noko knuser.'],
        ['forteller', 'Du feier opp skårene og legger dem i boksen for knust glass.'],
      ],
    },
  },
  found: 'Fare funnet: {n} av 6',
  allFound: [
    ['ingvild', 'Alle seks! Flaske utan etikett, laust hår ved flammen, sperra augedusj, sekk i gangen, mat på benken og knust glas.'],
    ['ingvild', 'No skal vi sjå på flaskene på hylla. Kvar flaske har eit raudt symbol – men nokon har teke av symbola.'],
  ],
  shelf: [
    ['ingvild', 'Dette er farepiktogram. Dei er like over heile Europa, så alle kan forstå dei – same kva språk du les.'],
    ['ingvild', 'Les teksten på kvar flaske, og finn det symbolet som passar.'],
  ],
  piktogram: {
    by: 'ingvild',
    prompt: 'Les fareteksten på flaska, og vel det farepiktogrammet som passar. Eitt symbol blir til overs.',
    bottles: [
      { name: 'Etanol (raudsprit)', text: 'Svært brannfarleg væske og damp.', pic: 'flamme' },
      { name: 'Natriumhydroksid (lut)', text: 'Gir alvorlege etseskadar på hud og auge.', pic: 'etsande' },
      { name: 'Sitronsyre', text: 'Gir alvorleg augeirritasjon.', pic: 'utrop' },
      { name: 'Koparsulfat', text: 'Svært giftig, med langtidsverknad, for liv i vatn.', pic: 'miljo' },
    ],
    pics: { flamme: 'Brannfarleg', etsande: 'Etsande', utrop: 'Helsefare', miljo: 'Miljøfare', giftig: 'Akutt giftig' },
    wrong: 'Ikkje heilt. Les fareteksten ein gong til – kva kan stoffet gjere?',
    done: 'Rett! No har alle flaskene rett symbol.',
  },
  q_symbol: {
    by: 'ingvild', q: 'Kva tyder farepiktogrammet med ei hand og ei flate som blir etne opp av dropar frå to glas?',
    options: ['Etsande: stoffet kan skade hud, auge og metall', 'Brannfarleg: stoffet tek lett fyr', 'Miljøfare: stoffet skadar liv i vatn', 'Gass under trykk'],
    correct: 0,
    explain: 'Det er symbolet for etsande stoff. Då treng du vernebriller og hanskar – og du skal vite kvar augedusjen er.',
    why: [null,
      'Symbolet for brannfarleg viser ein flamme, ikkje dropar.',
      'Symbolet for miljøfare viser eit dødt tre og ein død fisk.',
      'Symbolet for gass under trykk viser ein gassflaske.'],
  },
  shelfWaiting: ['ingvild', 'Kom til hylla med flaskene ved døra.'],
  toGear: [
    ['ingvild', 'Bra. Seinare skal nokon av dykk arbeide med lut i eit forsøk. Kva skal de ha på dykk då? Utstyret heng ved døra.'],
  ],
  gearWaiting: ['ingvild', 'Verneutstyret heng ved døra, ved brillene.'],
  utstyr: {
    by: 'ingvild',
    prompt: 'Du skal arbeide med lut, som er etsande. Vel det verneutstyret du treng – og berre det.',
    items: [['Vernebriller', '🥽', true], ['Labfrakk', '🥼', true], ['Hanskar', '🧤', true], ['Hår i strikk', '➰', true],
      ['Solbriller', '🕶️', false], ['Skjerf', '🧣', false], ['Sandalar', '🩴', false], ['Hovudtelefonar', '🎧', false]],
    wrong: 'Ikkje heilt. Kva vernar augo, huda og kleda – og kva kan hengje seg fast eller gjere deg uoppmerksam?',
    done: 'Rett! Briller, frakk, hanskar og håret i strikk. Solbriller vernar ikkje mot sprut frå sida.',
  },
  toForm: [
    ['ingvild', 'Siste steg: risikovurdering. Før kvart forsøk tenkjer vi gjennom kva som kan gå gale. Kom til lærarbenken.'],
  ],
  formWaiting: ['ingvild', 'Kom til lærarbenken, så fyller vi ut risikoskjemaet.'],
  risiko: {
    by: 'ingvild',
    activity: 'Varme vatn i eit begerglas på ei kokeplate',
    prompt: 'Fyll ut risikoskjemaet: kva kan gå gale, kor sannsynleg er det, kor ille blir det – og kva gjer vi?',
    hazards: { prompt: 'Kva kan gå gale? Vel to ting.', options: ['Du kan brenne deg på plata eller det varme glaset', 'Glaset kan velte, så varmt vatn blir sølt', 'Vatnet kan frysa til is', 'Plata kan bli lei seg'], right: [0, 1], wrong: 'Kva er farleg med varme og glas? Vel dei to tinga som faktisk kan skje.' },
    likely: { prompt: 'Kor sannsynleg er det?', options: ['Lite', 'Middels', 'Stort'] },
    severe: { prompt: 'Kor ille blir det?', options: ['Lite', 'Middels', 'Alvorleg'] },
    measures: { prompt: 'Kva gjer vi for å hindre det? Vel alle som passar.', options: ['Bruke tang eller varmehanskar', 'Setje glaset støtt midt på plata', 'Vernebriller på', 'Ikkje springe i rommet', 'Bere glaset med berre hendene', 'Gå frå plata medan ho er på'], right: [0, 1, 2, 3], wrong: 'Sjå ein gong til. Nokre av tiltaka gjer det farlegare, ikkje tryggare.' },
    done: 'Skjemaet er ferdig. Det tok to minutt – og no veit alle kva dei skal passe på.',
  },
  q_auge: {
    by: 'ingvild', q: 'Kva gjer du først dersom du får noko i auget?',
    options: ['Skyllar auget med mykje vatn i augedusjen med ein gong – og ropar på læraren', 'Gnir auget med handa', 'Ventar og ser om det går over', 'Går på do og vaskar andletet'],
    correct: 0,
    explain: 'Skyll med ein gong, og skyll lenge – minst eit kvarter. Ein annan hentar læraren. Difor må augedusjen alltid vere fri.',
    why: [null,
      'Gnir du, kan du gni stoffet djupare inn eller lage riper i auget. Det gjer skaden verre.',
      'Etsande stoff held fram med å skade så lenge dei er i auget. Kvart sekund tel.',
      'Det tek for lang tid, og ein vask på do skyl ikkje auget godt nok. Hjelpa må vere nær og kome med ein gong.'],
  },
  outro: [
    ['ingvild', 'Godt jobba! Frå no av gjer vi ein kort risikosjekk før kvart forsøk – berre tre klikk.'],
    ['kaja', 'Tre klikk! Det rekk eg.'],
    ['ingvild', 'Neste veke er vi i gymsalen. Då skal vi måle pulsen.'],
  ],
  exitFade: 'Dere går ut av naturfagrommet …',
  choiceText: 'Labben: Du fant seks farer, koblet farepiktogrammer til flasker, valgte verneutstyr og fylte ut et risikoskjema.',
  obj: {
    step_skole: 'Gå til skoledøra og inn på naturfagrommet',
    step_ute: 'Gå inn på naturfagrommet (skoledøra)',
    step_farer: 'Finn seks farer på naturfagrommet ({n}/6)',
    step_hylla: 'Gå til hylla med flaskene',
    step_utstyr: 'Velg verneutstyr ved døra',
    step_risiko: 'Fyll ut risikoskjemaet ved lærerbenken',
  },
};
