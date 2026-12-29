// Tidsglimt i akt 4 (10. trinn): valgfrie dypdykk. Fakta er sjekket mot SNL og domstol.no – se docs/fakta/saf10_sapmi.json.
// Fosen-dommen og Alta-saken er virkelige saker og presenteres som det. Konflikten på Storfjellet i spillet er oppdiktet.
export default {
  samefolketsdag: {
    year: '1917', place: 'Trondheim',
    slides: [
      ['forteller', 'Steinen lyser, og du står i en full kirkesal i Trondheim i februar 1917. Samer fra nord og sør i Norge og fra Sverige er samlet.'],
      ['forteller', 'Det er det første store samiske landsmøtet. En av dem som tok initiativet, var Elsa Laula Renberg, en samisk kvinne som kjempet for samenes rettigheter.'],
      ['forteller', 'Møtet startet 6. februar. Derfor er 6. februar i dag samenes nasjonaldag – en felles feiring for samer i alle landene i Sápmi.'],
      ['forteller', 'Nasjonaldagen er ett av samenes nasjonalsymboler. De andre er det samiske flagget, nasjonalsangen og nasjonaljoiken.'],
    ],
    q: {
      by: 'forteller', q: 'Hvorfor er 6. februar samenes nasjonaldag?',
      options: ['Fordi det første store samiske landsmøtet startet 6. februar 1917', 'Fordi Sametinget ble åpnet den dagen', 'Fordi Grunnloven ble skrevet da', 'Fordi samelova ble vedtatt den dagen'],
      correct: 0, explain: 'Møtet i Trondheim samlet samer på tvers av grenser og ulike syn. Derfor ble datoen valgt.',
      why: [null,
        'Sametinget i Norge ble åpnet i 1989, mange tiår senere. Datoen er eldre enn det.',
        'Grunnloven ble vedtatt 17. mai 1814 – det er Norges nasjonaldag. Samenes nasjonaldag har en annen historie.',
        'Sameloven kom i 1987. Datoen for nasjonaldagen går lenger tilbake.'],
    },
    term: 'samefolketsdag',
  },
  kvener: {
    year: '1500–1900', place: 'Nord-Norge og Finnskogen',
    slides: [
      ['forteller', 'Steinen lyser. Du ser to vandringer. Langt sør, i skogene ved svenskegrensen, rydder finskspråklige bønder jord. Det er skogfinnene. De kom til Norge fra 1600-tallet.'],
      ['forteller', 'I nord kommer folk fra Nord-Finland og Nord-Sverige for å fiske og drive jordbruk. De blir kalt kvener, eller norskfinner.'],
      ['forteller', 'Fornorskingspolitikken rammet også kvenene og skogfinnene. Kvensk og finsk skulle ikke brukes på skolen.'],
      ['forteller', 'Siden 1998 har kvener/norskfinner og skogfinner vært nasjonale minoriteter i Norge – sammen med jøder, rom og romanifolk/tatere. Kvenfolkets dag er 16. mars.'],
    ],
    q: {
      by: 'forteller', q: 'Hva er forskjellen på samene og kvenene i Norge i dag?',
      options: ['Samene er et urfolk, kvenene er en nasjonal minoritet', 'Kvenene er et urfolk, samene er en nasjonal minoritet', 'Begge er nasjonale minoriteter', 'Det er ingen forskjell'],
      correct: 0, explain: 'Både samer og kvener ble rammet av fornorskingen, men de har ulik status og ulike rettigheter.',
      why: [null,
        'Her er det byttet om. Tenk på hvem som har sitt eget folkevalgte organ, Sametinget.',
        'Bare én av gruppene er nasjonal minoritet. Den andre har en annen status, med egne rettigheter.',
        'Begge ble rammet av fornorskingen, men de har ulik status i Norge i dag.'],
    },
    term: 'nasjonal_minoritet',
  },
  alta: {
    year: '1979–1982', place: 'Alta og Oslo',
    slides: [
      ['forteller', 'Steinen lyser. Det er høsten 1979. Foran Stortinget har en gruppe samer slått opp et telt, og de har startet en sultestreik.'],
      ['forteller', 'Staten vil demme opp Altaelva for å lage kraft. Samer og naturvernere protesterer. De mener utbyggingen vil ødelegge for reindrifta og naturen.'],
      ['forteller', 'Ved elva aksjonerer demonstranter med sivil ulydighet for å stanse anleggsarbeidet. I 1982 kommer Høyesterett fram til at utbyggingen er lovlig, og demningen blir bygd.'],
      ['forteller', 'Men saken forandret samepolitikken: Det kom en samelov i 1987, en egen paragraf om samene i Grunnloven i 1988 og Sametinget i 1989.'],
    ],
    q: {
      by: 'forteller', q: 'Hvilken følge fikk Alta-saken?',
      options: ['Den førte til samelov, ny grunnlovsparagraf og Sametinget', 'Altaelva ble aldri bygd ut', 'Reindrifta ble forbudt', 'Samene fikk sin egen stat'],
      correct: 0, explain: 'Demningen ble bygd, men konflikten førte til en ny samepolitikk i Norge.',
      why: [null,
        'Demningen ble bygd etter at Høyesterett i 1982 kom fram til at utbyggingen var lovlig.',
        'Reindrifta ble ikke forbudt. Den er fortsatt en viktig samisk næring i dag.',
        'Samene har ingen egen stat. Men saken ga dem nye rettigheter i Norge.'],
    },
    term: 'alta',
  },
  fosen: {
    year: '2021', place: 'Høyesterett, Oslo',
    slides: [
      ['forteller', 'Steinen lyser. Du sitter i Høyesterett 11. oktober 2021. Dommerne har behandlet saken om vindkraftverkene på Fosen i Trøndelag.'],
      ['forteller', 'Reindriftssamer på Fosen mente at turbinene gjorde det umulig å bruke vinterbeitet sitt. Turbinene var allerede bygd.'],
      ['forteller', 'Høyesterett kom enstemmig fram til at utbyggingen krenket reindriftssamenes rett til å utøve sin kultur, etter FNs konvensjon om sivile og politiske rettigheter, artikkel 27. Tillatelsene var ugyldige.'],
      ['forteller', 'Likevel ble turbinene stående. I 2023 aksjonerte unge samer og naturvernere i Oslo og krevde at dommen ble fulgt opp.'],
      ['forteller', 'I desember 2023 og mars 2024 ble reindriftssamene og kraftselskapene enige om hver sin avtale. Turbinene får stå, og staten skal skaffe nye vinterbeiter.'],
    ],
    q: {
      by: 'forteller', q: 'Hva kom Høyesterett fram til i Fosen-saken i 2021?',
      options: ['At vindkraftutbyggingen krenket reindriftssamenes rett til kulturutøvelse', 'At reindrifta måtte flytte fra Fosen', 'At Sametinget kan stanse alle utbygginger', 'At vindkraft er forbudt i Norge'],
      correct: 0, explain: 'Dommen viser at urfolks rettigheter må tas på alvor før man bygger – ikke etterpå.',
      why: [null,
        'Retten tok ikke kraftselskapenes side. Dommen handlet om rettighetene til reindriftssamene.',
        'Dommen handlet om én utbygging på Fosen. Sametinget har ingen vetorett.',
        'Dommen gjaldt bare tillatelsene på Fosen. Det bygges fortsatt vindkraft i Norge.'],
    },
    term: 'fosen',
  },
};
