// Oppdrag 2 – Én og mange. Inne hos familien Sivakumar viser paati husalteret sitt. Eleven ser på og spør –
// eleven tar aldri i murtien. Eleven kobler symboler til guder (ui/krle/hinduisme_symbol.js). Kumaran og
// paati ser ulikt på hvordan gudene henger sammen, og Abi står et sted midt imellom.
export default {
  enterFade: 'Abi holder døra for deg. Det lukter røkelse og kardemomme.',
  inside: [
    ['kumaran', 'Hei, og velkommen! Jeg er Kumaran, faren til Abi. Sett deg, sett deg. Vil du ha te?'],
    ['abi', 'Paati holder på ved husalteret. Du kan gå bort og se, hvis du vil. Hun liker at folk er nysgjerrige.'],
  ],
  shrine: {
    by: 'paati',
    text: 'Paati står foran et lite skap med glassdør. Inne er det bilder av guder, blomster, en messinglampe og en liten gudefigur. Hun tenner lampa og ringer i en liten bjelle.',
    look: [
      ['forteller', 'Bildene er fulle av farger og gull. På ett ser du en trefork, på et annet et spyd og en påfugl, på et tredje en lotusblomst.'],
      ['forteller', 'Paati legger en gul blomst foran den lille messingfiguren. Hun gjør det stille og nøye, som om hun hilser på noen hun er glad i.'],
    ],
    ask: [
      ['du', 'Hvem er det du gir blomster til?'],
      ['paati', 'Til Murugan. Han er sønn av Shiva og Parvati, og han er tamilenes egen gud. Han har passet på familien vår i mange generasjoner.'],
      ['paati', 'Den lille figuren er en ⟨murti⟩. For meg er ikke den bare metall. Når jeg ser på den, ser Murugan på meg.'],
    ],
    wait: [
      ['forteller', 'Du venter stille. Paati fører lampa i en liten sirkel foran bildene. Etterpå vender hun seg mot deg og smiler.'],
      ['paati', 'Takk for at du ventet. Kom, jeg skal vise deg hvem som er hvem.'],
    ],
  },
  match: {
    by: 'paati',
    prompt: 'Paati viser deg bildene i husalteret. Koble symbolet til riktig gud eller gudinne: Klikk først et symbol, så et navn.',
    pairs: [
      { sym: 'trefork', text: 'En trefork og en liten tromme', god: 'Shiva', more: 'Shiva er både den som ødelegger og den som fornyer. Han danser verden i gang igjen.' },
      { sym: 'konkylie', text: 'En konkylie og en skive som spinner', god: 'Vishnu', more: 'Vishnu holder verden oppe. Når det trengs, kommer han til jorda i en ny skikkelse, en avatar.' },
      { sym: 'bue', text: 'Pil og bue', god: 'Rama (en avatar av Vishnu)', more: 'Rama er den rettferdige kongen i eposet Ramayana. For mange hinduer er han et forbilde i plikt og troskap.' },
      { sym: 'floyte', text: 'En fløyte og en påfuglfjær', god: 'Krishna (en avatar av Vishnu)', more: 'Krishna spiller fløyte, ler og hjelper. I Bhagavad Gita gir han prinsen Arjuna råd.' },
      { sym: 'lotus', text: 'En lotusblomst og en løve', god: 'Devi, den store gudinnen', more: 'Devi har mange former: Parvati, den milde; Durga, som rir på en løve og kjemper mot det onde; Lakshmi, med lotusen og lykken.' },
      { sym: 'modak', text: 'En søt kake og en liten mus', god: 'Ganesha', more: 'Ganesha har elefanthode og fjerner hindringer. Mange ber til ham først, før noe nytt begynner.' },
      { sym: 'spyd', text: 'Et spyd og en påfugl', god: 'Murugan', more: 'Murugan bærer spydet ⟨vel⟩ og rir på en påfugl. Han er særlig elsket blant tamiler.' },
    ],
    wrong: 'Ikke helt. Se på symbolet en gang til – hvem hører det hjemme hos?',
    done: 'Sju bilder, sju guder og gudinner. Og det finnes mange flere.',
  },
  kumaran: [
    ['du', 'Så mange guder! Er hinduismen en religion med mange guder?'],
    ['kumaran', 'Det kommer an på hvem du spør. For meg er alle gudene sider av én virkelighet. Vi kaller den ⟨Brahman⟩. Som lyset fra én lampe som skinner gjennom mange farget glass.'],
    ['kumaran', 'Og det innerste i deg, ⟨atman⟩, er en del av den samme virkeligheten. Det står i Upanishadene. Det er det jeg leser når jeg ikke får sove.'],
    ['abi', 'Paati ser det ikke helt sånn.'],
    ['paati', 'Kumaran er filosof. Det er fint. Men jeg snakker ikke med «én virkelighet». Jeg snakker med Murugan. Han er min. Han hører når jeg ber.'],
    ['kumaran', 'Og begge deler finnes i hinduismen, mamma. Det er det fine.'],
    ['abi', 'Og jeg? Jeg liker tanken om at alt henger sammen. Men når jeg har prøve, ber jeg faktisk til Ganesha. Bare for sikkerhets skyld.'],
  ],
  q_en: {
    by: 'forteller', q: 'Hvordan kan hinduisme handle om én og mange guder på en gang?',
    options: [
      'Mange hinduer ser gudene som sider av én virkelighet, Brahman – samtidig som de har en nær relasjon til én eller flere guder',
      'Hinduer er uenige om alt, så det finnes ingen sammenheng',
      'Det er bare én gud i hinduismen, og de andre er helgener',
      'Gudene er bare fortellinger for barn, og voksne tror ikke på dem',
    ],
    correct: 0,
    explain: 'For Kumaran er gudene sider av Brahman. For paati er Murugan en personlig gud hun er nær. Begge synene finnes i hinduismen – også i samme familie.',
    why: [null,
      'Hinduer kan se ulikt på gudene, men det betyr ikke at alt henger løst. Mange deler tanken om Brahman, og Kumaran og paati feirer de samme festene.',
      'Gudene som Shiva, Vishnu og Devi blir dyrket som guder, ikke som helgener. For mange hinduer er de ulike sider av det guddommelige.',
      'Paati er voksen og ber til Murugan hver dag. For millioner av voksne hinduer er gudene noe de tror på og har et forhold til.'],
  },
  q_murti: {
    by: 'forteller', q: 'Hva er en murti for dem som bruker den?',
    options: [
      'Et gudebilde der guden er til stede for den som ber – derfor blir det behandlet med stor respekt',
      'En pyntegjenstand som man kjøper på markedet for å gjøre det fint',
      'En lykkeamulett man bærer i lomma',
      'Et bilde av en avdød slektning',
    ],
    correct: 0,
    explain: 'For paati er murtien ikke bare metall: Guden er til stede i den. Derfor tar ikke gjester i den, og den får blomster, lys og mat.',
    why: [null,
      'En murti kan nok se ut som pynt, men paati gir den blomster og lys hver dag. For henne er den mye mer enn noe som gjør det fint.',
      'Murtien står fast i husalteret eller templet. Den blir æret der, ikke båret rundt som en lykkebringer.',
      'Murtien forestiller en gud, i paatis hus Murugan. Bilder av avdøde slektninger er noe annet.'],
  },
  clip: ['paati', 'Jeg snakker ikke med «én virkelighet». Jeg snakker med Murugan. Han hører når jeg ber.', 'Paati om Murugan'],
  choiceText: 'Ved husalteret til familien Sivakumar så du paati ofre en blomst til Murugan. Du lærte symbolene til sju guder og gudinner, og du hørte Kumaran og paati se ulikt på hvordan gudene henger sammen.',
  obj: {
    step_inn: 'Gå inn hos familien Sivakumar.',
    step_alter: 'Gå bort til husalteret der paati står.',
    step_kumaran: 'Snakk med Kumaran ved bordet.',
    step_ute: 'Gå inn hos familien Sivakumar igjen.',
  },
};
