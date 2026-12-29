// Oppdrag 4 – Lysene. Noa forteller hvordan det er å være en liten minoritet. På skolebiblioteket henger
// klassen opp plakater og Noa tenner hanukkalysene (du ser på, spør eller venter). Til slutt skriver du
// avslutningsteksten til podkastserien med minst tre begreper.
export default {
  call: [
    ['forteller', 'Siste uka før juleferien. Noa sitter ved fontena og venter på deg.'],
  ],
  noa: [
    ['noa', 'Hei. Jeg har tenkt mye etter at du var med bestemor.'],
    ['noa', 'Det er rart å være den eneste jøden på skolen. Folk spør om Israel, om mat, eller om jeg kjenner noen fra krigen. Noen spør pent. Andre spør som om jeg er en utstilling.'],
    ['noa', 'Men det er mest helt vanlig. Jeg spiller fotball, jeg gruer meg til matteprøver, og jeg elsker hanukka.'],
  ],
  minoritet: {
    by: 'noa', text: 'Hva tror du er det vanskeligste med å være minoritet?',
    options: ['Å måtte forklare seg hele tiden', 'At fordommer rammer hardere', 'At man kan føle seg alene'],
  },
  minoritetReply: [
    [['noa', 'Ja. Det er slitsomt å være den som alltid må forklare. Men det er fint når noen spør fordi de faktisk vil vite.']],
    [['noa', 'Ja. Når man er få, merkes det mer. Det er derfor majoriteten har et ansvar for å si fra.']],
    [['noa', 'Noen ganger. Men da tenker jeg på at det er jøder over hele verden som tenner de samme lysene samtidig.']],
  ],
  noaEnd: [
    ['noa', 'Kom til biblioteket! Hedda har sagt at vi kan tenne hanukkalysene der i dag. Det er femte kveld.'],
  ],
  enterFade: 'Du går inn på skolebiblioteket. Det lukter pepperkaker og stearin.',
  board: ['Hva lærte vi?', 'Undringspodden · siste episode før jul'],
  plakat: [
    ['hedda', 'Klassen har laget plakater om hanukka. Kan du henge dem opp ved døra?'],
    ['forteller', 'Du henger opp tre plakater: én om hva hanukka er, én om hva den minner om, og én om jøder i Norge.'],
  ],
  lys: {
    by: 'forteller', text: 'Noa står ved hanukkiaen i sirkelen. Det er femte kveld.',
    look: [
      ['forteller', 'Noa tenner først det midterste lyset, shamash, «hjelperen». Så bruker hun det til å tenne fem lys, ett for hver kveld som har gått.'],
      ['forteller', 'Hun sier en kort velsignelse på hebraisk. Hjemme setter mange hanukkiaen i vinduet, så alle utenfor kan se lysene.'],
    ],
    ask: [
      ['noa', 'Hanukka minner om at tempelet i Jerusalem ble tatt i bruk igjen etter en krig for over 2000 år siden. Fortellingen sier at det bare var olje nok til én dag, men lampen brant i åtte.'],
      ['noa', 'Vi setter lysene i vinduet for å vise dem fram. Det er ikke for å gjemme oss. Det synes jeg betyr mye.'],
    ],
    wait: [['forteller', 'Du venter stille. Lysene blafrer litt. Noen i klassen har tatt med smultringer, som mange spiser i hanukka.']],
  },
  ruth: [
    ['ruth', 'Fem lys i et skolebibliotek i Nyvik. Det hadde jeg ikke trodd da jeg var på din alder.'],
    ['torunn', 'Eg vil seie ein ting. Kyrkja var òg med på å spreie fordommar mot jødane i mange hundre år. Det kallar vi antijudaisme. Det er godt at vi kan sitje her saman i dag.'],
    ['ruth', 'Takk, Torunn. Det betyr mye å høre.'],
  ],
  q_hanukka: {
    by: 'noa', q: 'Hvorfor tenner man ett lys til hver kveld i hanukka?',
    options: [
      'Fordi fortellingen sier at oljen i tempelet varte i åtte dager',
      'For å vise hvor lenge krigen om tempelet varte',
      'Fordi det er én kveld for hver av Israels stammer',
      'Fordi høytiden teller ned til det jødiske nyttåret',
    ],
    correct: 0,
    why: [null,
      'Lysene handler ikke om krigen, men om det som skjedde etterpå, da tempelet skulle tas i bruk igjen.',
      'Ifølge tradisjonen var det tolv stammer, men hanukka har bare åtte kvelder.',
      'Det jødiske nyttåret, Rosh Hashana, kommer om høsten. Hanukka er i desember og teller ikke ned til noe.'],
    explain: 'Hanukka varer i åtte dager. Det niende lyset, shamash, brukes til å tenne de andre.',
  },
  q_minoritet: {
    by: 'hedda', q: 'Hva betyr det at jøder er en nasjonal minoritet i Norge?',
    options: [
      'At de er en gruppe med lang tilknytning til Norge, som staten har lovet å verne',
      'At de ikke er norske statsborgere',
      'At de bare får bo i noen deler av landet',
      'At de er urfolk, slik som samene',
    ],
    correct: 0,
    why: [null,
      'De aller fleste jøder i Norge er norske statsborgere, som Noa og familien hennes. Minoritet betyr at gruppen er liten, ikke at de er utlendinger.',
      'Jøder kan bo hvor de vil i Norge. Vernet handler om å ta vare på kultur og rettigheter, ikke om å bestemme hvor folk bor.',
      'Urfolk er noe annet: et folk som bodde i et område før dagens statsgrenser ble trukket. I Norge er det samene.'],
    explain: 'Jøder, kvener/norskfinner, skogfinner, rom og romani/tatere er nasjonale minoriteter. Samene er urfolk, og det er noe annet.',
  },
  episodeIntro: [
    ['hedda', 'Nå er det din tur. Skriv avslutningen på podkastserien om jødedom. Hva har du lært, og hva vil du at andre skal huske?'],
  ],
  episode: {
    by: 'hedda',
    prompt: 'Skriv avslutningen på podkastserien: Hva har du lært om jøder i Norge, og hvorfor er det viktig å huske? Bruk minst tre begreper fra Begrepsboka.',
    min: 120, key: 'avslutning_minnet', need: 3,
    concepts: [
      { label: 'antisemittisme', stems: ['antisemitt'] },
      { label: 'jødeparagrafen', stems: ['jødeparagraf', 'paragraf'] },
      { label: 'Holocaust eller Shoah', stems: ['holocaust', 'shoah'] },
      { label: 'deportasjon', stems: ['deport'] },
      { label: 'snublestein', stems: ['snublestein'] },
      { label: 'hanukka', stems: ['hanukka', 'chanukka'] },
      { label: 'nasjonal minoritet', stems: ['minoritet'] },
      { label: 'diaspora', stems: ['diaspora'] },
    ],
    hint: 'Godt skrevet. Kan du få med noe om {missing}?',
    praise: 'Takk. Du brukte {n} begreper. Dette blir en fin avslutning.',
    thanks: 'Takk. Dette blir en fin avslutning.',
  },
  outro: [
    ['noa', 'Takk for at du spurte i stedet for å gjette. Hele høsten.'],
    ['hedda', 'Og takk for at dere har vært rolige og nøyaktige med vanskelige ting. Det er det som gjør at vi kan huske på en god måte.'],
  ],
  exitFade: 'Du går ut av skolebiblioteket. I vinduet bak deg brenner fem små lys.',
  episodeTitle: 'Lysene – jøder i Norge før og nå',
  choiceText: 'Var med da Noa tente hanukkalysene på skolebiblioteket, og skrev avslutningen på podkastserien.',
  obj: {
    step_noa: 'Gå til fontena. Noa venter.',
    step_skole: 'Gå til skolebiblioteket.',
    step_plakat: 'Heng opp plakatene ved døra.',
    step_ring: 'Gå til sirkelen der Noa skal tenne lysene.',
    step_ute: 'Gå inn på skolebiblioteket igjen.',
  },
};
