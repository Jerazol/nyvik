// Tidsglimt for norsk 8. trinn, akt 3 (valgfrie fordypninger ved de blå steinene).
// Påstandene står på faktalista (docs/fakta/nor8_verkstedet.json) og må faktasjekkes.
export default {
  vis: {
    slides: [
      ['forteller', 'Steinen lyser, og du står i et rom med to dører. Over den ene står det «Fortell». Over den andre står det «Vis».'],
      ['forteller', 'Bak den første døra sier en stemme: «Han var veldig sint.» Du hører det, men du kjenner ingenting.'],
      ['forteller', 'Bak den andre døra smeller en dør. En kopp knuses mot gulvet. En mann står med knyttede never og puster tungt.'],
      ['forteller', 'Ingen sa at han var sint. Men du vet det – fordi du så det selv. Det er «vis, ikke fortell»: leseren får tegnene og forstår følelsen på egen hånd.'],
      ['forteller', 'Skildring og handling viser. Tankereferat forteller. Gode fortellinger bruker begge, men de viser mer enn de forteller. På 10. trinn skal du lete etter dette i noveller.'],
    ],
    q: { by: 'forteller', q: 'Hvilken setning viser at en person er nervøs, uten å si det?', options: ['Hun trommet med fingrene på bordet og så på klokka for tiende gang.', 'Hun var veldig nervøs.', 'Hun tenkte at hun var nervøs.', 'Alle visste at hun var nervøs.'], correct: 0,
      explain: 'Trommingen og blikket på klokka viser nervøsiteten. Leseren skjønner det selv.',
      why: [null,
        'Her står det rett ut at hun er nervøs. Setningen forteller i stedet for å vise.',
        'Tankereferat forteller hva hun tenker. Ordet «nervøs» står der fortsatt rett ut.',
        'Setningen sier rett ut at hun er nervøs. Leseren får ingen tegn å tolke selv.'] },
    term: 'skildring',
  },
  tankestrek: {
    slides: [
      ['forteller', 'Steinen lyser, og du står i et gammelt trykkeri. Det lukter blekk og olje. En setter plukker små bokstaver av bly fra en kasse.'],
      ['forteller', 'I norske bøker er det vanlig å sette en tankestrek foran replikker: «– Kom inn, sa hun.» I mange andre land bruker de bare anførselstegn.'],
      ['forteller', 'Begge deler er riktig på norsk. Det viktigste er å velge én måte og bruke den hele veien i samme tekst.'],
      ['forteller', 'Og så den viktigste regelen: Hver gang en ny person snakker, begynner replikken på ny linje. Da ser leseren hvem som snakker, uten at det står «sa han» hver gang.'],
    ],
    q: { by: 'forteller', q: 'Hvilken skrivemåte er riktig for en replikk på norsk?', options: ['Både tankestrek og anførselstegn er riktig, men vær konsekvent', 'Bare anførselstegn er lov', 'Bare tankestrek er lov', 'Replikker trenger ingen tegn'], correct: 0,
      explain: 'Begge er i bruk i norske bøker. Velg én og hold deg til den i hele teksten.',
      why: [null,
        'Anførselstegn er riktig, men det er ikke det eneste. Mange norske bøker bruker tankestrek.',
        'Tankestrek er vanlig i norske bøker, men anførselstegn er også riktig.',
        'Uten tegn er det vanskelig å se hva som blir sagt høyt, og hva fortelleren forteller.'] },
    term: 'replikk',
  },
};
