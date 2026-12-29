// Oppdrag 5 – Hvem fortalte? På skolebiblioteket undersøker eleven tre kilder om samisk religion i Kildelupen:
// en misjonærrapport (laget for spillet, men lik ekte rapporter fra 1700-tallet), en artikkel av en samisk
// religionshistoriker og en turistbrosjyre som selger «sjamantrommer». Så det samme for et annet folk:
// to museumsskilt om en māori-figur. Definisjonsmakt. Alle tekstene er skrevet for spillet (k10-1-09, k10-1-11).
export default {
  call: [
    ['forteller', 'Mandag. Hedda har lagt tre papirer på bordet i podkasthjørnet.'],
  ],
  enterFade: 'Du går inn på skolebiblioteket. Kaja sitter allerede og leser.',
  board: ['Hvem fortalte?', 'Kilder og definisjonsmakt'],
  hedda: [
    ['hedda', 'Biret sa noe klokt: Spør hvem som har skrevet det du leser. I dag skal vi gjøre akkurat det.'],
    ['kaja', 'Eg har lese den første. Han som skreiv, var ikkje særleg glad i samane, for å seie det slik.'],
    ['hedda', 'Teksten er laget for spillet, men den ligner ekte rapporter fra 1700-tallet. Undersøk den i Kildelupen.'],
  ],
  misjon: {
    kind: 'notice', from: 'En misjonær, rapport til biskopen', date: '1723 (laget for spillet)', title: 'Om lappenes avgudsdyrkelse',
    body: [
      { t: 'Jeg har med egne øyne sett', q: 'Hvor kommer opplysningene fra?', clue: 'Misjonæren var der selv. Det gjør rapporten interessant – men han så med en bestemt hensikt.' },
      ' en trommelappe sitte og slå på sin djevelske tromme. ',
      { t: 'Alle lapper i denne egn er fulle av overtro og trolldom.', q: 'Hvorfor ble det laget?', clue: '«Alle» er en stor generalisering. Og ordene «djevelsk» og «trolldom» viser at han hadde bestemt seg på forhånd.' },
      ' ',
      { t: 'Trommen har jeg tatt fra ham og sender den hermed til Deres Høyærverdighet.', q: 'Hvem står bak?', clue: 'Den som skriver, er den samme som tok trommen. Han ville vise biskopen at misjonen virket.' },
    ],
    rate: 1, explain: 'Delvis troverdig: Misjonæren så noe selv, men han skrev for å vise at samisk religion var feil, og han kalte det han ikke forsto for trolldom. Slike kilder sier mye om misjonærene – og noe om samene.',
  },
  forsker: {
    kind: 'notice', from: 'Religionshistoriker ved et samisk forskningsinstitutt', date: '2021 (laget for spillet)', title: 'Hva vet vi om den førkristne samiske religionen?',
    body: [
      { t: 'Nesten alle skriftlige kilder fra 1600- og 1700-tallet er skrevet av prester og misjonærer.', q: 'Hvor kommer opplysningene fra?', clue: 'Forskeren forteller hvor kunnskapen kommer fra, og hvilke svakheter kildene har.' },
      ' ',
      { t: 'Vi bruker også stedsnavn, arkeologi og fortellinger som er gitt videre i familiene.', q: 'Hvor kommer opplysningene fra?', clue: 'Flere typer kilder gjør det lettere å se hva som stemmer.' },
      ' ',
      { t: 'Religionen var ikke den samme overalt i Sápmi, og mye vet vi ikke.', q: 'Hvorfor ble det laget?', clue: 'Forskeren sier tydelig hva vi ikke vet. Det er et godt tegn.' },
    ],
    rate: 2, explain: 'Troverdig: Forskeren forteller hvor kunnskapen kommer fra, bruker flere typer kilder og sier ærlig hva vi ikke vet.',
  },
  q_kilder: {
    by: 'hedda', q: 'Hvem skrev de fleste gamle kildene om samisk religion – og hvorfor betyr det noe?',
    options: [
      'Prester og misjonærer, som ville få slutt på religionen. Derfor beskriver kildene den ofte som trolldom og feil',
      'Samene selv, i bøker de skrev på samisk',
      'Turister som reiste til Sápmi på ferie',
      'Det finnes ingen gamle kilder',
    ],
    correct: 0,
    explain: 'Den som skriver historien, får makt over hvordan andre blir sett. Det kalles definisjonsmakt. I dag forsker også samer selv på sin egen historie.',
    why: [null,
      'Det ble skrevet lite på samisk før 1800-tallet. De fleste gamle tekstene ble skrevet av folk utenfra.',
      'Turisme i Sápmi er ganske nytt. De gamle kildene er fra 1600- og 1700-tallet, lenge før folk reiste dit på ferie.',
      'Det finnes mange gamle kilder, for eksempel rapporter som den du nettopp leste. Spørsmålet er hvem som skrev dem.'],
  },
  sander: [
    ['sander', 'Se hva jeg fant på hotellet i sommer. Den er ganske drøy.'],
  ],
  brosjyre: {
    kind: 'post', from: 'Turistbrosjyre fra et reiseselskap', date: 'i år (laget for spillet)', title: 'Bli SJAMAN for en dag!',
    body: [
      { t: 'Opplev den mystiske samiske magien!', q: 'Hvorfor ble det laget?', clue: 'Brosjyren vil selge en opplevelse. «Mystisk magi» gjør en levende kultur om til underholdning.' },
      ' ',
      { t: 'Kjøp din egen EKTE sjamantromme med magiske symboler – kun 499 kr!', q: 'Hvem står bak?', clue: 'Hvem har laget trommen, og har noen samer gitt lov? Hellige gjenstander blir solgt som suvenirer.' },
      ' ',
      { t: 'Alle samer er naturfolk som snakker med åndene.', q: 'Hvor kommer opplysningene fra?', clue: 'En grov generalisering uten kilde. De fleste samer lever helt vanlige liv i dag, og de har ulik tro.' },
    ],
    rate: 0, explain: 'Lite troverdig: Brosjyren selger stereotypier og gjør noe hellig om til en suvenir. Ingen samer har vært med og fortalt.',
  },
  skilt: {
    by: 'sander', q: 'Et museum har byttet ut et gammelt skilt ved en utskåret māori-figur. Hva er den viktigste forskjellen?\nGammelt skilt (1920): «Primitiv krigerfigur fra de innfødte på New Zealand. Gave fra en skipskaptein.»\nNytt skilt: «Utskåret figur fra et wharenui, et møtehus. Teksten er skrevet sammen med etterkommerne til dem som laget den.»',
    options: [
      'Det nye skiltet er skrevet sammen med folket figuren kommer fra, og bruker ikke nedsettende ord som «primitiv»',
      'Det nye skiltet er kortere',
      'Det gamle skiltet er mest troverdig fordi det er eldst',
      'Det er ingen viktig forskjell',
    ],
    correct: 0,
    explain: 'Det gamle skiltet forteller mer om dem som tok figuren enn om figuren. Det nye gir folket selv definisjonsmakten tilbake.',
    why: [null,
      'Lengden er ikke det viktige. Se heller på hvem som har skrevet teksten, og hvilke ord som blir brukt.',
      'Alder gjør ikke en kilde mer troverdig. Det gamle skiltet bruker et nedsettende ord og sier ingenting om hva figuren faktisk er.',
      'Se på ordet «primitiv» og på hvem som har skrevet skiltene. Det er en stor forskjell i hvem som får fortelle.'],
  },
  q_brosjyre: {
    by: 'kaja', q: 'Kva er gale med turistbrosjyra?',
    options: [
      'Ho gjer ein heilag gjenstand til ein suvenir og seier at alle samar er like',
      'Ho er for dyr',
      'Ho er skriven på bokmål',
      'Ho har for få bilete',
    ],
    correct: 0,
    explain: 'Brosjyra brukar stereotypiar og sel noko som er heilagt for mange. Det er eit døme på at andre definerer kven samane er.',
    why: [null,
      'Prisen er ikkje problemet. Sjå heller på kva som blir selt, og korleis brosjyra skildrar samane.',
      'Det er ikkje noko gale i å skrive på bokmål. Problemet er kva brosjyra seier om samane.',
      'Fleire bilete ville ikkje hjelpe. Problemet er innhaldet: stereotypiar og ein heilag gjenstand som suvenir.'],
  },
  outro: [
    ['hedda', 'Bra jobbet. Neste uke er kulturuka. Da lager klassen en utstilling her på biblioteket – og så skal dere repetere før prøven.'],
  ],
  clip: ['kaja', 'Kven skreiv kjeldene? Det er det første eg spør om no.', 'Kaja om kilder'],
  choiceText: 'Du undersøkte en misjonærrapport, en forskerartikkel og en turistbrosjyre i Kildelupen, og sammenlignet to museumsskilt. Du lærte hva definisjonsmakt er.',
  obj: {
    step_skole: 'Gå inn på skolebiblioteket (døra på skolen).',
    step_hedda: 'Snakk med Hedda i podkasthjørnet.',
    step_sander: 'Snakk med Sander om brosjyren han fant.',
    step_ute: 'Gå inn på skolebiblioteket igjen (døra på skolen).',
  },
};
