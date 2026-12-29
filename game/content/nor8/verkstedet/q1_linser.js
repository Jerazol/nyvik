// Oppdrag 1: Fire linser (uke 43). I skriveverkstedet viser Ragna de fire fortellermåtene som fire «linser».
// Eleven leser seg inn i manuset «Lykta», bruker hver linse på samme scene, sorterer tolv setninger og
// møter jenta med lykta. Ragna og Tiril skriver nynorsk; du, Even, jenta og fortelleren skriver bokmål.
export default {
  title: 'Fire linser',
  intro: [
    ['forteller', 'Det er seinhøst i Nyvik. Biblioteket er fortsatt stengt for oppussing, men skriveklubben får bruke bakrommet.'],
    ['forteller', 'I arkivet fant klubben et gammelt, uferdig manus: «Lykta», om en jente som venter ved et naust i storm. Ingen vet hvem som skrev det.'],
    ['forteller', 'Nå skal alle i klubben skrive en egen fortelling til Nyvik-boka, som kommer ut når biblioteket åpner før jul.'],
    ['tiril', 'Der er du! Ragna har gjort om bakrommet til eit skriveverkstad. Ho seier vi skal lære å sjå med fire linser.'],
    ['even', 'Fire linser? Jeg trodde vi skulle skrive, ikke gå til optiker.'],
  ],
  inn: 'Du går inn bakdøra til biblioteket …',
  ragna: [
    ['ragna', 'Velkomen til skriveverkstaden! I dag skal vi sjå på korleis ei forteljing er laga.'],
    ['ragna', 'Ein forfattar kan fortelje på fire måtar. Eg kallar dei linser, fordi kvar linse viser same scene på ein ny måte.'],
    ['ragna', 'Filmstripa viser kva som skjer. Tankeskya viser kva personen tenkjer. Snakkeboblen viser kva dei seier. Og auget viser kva vi ser, høyrer, luktar og kjenner.'],
    ['ragna', 'Manuset «Lykta» ligg på bordet. Les deg inn i forteljinga, og prøv alle fire linsene der inne.'],
  ],
  ragnaWaiting: ['ragna', 'Manuset ligg på bordet mitt. Opne det, så ser du.'],
  manusFade: 'Du blar opp manuset. Ordene blir til et sted: vind, regn og en fjord i skumringen …',
  inWorld: [
    ['forteller', 'Du står i fortellingen. Det regner sidelengs, og fjorden er grå. Ved naustet står en jente med en lykt i hånden.'],
    ['forteller', 'Rundt deg svever fire linser. Prøv hver av dem på den samme scenen.'],
  ],
  lenses: {
    handling: {
      lines: [['forteller', 'Du løfter filmstripa. Nå ser du bare det som skjer, som i en film uten lyd.'], ['forteller', 'Jenta går ut på brygga. Hun løfter lykta over hodet og svinger den fra side til side.']],
      sentence: 'Jenta gikk ut på brygga og svingte lykta over hodet.',
    },
    tanke: {
      lines: [['forteller', 'Du løfter tankeskya. Nå hører du hva jenta tenker.'], ['forteller', 'Hun tenker at far har vært ute for lenge. Hun lurer på om han i det hele tatt ser lyset hennes.']],
      sentence: 'Hun tenkte at far hadde vært ute altfor lenge.',
    },
    replikk: {
      lines: [['forteller', 'Du løfter snakkeboblen. Nå hører du hva folk sier.'], ['forteller', 'En stemme roper fra veien: «Gå hjem, barn! Han kommer ikke i kveld.» Jenta roper tilbake: «Jo, han gjør det!»']],
      sentence: '– Gå hjem, barn! ropte en stemme fra veien.',
    },
    skildring: {
      lines: [['forteller', 'Du løfter øyet. Nå merker du alt: lyden, lukta, lyset og kulda.'], ['forteller', 'Regnet trommer på taket av naustet. Det lukter tjære og tang. Lyset fra lykta dirrer gult over det svarte vannet.']],
      sentence: 'Det luktet tjære og tang, og regnet trommet på taket av naustet.',
    },
  },
  lensDone: 'Den linsa har du prøvd. Prøv de andre også.',
  allLenses: [['forteller', 'Du har prøvd alle fire linsene. Setningene du samlet, flyter sammen med andre setninger fra manuset. Sorter dem!']],
  sort: {
    by: 'forteller',
    prompt: 'Sorter de tolv setningene: Hvilken fortellermåte er det?',
    categories: ['🎞️ Handlingsreferat', '💭 Tankereferat', '💬 Replikk', '👁️ Skildring'],
    items: [
      ['Jenta gikk ut på brygga og svingte lykta over hodet.', 0, 'Setningen forteller hva jenta gjør, som i en film uten lyd. Det er handlingsreferat.'],
      ['Hun satte lykta på en stein og dro båtripa inn.', 0, 'Her ser vi bare hva hun gjør – ingen tanker, ingen ord, ingen sanseinntrykk.'],
      ['Så løp hun opp til veien og tilbake igjen.', 0, 'Setningen forteller hva som skjer: Hun løper. Det er handling.'],
      ['Hun tenkte at far hadde vært ute altfor lenge.', 1, '«Tenkte» er et tenkeverb. Setningen forteller hva som foregår inni henne.'],
      ['Hun lurte på om noen i det hele tatt så lyset hennes.', 1, '«Lurte på» viser oss tankene hennes. Ingen sier noe høyt.'],
      ['Hun var redd, men hun ville ikke vise det.', 1, 'Setningen forteller hva hun føler inni seg. Følelser hører til tankereferatet.'],
      ['– Gå hjem, barn! ropte en stemme fra veien.', 2, 'Tankestreken viser at noen sier noe høyt. Det er en replikk.'],
      ['– Jeg blir her til han kommer, svarte hun.', 2, 'Tankestrek og «svarte hun» viser at dette er ord hun sier.'],
      ['«Ser du noe?» spurte gutten fra nabogården.', 2, 'Anførselstegnene rundt ordene viser at gutten snakker. Det er en replikk.'],
      ['Det luktet tjære og tang, og regnet trommet på taket av naustet.', 3, 'Lukt og lyd er sanseinntrykk. De får leseren til å kjenne stedet – det er skildring.'],
      ['Lyset fra lykta dirret gult over det svarte vannet.', 3, 'Setningen maler et bilde med farger og lys. Ingen gjør noe – det er skildring.'],
      ['Vinden var iskald og smakte salt.', 3, 'Kulde og smak er sanseinntrykk. Setningen skildrer hvordan det kjennes å stå der.'],
    ],
  },
  q_tanke: {
    by: 'forteller', q: 'Hvilken fortellermåte er «Hun tenkte at …»?',
    options: ['Tankereferat', 'Replikk', 'Skildring', 'Handlingsreferat'], correct: 0,
    explain: 'Tankereferat forteller hva en person tenker eller føler. Ord som «tenkte», «lurte» og «håpet» er gode tegn.',
    why: [null,
      'En replikk er noe som blir sagt høyt, med tankestrek eller anførselstegn. «Tenkte» skjer inni hodet.',
      'Skildring handler om det vi kan se, høre, lukte og kjenne. Tanker kan vi ikke se utenfra.',
      'Handlingsreferat forteller hva personen gjør. Å tenke er noe som skjer inni personen.'],
  },
  jenta: [
    ['jenta', 'Hvem er du? Du er ikke herfra.'],
    ['jenta', 'Far rodde ut i morges. Han lovet å være hjemme til kveldsmaten. Nå står jeg her med lykta, så han finner veien hjem.'],
    ['jenta', 'Se der! Et lys ute på fjorden. Ser du det også?'],
  ],
  q_skildring: {
    by: 'forteller', q: 'Hvilken fortellermåte får leseren til å se, høre og lukte stedet?',
    options: ['Skildring', 'Handlingsreferat', 'Replikk', 'Tankereferat'], correct: 0,
    explain: 'Skildring bruker sanseinntrykk: lyd, lukt, lys, kulde og smak. Da kan leseren se stedet for seg.',
    why: [null,
      'Handlingsreferat forteller hva som skjer – som en film uten lyd. Lukt og lyd hører ikke med der.',
      'En replikk er det noen sier. Den forteller lite om hvordan stedet ser ut eller lukter.',
      'Tankereferat forteller hva personen tenker og føler, ikke hva vi merker med sansene.'],
  },
  outFade: 'Du legger fra deg manuset. Regnet blir til lyden av en vifte i taket …',
  outro: [
    ['ragna', 'Velkomen tilbake! Kva såg du?'],
    ['ragna', 'Alle gode forteljingar blandar dei fire måtane. Berre replikkar blir eit manus. Berre skildring blir eit maleri. Det er blandinga som gjer det levande.'],
    ['tiril', 'Kom til bordet mitt etterpå. Eg har ei setning som treng hjelp.'],
  ],
  choiceText: 'Med de fire linsene så du den samme scenen fra «Lykta» som handlingsreferat, tankereferat, replikk og skildring, og du sorterte tolv setninger.',
  obj: {
    step_inn: 'Gå inn i skriveverkstedet på biblioteket.',
    step_ragna: 'Snakk med Ragna ved bordet foran tavla.',
    step_manus: 'Åpne manuset «Lykta» på Ragnas bord.',
    step_linser: 'Prøv alle fire linsene i fortellingen.',
    step_jenta: 'Snakk med jenta med lykta.',
    step_ut: 'Legg fra deg manuset (ved stien bak deg).',
  },
};
