// Oppdrag 6 – Utstillingen. Kulturuka: klassen lager en utstilling på skolebiblioteket. Eleven velger fire
// utstillingsbiter (ingen hellige gjenstander), kobler hver til et begrep i et tankekart, repeterer ved fire
// stasjoner før prøven og skriver teksten til podkastepisoden «Hvorfor er naturen hellig for noen?».
export default {
  call: [
    ['forteller', 'Kulturuka. Klassen skal lage en utstilling på skolebiblioteket om det dere har lært – og prøven er rett rundt hjørnet.'],
  ],
  enterFade: 'Skolebiblioteket er fullt av plakater, bilder og lapper. Hedda har satt opp en tom vegg.',
  board: ['Det hellige landskapet', 'Kulturuka – utstilling og repetisjon'],
  hedda: [
    ['hedda', 'Veggen er din. Velg fire ting til utstillingen, og koble hver av dem til et begrep.'],
    ['hedda', 'Én regel: Vi stiller ikke ut hellige gjenstander, og vi viser ikke fram noe som ikke er vårt å vise.'],
  ],
  utstilling: {
    by: 'hedda',
    prompt: 'Velg fire utstillingsbiter. Noen passer ikke i en skoleutstilling – finn ut hvorfor.',
    need: 4,
    concepts: ['Urfolk', 'Muntlig tradisjon', 'Besjelet natur', 'Syklisk tid', 'Hellig sted', 'Misjon', 'Læstadianisme', 'Definisjonsmakt'],
    exhibits: [
      { id: 'kart', icon: '🗺️', title: 'Verdenskart med seks urfolk', fits: ['Urfolk'] },
      { id: 'navn', icon: '⛰️', title: 'Bilde av Storfjellet med stedsnavn', fits: ['Muntlig tradisjon'] },
      { id: 'hilse', icon: '💬', title: 'Elles fortelling om bestefaren som hilste på fjellet', fits: ['Besjelet natur'] },
      { id: 'flytt', icon: '🦌', title: 'Bilde av reinflokken på flyttleia', fits: ['Syklisk tid'] },
      { id: 'tidslinje', icon: '📜', title: 'Tidslinje over kristningen av Sápmi', fits: ['Misjon', 'Læstadianisme'] },
      { id: 'biret', icon: '☕', title: 'Sitat fra Biret om bedehuset', fits: ['Læstadianisme'] },
      { id: 'skilt', icon: '🏷️', title: 'De to museumsskiltene om māori-figuren', fits: ['Definisjonsmakt'] },
      { id: 'brosjyre', icon: '📰', title: 'Turistbrosjyren – med en tekst om stereotypier', fits: ['Definisjonsmakt'] },
      { id: 'tromme', icon: '🥁', title: 'Den ekte trommen fra vandreutstillingen', no: 'Nei. Trommen er hellig for mange, den tilhører et samisk museum, og den skal ikke ut av monteren.' },
      { id: 'stedet', icon: '📷', title: 'Et bilde av stedet Elle ikke ville navngi', no: 'Nei. Elle ba deg om å la stedet være i fred. Det er ikke vårt å vise fram.' },
    ],
    wrongConcept: 'Sjekk de røde: Hvilket begrep forklarer best hva utstillingsbiten handler om?',
    done: 'Tankekartet er ferdig. Hedda henger det opp midt på veggen.',
  },
  stations: {
    kaja: { label: 'Repeter med Kaja', lines: [['kaja', 'Eg har laga to spørsmål til deg. Klar?']], qs: [
      { by: 'kaja', q: 'Kva var ein noaidi?', options: ['Ein religiøs spesialist som kunne vere mellommann mellom menneska og det usynlege', 'Ein prest i kyrkja', 'Ein høvding som bestemte over reindrifta', 'Eit heilag fjell'], correct: 0, explain: 'Noaiden var ein religiøs spesialist. Mykje av det vi veit, er skrive av misjonærar.' },
      { by: 'kaja', q: 'Kva betyr «besjela natur»?', options: ['At naturen blir sett på som levande, med eigen sjel eller kraft', 'At naturen er farleg', 'At naturen er laga av menneske', 'At naturen ikkje er viktig'], correct: 0, explain: 'I mange urfolksreligionar har vatn, stein, dyr og vind sitt eige liv.' },
    ] },
    tiril: { label: 'Repeter med Tiril', lines: [['tiril', 'Farmor er i kyrkja kvar søndag. Eg har tenkt mykje på heilage stader etter turen din.']], qs: [
      { by: 'tiril', q: 'Kva har ei kyrkje og ein heilag stad i naturen felles?', options: ['Mange meiner ein bør vise respekt der', 'Begge er bygde av menneske', 'Begge er verna som nasjonalpark', 'Ingenting'], correct: 0, explain: 'Grunnen til at stadene er heilage, er ulik – men respekten er felles.' },
      { by: 'tiril', q: 'Kva skjedde med tromma som vart teken frå eigarane i 1723?', options: ['Ho kom heim til eit samisk museum i 2023', 'Ho vart brend same året', 'Ho er framleis i ein privat samling', 'Ho vart seld på auksjon'], correct: 0, explain: 'Tromma var først i København og så på eit museum i Tyskland. Etter 300 år kom ho heim til eit samisk museum.' },
    ] },
    sander: { label: 'Repeter med Sander', lines: [['sander', 'Jeg tar de vanskelige ordene. Definisjonsmakt, for eksempel.']], qs: [
      { by: 'sander', q: 'Hva er definisjonsmakt?', options: ['Makt til å bestemme hvordan noe eller noen blir beskrevet og forstått', 'Makt til å skrive ordbøker', 'Makt til å stemme ved valg', 'Makt over naturressurser'], correct: 0, explain: 'Den som skriver kildene, skiltene og brosjyrene, påvirker hvordan andre blir sett.' },
      { by: 'sander', q: 'Hvilket land var det første som sluttet seg til (ratifiserte) ILO 169?', options: ['Norge', 'Sverige', 'Canada', 'Australia'], correct: 0, explain: 'Norge ratifiserte konvensjonen i 1990.' },
    ] },
    even: { label: 'Repeter med Even', lines: [['even', 'Jeg har lest om Læstadius. Han var visst en ganske spesiell prest.']], qs: [
      { by: 'even', q: 'Hvem startet læstadianismen?', options: ['Presten Lars Levi Læstadius', 'Misjonæren Thomas von Westen', 'Kong Christian IV', 'Sametinget'], correct: 0, explain: 'Læstadius startet vekkelsen rundt 1845. Bevegelsen finnes fortsatt i dag.' },
      { by: 'even', q: 'Hva betyr «syklisk tid»?', options: ['At tida går i ring, slik årstidene kommer tilbake', 'At tida går fortere om sommeren', 'At man ikke bruker klokke', 'At historien aldri gjentar seg'], correct: 0, explain: 'I reindrifta følger året reinen, og det samme kommer igjen hvert år.' },
    ] },
  },
  stationsDone: [
    ['hedda', 'Alle fire stasjonene! Da er du klar for prøven. Én ting igjen: episoden.'],
  ],
  episode: {
    by: 'hedda',
    prompt: 'Skriv teksten til episoden «Hvorfor er naturen hellig for noen?». Bruk det du har hørt, og minst tre begreper fra Begrepsboka.',
    min: 120, key: 'episode_urfolk', need: 3,
    concepts: [
      { label: 'urfolk', stems: ['urfolk'] },
      { label: 'besjelet natur', stems: ['besjel', 'levende', 'sjel'] },
      { label: 'hellig sted', stems: ['hellig'] },
      { label: 'muntlig tradisjon', stems: ['muntlig', 'fortalt', 'generasjon'] },
      { label: 'forfedre', stems: ['forfedre', 'forfedrene'] },
      { label: 'misjon', stems: ['misjon'] },
      { label: 'læstadianisme', stems: ['læstadia'] },
      { label: 'definisjonsmakt', stems: ['definisjonsmakt'] },
    ],
    hint: 'Godt i gang! Kan du få med noe om {missing}?',
    praise: 'Fin episode. Den lagres i «Opptak».',
    thanks: 'Takk. Episoden er lagret.',
  },
  outro: [
    ['hedda', 'Det er en god episode. Og du har ikke fortalt noen hva de skal tro.'],
    ['ande', 'Mamma kommer på åpningen av utstillingen i morgen. Hun sa at hun ville se om vi hadde fått det riktig. Jeg tror vi har det.'],
    ['hedda', 'Neste tema i Undringspodden: hinduisme. Vi skal på besøk i et tempel – og lytte like godt der.'],
  ],
  episodeTitle: 'Hvorfor er naturen hellig for noen?',
  choiceText: 'Du laget en utstilling om urfolksreligioner uten hellige gjenstander, repeterte ved fire stasjoner og skrev episoden «Hvorfor er naturen hellig for noen?».',
  obj: {
    step_skole: 'Gå inn på skolebiblioteket (døra på skolen).',
    step_vegg: 'Lag utstillingen på veggen sammen med Hedda.',
    step_stasjoner: 'Repeter ved stasjonene ({n} av 4).',
    step_episode: 'Snakk med Hedda ved mikrofonen og lag episoden.',
    step_ute: 'Gå inn på skolebiblioteket igjen (døra på skolen).',
  },
};
