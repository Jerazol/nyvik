// Oppdrag 5: Tre steder på én gang (rollekonflikt)
export default {
  title: 'Tre steder på én gang',
  seconds: 60,
  intro: ['forteller', 'Sola er på vei ned over Nyvik. Kvelden er full av planer – kanskje litt for mange.'],
  calls: [
    ['ivar', 'Lærling! Essa må haldast varm heile kvelden, elles sprekk jarnet. Eg reknar med deg ved smia når sola går ned.'],
    ['ylva', 'Jeg skal synge ved bålet i kveld! For første gang! Du MÅ komme og se på, du er jo storesøsken min!'],
    ['sindre', 'Vi tar båten ut i kveld, hele gjengen. Du blir vel med? Venner stiller opp.'],
  ],
  choosePrompt: ['forteller', 'Alle tre venter på deg samtidig. Du har ett minutt før sola går ned. Gå dit du velger å være.'],
  places: {
    smia:   { label: 'Smia (lærling)', who: 'ivar', happy: [['ivar', 'Du kom. Det skal du ha. Jarnet er heilt.']] },
    baalet: { label: 'Bålet (storesøsken)', who: 'ylva', happy: [['ylva', 'Du kom! Hørte du meg? Jeg glemte bare ett vers!']] },
    brygga: { label: 'Brygga (venn)', who: 'sindre', happy: [['sindre', 'Der er du! Nå er gjengen komplett.'], ['maja', 'Så kjekt at du kom!']] },
  },
  later: ['forteller', 'Senere den kvelden …'],
  disappointed: {
    ivar: ['ivar', 'Jarnet sprakk i kveld. Eg trudde eg kunne stole på lærlingen min.'],
    ylva: ['ylva', 'Du kom ikke. Alle de andre barna hadde noen som så på.'],
    sindre: ['sindre', 'Vi ventet på deg på brygga. Hele kvelden.'],
  },
  none: ['forteller', 'Du klarte ikke å bestemme deg, og sola gikk ned mens du sto og nølte. Ingen fikk det de håpet på.'],
  gunhild: [
    ['gunhild', 'Du ser sliten ut. Var det en tung kveld?'],
    ['gunhild', 'Det er ikke lett å være flere ting på én gang. Lærling, storesøsken og venn – alle ville ha deg samtidig.'],
  ],
  q_konflikt: {
    by: 'gunhild', q: 'Hva kalles det når forventningene i to eller flere av rollene dine kolliderer?',
    options: ['Gruppepress', 'Rollekonflikt', 'Sosialisering', 'Kjønnsroller'],
    correct: 1, explain: 'En rollekonflikt oppstår når du ikke kan oppfylle forventningene i alle rollene dine samtidig.',
    why: ['Gruppepress er når en gruppe får deg til å gjøre noe. Her handler det om roller som krever ulike ting av deg.',
      null,
      'Sosialisering er hvordan vi lærer normene i samfunnet. Her handler det om roller som krever noe forskjellig samtidig.',
      'Kjønnsroller er forventninger knyttet til kjønn. Ordet vi leter etter, handler om to roller som kolliderer.'],
  },
  write: {
    by: 'gunhild', key: 'Rollekonflikt fra eget liv', min: 30,
    prompt: 'Har du opplevd en rollekonflikt selv? Skriv et eksempel – for eksempel en gang trening, familie og venner ville ha deg samtidig.',
    // used when the pupil picked their own roles in quest 1
    promptOwn: 'Tidligere fortalte du at du er {roller}. Har to av disse rollene noen gang krevd noe forskjellig av deg samtidig? Skriv et eksempel.',
  },
  outro: [
    ['gunhild', 'Du valgte så godt du kunne. Det er det vi alle gjør.'],
    ['forteller', 'Natten senker seg over Nyvik.'],
  ],
  choiceText: 'Da alle rollene kalte samtidig, valgte du',
  choiceNone: 'Da alle rollene kalte samtidig, klarte du ikke å velge.',
  obj: {
    timer: 'Velg: smia, bålet eller brygga',
    gunhild: 'Gå hjem til Gunhild',
  },
};
