// Oppdrag 5: Åpningsfesten (uke 51). Biblioteket åpner igjen. Nyvik-boka er trykt, med «Lykta» først. Fire
// stasjoner repeterer det viktigste fra høsten, og Ragna holder tale. Ragna, Tiril og Kaja skriver nynorsk.
export default {
  title: 'Åpningsfesten',
  fadeIn: 'Det er siste skoleuke før jul. Biblioteket er fullt av folk, kake og julelys …',
  ragna: [
    ['ragna', 'Velkomen! Sjå – Nyvik-boka. Ho kom frå trykkeriet i går.'],
    ['ragna', 'Først i boka står «Lykta». Av Astrid – og den siste sida er di.'],
    ['gudrun', 'Bestemor skulle ha sett dette. Hun som aldri viste manuset til noen.'],
    ['ragna', 'Før talen min har skriveklubben laga fire stasjonar om det de har lært i haust. Prøv alle fire!'],
  ],
  stasjoner: {
    st_modus: {
      intro: [['tiril', 'Stasjon 1: fire måtar å fortelje på. Eg har teke setningar frå forteljingane våre.']],
      qs: [
        { by: 'tiril', q: '«Hanna løp ned til naustet og grep lykta.» Kva måte å fortelje på er dette?', options: ['Handling', 'Tanke', 'Replikk', 'Skildring'], correct: 0, explain: 'Setninga fortel kva Hanna gjer. Det er handling.', why: [null, 'Ein tanke fortel kva nokon tenkjer inni seg. Her ser vi berre kva Hanna gjer.', 'Ein replikk er det nokon seier, med anførselsteikn eller tankestrek. Her seier ingen noko.', 'Ei skildring får oss til å sjå og høyre korleis noko er. Her er det rørsla som er viktigast: ho spring og grip.'] },
        { by: 'tiril', q: '«Vinden ulte rundt hjørnet, og regnet stod som grå vegger over fjorden.» Kva er dette?', options: ['Skildring', 'Replikk', 'Tanke', 'Handling'], correct: 0, explain: 'Setninga får oss til å sjå og høyre staden. Det er skildring.', why: [null, 'Ingen seier noko her, og det står ingen anførselsteikn. Det er ikkje ein replikk.', 'Setninga fortel ikkje kva nokon tenkjer. Ho viser korleis det ser ut og høyrest ut.', 'Ingen person gjer noko her. Vinden og regnet set stemninga.'] },
      ],
    },
    st_apning: {
      intro: [['kaja', 'Stasjon 2: opningar. Eg har skrive om opninga mi fem gonger. No veit eg kva som verkar.']],
      qs: [
        { by: 'kaja', q: 'Kva for ei opning byrjar midt i handlinga?', options: ['«– Spring! ropte Mari, og døra small igjen bak oss.»', '«Eg heiter Mari, og eg er tretten år.»', '«Det var ein gong ein by ved sjøen.»', '«Denne forteljinga handlar om ein tur.»'], correct: 0, explain: 'Ho byrjar med ein replikk og noko som skjer – lesaren blir kasta rett inn.', why: [null, 'Her presenterer forteljaren seg før noko har skjedd. Det er ei roleg opning.', '«Det var ein gong» er ei klassisk eventyropning. Ho startar før handlinga kjem i gang.', 'Her fortel teksten kva han skal handle om, i staden for å byrje i det som skjer.'] },
        { by: 'kaja', q: 'Kvifor er opninga så viktig?', options: ['Ho skal fange lesaren og få han til å lese vidare', 'Ho skal fortelje korleis det går', 'Ho skal vere den lengste delen', 'Ho skal forklare alle orda'], correct: 0, explain: 'Første setning er ei invitasjon. Er ho kjedeleg, sluttar lesaren kanskje å lese.', why: [null, 'Korleis det går, får lesaren vite i slutten. Røper opninga det, forsvinn spenninga.', 'Ei god opning er ofte kort. Det viktige er at ho fangar lesaren.', 'Ei opning som forklarer mykje, blir fort kjedeleg. Ho skal heller vekkje nysgjerrigheit.'] },
      ],
    },
    st_slutt: {
      intro: [['petter', 'Stasjon 3: slutter. Jeg liker fortsatt lukkede slutter best. Men jeg skjønner poenget med åpne nå.']],
      qs: [
        { by: 'petter', q: '«Telefonen ringte. Hun så på navnet – og la den fra seg.» Hva slags slutt er dette?', options: ['Åpen slutt', 'Lukket slutt'], correct: 0, explain: 'Vi får ikke vite hvem det var, eller hvorfor hun ikke svarte. Leseren må tenke selv.', why: [null, 'En lukket slutt forteller hvordan det gikk. Her vet vi verken hvem som ringte, eller hvorfor hun ikke svarte.'] },
        { by: 'petter', q: 'Hva gjør en lukket slutt?', options: ['Den løser problemet og forteller hvordan det gikk', 'Den stopper midt i en setning', 'Den lar leseren gjette alt', 'Den begynner en ny fortelling'], correct: 0, explain: 'En lukket slutt svarer på spørsmålene fortellingen har reist.', why: [null, 'En fortelling som stopper midt i en setning, lar leseren lure. Det er det motsatte av en lukket slutt.', 'Det er en åpen slutt som lar leseren gjette. En lukket slutt gir svar.', 'En slutt avslutter fortellingen. Den begynner ikke på noe nytt.'] },
      ],
    },
    st_sjanger: {
      intro: [['even', 'Stasjon 4: skjønnlitteratur og sakprosa. Jeg har plukket bøker fra de nye hyllene.']],
      qs: [
        { by: 'even', q: 'Astrids dagbok fra 1920 – er det skjønnlitteratur eller sakprosa?', options: ['Sakprosa – hun skriver om virkeligheten og seg selv', 'Skjønnlitteratur – den er gammel', 'Skjønnlitteratur – den er skrevet for hånd', 'Ingen av delene'], correct: 0, explain: 'En dagbok handler om det som virkelig skjer. Den er sakprosa, selv om den er personlig.', why: [null, 'Alderen avgjør ikke sjangeren. En gammel tekst kan være både skjønnlitteratur og sakprosa.', 'Håndskrift sier ingenting om innholdet. Det avgjørende er om det er diktet opp eller handler om virkeligheten.', 'Alle tekster handler enten om virkeligheten eller er diktet opp. En dagbok passer i den ene gruppen.'] },
        { by: 'even', q: 'Hva er formålet med det meste av skjønnlitteratur?', options: ['Å gi leseren en opplevelse', 'Å gi bruksanvisninger', 'Å selge en vare', 'Å melde om været'], correct: 0, explain: 'Skjønnlitteratur er diktet, og vil gi en opplevelse. Sakprosa vil oftest informere eller forklare.', why: [null, 'Bruksanvisninger forklarer hvordan noe virker i virkeligheten. Det er sakprosa.', 'Reklame vil selge noe. Det er ikke det skjønnlitteratur prøver på.', 'Værmeldingen informerer om virkeligheten. Den er sakprosa.'] },
      ],
    },
  },
  ferdigStasjoner: [['ragna', 'Fire av fire! Kom, eg skal halde tale.']],
  tale: [
    ['ragna', 'Kjære alle saman. I haust stod dette biblioteket tomt, med plast over hyllene og støv overalt.'],
    ['ragna', 'Men nede i arkivet låg eit manus som hadde venta i hundre år. Ei historie utan slutt.'],
    ['ragna', 'No har ho fått ein slutt. Og skriveklubben har skrive sine eigne forteljingar òg.'],
    ['ragna', 'Eit bibliotek er ikkje berre hyller. Det er ein stad der forteljingar blir funne – og skrivne ferdig.'],
    ['ragna', 'Velkomen til nye Nyvik bibliotek!'],
    ['forteller', 'Alle klapper. Oldemor Gudrun tørker en tåre og klemmer Nyvik-boka.'],
  ],
  mappa: {
    speaker: 'ragna',
    text: 'Skrivemappa di har alt du har skrive denne hausten. Vil du lagre ho?',
    options: ['Ja, last ned Skrivemappa', 'Nei takk, ikkje no'],
  },
  slutt: [['forteller', 'Ute snør det. Inne i biblioteket brenner lysene, og i Nyvik-boka står «Lykta» – endelig med en siste side.']],
  choiceText: 'Du var med på åpningsfesten, repeterte høstens begreper på fire stasjoner og fikk Nyvik-boka med «Lykta» og din slutt.',
  obj: { step_inn: 'Gå inn i biblioteket – det er åpningsfest!', step_boka: 'Hent Nyvik-boka hos Ragna.', step_stasjoner: 'Prøv de fire stasjonene ({n} av 4).', step_tale: 'Hør Ragnas tale ved scenen.' },
};
