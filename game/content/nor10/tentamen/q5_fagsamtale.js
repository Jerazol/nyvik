// Oppdrag 5: Fagsamtalen (uke 50–01). Eleven lager et stikkordskort, har fagsamtale med sensor Brit Hauge
// (nynorsk) i samtalerommet og bygger svarene av påstand, eksempel og forklaring. Viken avslutter akten.
export default {
  title: 'Fagsamtalen',
  viken: [
    ['viken', 'Siste del av tentamen er muntlig: en fagsamtale. Sensor heter Brit Hauge, og hun kjenner deg ikke.'],
    ['viken', 'Emnet er «Å høre til». Du kan bruke tekstene fra høsten: «Benken», talen til Solveig, artikkelen til Even og Birets minne.'],
    ['viken', 'Først lager du et stikkordskort. Ikke hele setninger – bare ord som minner deg på hva du vil si.'],
  ],
  kort: {
    prompt: 'Velg de tre linjene som passer best på et stikkordskort. Trykk på dem, og så «Sjekk».',
    options: [
      'Benken – Ida: ler med, så setter seg midt på – vendepunkt',
      'Solveig: retoriske spørsmål – «Alle som vil vere med»',
      'Biret – førsteperson, språket skiller – oversatt av Ánde',
      'I «Benken» er det fire venninner som har en benk ved sykkelstativet, og en mandag i oktober sitter det en gutt der, og han er ny …',
      'Jeg liker fotball og pizza',
    ],
    right: [0, 1, 2],
    wrong: 'Et stikkordskort har korte stikkord om emnet. Hele setninger og ting som ikke handler om emnet passer ikke.',
    done: 'Bra! Korte stikkord som minner deg på påstand og eksempel.',
  },
  kortTitle: 'Stikkordskort: Å høre til',
  kortLines: ['Benken – Ida: ler med, så setter seg midt på – vendepunkt', 'Solveig: retoriske spørsmål – «Alle som vil vere med»', 'Biret – førsteperson, språket skiller – oversatt av Ánde'],
  vikenDone: [['viken', 'Ta med kortet. Samtalerommet er døra ved tavla.']],
  vikenWaiting: ['viken', 'Sensor venter i samtalerommet. Døra er ved tavla.'],
  hauge: [
    ['hauge', 'Hei, og velkomen. Eg heiter Brit Hauge, og eg er sensor i dag. Set deg.'],
    ['hauge', 'Dette er ein samtale, ikkje eit forhøyr. Eg vil høyre kva du kan. Du kan sjå på stikkordskortet ditt.'],
  ],
  s1: {
    prompt: 'Bygg svaret ditt av bitene på stikkordskortet: en påstand, et eksempel fra en tekst og en forklaring.',
    hauge: 'Kva handlar novella «Benken» om, trur du?',
    parts: [{ id: 'pas', label: 'Påstand' }, { id: 'eks', label: 'Eksempel' }, { id: 'for', label: 'Forklaring' }],
    by: 'du',
    bits: [
      { t: 'Jeg tror «Benken» handler om å holde noen utenfor – og om å tørre å slippe dem inn.', part: 'pas' },
      { t: 'Vendepunktet er når Ida setter seg midt på benken, ikke ytterst.', part: 'eks' },
      { t: 'Det viser at hun velger å la Aron høre til, selv om venninnene ser på.', part: 'for' },
      { t: 'Først sitter det en gutt der, og så står de ved gjerdet, og så …', part: null, note: 'Det er gjenfortelling. Sensor vil høre hva du mener, ikke bare hva som skjer.' },
      { t: 'Det er en bra novelle.', part: null, note: 'Det er en mening, men den sier ikke hva novella handler om.' },
    ],
    done: 'Påstand, eksempel og forklaring – et godt fagsamtalesvar.',
  },
  s1Reply: ['hauge', 'Godt. Du brukte ordet vendepunkt, og du viste kvar det står. Eg har eit spørsmål til.'],
  s2: {
    prompt: 'Nå skal du sammenligne. Bygg svaret av påstand, eksempel og forklaring.',
    hauge: 'Kan du samanlikne «Benken» med ein annan tekst om å høyre til?',
    parts: [{ id: 'pas', label: 'Påstand' }, { id: 'eks', label: 'Eksempel' }, { id: 'for', label: 'Forklaring' }],
    by: 'du',
    bits: [
      { t: 'Både «Benken» og Birets minne handler om å stå utenfor, men synsvinkelen er ulik.', part: 'pas' },
      { t: 'I «Benken» følger vi Ida, som er med i gruppa, mens Biret selv er den som står utenfor og forteller med «jeg».', part: 'eks' },
      { t: 'Derfor ser vi utenforskapet fra to sider: fra innsiden av gruppa og fra den som blir holdt utenfor.', part: 'for' },
      { t: 'Biret er bestemora til Ánde.', part: null, note: 'Det stemmer, men det sammenligner ikke tekstene.' },
      { t: 'Jeg likte «Benken» best.', part: null, note: 'Det er lov å mene det, men en sammenligning trenger noe felles og noe som skiller.' },
    ],
    done: 'Du sammenligner med fagbegreper. Det er akkurat det sensor ser etter.',
  },
  s2Reply: ['hauge', 'Takk. Det var ei god samanlikning. Kva tenkjer du sjølv om samtalen?'],
  selv: {
    speaker: 'du', text: 'Hva gikk best i fagsamtalen?',
    options: ['Jeg brukte fagbegreper', 'Jeg viste til eksempler fra tekstene', 'Jeg turte å si hva jeg mente'],
  },
  haugeDone: [
    ['hauge', 'Det er ei god sjølvvurdering. Ei fagsamtale handlar om å vise kva du kan – og det gjorde du.'],
    ['hauge', 'Gå tilbake til klasserommet. Viken ventar på deg.'],
  ],
  haugeWaiting: ['hauge', 'Viken ventar på deg i klasserommet.'],
  slutt: [
    ['viken', 'Modelltekst, sakprosa, analyse, sidemål, sammenligning og fagsamtale. Det er hele tentamen – og det meste av det du trenger til eksamen.'],
    ['viken', 'Tekstene dine ligger i Skrivemappa, med sjekklista fra Skriveverkstedet. Jeg leser dem og gir deg tilbakemelding.'],
    ['ande', 'Bestemor spør om hun kan få lese analysen din av «Benken». Hun sier at hun kjente seg igjen i Aron.'],
    ['even', 'Og Solveig vil trykke talen sin i Skuleavisa – ved siden av artikkelen min.'],
  ],
  mappa: {
    speaker: 'viken', text: 'Vil du laste ned Skrivemappa med tekstene og stikkordskortet fra tentamen? Den kan du levere til meg.',
    options: ['Ja, last ned Skrivemappa', 'Nei takk, ikke nå'],
  },
  choiceText: 'Du laget et stikkordskort og hadde fagsamtale med sensor Brit Hauge om å høre til.',
  obj: {
    step_viken: 'Snakk med Viken i klasserommet.',
    step_hauge: 'Gå inn i samtalerommet og snakk med sensor Brit Hauge.',
    step_slutt: 'Gå tilbake til Viken i klasserommet.',
  },
};
