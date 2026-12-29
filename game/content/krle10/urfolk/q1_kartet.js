// Oppdrag 1 – Verdenskartet. Andre sesong av Undringspodden. På skolebiblioteket viser Hedda et verdenskart
// med seks urfolk. Eleven åpner kortene, skriver noen punkter om ett av folkene og svarer på to spørsmål.
// Kortene er forenklet og må faktasjekkes (docs/fakta/krle10_urfolk.json, k10-1-01 og k10-1-02).
export default {
  call: [
    ['forteller', 'Nyvik, to år senere. Du går i 10. klasse, og Undringspodden får en ny sesong i KRLE.'],
    ['forteller', 'Første tema er urfolk og urfolksreligioner. Skolebibliotekar Hedda Brekke venter på skolebiblioteket.'],
  ],
  enterFade: 'Du går inn på skolebiblioteket. Over podkasthjørnet henger et stort verdenskart.',
  board: ['Hva er et urfolk?', 'Undringspodden, sesong 2'],
  hedda: [
    ['hedda', 'Velkommen tilbake! Sesong 2 handler om urfolk – og om hva det hellige kan være for dem.'],
    ['hedda', 'Og som alltid: Jeg skal ikke fortelle deg hva som er sant. Jeg skal hjelpe deg å spørre godt.'],
    ['ande', 'Og jeg er med som … tja, ekspert? Jeg er same. Men jeg er ikke ekspert på alle samer. Og i hvert fall ikke på alle urfolk.'],
    ['hedda', 'Det er et viktig poeng, Ánde. Vi begynner med kartet: seks urfolk fra hele verden.'],
  ],
  kart: {
    by: 'hedda',
    prompt: 'Klikk på nålene på kartet og les om hvert folk. Legg merke til hva de har felles, og hva som er ulikt.',
    pins: [
      { id: 'samer', name: 'Samer', lon: 21, lat: 68, card: { title: 'Samer – Sápmi', lines: [
        'Bor i Sápmi, som strekker seg over Norge, Sverige, Finland og Russland.',
        'Det finnes flere samiske språk, blant annet nordsamisk, lulesamisk og sørsamisk.',
        'I dag har samer alle slags jobber. Noen driver med reindrift, fiske eller jordbruk.',
        'Sametinget i Norge ble åpnet i 1989.',
      ] } },
      { id: 'inuit', name: 'Inuit', lon: -62, lat: 68, card: { title: 'Inuit – Arktis', lines: [
        'Bor i Arktis: på Grønland, i Nord-Canada, i Alaska og på Tsjukotka i Russland.',
        '«Inuit» betyr «menneskene». Én person er en inuk.',
        'Snakker inuktitut, kalaallisut og andre språk som er i slekt med hverandre.',
        'Grønland har eget selvstyre innenfor kongeriket Danmark.',
      ] } },
      { id: 'dine', name: 'Diné (navajo)', lon: -109, lat: 36, card: { title: 'Diné – sørvest i USA', lines: [
        'Mange kaller seg Diné, «folket». Navnet navajo kommer utenfra.',
        'Navajo Nation i Arizona, New Mexico og Utah er det største reservatet i USA.',
        'Språket heter Diné bizaad. Under andre verdenskrig brukte USA det som kode.',
        'Noen følger tradisjonelle seremonier, andre er kristne – mange gjør begge deler.',
      ] } },
      { id: 'maori', name: 'Māori', lon: 175, lat: -39, card: { title: 'Māori – Aotearoa', lines: [
        'Bor i Aotearoa, som også heter New Zealand.',
        'Forfedrene kom med kano fra Polynesia for rundt 700–800 år siden.',
        'Te reo Māori er et offisielt språk i landet.',
        'Waitangi-avtalen fra 1840 er en avtale mellom māori og den britiske kronen. Hva den betyr, er det fortsatt strid om.',
      ] } },
      { id: 'aboriginal', name: 'Aboriginal og Torres Strait Islander', lon: 134, lat: -24, card: { title: 'Australias urfolk', lines: [
        'Mange hundre folk og språk – ikke ett folk. Torres Strait Islander-folkene bor på øyene nord for Australia.',
        'Forskere mener at mennesker har bodd i Australia i minst 50 000 år.',
        'Mange språk er truet, men flere blir lært bort igjen.',
        'Det engelske ordet «the Dreaming» brukes om fortellinger og lover som knytter folk til landet.',
      ] } },
      { id: 'ainu', name: 'Ainu', lon: 143, lat: 43, card: { title: 'Ainu – Hokkaido', lines: [
        'Bor først og fremst på Hokkaido, den nordligste av de store øyene i Japan.',
        'Japan anerkjente ainuene som urfolk i en lov fra 2019.',
        'Ainuspråket har svært få som snakker det som morsmål i dag, men det blir undervist igjen.',
        'Mange ainuer har opplevd å bli presset til å skjule hvem de er.',
      ] } },
    ],
    done: 'Seks folk, seks historier. Mange har opplevd å miste land og språk – og mange holder på eller tar tilbake språket sitt i dag.',
  },
  ilo: [
    ['hedda', 'Hva gjør et folk til et urfolk? FN-organisasjonen ILO har laget en avtale som heter ILO 169. Norge var det første landet som sluttet seg til (ratifiserte) den, i 1990.'],
    ['hedda', 'Kort sagt: et urfolk stammer fra dem som bodde i et område før dagens grenser ble trukket, har beholdt noe av sin egen kultur, sitt språk eller sine institusjoner – og ser på seg selv som et eget folk.'],
    ['ande', 'Det siste er viktig. Det er ikke andre som bestemmer hvem vi er.'],
  ],
  punkter: {
    by: 'hedda',
    prompt: 'Velg ett av de seks folkene. Skriv 3–5 punkter om dem: hvor de bor, språk, levemåte eller noe de har opplevd.',
    min: 60, key: 'urfolk_punkter', need: 2,
    concepts: [
      { label: 'hvor de bor', stems: ['bor ', 'lever ', 'i arktis', 'sápmi', 'australia', 'hokkaido', 'aotearoa', 'new zealand', 'usa', 'grønland', 'canada'] },
      { label: 'språk', stems: ['språk', 'snakker'] },
      { label: 'levemåte', stems: ['reindrift', 'fiske', 'jobb', 'jakt', 'jordbruk', 'levemåte'] },
      { label: 'rettigheter eller historie', stems: ['rettighet', 'land', 'avtale', 'anerkjen', 'presset', 'kolonis', 'sameting', 'selvstyre'] },
    ],
    hint: 'Bra! Kan du få med noe om {missing}?',
    praise: 'Fine punkter. Dem kan vi bruke i utstillingen senere.',
    thanks: 'Takk. Punktene er lagret i notatboka.',
  },
  q_urfolk: {
    by: 'hedda', q: 'Hva gjør et folk til et urfolk, ifølge ILO 169?',
    options: [
      'Folket stammer fra dem som bodde der før dagens grenser, har beholdt noe av egen kultur og ser seg selv som et eget folk',
      'Folket bor langt fra byer og lever av naturen',
      'Folket har en religion uten hellige skrifter',
      'Folket er mindre enn hundre tusen mennesker',
    ],
    correct: 0,
    explain: 'Det handler om historie, kultur og selvidentifikasjon – ikke om hvor man bor eller hvilken jobb man har. Mange som tilhører et urfolk, bor i byer.',
    why: [null,
      'Hvor man bor og hva man jobber med, avgjør ikke. Mange samer og māorier bor i byer og har helt vanlige jobber – de er like fullt en del av et urfolk.',
      'Definisjonen sier ingenting om religion. Mange som tilhører et urfolk, er kristne, muslimer eller ikke-religiøse.',
      'Størrelsen spiller ingen rolle. Det finnes urfolk med noen hundre medlemmer og urfolk med flere millioner.'],
  },
  q_felles: {
    by: 'ande', q: 'Hvilken påstand passer best om de seks folkene på kartet?',
    options: [
      'Mange har opplevd å miste land og språk, men de har ulike språk, historier og tradisjoner',
      'De har samme religion og de samme skikkene',
      'De har alle samme språk, fordi de er i slekt',
      'De lever alle slik forfedrene gjorde for 500 år siden',
    ],
    correct: 0,
    explain: 'Det felles er ofte erfaringen med kolonisering og kampen for rettigheter. Kultur, språk og tro er svært forskjellig fra folk til folk.',
    why: [null,
      'Les kortene på nytt: Diné har egne seremonier, mange māorier og samer er kristne, og tradisjonene er svært forskjellige fra folk til folk.',
      'Folkene bor på hver sin kant av jorda og snakker språk som ikke er i slekt. Samisk og te reo māori har for eksempel ingenting med hverandre å gjøre.',
      'Urfolk lever i dag, ikke i fortida. De har mobiltelefoner, går på skole og har alle slags jobber – samtidig som mange tar vare på gamle tradisjoner.'],
  },
  outro: [
    ['hedda', 'Neste uke tar Ánde oss med til Storfjellet sammen med mora si. Vi skal høre hvordan familien deres snakker om landet.'],
    ['ande', 'Ta på gode sko. Og husk: Mamma forteller om familien vår. Ikke om «samene».'],
  ],
  clip: ['ande', 'Det er ikke andre som bestemmer hvem vi er.', 'Ánde om urfolk'],
  choiceText: 'Du utforsket seks urfolk på verdenskartet og lærte hva som gjør et folk til et urfolk ifølge ILO 169.',
  obj: {
    step_skole: 'Gå inn på skolebiblioteket (døra på skolen).',
    step_hedda: 'Snakk med Hedda ved verdenskartet.',
    step_ute: 'Gå inn på skolebiblioteket igjen (døra på skolen).',
  },
};
