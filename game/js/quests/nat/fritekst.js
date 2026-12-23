// Free text with a concept check (naturfag). The pupil writes; if the text uses fewer than `need` of the
// concepts, the teacher gives a hint naming what is missing, and the pupil may improve the text once.
// Never a fail: whatever is sent is kept in state.texts[key] for the teacher.
// opts = { by, prompt, min, key, need, concepts: [{ label, stems: [..] }], hint ('{missing}'), praise ('{n}'), thanks }
const has = (text, stem) => new RegExp(`(?<!\\p{L})${stem}`, 'iu').test(text);
export const conceptsIn = (text, concepts) => concepts.filter(c => c.stems.some(s => has(text, s)));

export async function writeWithHint(G, o) {
  const { ui } = G;
  let text = await ui.write(o.by, o.prompt, o.min, o.key);
  let found = conceptsIn(text, o.concepts);
  if (found.length < o.need) {
    const missing = o.concepts.filter(c => !found.includes(c)).slice(0, 2).map(c => c.label).join(' og ');
    await ui.say(o.by, o.hint.replace('{missing}', missing));
    text = await ui.write(o.by, o.prompt, o.min, o.key, { initial: text });
    found = conceptsIn(text, o.concepts);
  }
  if (found.length >= o.need) await ui.say(o.by, o.praise.replace('{n}', found.length));
  else if (o.thanks) await ui.say(o.by, o.thanks);
  return { text, found: found.map(c => c.label) };
}
