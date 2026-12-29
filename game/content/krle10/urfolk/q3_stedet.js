// Oppdrag 3 – Stedet. Ved utsiktspunktet forteller Elle om et sted familien alltid har gått stille forbi.
// Ingenting blir vist eller forklart utover det Elle vil si: stien er merket, og spillet lar deg ikke gå nærmere.
// Eleven ser, spør eller venter (aldri «delta»), sammenligner en kirke, et hellig sted i naturen og en
// nasjonalpark, og svarer på to spørsmål. UTKAST: skal gjennomgås av en samisk fagperson (k10-1-04).
export default {
  intro: [
    ['elle', 'Her stopper stien. Steinene langs kanten har familien min lagt for lenge siden.'],
    ['elle', 'Der borte, ved vannet, er et sted familien min alltid har gått stille forbi. Vi har et navn på det. Men det sier jeg ikke i en podkast.'],
    ['ande', 'Noe er ikke for alle. Det er ikke hemmelig fordi det er farlig – det er bare vårt.'],
  ],
  observe: {
    by: 'forteller',
    text: 'Elle står stille ved steinkanten og ser utover vannet. Hva gjør du?',
    look: [
      ['forteller', 'Du ser utover. Vannet er blankt, lyngen er rød, og en ravn flyr over åsen. Ingenting skiller seg ut – likevel kjennes stedet annerledes når du vet at det betyr noe for noen.'],
    ],
    ask: [
      ['du', 'Hvorfor er akkurat dette stedet viktig?'],
      ['elle', 'Fordi familien min har kommet hit i generasjoner. Fordi bestefar stoppet her, og faren hans før ham. For meg handler det om å høre til.'],
      ['elle', 'I gamle tider hadde mange samiske familier hellige steder i landskapet. Mange er glemt, noen er ødelagt. Derfor er vi forsiktige med å vise fram dem vi har.'],
    ],
    wait: [
      ['forteller', 'Du står stille ved siden av Elle en stund. Vinden suser i lyngen.'],
      ['elle', 'Takk. Det var fint at du ikke maste.'],
    ],
  },
  blocked: 'Stien slutter ved steinkanten. Elle har bedt deg om å bli her.',
  sort: {
    by: 'ande',
    prompt: 'Sammenlign en kirke, et hellig sted i naturen og en nasjonalpark. Hvor passer hver setning?',
    categories: ['Kirke', 'Hellig sted i naturen', 'Nasjonalpark', 'Alle tre'],
    items: [
      ['Bygget av mennesker for gudstjenester', 0, 'Et hellig sted i naturen og en nasjonalpark er ikke bygget. Det er bare kirka som er reist for gudstjenester.'],
      ['Kan være hellig selv om ingen har bygget noe der', 1, 'En kirke er et bygg, og en nasjonalpark er vernet av andre grunner enn at den er hellig.'],
      ['Vernet ved lov for å ta vare på naturen', 2, 'Det er staten som verner et område som nasjonalpark, for naturens skyld – ikke fordi stedet er hellig.'],
      ['Mange mener man bør oppføre seg med respekt der', 3, 'I kirka er man stille, i nasjonalparken tar man vare på naturen, og ved det hellige stedet går man stille forbi. Respekten gjelder alle tre.'],
      ['Betyr mye fordi historien til en familie eller et folk er knyttet til det', 1, 'Tenk på Elle: Stedet betyr noe fordi bestefaren og faren hans stoppet der. En nasjonalpark er vernet av andre grunner.'],
    ],
    done: 'Ulike steder, ulike grunner – men alle tre er steder folk mener vi skal ta vare på.',
  },
  q_hellig: {
    by: 'elle', q: 'Hvorfor ser mange urfolk på naturen som hellig?',
    options: [
      'Fordi livet, historien og forfedrene deres er knyttet til landet, og naturen ofte blir sett på som levende',
      'Fordi naturen er mer verdt i penger der de bor',
      'Fordi det står i en hellig bok at naturen er hellig',
      'Fordi naturen er farlig',
    ],
    correct: 0,
    explain: 'For mange er landet ikke bare en ressurs, men en del av hvem de er: der bodde forfedrene, der skjedde historien, og der lever alt det andre som hører med.',
    why: [null,
      'Det handler ikke om penger. Elle snakket om familien sin og om å høre til – ikke om hva landet er verdt.',
      'Mange urfolksreligioner har ingen hellig bok. Tradisjonene er fortalt muntlig, fra generasjon til generasjon.',
      'At noe er farlig, gjør det ikke hellig. Elle sa at stedet ikke var hemmelig fordi det var farlig, men fordi det var deres.'],
  },
  q_respekt: {
    by: 'ande', q: 'Hva kan respekt for et hellig sted bety for hvordan vi bruker naturen?',
    options: [
      'At vi spør dem stedet betyr noe for før vi bygger eller endrer noe, og at noen steder får være i fred',
      'At ingen kan bruke naturen i det hele tatt',
      'At alle hellige steder må bli nasjonalparker',
      'At hellige steder må gjøres om til turistattraksjoner',
    ],
    correct: 0,
    explain: 'Respekt kan bety å lytte før man bestemmer. I Norge har Sametinget rett til å bli konsultert når staten vil gjøre noe som kan påvirke samiske interesser.',
    why: [null,
      'Samer og andre urfolk bruker naturen selv, til reindrift, fiske og friluftsliv. Respekt betyr ikke at alt må stå urørt.',
      'En nasjonalpark verner naturen, men kan også gjøre et sted kjent og trekke turister. Det er ikke sikkert det er det folket selv ønsker.',
      'Mange hellige steder skal tvert imot få være i fred. Elle ville ikke en gang si navnet på stedet i en podkast.'],
  },
  outro: [
    ['elle', 'Nå går vi ned igjen. Neste helg har kulturhuset en vandreutstilling fra samiske museer. Der kan dere se noe av det som ble tatt fra oss – og noe som har kommet hjem igjen.'],
  ],
  travelHome: 'Dere går ned til bilen. På veien hjem er det stille i baksetet.',
  clip: ['ande', 'Noe er ikke for alle. Det er ikke hemmelig fordi det er farlig – det er bare vårt.', 'Ánde om stedet'],
  choiceText: 'Ved utsiktspunktet på Storfjellet hørte du Elle fortelle om et sted familien hennes alltid har gått stille forbi, og du sammenlignet en kirke, et hellig sted i naturen og en nasjonalpark.',
  obj: {
    step_utsikt: 'Gå med Elle til utsiktspunktet ved stien.',
    step_sammenlign: 'Snakk med Ánde om det dere så.',
  },
};
