// Oppdrag 2: Samme scene, fire måter (uke 43–44). Tiril har én flat setning. Eleven skriver den om fire
// ganger – én gang med hver fortellermåte – og spillet sjekker det det kan sjekke ærlig: tenkeverb,
// sanseord, tegn i replikker og ny linje. Tiril skriver nynorsk; du og fortelleren skriver bokmål.
export default {
  title: 'Samme scene, fire måter',
  tiril: [
    ['tiril', 'Sjå på denne setninga frå forteljinga mi: «Jenta venta ved naustet.» Ho er så … flat.'],
    ['tiril', 'Ragna seier vi skal skrive henne om fire gonger, éin gong med kvar linse. Vil du prøve først?'],
  ],
  fire: {
    prompt: 'Skriv den flate setningen om fire ganger – én gang med hver fortellermåte.',
    flat: 'Jenta ventet ved naustet.',
    modes: {
      handling: { hint: 'Fortell hva hun gjør. Hva skjer?', auto: 'Jenta gikk fram og tilbake på brygga og løftet lykta hver gang en bølge slo inn.' },
      tanke: { hint: 'Fortell hva hun tenker eller føler. Bruk gjerne et tenkeverb.', auto: 'Hun tenkte at far kanskje hadde gått på grunn, og hun håpet at han så lyset.' },
      replikk: { hint: 'La noen si noe. Tankestrek eller «», og ny linje for hver som snakker.', auto: '– Kom inn, du blir våt! ropte mor fra huset.\n– Ikke før far er hjemme! svarte jenta.' },
      skildring: { hint: 'Få leseren til å se, høre, lukte eller kjenne stedet.', auto: 'Regnet trommet på taket av naustet, og det luktet tjære og våt tang.' },
    },
    ticks: ['Jeg har lest alle fire versjonene høyt for meg selv', 'Hver versjon viser den samme scenen'],
  },
  tirilDone: [
    ['tiril', 'Oi! Same jente, same naust – men fire heilt ulike setningar.'],
    ['tiril', 'Eg brukar nesten berre skildring. Kanskje eg treng fleire av dei andre linsene.'],
  ],
  spenning: {
    by: 'forteller', prompt: 'Tiril vil vite: Hvilken av dine fire versjoner skaper mest spenning?',
    options: ['Handlingsreferatet – det skjer noe', 'Tankereferatet – jeg skjønner at hun er redd', 'Replikken – det er en konflikt', 'Skildringen – stemningen er truende'],
    done: 'Det finnes ikke ett riktig svar. Spenning kan komme fra alle fire – det viktigste er at du vet hvorfor du velger som du gjør.',
  },
  q_linje: {
    by: 'forteller', q: 'Hvorfor skal hver ny person som snakker, få ny linje?',
    options: ['Så leseren skjønner hvem som sier hva', 'Fordi replikker alltid er kortere enn resten', 'Fordi det sparer plass', 'Det er bare en gammel vane uten grunn'], correct: 0,
    explain: 'Ny linje for hver ny person gjør det lett å følge samtalen, selv når det ikke står «sa hun» hver gang.',
    why: [null,
      'Replikker kan være både lange og korte. Lengden er ikke grunnen til ny linje.',
      'Ny linje bruker tvert imot mer plass. Det gjør vi fordi det blir lettere å lese.',
      'Regelen har en god grunn: Uten ny linje blander leseren lett sammen hvem som sier hva.'],
  },
  outro: [['tiril', 'Even har funne noko i manuskassa. Tre ulike byrjingar på «Lykta»! Han står ved tavla.']],
  choiceText: 'Du skrev den samme setningen om fire ganger: som handlingsreferat, tankereferat, replikk og skildring.',
  obj: { step_tiril: 'Hjelp Tiril med setningen hennes ved arbeidsbordet.' },
};
