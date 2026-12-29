// Oppdrag 5 – Tekstene og templet. Familien Sivakumar tar eleven med til det tamilske templet (kovil) i
// byen. Skoene av ved døra, gjennom inngangstårnet og hallen, og stopp ved streken foran det innerste
// rommet, der bare prestene går inn. På benken sorterer eleven tekstene i shruti og smriti.
// Templet er oppdiktet og har ikke navn; det er laget etter vanlige trekk ved tamilske templer i Norge.
export default {
  call: [
    ['abi', '«Vi skal i templet på lørdag. Pappa spør om du vil være med. Du trenger ikke gjøre noe – bare se.»'],
  ],
  tripFade: 'Kumaran kjører. Etter en time i bil stopper dere utenfor en stor, grå bygning i byen. Inne er alt fullt av farger.',
  arrive: [
    ['abi', 'Mange templer i Norge ligger i gamle fabrikker eller lagerbygninger. Utenfra ser det ikke ut som noe. Men inne …'],
    ['abi', 'Først: skoene. Hylla er der borte.'],
  ],
  shoes: [
    ['forteller', 'Du setter skoene dine i hylla, mellom et par små joggesko og noen blanke sandaler. Gulvet er kjølig under sokkene.'],
    ['abi', 'Man tar av seg skoene fordi templet er guds hus. Gaten blir liggende igjen ved døra.'],
  ],
  gopuram: [
    ['forteller', 'Foran deg står en port med et tårn over, i fem etasjer med farger og små nisjer. Tårnet blir smalere mot toppen.'],
    ['kumaran', 'Det er et ⟨gopuram⟩, et inngangstårn. I India kan de være mange titalls meter høye og fulle av figurer. Dette er en liten utgave, men tanken er den samme.'],
    ['kumaran', 'Man går fra gaten, gjennom porten og innover mot det helligste. Templet er bygd som en reise.'],
  ],
  hall: [
    ['forteller', 'Hallen er full av søyler. Det lukter røkelse og blomster. En bjelle ringer, og noen barn løper i sokkelesten mellom søylene til en mor hysjer på dem.'],
    ['prest', 'Velkommen. Du er gjest i dag, ser jeg. Du kan se og spørre så mye du vil.'],
    ['prest', 'Snart åpner vi dørene til det innerste rommet for kveldens ⟨puja⟩. Kom gjerne nærmere – men bare til streken.'],
  ],
  line: [
    ['forteller', 'Du stopper ved messingrekkverket og streken på gulvet. Bak den står et lite steinhus med et eget tårn. Gjennom døra ser du bare et varmt lys.'],
    ['prest', 'Dette er ⟨garbhagriha⟩ – «livmorrommet». Der er gudebildet, murtien. Det er templets hjerte.'],
    ['prest', 'Bare prestene går inn dit. Vi har vasket oss og forberedt oss. Dere andre ser guden fra her ute, og guden ser dere. Det kalles ⟨darshan⟩ – å se og bli sett.'],
    ['paati', 'Dette er det fineste øyeblikket for meg. Når dørene åpnes.'],
  ],
  q_rom: {
    by: 'forteller', q: 'Hva er det innerste rommet i templet, og hvem kan gå inn dit?',
    options: [
      'Rommet der murtien er, templets helligste sted – bare prestene går inn',
      'Et lager for blomster og frukt – alle kan gå inn',
      'Et rom der barna har søndagsskole',
      'Rommet der presten bor',
    ],
    correct: 0,
    explain: 'Garbhagriha er templets hjerte, med gudens murti. Prestene går inn og utfører pujaen, mens de andre ser guden fra hallen.',
    why: [null,
      'Det innerste rommet er ikke et lager, og ikke alle kan gå inn. Du måtte stoppe ved streken.',
      'Det innerste rommet er ikke et klasserom. Presten kalte det templets hjerte.',
      'Presten bor ikke i templet. Rommet er gudens sted, med murtien.'],
  },
  texts: [
    ['forteller', 'Etter pujaen setter dere dere på benken. Presten kommer bort med en tykk bok med gamle bokstaver.'],
    ['prest', 'Du spurte om tekstene. Dette er sanskrit, et gammelt språk. Vi deler tekstene i to. ⟨Shruti⟩ er «det som er hørt»: tekster vi mener ble åpenbart for vise menn for svært lenge siden. ⟨Smriti⟩ er «det som er husket»: tekster som mennesker har laget og husket.'],
    ['kumaran', 'Og så har vi Bhagavad Gita. Den er en del av et epos, så den er smriti. Men for mange av oss er den like hellig som Vedaene.'],
  ],
  sort: {
    by: 'prest',
    prompt: 'Sorter tekstene: Hører de til shruti («det som er hørt») eller smriti («det som er husket»)?',
    categories: ['Shruti', 'Smriti'],
    items: [
      ['Rigveda, den eldste av Vedaene', 0, 'Rigveda er en av Vedaene, og de regnes som åpenbart for vise menn – «det som er hørt».'],
      ['Upanishadene, den siste delen av Vedaene', 0, 'Upanishadene er en del av Vedaene. Derfor regnes de som shruti, selv om de er filosofiske tekster.'],
      ['Ramayana, eposet om Rama', 1, 'Ramayana er et epos, en fortelling som mennesker har husket og fortalt videre.'],
      ['Mahabharata, det store eposet', 1, 'Mahabharata er et epos som er fortalt og skrevet ned av mennesker. Det regnes ikke som en del av Vedaene.'],
      ['Bhagavad Gita, samtalen mellom Krishna og Arjuna', 1, 'Gitaen er en del av eposet Mahabharata. Mange holder den svært hellig, men den hører til «det som er husket».'],
    ],
    hint: 'Vedaene er det som er hørt. Eposene er fortellinger som mennesker har husket og fortalt videre.',
    explain: 'Vedaene med Upanishadene er shruti. Eposene Ramayana og Mahabharata – med Bhagavad Gita – er smriti, selv om mange regner Gitaen som like hellig.',
  },
  q_shruti: {
    by: 'forteller', q: 'Hva er forskjellen på shruti og smriti?',
    options: [
      'Shruti er «det som er hørt», regnet som åpenbart; smriti er «det som er husket», laget og overlevert av mennesker',
      'Shruti er tekster på tamil, smriti er tekster på sanskrit',
      'Shruti er for prester, smriti er for barn',
      'Det er to navn på den samme boka',
    ],
    correct: 0,
    explain: 'Shruti, med Vedaene og Upanishadene, regnes som åpenbart. Smriti, som eposene, er husket og fortalt videre av mennesker.',
    why: [null,
      'Det handler ikke om språk. Både shruti og smriti er i hovedsak skrevet på sanskrit.',
      'Det handler ikke om hvem tekstene er for. Eposene leses av voksne, og Upanishadene er tunge, filosofiske tekster.',
      'Det er to grupper med mange ulike tekster, ikke én bok. Vedaene og eposene hører til hver sin gruppe.'],
  },
  out: [
    ['paati', 'Takk for at du ble med. Du var stille og nysgjerrig. Det er den beste måten å være gjest på.'],
  ],
  backFade: 'Dere henter skoene og kjører hjem til Nyvik i mørket.',
  clip: ['prest', 'Dere andre ser guden fra her ute, og guden ser dere. Det kalles darshan – å se og bli sett.', 'Presten i templet'],
  choiceText: 'Du var med i templet: tok av deg skoene, gikk gjennom inngangstårnet og hallen og stoppet ved streken foran det innerste rommet. Du sorterte tekstene i shruti og smriti.',
  obj: {
    step_tur: 'Møt familien Sivakumar ved huset deres.',
    step_sko: 'Ta av deg skoene ved skohylla.',
    step_gopuram: 'Gå til inngangstårnet.',
    step_hall: 'Gå inn i hallen.',
    step_linje: 'Gå fram til streken foran det innerste rommet.',
    step_benk: 'Sett deg på benken med presten.',
    step_ut: 'Gå ut av templet.',
  },
};
