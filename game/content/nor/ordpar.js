// Ordpar bokmål ↔ nynorsk for skrivesjekken i norsk (docs/norsk-plan.md 4.1 og 6).
// Hvert par er [bokmålsformer, nynorskformer]. «|» skiller flere former. Bare former som IKKE er
// tillatt i den andre målformen, står her: «også», «derfor», «begynne», «følelse», «blei» og andre
// former som er lov i begge, er utelatt med vilje, så de aldri blir flagget.
// Sjekken sier «Sjekk dette», aldri «Feil». Lista må faktasjekkes mot Bokmålsordboka og
// Nynorskordboka (rettskriving 2005/2012), se docs/fakta/nor8_biblioteket.json.
// En form som står i begge kolonnene et sted i lista, blir aldri flagget (sikkerhet).
export const PAIRS = [
  // pronomen og småord
  ['jeg', 'eg'], ['ikke', 'ikkje'], ['hva', 'kva'], ['hvordan', 'korleis'], ['hvem', 'kven'], ['hvorfor', 'kvifor'],
  ['hvor', 'kvar'], ['hvilken|hvilket|hvilke', ''], ['noe', 'noko'], ['noen', 'nokon|nokre'], ['mye', 'mykje'],
  ['hun', 'ho'], ['hennes', 'hennar'], ['', 'dei|deira'], ['deres', 'dykkar'], ['dere', 'dykk'], ['hverandre', 'kvarandre'],
  ['hver', ''], ['hvert', 'kvart'], ['disse', 'desse'], ['annen|annet', 'annan|anna'], ['eneste', 'einaste'],
  ['nå', 'no'], ['da', 'då'], ['bare', 'berre'], ['sammen', 'saman'], ['fra', 'frå'], ['', 'òg'], ['hvis', ''],
  ['en', 'ein'], ['', 'eit'], ['mer', 'meir'], ['uten', 'utan'], ['utenfor', 'utanfor'], ['innenfor', 'innanfor'],
  ['', 'difor'], ['frem', ''], ['fremdeles', 'framleis'], ['helt', 'heilt'], ['hel|hele', 'heil|heile'],
  ['selv', 'sjølv'], ['selvfølgelig', 'sjølvsagt'], ['sjelden', 'sjeldan'],
  // verb
  ['være', 'vere|vera'], ['vært', 'vore'], ['', 'vorte'], ['kommer', 'kjem'], ['vet', 'veit'], ['sier', 'seier'],
  ['tror', 'trur'], ['gjør', 'gjer'], ['synes|syns', 'synest'], ['snakker', 'snakkar'], ['bruker', 'brukar'],
  ['forteller', 'fortel'], ['svarer', 'svarar'], ['liker', 'likar'], ['hører', 'høyrer'], ['høre', 'høyre'],
  ['', 'byrjar|byrje'], ['ble', 'vart'], ['fikk', 'fekk'], ['gikk', 'gjekk'], ['ga', ''], ['skrev', ''], ['skrevet', ''],
  ['glemme', 'gløyme'], ['glemmer', 'gløymer'], ['lete', 'leite'], ['leter', 'leitar'], ['spiller', 'spelar'],
  // substantiv
  ['hjem|hjemme', 'heim|heime'], ['gutter', 'gutar'], ['lærere', 'lærarar'], ['elever', 'elevar'], ['skole', 'skule'],
  ['skoler', 'skular'], ['kirke', 'kyrkje'], ['dager', 'dagar'], ['tekster', 'tekstar'], ['spill', 'spel'],
  ['vann', 'vatn'], ['vei', ''], ['sted', 'stad'], ['steder', 'stader'], ['uke', 'veke'], ['uker', 'veker'],
  ['måned', 'månad'], ['bilde', 'bilete'], ['bilder', ''], ['hjerte', 'hjarte'], ['øye', 'auge'], ['øyne', 'augo'],
  ['leseren', 'lesaren'], ['forfatteren', 'forfattaren'], ['fortelling', 'forteljing'], ['fortellinger', 'forteljingar'],
  ['begynnelse', 'byrjing'], ['innledning', 'innleiing'], ['', 'kjensle|kjensler'], ['', 'gonger'],
  ['spørsmålene', 'spørsmåla'], ['ordene', 'orda'], ['setningene', 'setningane'], ['avsnittene', 'avsnitta'],
  ['historiene', 'historiene'],
  // adjektiv og adverb
  ['gammel', 'gammal'], ['bedre', 'betre'], ['vanskelig', 'vanskeleg'], ['mulig', 'mogleg'], ['nødvendig', 'naudsynt'],
  ['tydelig', 'tydeleg'], ['egentlig', 'eigentleg'], ['plutselig', 'plutseleg'], ['vanlig', 'vanleg'], ['ordentlig', 'ordentleg'],
  ['endelig', 'endeleg'], ['hyggelig', 'hyggeleg'], ['farlig', 'farleg'], ['morsom', 'morosam'], ['sulten', 'svolten'],
  ['viktigste', 'viktigaste'], ['lengre', ''], ['kjedelig', 'kjedeleg'], ['skikkelig', 'skikkeleg'], ['virkelig', 'verkeleg'],
  // lov i begge målformene (Bokmålsordboka og Nynorskordboka): står i begge kolonnene, så de aldri blir flagget
  ['da', 'da'], ['nå', 'nå'], ['bilde', 'bilde'], ['bruker', 'bruker'], ['nødvendig', 'nødvendig'],
  ['håper', 'håper'], ['lengre', 'lengre'], ['anna', 'anna'], ['òg', 'òg'], ['framleis', 'framleis'],
  ['heil', 'heil'], ['heile', 'heile'], ['veit', 'veit'], ['trur', 'trur'], ['leite', 'leite'],
  ['heim', 'heim'], ['heime', 'heime'], ['vatn', 'vatn'], ['innleiing', 'innleiing'], ['kjensle', 'kjensle'],
  ['kjensler', 'kjensler'], ['spørsmåla', 'spørsmåla'], ['orda', 'orda'], ['avsnitta', 'avsnitta'],
  ['gammal', 'gammal'], ['gammalt', 'gammalt'], ['morosam', 'morosam'], ['kasta', 'kasta'], ['hoppa', 'hoppa'],
  ['budd', 'budd'], ['trudde', 'trudde'], ['skreiv', 'skreiv'], ['handverk', 'handverk'], ['eigen', 'eigen'],
  ['eige', 'eige'], ['eigne', 'eigne'],
];
