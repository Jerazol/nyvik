// Tidsglimt: valgfrie dypdykk som går lenger enn læreplanen.
export default {
  normer: {
    year: '1920', place: 'Et klasserom',
    pics: [
      { src: 'img/foto/klasserom_1920.jpg', cls: 'photo', alt: 'Svart-hvitt-foto av et klasserom med pulter, kart og tavler. En gutt skriver på tavla, læreren sitter ved kateteret.', credit: 'Lillesund folkeskole i Haugesund, ca. 1920. Foto: ukjent / Nasjonalbiblioteket' },
      null,
      { src: 'img/foto/kennett_high_2019.jpg', cls: 'photo', alt: 'Elever i et moderne klasserom lytter til en besøkende foran tavla.', credit: 'Kennett High School, USA, 2019. Foto: kontoret til senator Michael Bennet' },
      null,
    ],
    slides: [
      ['forteller', 'Steinen lyser opp, og alt rundt deg forandrer seg. Du står i Lillesund folkeskole i Haugesund på 1920-tallet. På landet ga folkeskolen 12 uker med undervisning i året, mens byskolene kunne ha opptil 40 uker.'],
      ['forteller', 'Når læreren kommer inn, reiser alle elevene seg. Voksne sier «De» til hverandre, og guttene tar av seg lua innendørs. Først i 1936 ble loven endret slik at fysisk avstraffelse ikke lenger var lov i skolen.'],
      ['forteller', 'Bildet skifter. Den obligatoriske skolegangen har blitt utvidet mange ganger gjennom 1900-tallet. Her fra en amerikansk videregående-klasse som har besøk av senator Michael Bennet. Elevene sier «du» til læreren, og ingen reiser seg. Men nye normer har kommet til: Mobilen ligger i sekken i timen, og man legger ikke ut bilder av andre uten å spørre.'],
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
