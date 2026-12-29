// Oppdrag 2: Adjektiv (uke 38–39). Samsvarsbøying og bunden form: merkelappar på varene i hylla saman med Tiril.
// Tiril og Olav skriv nynorsk. Reglane står på faktalista (n10n-2-06–08).
export default {
  title: 'Adjektiv',
  tiril: [
    ['tiril', 'Bestefar vil ha små lappar med eitt ord som seier noko om vara. Då må adjektivet bøyast rett.'],
    ['tiril', 'Adjektivet rettar seg etter substantivet: ein stor kniv, ei stor øks, eit stort armband – og store knivar i fleirtal.'],
    ['tiril', 'Og står det «den», «det» eller «dei» framfor, får adjektivet -e: den store kniven, dei store knivane.'],
  ],
  samsvar: {
    prompt: 'Skriv merkelappene: Velg formen av adjektivet som passer til substantivet.',
    items: [
      { pre: 'ein', noun: 'kniv', options: ['blank', 'blankt', 'blanke'], correct: 0, why: 'Ein kniv er hankjønn entall: adjektivet får ingen ending – ein blank kniv.' },
      { pre: 'eit', noun: 'beslag', options: ['sterk', 'sterkt', 'sterke'], correct: 1, why: 'Inkjekjønn entall: adjektivet får -t – eit sterkt beslag.' },
      { pre: 'ei', noun: 'øks', options: ['tung', 'tungt', 'tunge'], correct: 0, why: 'Hokjønn entall: ingen ending – ei tung øks.' },
      { pre: '', noun: 'knivar', options: ['blank', 'blankt', 'blanke'], correct: 2, why: 'Flertall: adjektivet får -e – blanke knivar.' },
      { pre: 'den', noun: 'øksa', options: ['gammal', 'gammalt', 'gamle'], correct: 2, why: 'Bestemt form med «den» foran: gamle. Gammal mister den ene m-en og a-en i bestemt form.' },
      { pre: 'det', noun: 'armbandet', options: ['ny', 'nytt', 'nye'], correct: 2, why: 'Bestemt form med «det» foran: adjektivet får -e – det nye armbandet.' },
      { pre: 'eit', noun: 'armband', options: ['ny', 'nytt', 'nye'], correct: 1, why: 'Inkjekjønn entall: ny får -tt – eit nytt armband.' },
      { pre: 'dei', noun: 'krokane', options: ['stor', 'stort', 'store'], correct: 2, why: 'Bestemt form flertall med «dei» foran: dei store krokane.' },
    ],
    done: 'Alle lappene sitter på hylla!',
  },
  q_form1: {
    by: 'tiril', q: 'Kva form passar? «Eit … hus» (raud)',
    options: ['raudt', 'raud', 'raude'],
    correct: 0,
    explain: 'Hus er inkjekjønn, så adjektivet får -t: eit raudt hus.',
    why: [null,
      'Utan ending passar adjektivet til hankjønn og hokjønn: ein raud bil. Hus er inkjekjønn: eit hus.',
      '-e brukar vi i fleirtal og etter den, det og dei. Her står det «eit» framfor.'],
  },
  q_form2: {
    by: 'olav', q: 'Kva form passar? «Dei … hestane» (sterk)',
    options: ['sterke', 'sterk', 'sterkt'],
    correct: 0,
    explain: 'Etter «dei» står substantivet i bunden form, og adjektivet får -e: dei sterke hestane.',
    why: [null,
      'Utan ending passar berre i ubunden eintal av hankjønn og hokjønn. Etter «dei» treng adjektivet ei ending.',
      '-t brukar vi i inkjekjønn eintal: eit sterkt tau. Her er det fleirtal med «dei» framfor.'],
  },
  outro: [
    ['olav', 'Lappane sit som støypte. No skal vi ta fatt på verba. Kom bort til arbeidsbenken.'],
  ],
  choiceText: 'Du skrev merkelapper til varene med adjektiv i samsvar med substantivet – også i bestemt form.',
  obj: { step_tiril: 'Skriv merkelapper til varene sammen med Tiril ved hylla.' },
};
