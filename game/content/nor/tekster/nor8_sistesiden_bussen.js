// «Den siste bussen», ei kort novelle av Tiril (nynorsk), skriven for spelet. Brukt i norsk 8. trinn, akt 4,
// oppdrag 1 «Åpen eller lukket»: same forteljing, to ulike sluttar.
//   default  – sjølve novella fram til mannen står ved porten
//   SLUTT_A  – den lukka slutten (vi får vite korleis det gjekk)
//   SLUTT_B  – den opne slutten (lesaren må tenkje sjølv)
export default {
  id: 'nor8_sistesiden_bussen', title: 'Den siste bussen', byline: 'Novelle av Tiril', by: 'tiril',
  genre: 'Novelle', kind: 'skjønnlitteratur', standard: 'nn', words: 190, aims: [12],
  pages: [
    [
      { h: 'Den siste bussen' },
      { p: [['b1', 'Bussen var nesten tom då Silje gjekk på ved skulen.'], ['b2', 'Det var halv ti, og snøen fall tett i lyset frå gatelampane.'], ['b3', 'Ho sette seg bakarst, med sekken i fanget, og såg ut i mørkret.']] },
      { p: [['b4', 'På neste stopp gjekk ein gammal mann på.'], ['b5', 'Han hadde ein lang, grå frakk og ei lita pakke med raudt band i hendene.'], ['b6', 'Han sette seg rett framfor henne, sjølv om heile bussen var ledig.']] },
      { p: [['b7', '«Skal du langt?» spurde han utan å snu seg.'], ['b8', '«Til endestoppen,» sa Silje.'], ['b9', '«Eg òg,» sa mannen. «Eg skal besøkje ein som ikkje veit at eg kjem.»']] },
      { p: [['b10', 'Silje visste ikkje kva ho skulle svare.'], ['b11', 'Mannen sat heilt stille resten av turen, med pakka i fanget, som om ho kunne knuse.'], ['b12', 'Ved endestoppen, der vegen sluttar ved fjorden, gjekk han av før henne.'], ['b13', 'Silje såg han gå sakte bort til det gule huset ved sjøen, der det lyste i eitt vindauge.'], ['b14', 'Han stoppa ved porten.']] },
    ],
  ],
};

export const SLUTT_A = {
  id: 'nor8_sistesiden_bussen_a', title: 'Slutt A', byline: 'Den siste bussen – éin slutt', by: 'tiril',
  genre: 'Novelle', kind: 'skjønnlitteratur', standard: 'nn', words: 70, aims: [12],
  pages: [
    [
      { p: [['a1', 'Døra gjekk opp før han rakk å banke på.'], ['a2', 'Ei gammal kvinne stod i lyset, med handa for munnen.'], ['a3', 'Så la ho armane rundt han, og pakka med det raude bandet fall i snøen.']] },
      { p: [['a4', 'Dagen etter fortalde mor at gamle Torvald hadde kome heim til søstera si, etter tretti år på sjøen.'], ['a5', '«Dei har ikkje snakka saman sidan dei var unge,» sa ho. «No skal han feire jul der.»']] },
    ],
  ],
};

export const SLUTT_B = {
  id: 'nor8_sistesiden_bussen_b', title: 'Slutt B', byline: 'Den siste bussen – ein annan slutt', by: 'tiril',
  genre: 'Novelle', kind: 'skjønnlitteratur', standard: 'nn', words: 55, aims: [12],
  pages: [
    [
      { p: [['o1', 'Bussen svinga rundt, og Silje snudde seg i setet.'], ['o2', 'Mannen stod framleis ved porten, med pakka i hendene.'], ['o3', 'Så slokna lyset i vindauget.']] },
      { p: [['o4', 'Silje såg etter han heilt til bussen køyrde inn i svingen og snøen tok alt.'], ['o5', 'Heile kvelden tenkte ho på det raude bandet.']] },
    ],
  ],
};
