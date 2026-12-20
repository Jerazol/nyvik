// Oppdrag 4: De tre nøklene (maktfordeling)
export default {
  title: 'De tre nøklene',
  intro: [
    ['sigrid', 'Hugs kva Brand sa: Han ville lage lovene, passe på at dei blir følgde, og dømme dei som bryt dei.'],
    ['sigrid', 'Det er tre ulike slags makt. Vi kallar dei tre nøklar. Ingen – ingen! – skal ha alle tre.'],
    ['sigrid', 'Her er nøklane. Lever kvar nøkkel til det huset han høyrer til.'],
    ['forteller', 'Du får tre nøkler: Lovnøkkelen, Styrenøkkelen og Domsnøkkelen. Husene står spredt rundt i bygda.'],
  ],
  keys: ['Lovnøkkelen', 'Styrenøkkelen', 'Domsnøkkelen'],
  houses: {
    tinghus: { keeper: 'edvard', key: 0, hello: ['edvard', 'Dette er Tinghuset. Her møtes de folkevalgte for å lage nye lover og bestemme hva fellesskapets penger skal brukes til.'] },
    hall:    { keeper: 'solrun', key: 1, hello: ['solrun', 'Dette er Høvdinghallen. Her styrer eg bygda frå dag til dag – etter lovene tinget har vedteke.'] },
    domhus:  { keeper: 'kari', key: 2, hello: ['kari', 'Dette er Domhuset. Her avgjer vi om nokon har brote lova, og kva straffa skal bli.'] },
  },
  keyPrompt: 'Hvilken nøkkel gir du?',
  wrongKey: {
    0: ['forteller', 'Lovnøkkelen er for dem som LAGER lovene. Passer det her?'],
    1: ['forteller', 'Styrenøkkelen er for dem som STYRER etter lovene. Passer det her?'],
    2: ['forteller', 'Domsnøkkelen er for dem som DØMMER. Passer det her?'],
  },
  rightKey: ['forteller', 'Nøkkelen passer. Døra går opp.'],
  sigrid: [['sigrid', 'Tre nøklar i tre hus. No kan ingen ta all makta åleine – og dei tre kan passe på kvarandre.'], ['sigrid', 'Dette kallar vi maktfordeling. Lat oss sjå om du veit kva kvart hus gjer.']],
  sort_oppgaver: {
    by: 'sigrid', prompt: 'Kva hus skal ta seg av oppgåva?',
    categories: ['Tinghuset – lovgjevande', 'Høvdinghallen – utøvande', 'Domhuset – dømmande'],
    items: [['Lage ei ny lov om fiske i fjorden', 0], ['Bestemme at alle skal betale skatt', 0], ['Sjå til at kornet blir delt ut slik tinget bestemte', 1],
      ['Byggje ny brygge for pengane bygda har', 1], ['Avgjere om Sindre er skuldig i tjuveri', 2], ['Bestemme kor stor bot nokon skal få for eit lovbrot', 2]],
    explain: 'Lovgjevande makt lagar lovene. Utøvande makt set dei ut i livet. Dømmande makt avgjer om lova er broten.',
  },
  q_hvorfor: {
    by: 'sigrid', q: 'Kvifor bør ikkje éin person ha alle tre nøklane?',
    options: ['Fordi makta då kan misbrukast – dei tre maktene skal kontrollere kvarandre', 'Fordi nøklane er for tunge', 'Fordi det tek for lang tid', 'Det spelar inga rolle'],
    correct: 0, explain: 'Når makta er delt, kan ingen gjere som dei vil utan at nokon andre kan stoppe dei.',
  },
  q_norge: {
    by: 'sigrid', q: 'Kven har den utøvande makta i Noreg i dag?',
    options: ['Regjeringa', 'Stortinget', 'Domstolane', 'Kongen åleine'],
    correct: 0, hint: 'Kven styrer landet frå dag til dag?',
    explain: 'Stortinget har den lovgjevande makta, regjeringa den utøvande og domstolane den dømmande.',
  },
  outro: [
    ['sigrid', 'Lovsteinen har ein løyndom. Legg handa på han, så får du sjå korleis desse tre husa ser ut om tusen år.'],
  ],
  obj: { start: 'Snakk med Sigrid', deliver: 'Lever nøklene til riktig hus', back: 'Gå tilbake til Sigrid' },
  houseNames: { tinghus: 'Tinghuset', hall: 'Høvdinghallen', domhus: 'Domhuset' },
};
