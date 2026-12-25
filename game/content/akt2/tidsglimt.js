// Tidsglimt: valgfrie dypdykk som går lenger enn læreplanen.
export default {
  normer: {
    year: '1950', place: 'Et klasserom', pics: ['img/g_normer_1950.svg', null, 'img/g_normer_idag.svg', null],
    slides: [
      ['forteller', 'Steinen lyser opp, og alt rundt deg forandrer seg. Du står i et klasserom i 1950.'],
      ['forteller', 'Når læreren kommer inn, reiser alle elevene seg. Voksne sier «De» til hverandre, og guttene tar av seg lua innendørs.'],
      ['forteller', 'Bildet skifter. Nå er det i dag. Elevene sier «du» til læreren, og ingen reiser seg. Men nye normer har kommet til: Mobilen ligger i sekken i timen, og man legger ikke ut bilder av andre uten å spørre.'],
      ['forteller', 'Normer er ikke hugget i stein – selv om lovene i Nyvik er det. De endrer seg når samfunnet, teknologien og verdiene endrer seg.'],
    ],
    q: {
      by: 'forteller', q: 'Hvorfor endrer normer seg over tid?',
      options: ['Fordi samfunnet, teknologien og verdiene våre endrer seg', 'Fordi Stortinget bestemmer nye normer hvert år', 'Normer endrer seg aldri', 'Fordi normer bare gjelder for barn'],
      correct: 0, explain: 'Uformelle normer endrer seg ofte gradvis – mange ganger uten at noen bestemmer det.',
    },
    term: 'normendring',
  },
  kvinner: {
    year: '1913', place: 'Norge',
    pics: [
      'img/g_kvinner_1913.svg',
      { src: 'img/foto/cecilie_thoresen.jpg', cls: 'photo', alt: 'Portrett av Cecilie Thoresen', credit: 'Cecilie Thoresen. Foto: Christian Gihbsson / Nasjonalbiblioteket' },
      { src: 'img/foto/gina_krog_1873.jpg', cls: 'photo', alt: 'Portrett av Gina Krog, ca. 1873', credit: 'Gina Krog, ca. 1873. Foto: C. C. Wischmann / Nasjonalbiblioteket' },
      'img/g_kvinner_idag.svg', null,
    ],
    slides: [
      ['forteller', 'Steinen lyser, og du ser et glimt av Norge for rundt 150 år siden. Kvinner kan ikke stemme ved valg, og de fleste yrker er stengt for dem.'],
      ['forteller', 'I 1882 blir Cecilie Thoresen den første kvinnen som blir tatt opp som student ved universitetet i Norge.'],
      ['forteller', 'Gina Krog og mange andre kjemper i årevis for at kvinner skal få stemmerett. I 1913 får alle kvinner i Norge stemmerett ved stortingsvalg.'],
      ['forteller', 'I 1978 vedtar Stortinget likestillingsloven, som forbyr forskjellsbehandling av kvinner og menn. I 1993 kommer fedrekvoten, slik at også fedre skal være hjemme med barna.'],
      ['forteller', 'Kjønnsrollene har endret seg mye – fordi noen turte å utfordre dem. Akkurat som Tuva og Jon.'],
    ],
    q: {
      by: 'forteller', q: 'Hvilket år fikk alle kvinner i Norge stemmerett ved stortingsvalg?',
      options: ['1814', '1913', '1978', '2005'],
      correct: 1, explain: 'Norge var et av de første landene i verden som ga kvinner stemmerett.',
    },
    term: 'likestilling',
  },
};
