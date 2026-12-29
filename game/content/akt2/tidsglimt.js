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
      ['forteller', 'Steinen lyser opp, og alt rundt deg forandrer seg. Du står i et klasserom på Lillesund folkeskole i Haugesund, rundt 1920. Skoleåret er kort: På landet får barna 12 uker undervisning i året, i byene opptil 40.'],
      ['forteller', 'Når læreren kommer inn, reiser alle elevene seg. Den som bryter reglene, kan bli straffet med slag. Fysisk avstraffelse var lov i skolen helt til 1936.'],
      ['forteller', 'Hundre år senere får en videregående klasse i USA besøk av senator Michael Bennet. I løpet av 1900-tallet ble den obligatoriske skolegangen utvidet mange ganger, og i dag går elever langt flere år på skolen.'],
      ['forteller', 'I dag er det utenkelig å slå elever. Både normer og lover endrer seg – selv om lovene i Nyvik er hugget i stein. De følger med når samfunnet, teknologien og verdiene våre forandrer seg.'],
    ],
    q: {
      by: 'forteller', q: 'Hvorfor endrer normer seg over tid?',
      options: ['Fordi samfunnet, teknologien og verdiene våre endrer seg', 'Fordi Stortinget bestemmer nye normer hvert år', 'Normer endrer seg aldri', 'Fordi normer bare gjelder for barn'],
      correct: 0, explain: 'Uformelle normer endrer seg ofte gradvis – mange ganger uten at noen bestemmer det.',
      why: [null,
        'Stortinget lager lover, men de fleste normer er uskrevne. De endrer seg ofte uten at noen bestemmer det.',
        'Tenk på hva som var vanlig for hundre år siden. Mye av det er annerledes i dag.',
        'Normer gjelder for alle, både barn og voksne.'],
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
      why: ['I 1814 fikk Norge grunnloven, men da var det bare en del av mennene som fikk stemme.',
        null,
        'Det skjedde mye tidligere. I 1978 fikk Norge en likestillingslov.',
        'Det skjedde nesten hundre år tidligere. Norge var et av de første landene i verden.'],
    },
    term: 'likestilling',
  },
};
