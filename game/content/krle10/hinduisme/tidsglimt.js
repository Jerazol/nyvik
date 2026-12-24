// Tidsglimt for KRLE 10. trinn, akt 2 – Mange veier (valgfrie fordypninger ved de blå steinene).
// Årstall og tall står på faktalista (docs/fakta/krle10_hinduisme.json) og må faktasjekkes.
export default {
  ganges: {
    term: 'pilegrim',
    year: 'I dag', place: 'Varanasi ved Ganges, India',
    pics: ['img/k10h_ganges.svg'],
    slides: [
      ['forteller', 'Steinen lyser. Du står på en bred trapp ned mot en stor, brun elv. Det er tidlig morgen, og tusenvis av mennesker går ned i vannet.'],
      ['forteller', 'Dette er Ganges, og byen heter Varanasi. For mange hinduer er elva hellig – hun er gudinnen Ganga.'],
      ['forteller', 'Pilegrimer bader for å vaske bort det urene. Om kvelden setter folk små lys i blader og lar dem flyte nedover elva.'],
      ['forteller', 'Ved noen av trappene brenner det bål. Her blir døde kremert, og asken spres på elva. Mange hinduer håper å dø i Varanasi, fordi de tror det kan gi moksha.'],
      ['forteller', 'Elva er også sterkt forurenset. Både myndigheter og troende arbeider for å rense den. For noen er det en religiøs plikt å ta vare på henne.'],
    ],
    q: {
      by: 'forteller', q: 'Hvorfor reiser mange hinduer til Varanasi?',
      options: ['Ganges er hellig for dem, og mange håper at det å dø der gir moksha', 'For å se verdens største tempel', 'Fordi det er det eneste stedet man kan feire Deepavali', 'For å lære sanskrit på universitetet'],
      correct: 0,
      explain: 'Varanasi ved Ganges er et av de viktigste pilegrimsstedene i hinduismen.',
    },
  },
  gandhi: {
    term: 'ahimsa',
    year: '1869–1948', place: 'India',
    slides: [
      ['forteller', 'Steinen lyser. En tynn mann i hvitt hjemmevevd tøy går i spissen for et langt tog av mennesker langs en støvete vei.'],
      ['forteller', 'Mohandas Gandhi ledet kampen for at India skulle bli fritt fra britisk styre. Våpenet hans var ⟨ahimsa⟩ – ikke-vold.'],
      ['forteller', 'Ahimsa betyr å ikke skade noe levende. Gandhi fant ideen i hinduismen, men også i jainismen og i kristne tekster. Han ville vinne over motstanderen uten å hate ham.'],
      ['forteller', 'Gandhi kjempet mot at noen ble behandlet som «urørlige», men han ville ikke avskaffe hele kastesystemet. Det var mange uenige med ham i, blant dem Ambedkar.'],
      ['forteller', 'India ble selvstendig i 1947. Året etter ble Gandhi skutt av en hindunasjonalist som mente han var for vennlig mot muslimene.'],
    ],
    q: {
      by: 'forteller', q: 'Hva betyr ahimsa?',
      options: ['Å ikke skade noe levende – ikke-vold', 'Å vinne over fienden med alle midler', 'En pilegrimsreise til Ganges', 'Et annet ord for karma'],
      correct: 0,
      explain: 'Ahimsa, ikke-vold, var kjernen i Gandhis kamp. Ideen finnes i flere indiske religioner.',
    },
  },
  ambedkar: {
    term: 'dalit',
    year: '1891–1956', place: 'India',
    slides: [
      ['forteller', 'Steinen lyser. En gutt sitter alene på en sekk bakerst i et klasserom. Han får ikke sitte sammen med de andre, og han får ikke drikke fra den samme vannkrana.'],
      ['forteller', 'Gutten heter Bhimrao Ambedkar. Familien hans var dalitter, de som ble kalt «urørlige». Likevel tok han doktorgrader i USA og England.'],
      ['forteller', 'Ambedkar mente kastesystemet var så urettferdig at det måtte bort helt – ikke bare bli mildere. Han var ofte sterkt uenig med Gandhi.'],
      ['forteller', 'Da India ble selvstendig, ledet han arbeidet med den nye grunnloven. Den forbyr diskriminering på grunn av kaste.'],
      ['forteller', 'Like før han døde i 1956, gikk han over til buddhismen sammen med hundretusener av dalitter. I dag er han et forbilde for millioner.'],
    ],
    q: {
      by: 'forteller', q: 'Hva er Ambedkar mest kjent for?',
      options: ['Han kjempet mot kastesystemet og ledet arbeidet med Indias grunnlov', 'Han bygde det største tempelet i India', 'Han skrev Bhagavad Gita', 'Han var Indias første konge'],
      correct: 0,
      explain: 'Ambedkar var dalit, jurist og politiker. Han ledet arbeidet med grunnloven som forbyr kastediskriminering.',
    },
  },
  norge: {
    term: 'tamil',
    year: 'Fra 1980-tallet til i dag', place: 'Norge',
    slides: [
      ['forteller', 'Steinen lyser. Du ser et lite rom med stoler, et bord med blomster og noen bilder på veggen. Det er en kjeller i en norsk by, og det er kanskje 1990.'],
      ['forteller', 'Mange av hinduene i Norge har tamilsk bakgrunn fra Sri Lanka. Mange kom som flyktninger fra borgerkrigen på 1980- og 1990-tallet.'],
      ['forteller', 'I begynnelsen møttes de i stuer og kjellere. Etter hvert kjøpte de bygninger og bygde dem om til templer – kovil. I dag finnes det hindutempler flere steder i landet.'],
      ['forteller', 'Det er også hinduer i Norge med bakgrunn fra India, Nepal og andre land, og noen nordmenn som har gått over til hinduismen.'],
      ['forteller', 'Deepavali og andre høytider feires i dag både i templene, i hjemmene og noen steder på rådhuset – sammen med naboer som ikke er hinduer.'],
    ],
    q: {
      by: 'forteller', q: 'Hvor har mange av hinduene i Norge bakgrunn fra?',
      options: ['Sri Lanka – mange er tamiler som kom som flyktninger', 'Indonesia', 'Kina', 'De er alle nordmenn som har konvertert'],
      correct: 0,
      explain: 'Mange norske hinduer er tamiler fra Sri Lanka, men det finnes også hinduer fra India, Nepal og andre land.',
    },
  },
};
