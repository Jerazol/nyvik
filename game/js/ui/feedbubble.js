// The algorithm glimpse: a feed that learns. The pupil likes posts for a few rounds;
// after each round the feed shows more of what was liked. At the end the pupil sees how
// narrow the feed has become – a filter bubble.
import { enterPresses } from './enter.js';
const TOPICS = {
  fotball: { name: 'Fotball', color: '#3a8a4a', posts: ['Nyvik IL vant 3–1 i går!', 'Se den vanvittige scoringen!', 'Ny trener på A-laget', 'Treningstidene endres fra mandag', 'Topp 10 frisparkmål', 'Keeperen reddet straffe igjen'] },
  dyr:     { name: 'Dyr', color: '#b8862a', posts: ['Katten som lærte seg å åpne døra', 'Se valpen møte snø for første gang', 'Oteren er tilbake i fjorden!', 'Hamsteren som stjeler gulrøtter', 'Reven på skolegården i dag', 'Hesten som elsker gulrøtter'] },
  spill:   { name: 'Gaming', color: '#5a4aa8', posts: ['Ny oppdatering i det store spillet', 'Slik kommer du deg forbi nivå 12', 'Turneringen avgjøres i kveld', 'Topp 5 skjulte hemmeligheter', 'Den nye kontrolleren testet', 'Strømmeren slo verdensrekord'] },
  nyheter: { name: 'Nyheter', color: '#a83a3a', posts: ['Stortinget vedtok mobilfri skole', 'Kommunen bygger ny gang- og sykkelvei', 'Klimatoppmøtet er i gang', 'Valget nærmer seg – dette er sakene', 'Strømprisen faller', 'Ny rapport om ungdom og skjermtid'] },
  musikk:  { name: 'Musikk', color: '#2a7a9a', posts: ['Ny låt fra favorittbandet', 'Konsert på brygga lørdag', 'Slik lager du beats på mobilen', 'Lista denne uka', 'Korpset søker nye medlemmer', 'Festivalen slipper programmet'] },
};
const IDS = Object.keys(TOPICS);
const ROUNDS = 3, PER_ROUND = 6;

export async function run(G, g) {
  const { el } = G.ui;
  return new Promise(res => {
    const weight = Object.fromEntries(IDS.map(t => [t, 1]));
    const used = Object.fromEntries(IDS.map(t => [t, 0]));
    const shownLog = [];
    const box = el('div', 'tally panel bubble');
    box.append(el('div', 'forge-title', g.title ?? 'Feeden din'));
    const info = el('div', 'tally-info');
    const list = el('div', 'bubble-feed');
    const next = el('button', null, 'Oppdater feeden ▸');
    box.append(info, list, next); enterPresses(next);
    document.body.append(box);
    let round = 0;

    function pickTopic() {
      const total = IDS.reduce((a, t) => a + weight[t], 0);
      let r = Math.random() * total;
      for (const t of IDS) if ((r -= weight[t]) < 0) return t;
      return IDS[0];
    }
    function showRound() {
      round++;
      info.textContent = round === 1
        ? 'Lik (♥) de innleggene du synes er interessante. Feeden følger med på hva du liker.'
        : `Runde ${round} av ${ROUNDS}: Feeden har lært av det du likte. Lik det du vil se mer av.`;
      list.replaceChildren();
      for (let i = 0; i < PER_ROUND; i++) {
        const t = pickTopic(), T = TOPICS[t];
        const text = T.posts[used[t]++ % T.posts.length];
        shownLog.push(t);
        const c = el('div', 'bubble-post');
        const tag = el('span', 'bubble-tag', T.name); tag.style.background = T.color;
        const like = el('button', 'bubble-like', '♡');
        like.onclick = () => { if (like.classList.toggle('on')) { weight[t] *= 3; like.textContent = '♥'; } else { weight[t] /= 3; like.textContent = '♡'; } };
        c.append(tag, el('span', null, text), like);
        c.dataset.topic = t;
        list.append(c);
      }
    }
    function finish() {
      const last = shownLog.slice(-PER_ROUND);
      const share = Object.fromEntries(IDS.map(t => [t, last.filter(x => x === t).length / PER_ROUND]));
      list.replaceChildren();
      info.textContent = 'Dette viste feeden din i siste runde:';
      const chart = el('div', 'tally-chart');
      for (const t of IDS) {
        const row = el('div', 'tally-row'); const bar = el('div', 'tally-bar');
        bar.style.width = (share[t] * 100) + '%'; bar.style.background = TOPICS[t].color;
        row.append(el('span', null, TOPICS[t].name), bar, el('b', null, Math.round(share[t] * 100) + ' %'));
        chart.append(row);
      }
      list.append(chart, el('p', 'bubble-note', share.nyheter === 0
        ? 'Feeden din viste ingen nyheter i siste runde. Du merker ikke selv hva du går glipp av – det er en filterboble.'
        : 'Jo mer du liker én type innhold, jo mer av det får du – og jo mindre av alt annet. Det er slik en filterboble oppstår.'));
      next.textContent = 'Fortsett ▸';
      next.onclick = () => { box.remove(); delete window.__bubble; res(); };
    }
    next.onclick = () => (round < ROUNDS ? showRound() : finish());
    showRound();
    window.__bubble = {
      solve() {
        while (round <= ROUNDS) {
          for (const c of list.querySelectorAll('.bubble-post')) if (c.dataset.topic === 'fotball') c.querySelector('button').click();
          next.click(); if (round >= ROUNDS && !list.querySelector('.bubble-post')) break;
        }
        next.click();
      },
    };
  });
}
