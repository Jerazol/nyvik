// Oppdrag 3: Rettsvernet – fire «skjold» som verner samenes rettigheter, og et besøk på Sametinget.
// Kilder: Grunnloven § 108 og sameloven (lovdata.no), SNL om ILO 169, Sametinget og konsultasjonsplikten.
// Sametinget lager ikke lover – det må ikke overdrives (docs/10trinn-samisk-faktasjekk.md, 4.6).
export default {
  title: 'Rettsvernet',
  ande1: [
    ['ande', 'Etter internatet lurer jeg på én ting: Hva beskytter samene i dag? Hvis kommunen sier ja til vindkraftverket – har vi noe å si?'],
    ['ande', 'Læreren sa at det finnes fire «skjold». To av dem finner du her i Nyvik: ett på lovsteinen og ett på skolen. Så tar vi turen til Sametinget.'],
  ],
  shields: {
    lawstone: {
      label: 'Les på lovsteinen', title: 'Grunnloven § 108',
      lines: [
        ['forteller', 'Under de gamle reglene på lovsteinen har noen festet en blank metallplate. På den står det:'],
        ['forteller', '«Det påligger statens myndigheter å legge forholdene til rette for at det samiske folk, som urfolk, kan sikre og utvikle sitt språk, sin kultur og sitt samfunnsliv.» – Grunnloven § 108. Det betyr: Staten har plikt til å hjelpe samene med å ta vare på språket, kulturen og samfunnslivet sitt.'],
        ['forteller', 'Grunnloven er Norges viktigste lov. Denne paragrafen kom inn i 1988, etter Alta-saken.'],
      ],
    },
    skole: {
      label: 'Se på plakaten i skolegangen', title: 'ILO-konvensjon 169',
      lines: [
        ['forteller', 'På veggen i skolegangen henger en plakat klassen har laget: «ILO 169 – en internasjonal avtale om urfolks rettigheter.»'],
        ['forteller', 'Norge var det første landet som sluttet seg til avtalen, i 1990. Urfolk skal ha rett til å bli spurt og ha innflytelse i saker som angår dem.'],
      ],
    },
  },
  travel: [
    ['ande', 'Da har vi to. Mamma kjører oss til Karasjok – Sametinget har åpen dag, og ordføreren skal dit på møte om Storfjellet.'],
  ],
  travelFade: 'Fire timer senere, i Karasjok …',
  ristin1: [
    ['ristin', 'Velkommen til Sametinget! Jeg er Ristin, en av de 39 representantene her.'],
    ['ristin', 'Sametinget er samenes eget folkevalgte organ. Det ble opprettet med sameloven og åpnet i 1989. Valget er hvert fjerde år, samme dag som stortingsvalget. Man må stå i Sametingets valgmanntall for å stemme.'],
    ['ristin', 'Vi lager ikke lover – det gjør Stortinget. Men vi fordeler penger til samisk språk og kultur, og vi gir råd og sier fra når noe angår samene.'],
    ['ristin', 'Sameloven sier også at samisk og norsk er likeverdige språk. Det er det tredje skjoldet.'],
  ],
  konsultasjon: [
    ['forteller', 'Ved et bord i salen sitter ordfører Solveig Lie og Ristin. Det er et konsultasjonsmøte.'],
    ['solveig', 'Kommunen skal bestemme om vi vil seie ja til planen på Storfjellet. Før vi gjer det, må vi høyre kva samiske interesser meiner. Det seier lova.'],
    ['ristin', 'Det er konsultasjonsplikten. Siden 2021 står den i sameloven: Staten, fylkeskommunene og kommunene skal konsultere Sametinget og andre samiske interesser i saker som kan påvirke dem direkte.'],
    ['ristin', 'Konsultasjon er ikke vetorett. Men vi skal bli spurt tidlig, mens det fortsatt går an å endre planene.'],
  ],
  q_konsultasjon: {
    by: 'ristin', q: 'Hva betyr konsultasjonsplikten?',
    options: ['At myndighetene – også kommunen – må rådføre seg med samiske interesser før de bestemmer noe som kan påvirke samene direkte', 'At Sametinget kan stoppe alle saker det er uenig i', 'At reindriftsutøvere må spørre kommunen før de flytter flokken', 'At alle i Norge må stemme ved sametingsvalget'],
    correct: 0, hint: 'Ristin sa at konsultasjon ikke er det samme som vetorett.',
    explain: 'Konsultasjonsplikten gir samene rett til å bli hørt tidlig og ordentlig – men den gir ikke rett til å bestemme alene.',
    why: [null,
      'Konsultasjon er ikke vetorett. Sametinget skal bli hørt, men bestemmer ikke alene.',
      'Det er omvendt: Plikten ligger hos myndighetene, ikke hos reindriftsutøverne.',
      'Bare de som står i Sametingets valgmanntall, kan stemme ved sametingsvalget – og ingen må stemme.'],
  },
  sort_skjold: {
    by: 'ristin', prompt: 'Fire skjold. Hva hører til hvilket? Sorter.',
    categories: ['Grunnloven § 108', 'ILO-konvensjon 169', 'Sameloven og Sametinget', 'Konsultasjonsplikten'],
    items: [['Står i Norges viktigste lov', 0, 'Norges viktigste lov er Grunnloven, og § 108 handler om samene.'], ['Staten skal legge til rette for samisk språk, kultur og samfunnsliv', 0, 'Det er dette Grunnloven § 108 sier om samisk språk, kultur og samfunnsliv.'],
      ['En internasjonal avtale om urfolks rettigheter', 1, 'ILO 169 er en internasjonal avtale om urfolks rettigheter.'], ['Norge var det første landet som sluttet seg til den', 1, 'Norge var det første landet som sluttet seg til ILO 169, i 1990.'],
      ['Samene fikk et eget folkevalgt organ', 2, 'Sametinget ble opprettet med sameloven og åpnet i 1989.'], ['Samisk og norsk er likeverdige språk', 2, 'Det er sameloven som sier at samisk og norsk er likeverdige språk.'],
      ['Myndighetene må rådføre seg med samene før vedtak som påvirker dem', 3, 'Dette er selve konsultasjonsplikten: Myndighetene skal spørre før de bestemmer.'], ['Gir rett til å bli hørt, men ikke vetorett', 3, 'Konsultasjonsplikten gir rett til å bli hørt, men ikke til å bestemme alene.']],
    explain: 'Sammen gir de fire skjoldene samene et rettsvern. Men rettigheter må brukes – og noen ganger prøves i retten.',
  },
  home: [
    ['ande', 'Fire skjold. Nå vet jeg hva jeg skal si på høringa.'],
  ],
  homeFade: 'Tilbake i Nyvik …',
  obj: {
    ande: 'Snakk med Ánde ved lovsteinen',
    skjold: 'Finn to skjold i Nyvik: på lovsteinen og på skolen ({n} av 2)',
    reise: 'Snakk med Ánde – dere skal til Sametinget i Karasjok',
    ristin: 'Snakk med sametingsrepresentanten Ristin',
    konsultasjon: 'Følg konsultasjonsmøtet – snakk med ordfører Solveig Lie',
  },
  choiceText: 'Du fant de fire skjoldene: Grunnloven § 108, ILO 169, sameloven og konsultasjonsplikten.',
};
