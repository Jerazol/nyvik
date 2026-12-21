// Time glimpse «Oljefondet» (10. trinn): be finance minister for a day – spend three or ten
// per cent of the fund – and see what happens. Lazy-loaded by js/quests/tidsglimt.js.
export async function run(G, g) {
  const c = g.choice;
  const i = await G.ui.choose('forteller', c.text, c.options);
  await G.ui.lines(c.results[i]);
}
