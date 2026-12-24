// Begrepsboka for norsk 10. trinn, akt 2 – Smia, og målene for perioden uke 38–42.
// Grammatikken følger nynorskrettskrivinga frå 2012. Definisjonene må faktasjekkes (docs/fakta/nor10_smia.json).
export const GOALS = [
  'Bøye substantiv i hankjønn, hokjønn og inkjekjønn på nynorsk',
  'Bøye adjektiv i samsvar med substantivet, også i bestemt form',
  'Kjenne igjen de fire klassene av svake verb og bøye dem i presens, preteritum og perfektum',
  'Finne og rette bokmålsformer i en nynorsk tekst',
  'Oversette en kort bokmålstekst til nynorsk med riktige ordformer',
];

export default {
  hankjonn:       { term: 'Hankjønn', def: 'Det ene av de tre kjønnene på nynorsk. Ubestemt artikkel «ein». Eksempel: ein kniv – kniven – knivar – knivane.' },
  hokjonn:        { term: 'Hokjønn', def: 'Kjønnet som heter hunkjønn på bokmål. Ubestemt artikkel «ei». På nynorsk må hokjønnsorda bøyes som hokjønn: ei øks – øksa – økser – øksene.' },
  inkjekjonn:     { term: 'Inkjekjønn', def: 'Kjønnet som heter intetkjønn på bokmål. Ubestemt artikkel «eit». Eksempel: eit armband – armbandet – armband – armbanda.' },
  boying:         { term: 'Bøying', def: 'Når et ord får ulike endinger eller former, for eksempel entall og flertall, eller presens og preteritum.' },
  samsvarsboying: { term: 'Samsvarsbøying', def: 'Adjektivet retter seg etter substantivet: ein stor kniv, eit stort armband, store knivar. Står «den», «det» eller «dei» foran, får adjektivet -e: den store kniven.' },
  svake_verb:     { term: 'Svake verb', def: 'Verb som får en ending i preteritum (kasta, kjøpte, selde, budde). På nynorsk deles de i fire klasser: a-verb, e-verb, j-verb og kortverb.' },
  sterke_verb:    { term: 'Sterke verb', def: 'Verb som ikke får ending i preteritum, men ofte skifter vokal: drikke – drakk – har drukke, skrive – skreiv – har skrive.' },
  a_verb:         { term: 'A-verb', def: 'Den største klassen av svake verb: kaste – kastar – kasta – har kasta.' },
  e_verb:         { term: 'E-verb', def: 'Svake verb med -er i presens og -te eller -de i preteritum: kjøpe – kjøper – kjøpte – har kjøpt.' },
  j_verb:         { term: 'J-verb', def: 'En liten klasse svake verb, ofte med -j- i infinitiv: selje – sel – selde – har selt.' },
  kortverb:       { term: 'Kortverb', def: 'Svake verb med bare én stavelse som ender på vokal: bu – bur – budde – har budd.' },
  sidemal:        { term: 'Sidemål', def: 'Den målformen du ikke har som hovedmål. Har du bokmål som hovedmål, er nynorsk sidemålet ditt.' },
};
