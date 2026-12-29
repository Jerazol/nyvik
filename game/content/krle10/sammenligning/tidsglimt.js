// Tidsglimt for KRLE 10. trinn, akt 3 – Lysfestene (valgfrie fordypninger ved de blå steinene).
// Årstall og opplysninger står på faktalista (docs/fakta/krle10_sammenligning.json) og må faktasjekkes.
export default {
  advent: {
    year: 'Fra 500-tallet til i dag', place: 'Kirker i Europa – og Nyvik kyrkje',
    slides: [
      ['forteller', 'Steinen lyser. Du ser en rad med kirker gjennom hundrevis av år, fra små steinkirker til Nyvik kyrkje i dag.'],
      ['forteller', 'Kirkeåret begynner ikke 1. januar, men første søndag i advent. Advent har vært feiret i kirken i godt over tusen år.'],
      ['forteller', 'Adventsstaken med fire lys er mye yngre. Den ble vanlig i Norge på 1900-tallet, og mange hjem har en, også hjem som ikke er kristne.'],
      ['forteller', 'Kirkeåret fortsetter med jul, fastetid, påske og pinse. Hver høytid har sin egen farge i kirken: fiolett i advent, hvitt til jul.'],
    ],
    q: {
      by: 'forteller', q: 'Når begynner kirkeåret?',
      options: ['Første søndag i advent', '1. januar', 'Julaften', 'Påskedag'],
      correct: 0,
      explain: 'Kirkeåret begynner med første søndag i advent – fire søndager før jul.',
      why: [null,
        'Det er da det vanlige kalenderåret begynner. Kirken har sin egen inndeling av året.',
        'Julaften kommer etter at kirkeåret har begynt. Det starter med ventetiden før jul.',
        'Påsken er den største kristne høytiden, men den ligger midt i kirkeåret, ikke i starten.'],
    },
    term: 'kirkeaaret',
  },
  humanisme: {
    year: '1956 og i dag', place: 'Oslo og Nyvik',
    slides: [
      ['forteller', 'Steinen lyser. Du står i Oslo i 1956. Noen samles for å starte en forening for folk som vil leve et godt liv uten religion.'],
      ['forteller', 'Foreningen ble Human-Etisk Forbund. Allerede i 1951 hadde noen holdt den første borgerlige konfirmasjonen, for ungdom som ikke ville konfirmeres i kirken. Fra 1957 var det Human-Etisk Forbund som arrangerte den.'],
      ['forteller', 'I dag er Human-Etisk Forbund en av de største tros- og livssynsorganisasjonene utenom Den norske kirke. Mange tusen ungdommer har humanistisk konfirmasjon hvert år.'],
      ['forteller', 'Livssynshumanister er ikke enige om alt. Noen er opptatt av vitenskap og fornuft, andre mest av seremonier og fellesskap.'],
    ],
    q: {
      by: 'forteller', q: 'Hva var en av de første sakene til Human-Etisk Forbund?',
      options: ['En konfirmasjon for ungdom som ikke ville konfirmeres i kirken', 'Å stenge alle kirker', 'Å forby jul', 'Å lage en ny religion'],
      correct: 0,
      explain: 'Den borgerlige, senere humanistiske, konfirmasjonen var en av de første og viktigste sakene.',
      why: [null,
        'Human-Etisk Forbund har aldri arbeidet for å stenge kirker. Forbundet vil at alle skal ha frihet til å velge livssyn.',
        'Mange livssynshumanister feirer jul som en familiefest. Forbundet har ikke prøvd å forby jula.',
        'Livssynshumanisme er et livssyn uten gud eller noe overnaturlig, ikke en religion.'],
    },
    term: 'livssynshumanisme',
  },
  lucia: {
    year: 'År 304 og 1900-tallet', place: 'Syracusa på Sicilia og Sverige',
    slides: [
      ['forteller', 'Steinen lyser. Fortellingen sier at Lucia levde på Sicilia rundt år 300 og ble drept fordi hun var kristen. Hun ble en helgen.'],
      ['forteller', 'Navnet Lucia henger sammen med det latinske ordet for lys. Dagen hennes, 13. desember, var lenge regnet som årets mørkeste dag i Norden.'],
      ['forteller', 'Luciatoget med hvite kjoler, lys og sang ble vanlig i Sverige på 1900-tallet og kom etter hvert til Norge, ofte gjennom barnehager og skoler.'],
      ['forteller', 'I dag går mange i luciatog uten å tenke på helgenen. For noen er det tro, for andre en tradisjon – for mange begge deler.'],
    ],
    q: {
      by: 'forteller', q: 'Hvor kommer luciatoget slik vi kjenner det i Norge, fra?',
      options: ['Fra Sverige', 'Fra Italia', 'Fra USA', 'Fra Island'],
      correct: 0,
      explain: 'Helgenen Lucia var fra Sicilia, men skikken med luciatog kom til oss fra Sverige.',
      why: [null,
        'Helgenen Lucia var fra Sicilia i Italia, men toget med hvite kjoler og lys er en nyere nordisk skikk.',
        'Luciatog er ikke en amerikansk skikk. Det har røtter i Norden, ikke i USA.',
        'Island er ikke kjent for luciatog. Skikken spredte seg til Norge fra nabolandet i øst.'],
    },
    term: 'lucia',
  },
};
