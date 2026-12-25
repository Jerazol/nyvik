// Time glimpses («Tidsglimt»): optional deep dives that go beyond the curriculum.
// A glimpse is slides + one question; some also have a small interactive part
// (`interactive: 'budsjett'` etc.), loaded only when that glimpse is opened.
const INTERACTIVE = {
  budsjett: () => import('../ui/budget.js'),
  algoritme: () => import('../ui/feedbubble.js'),
  oljefond: () => import('../ui/oljefond.js'),
};

export async function runGlimpse(G, id, key) {
  const T = (await G.act.glimpseText()).default;
  const g = T[key];
  const first = !G.state.glimpses.includes(id);
  const { ui, act } = G;
  if (g.year) await ui.portal(g.year, g.place ?? '');
  // one picture per slide (null = keep the previous one); a photo is { src, alt, credit, cls }
  for (let i = 0; i < g.slides.length; i++) {
    const pic = g.pics?.[i];
    if (typeof pic === 'string') ui.picture(pic);
    else if (pic) ui.picture(pic.src, pic);
    await ui.say(g.slides[i]);
  }
  if (g.interactive) {
    G.ui.close();
    const mod = await INTERACTIVE[g.interactive]();
    await mod.run(G, g);
  }
  if (g.after) await G.ui.lines(g.after);
  if (first) await G.ui.ask(g.q, 'tidsglimt');
  ui.picture(null);
  if (g.year) await ui.portal(act.year ?? '', 'Tilbake i ' + (act.place ?? 'Nyvik'));
  if (first) {
    G.state.glimpses.push(id);
    if (g.term) G.ui.unlock(g.term);
    G.bonus(15, 'Tidsglimt fullført');
  }
}
