// Oppdrag 1 – Shabbat hos Noa. Du er invitert på fredagsmiddag. Se på, spør og vent – du blir aldri bedt om
// å delta. Bruk «Spør, ikke gjett»: Åpne spørsmål gir nye svar. Spørsmål som gjetter eller bygger på
// fordommer, får et høflig svar og havner på lista over spørsmål du kunne stilt bedre.
export default {
  call: [
    ['forteller', 'November i Nyvik. Undringspodden har startet en ny serie: «Hva betyr det for deg?»'],
    ['forteller', 'Hedda har gitt klassen én regel for intervjuene: «Spør, ikke gjett.»'],
    ['forteller', 'Noa Stern i klassen din har invitert deg hjem til fredagsmiddag. Hun venter utenfor huset.'],
  ],
  noa1: [
    ['noa', 'Hei! Så bra at du kom. Hos oss begynner shabbat i kveld når sola går ned.'],
    ['noa', 'Du trenger ikke gjøre noe spesielt. Bare se, spør hvis du lurer på noe, og spis mye. Mamma har laget altfor mye mat.'],
    ['noa', 'Og bare så du vet det: Jeg holder ikke alle reglene. Mamma holder flere. Bestemor Ruth enda flere. Det er helt vanlig hos oss.'],
  ],
  enterFade: 'Du går inn hos familien Stern. Det lukter nybakt brød.',
  inside: [
    ['rakel', 'Velkommen! Jeg er Rakel, mora til Noa. Erik er på kjøkkenet, og der borte sitter Ruth, mora mi.'],
    ['erik', 'Hei! Jeg er ikke jøde selv, men jeg har bakt challahen. Den er flettet, ser du? Vi har to brød på bordet i kveld.'],
  ],
  lys: {
    by: 'forteller', text: 'Rakel går bort til skjenken med to lysestaker. Solnedgangen er like om hjørnet.',
    look: [
      ['forteller', 'Rakel tenner de to lysene. Så fører hun hendene tre ganger rundt flammene mot seg, legger hendene over øynene og sier en kort velsignelse på hebraisk.'],
      ['forteller', 'Når hun tar hendene bort, smiler hun til Noa. Det er blitt shabbat.'],
    ],
    ask: [
      ['rakel', 'For meg er det å tenne lysene som å sette en strek mellom uka og hviledagen. Jobben, skjermene og stresset får vente til i morgen kveld.'],
      ['rakel', 'Mange sier at de to lysene står for to bud: å huske shabbat og å holde den hellig.'],
    ],
    wait: [['forteller', 'Du venter stille ved døra. Det blir stille i rommet en liten stund. Så setter alle seg til bords.']],
  },
  kiddush: {
    by: 'forteller', text: 'Ruth reiser seg med et sølvbeger med vin i hånda. Noa løfter av et brodert klede som ligger over brødene.',
    look: [
      ['forteller', 'Ruth sier kiddush, en velsignelse over vinen, på hebraisk. Hun drikker litt og sender begeret rundt. Noa og du får druesaft.'],
      ['forteller', 'Så blir brødene velsignet. Erik deler challahen, drysser litt salt på og sender bitene rundt bordet.'],
    ],
    ask: [
      ['ruth', 'Kiddush betyr «helliggjøring». Vi takker for at Gud skapte verden på seks dager og hvilte den sjuende. Og vi husker at folket vårt ble satt fri fra slaveriet i Egypt.'],
      ['ruth', 'To brød minner om fortellingen om ørkenen: Den dagen før hviledagen fikk folket dobbelt så mye mat, slik at de kunne hvile.'],
    ],
    wait: [['forteller', 'Du venter til Ruth har satt seg igjen. Så sier Erik: «Værsågod!» og alle forsyner seg.']],
  },
  sporIntro: [
    ['forteller', 'Under middagen kan du stille spørsmål til podkasten. Velg spørsmål til du har fått tre gode svar.'],
  ],
  spor: {
    by: 'forteller', text: 'Hva vil du spørre om?', need: 3,
    questions: [
      { q: 'Er alle jøder like strenge som Ruth?', good: false,
        reply: [['noa', 'Nei. Det finnes ikke én måte å være jøde på. Det ser du jo rundt bordet: Bestemor holder mange regler, mamma noen, og jeg færre.']],
        fix: 'I stedet for «Er alle jøder strenge?» kunne du spurt: «Hvordan praktiserer dere shabbat hver for dere?»' },
      { q: 'Noa, hva betyr shabbat for deg?', good: true,
        reply: [['noa', 'For meg betyr det at familien er sammen. Ingen har hastverk. Jeg legger bort telefonen under middagen, men jeg bruker den på lørdag. Bestemor gjør ikke det.']] },
      { q: 'Dere er jo egentlig fra Israel, ikke sant?', good: false,
        reply: [['rakel', 'Jeg er fra Oslo, og mora mi er også født i Norge. Mange tror at alle jøder kommer fra et annet land. Jøder har bodd i Norge i over 150 år.']],
        fix: 'I stedet for å gjette hvor de kommer fra, kunne du spurt: «Hvor lenge har familien deres bodd i Norge?»' },
      { q: 'Ruth, hva gjør du på lørdagen?', good: true,
        reply: [['ruth', 'Jeg går i synagogen når jeg er i byen, leser, går tur og besøker venner. Jeg lager ikke mat og bruker ikke penger. Det er ikke et forbud som tynger meg. Det er en dag fri fra alt det andre.']] },
      { q: 'Erik, hvordan er det å bo i et hus med to tradisjoner?', good: true,
        reply: [['erik', 'Det går fint. Jeg er oppvokst med jul og påske, og vi feirer de høytidene også. Jeg har lært mye om jødedommen. Det viktigste er at vi snakker sammen om det.']] },
      { q: 'Hvorfor tenner dere lys akkurat i kveld?', good: true,
        reply: [['rakel', 'Fordi shabbat begynner ved solnedgang fredag. Lysene markerer overgangen fra hverdag til hviledag.']] },
    ],
  },
  q_shabbat: {
    by: 'noa', q: 'Hva er shabbat, og hva minnes familien på shabbat?',
    options: [
      'Hviledagen fra fredag kveld til lørdag kveld, som minner om skapelsen og utgangen fra Egypt',
      'En høytid én gang i året som minner om da tempelet ble bygget',
      'En faste på søndag for å minnes Moses',
      'Et bryllup der familien tenner lys',
    ],
    correct: 0,
    explain: 'Shabbat kommer hver uke. Kiddush minner om at Gud ifølge fortellingen hvilte den sjuende dagen, og om at folket ble satt fri fra slaveriet i Egypt.',
    why: [null,
      'Shabbat kommer ikke én gang i året, men hver eneste uke. Tenk på når Rakel tente lysene: en helt vanlig fredag.',
      'Den jødiske hviledagen er ikke søndag, og shabbat er ingen faste – det er en festmiddag med brød, vin og mye mat.',
      'Ingen giftet seg ved bordet. Lysene ble tent fordi en ny hviledag begynte ved solnedgang.'],
  },
  q_ulikt: {
    by: 'noa', q: 'Hvorfor praktiserer Noa, Rakel og Ruth shabbat ulikt?',
    options: [
      'Fordi folk i samme religion kan tolke og holde reglene på ulike måter',
      'Fordi bare de eldste har lov til å holde shabbat',
      'Fordi Noa ikke er jøde',
      'Fordi reglene er forskjellige i Oslo og Nyvik',
    ],
    correct: 0,
    explain: 'Det finnes stort mangfold i alle religioner, også innenfor én familie. Noa bestemmer selv hva hun holder, og det er like jødisk.',
    why: [null,
      'Det finnes ingen aldersgrense for shabbat. Noa er med på middagen og holder noen av reglene selv.',
      'Noa er jøde, akkurat som mora og bestemora. Hun har bare valgt å holde færre av reglene.',
      'Reglene er de samme overalt. Forskjellen ligger i hvordan hver person tolker og følger dem.'],
  },
  clip: ['noa', 'For meg betyr shabbat at familien er sammen og at ingen har hastverk.', 'Shabbat hos familien Stern'],
  outro: [
    ['noa', 'Takk for at du kom! Neste gang skal bestemor fortelle til podkasten. Hun kan fortellingene bedre enn noen.'],
    ['ruth', 'Ja, kom innom biblioteket deres en dag. Jeg tar med meg fortellingene.'],
  ],
  choiceText: 'Var med på shabbatmiddag hos familien Stern og så at Noa, Rakel og Ruth holder shabbat på hver sin måte.',
  exitFade: 'Det er mørkt ute. Gjennom vinduet ser du de to lysene brenne.',
  obj: {
    step_noa: 'Snakk med Noa utenfor huset til familien Stern.',
    step_inn: 'Gå inn hos familien Stern.',
    step_lys: 'Gå bort til skjenken der Rakel skal tenne lysene.',
    step_middag: 'Sett deg til bords med familien Stern.',
    step_ute: 'Gå inn hos familien Stern igjen.',
  },
};
