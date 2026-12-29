// Oppdrag 1: Like bein – homologe organer (uke 47). Biblioteket lager utstillinga «Nyvik gjennom
// 4,6 milliardar år», og klassen skal lage det siste rommet: «Alt levande er i slekt». Første montre:
// forbeina til et menneske, en flaggermus, en hval og en fugl. Fargelegg knoklene som hører sammen.
// Replikker er [hvem, tekst]. Ingvild skriv nynorsk; du, Even og fortelleren skriver bokmål.
export default {
  title: 'Like bein',
  call: [
    ['forteller', 'Det er slutten av november. Det er mørkt når du går til skolen, og mørkt når du går hjem. Men i dag skal klassen til biblioteket.'],
    ['ingvild', 'Velkomen! Biblioteket lagar ei utstilling: «Nyvik gjennom 4,6 milliardar år». Tre montrar, ein for kvart tema.'],
    ['ingvild', 'Klassen vår har fått den siste: «Alt levande er i slekt». Det er evolusjon. Og vi byrjar med nokre bein.'],
    ['even', 'Bein? Som i skjelett? Jeg er med.'],
  ],
  enterFade: 'Dere går inn i biblioteket. Utstillingsrommet ligger innerst …',
  roomIntro: [
    ['forteller', 'Rommet er nesten ferdig: tre montrer på svarte sokler, tre titler på veggene. Bare montrene er tomme.'],
    ['ingvild', 'Montren vår står ved austveggen, under «Alt levande er i slekt». Men først: sjå på bordet i hjørnet.'],
  ],
  table: [
    ['ingvild', 'Her har eg fire skjelett av forbein. Ein menneskearm, ein flaggermusvinge, ei hvalluffe og ein fuglevinge.'],
    ['ingvild', 'Dei ser heilt ulike ut, og dei blir brukte til heilt ulike ting: å gripe, å flyge, å symje.'],
    ['even', 'Men … de har jo like mange deler? Nesten.'],
    ['ingvild', 'Nettopp. Fargelegg knoklane som høyrer saman. Same farge på same type knokkel – i alle fire.'],
  ],
  bein: {
    by: 'ingvild',
    prompt: 'Vel ein farge og klikk på knoklane som høyrer til. Overarmen, underarmen, handrota og fingrane – i alle fire forbeina.',
    animals: { menneske: 'Menneske', flaggermus: 'Flaggermus', hval: 'Hval', fugl: 'Fugl' },
    uses: { menneske: 'gripe', flaggermus: 'flyge', hval: 'symje', fugl: 'flyge' },
    parts: { overarm: 'Overarm', underarm: 'Underarm', handrot: 'Handrot', fingrar: 'Mellomhand og fingrar' },
    wrong: 'Den knokkelen er ikkje {part}. Sjå kvar han sit: nærast kroppen, i midten eller ytst?',
    pickFirst: 'Vel ein farge først.',
    done: 'Same knoklar, i same rekkjefølgje, i alle fire. Berre forma og storleiken er ulik.',
  },
  afterBein: [
    ['ingvild', 'Sjå på mønsteret: éin knokkel nærast kroppen, så to, så mange små, så fingrane. Hos alle fire.'],
    ['ingvild', 'Ein ingeniør som skulle lage ein vinge og ei luffe frå botnen av, ville aldri brukt same delane. Men naturen byrjar aldri frå botnen.'],
    ['even', 'Så de har arvet den samme armen – fra noen som levde for lenge siden?'],
    ['ingvild', 'Ja. Frå ein felles stamform. Slike organ kallar vi homologe organ: same byggjeklossar, ulik bruk.'],
  ],
  q_flaggermus: {
    by: 'ingvild', q: 'Kvifor har flaggermusvingen og armen din dei same knoklane?',
    options: [
      'Fordi flaggermusa og mennesket har arva forbeinet frå ein felles stamform',
      'Fordi begge treng å flyge',
      'Fordi flaggermusa har lært seg å bruke armane sine som oss',
      'Det er tilfeldig at knoklane liknar',
    ],
    correct: 0,
    explain: 'Knoklane er arva frå ein felles stamform. Bruken er ulik – flyging og griping – men byggjeklossane er dei same. Det kallar vi homologe organ.',
    why: [null,
      'Menneske flyg ikkje, men har likevel dei same knoklane. Og hvalen har dei same knoklane i luffa si.',
      'Det ein lærer i løpet av livet, endrar ikkje skjelettet til artane. Flaggermus blir fødde med vingeknoklane.',
      'Same knoklar i same rekkjefølgje hos fire så ulike dyr er altfor likt til å vere tilfeldig.'],
  },
  q_slektskap: {
    by: 'ingvild', q: 'Kva fortel slike likskapar om slektskap?',
    options: [
      'Jo fleire homologe trekk to artar deler, jo nærare i slekt er dei truleg',
      'At artane lever på same stad',
      'At artane et den same maten',
      'Ingenting – det er berre forma som tel',
    ],
    correct: 0,
    explain: 'Homologe organ er spor etter felles forfedrar. I dag kan vi òg samanlikne DNA, og det fortel det same: artar som deler mange trekk, er nær i slekt.',
    why: [null,
      'Hvalen lever i havet og flaggermusa i lufta, men dei har dei same knoklane i forbeinet. Bustaden fortel lite om slekt.',
      'Ein hval og ei flaggermus et heilt ulik mat, men har likevel same knoklar. Maten avgjer ikkje slektskapen.',
      'Forma er nettopp ulik, medan knoklane under er dei same. Det er dei skjulte likskapane som fortel om slekt.'],
  },
  outro: [
    ['ingvild', 'Dette blir det første i montren vår: fire forbein, fargelagde. Det er eit prov du kan sjå med auga.'],
    ['ingvild', 'Men korleis kom forskarane fram til dette? Even har funne noko i hylla.'],
  ],
  choiceText: 'Du fargela knoklene i forbeina til et menneske, en flaggermus, en hval og en fugl, og så at de er homologe organer – arvet fra en felles stamform.',
  obj: {
    step_bibliotek: 'Gå inn i biblioteket – Ingvild venter ved døra.',
    step_bord: 'Se på forbeina på bordet i hjørnet.',
    step_ute: 'Gå inn i biblioteket igjen.',
  },
};
