// Oppdrag 8: Høstfesten – repetisjon av akt I og II (blokk 4 i planen), og cliffhanger til akt III.
// Fem stasjoner i valgfri rekkefølge. Krøniken kan skrives når de fire andre er ferdige.
export default {
  title: 'Høstfesten',
  intro: [
    ['forteller', 'Neste dag pyntes tunet med lykter og kornbånd. Hele Nyvik feirer at kornet er i hus.'],
    ['gunhild', 'Velkommen til Høstfesten! Det er stasjoner rundt om i bygda. Prøv alle – og til slutt skal du skrive i Krøniken hos Sigrid.'],
  ],
  // Avhenger av hva du gjorde i oppdrag 4
  edvardStjal: ['edvard', 'Jeg har ikke glemt eplet, skal du vite. Men fest er fest – i dag er du velkommen ved boden min.'],
  edvardAerlig: ['edvard', 'Der er den ærlige ungdommen! Ta et eple til, du – i dag er det fest.'],

  // --- Stasjon 1: Normtyven (Sigrid) ---
  normtyvenIntro: [
    ['sigrid', 'Eg har ein leik til deg: Normtyven. Fire folk på tunet gjer noko. To av dei bryt ein uskriven regel.'],
    ['sigrid', 'Gå bort og sjå kva kvar av dei gjer. Avgjer sjølv: Normbrot eller heilt greitt?'],
  ],
  suspects: [
    { id: 'per',    see: 'Per går rett forbi alle som står i kø ved matbordet, og forsyner seg først.', breaks: true, why: 'Riktig! Per bryter normen om å vente på tur.' },
    { id: 'kari',   see: 'Kari reiser seg fra bordet og takker kokkene for maten.', breaks: false, why: 'Riktig! Kari følger normen om å si takk for maten.' },
    { id: 'edvard', see: 'Edvard har satt seg i høgsetet ved bålet og lener seg godt tilbake.', breaks: true, why: 'Riktig! Høgsetet er for den eldste i bygda.' },
    { id: 'arvid',  see: 'Arvid hilser på alle han møter med et fast håndtrykk.', breaks: false, why: 'Riktig! Det er en helt vanlig hilsen i Nyvik.' },
  ],
  suspectOptions: ['Normbrudd!', 'Helt greit'],
  suspectWrong: 'Ikke helt. Tenk på normene du fant i bygda.',
  normtyvenDone: ['sigrid', 'Du ser normene no – sjølv dei som ingen har skrive ned. Godt gjort, normtyv-jeger!'],

  // --- Stasjon 2: Rollestafetten (Gunhild) ---
  rolleIntro: ['gunhild', 'Rollestafetten! Nå handler det om DEG – rollene du har hjemme, på skolen og på fritida.'],
  sort_roller: {
    by: 'gunhild', prompt: 'Hvilken rolle hører forventningen til?',
    categories: ['Elev', 'Lagkamerat', 'Barnebarn'],
    items: [['Gjøre leksene og følge med i timen', 0, 'Lekser og timer hører til skolen.'], ['Rekke opp hånda før du snakker', 0, 'Dette er en regel i klasserommet.'], ['Møte opp på trening', 1, 'Laget regner med at alle kommer på trening.'], ['Heie på de andre på laget', 1, 'En god lagkamerat støtter de andre på laget.'], ['Ringe bestemor på bursdagen hennes', 2, 'Bestemor er en besteforelder, så dette hører til rollen i familien.'], ['Hjelpe til når besteforeldrene trenger det', 2, 'Det er barnebarna besteforeldrene regner med her.']],
    explain: 'Du har mange roller samtidig – og hver av dem har sine forventninger.',
  },
  q_rollekonflikt: {
    by: 'gunhild', q: 'Hvilken av disse er en rollekonflikt?',
    options: ['Kampen til laget og bestemors 80-årsdag er samme dag', 'Du liker både fotball og musikk', 'Du er elev på skolen', 'Du får ros av treneren'],
    correct: 0, explain: 'Rollekonflikt: Forventningene i rollen som lagkamerat og rollen som barnebarn kan ikke oppfylles samtidig.',
    why: [null,
      'Å like mange ting er helt greit så lenge de ikke krever noe av deg samtidig. En konflikt oppstår når forventninger kolliderer.',
      'Å være elev er bare én rolle. En konflikt trenger minst to roller som krever ulike ting.',
      'Ros er en positiv sanksjon. Her ser vi etter roller som krever noe forskjellig av deg samtidig.'],
  },

  // --- Stasjon 3: Sanksjonsbua (Halvor) ---
  sanksjonIntro: ['halvor', 'Sanksjonsbua! Rask runde: Kva slags sanksjon er dette?'],
  sort_sanksjon: {
    by: 'halvor', prompt: 'Sorter sanksjonane så fort du klarar.',
    categories: ['Formell positiv', 'Formell negativ', 'Uformell positiv', 'Uformell negativ'],
    items: [['Du får medalje på idrettsstemnet', 0, 'Ein medalje er ei løn som blir gjeven etter reglane i idretten.'], ['Du får karakter 6 på prøva', 0, 'Karakteren kjem frå skulen, som er ein institusjon, og ein 6-ar er ei løn.'], ['Fartsbot frå politiet', 1, 'Politiet gjev bota etter lova, og ho er ei straff.'], ['Ein venn gjev deg ein klem', 2, 'Ein klem frå ein venn er ein positiv reaksjon frå folk rundt deg.'], ['Klassen ler av deg når du dett', 3, 'Å bli ledd av er ein negativ reaksjon frå folk rundt deg, ikkje frå lova.'], ['Ingen vil sitje ved sida av deg', 3, 'Å bli halden utanfor er ein uformell straff frå folk rundt deg.']],
    explain: 'Formelle sanksjonar kjem frå lover, reglar eller institusjonar. Uformelle kjem frå folk rundt oss.',
  },

  // --- Stasjon 4: Identitetsveggen (Maja) – repetisjon fra akt I ---
  idIntro: [
    ['maja', 'Her er Identitetsveggen. Alle i Nyvik har hengt opp noko som seier kven dei er.'],
    ['maja', 'Hugs flokken frå stormnatta? Vi overlevde fordi vi heldt saman. Men kvar av oss er likevel seg sjølv.'],
  ],
  sort_identitet: {
    by: 'maja', prompt: 'Kva for delar av identiteten er medfødde, og kva er lærte eller valde?',
    categories: ['Medfødd', 'Lært eller valt'],
    items: [['Augefargen din', 0, 'Augefargen arvar du frå foreldra dine.'], ['Kor høg du blir', 0, 'Kor høg du blir, kjem mest av arv, sjølv om mat og helse òg speler inn.'], ['Språket du snakkar', 1, 'Ingen er fødde med eit språk. Vi lærer det av folka rundt oss.'], ['Interessene dine', 1, 'Interesser finn vi og vel etter kvart som vi prøver ting.'], ['Verdiane dine', 1, 'Verdiar lærer vi av familie, vener og samfunnet rundt oss.'], ['Kva vener du har', 1, 'Vener vel du sjølv, dei er ikkje noko du er fødd med.']],
    explain: 'Identiteten vår blir forma både av det vi er fødde med, og av det vi lærer og vel gjennom livet.',
  },
  q_flokk: {
    by: 'maja', q: 'Kvifor seier vi at mennesket er eit flokkdyr?',
    options: ['Fordi vi treng andre for å overleve, lære og trivast', 'Fordi vi alltid gjer det same som alle andre', 'Fordi vi liker å gå i store grupper', 'Fordi vi stammar frå sauer'],
    correct: 0, explain: 'Vi er avhengige av fellesskapet. Derfor lever vi saman i samfunn.',
    why: [null,
      'Menneske kan tenkje sjølv og vere ulike. Det handlar om at vi treng kvarandre, ikkje at vi hermar.',
      'Det handlar ikkje om å like store grupper. Tenk på kvifor flokken klarte stormnatta.',
      'Mennesket stammar ikkje frå sauer. Ordet handlar om at vi lever i grupper og treng kvarandre.'],
  },

  // --- Stasjon 5: Krøniken (Sigrid ved lovsteinen) ---
  kronikeLocked: ['sigrid', 'Krøniken skriv du til slutt, når du har prøvd dei andre stasjonane.'],
  kronikeIntro: [
    ['sigrid', 'Krøniken er boka der vi skriv ned historia til Nyvik. No er det din tur.'],
    ['sigrid', 'Skriv tre–fire setningar om kva som hende i Nyvik i haust. Bruk minst tre omgrep frå begrepsboka di.'],
  ],
  kronikeWrite: {
    by: 'forteller', key: 'Krøniken', min: 120,
    prompt: 'Skriv i Krøniken: Hva skjedde i Nyvik i høst? Bruk minst tre begreper (for eksempel rolle, norm, sanksjon, gruppepress, rollekonflikt, sosialisering, verdier, samfunn).',
  },
  kronikeMore: ['sigrid', 'Godt skrive! Men eg fann berre {n} omgrep. Prøv å få med minst tre – sjå i begrepsboka (B) om du treng hjelp.'],
  kronikeDone: ['sigrid', 'Fint skrive. Det du skreiv, vil folk i Nyvik lese i hundrevis av år.'],

  // --- Avslutning: Brand ---
  finale: [
    ['forteller', 'Sola går ned over Høstfesten. Bålet blusser opp, og alle samles på tunet.'],
    ['sigrid', 'Takk for ein fin fest. Men vi har framleis ikkje bestemt korleis kornet skal delast.'],
    ['edvard', 'Ikke nå igjen …'],
  ],
  brand: [
    ['brand', 'Dette tar for lang tid.'],
    ['forteller', 'En høy, mørkkledd mann trer frem fra skyggene.'],
    ['brand', 'Jeg heter Brand. La meg bestemme over kornet – så slipper dere å krangle.'],
    ['sigrid', 'Og kven har gjeve deg den retten?'],
    ['brand', 'Ingen. Men noen må jo bestemme.'],
  ],
  cliff: [
    ['forteller', 'Hvem skal egentlig bestemme i Nyvik? Én sterk mann – eller alle sammen?'],
    ['forteller', 'Fortsettelse følger i akt III: Tinget.'],
  ],
  obj: {
    stations: 'Høstfesten: Prøv stasjonene',
    krone: 'Skriv i Krøniken hos Sigrid ved lovsteinen',
  },
  stationNames: { normtyven: 'Normtyven', roller: 'Rollestafetten', sanksjon: 'Sanksjonsbua', identitet: 'Identitetsveggen' },
  choice: 'Du skrev i Krøniken med {n} begreper fra begrepsboka.',
};
