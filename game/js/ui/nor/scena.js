// Scena – plan a short oral talk (docs/norsk-plan.md 4.0): topic, audience, an opening that grabs
// attention, three points in order, an ending and two devices. A small NPC audience reacts as the plan
// takes shape. Ends with a cue card the pupil can download and print for the real talk in class.
// (No microphone, no recording: the talk itself happens in the classroom.)
//   const r = await ui.custom(by, 'scena', ctx => runScena({ ...ctx, task }));
// task = {
//   prompt, topicLabel ('Hobbyen din'), topics: [...], other: true (allow own topic),
//   audiences: [{ id, label }],
//   openings: { prompt, options, accept: [indices], wrongs: { [i]: text } },
//   fit: { [audienceId]: { prompt, options, right, wrong, done } },      // «What fits this audience?»
//   points: { prompt, options, n: 3 }, endings: { prompt, options, accept, wrongs },
//   devices: { prompt, options, n: 2 }, minutes: 2,
//   cardTitle,                                                            // title on the cue card
// }
// Resolves { topic, audience, opening, points: [..], ending, devices: [..], first, card: { title, lines } }.
// Test hook: window.__solve() picks the first topic, the first audience and acceptable answers.
import { style, autoSwitch, say, choice, next, download, esc, wait } from './nor_ui.js';

const CSS = `
.scena .hall { display: flex; gap: 6px; font-size: 26px; padding: 6px 10px; background: #2a2a34; border-radius: 10px; align-items: center; }
.scena .hall small { color: #e8e0c8; font-size: 12.5px; margin-left: 8px; }
.scena .steps { display: grid; gap: 10px; }
.scena .done-step { font-size: 13.5px; color: #4a5a40; background: #eef6e8; border-radius: 8px; padding: 5px 9px; }
.scena .cue { background: #fffdf6; border: 2px solid #2a3a5a; border-radius: 10px; padding: 10px 14px; font-size: 14px; color: #1d2433; }
.scena .cue h3 { margin: 0 0 6px; font-size: 16px; }
.scena .cue ol { margin: 4px 0 4px 18px; padding: 0; }
`;
export function runScena(ctx) {
  const { task, el, $ } = ctx;
  style(); style('scena-css', CSS);
  const A = autoSwitch(); window.__solve = A.solve;
  $('text').textContent = task.prompt;
  let attention = 2, first = true;
  return new Promise(async res => {
    const wrap = el('div', 'nr scena'), hall = el('div', 'hall'), steps = el('div', 'steps');
    wrap.append(hall, steps); $('options').append(wrap);
    const faces = () => { const f = ['😴', '😐', '🙂', '😀', '🤩'][Math.max(0, Math.min(4, attention))]; hall.replaceChildren(...Array(6).fill(0).map((_, i) => el('span', null, i < 5 ? f : (attention >= 3 ? '👏' : '🪑'))), el('small', null, attention >= 3 ? 'Publikum følger godt med' : attention >= 2 ? 'Publikum venter på å bli fanget' : 'Publikum ser på klokka')); };
    faces();
    const stepBox = () => { const b = el('div', 'col'); steps.replaceChildren(...[...steps.querySelectorAll('.done-step')], b); return b; };
    const doneLine = text => { const d = el('div', 'done-step', '✓ ' + text); steps.insertBefore(d, steps.lastChild); };

    // 1. topic
    let box = stepBox();
    const tp = await choice(ctx, A, box, { prompt: `${task.topicLabel ?? 'Hva skal du snakke om?'}`, options: [...task.topics, ...(task.other ? ['Noe annet – jeg skriver det selv'] : [])], keepOrder: true });
    let topic = task.topics[tp.pick];
    if (topic === undefined) {
      box = stepBox();
      const inp = el('input'); inp.type = 'text'; inp.placeholder = 'Hobbyen min …'; box.append(inp);
      await new Promise(ok => { const b = el('button', 'b go', 'OK ▸'); b.onclick = () => { if (inp.value.trim().length > 1) ok(); }; box.append(b); A.set(() => { inp.value = 'Brettspill'; b.click(); }); });
      topic = inp.value.trim();
    }
    doneLine(`Tema: ${topic}`);
    // 2. audience
    box = stepBox();
    const au = await choice(ctx, A, box, { prompt: 'Hvem er publikummet ditt på hobbykvelden?', options: task.audiences.map(a => a.label), keepOrder: true });
    const audience = task.audiences[au.pick];
    doneLine(`Publikum: ${audience.label}`);
    // 3. what fits this audience
    box = stepBox();
    const ft = task.fit[audience.id];
    const f = await choice(ctx, A, box, ft); first &&= f.first; if (f.first) attention++;
    faces(); doneLine(ft.short ?? 'Tilpasset publikummet');
    // 4. opening
    box = stepBox();
    const op = await choice(ctx, A, box, task.openings); first &&= op.first; attention += op.first ? 1 : 0; faces();
    const opening = task.openings.options[op.pick]; doneLine(`Åpning: ${opening}`);
    // 5. three points, in the order they are tapped
    box = stepBox();
    $('text').textContent = task.points.prompt;
    const n = task.points.n ?? 3, picked = [];
    const pts = el('div', 'col'); box.append(el('div', 'lbl', `Trykk på ${n} punkter i den rekkefølgen du vil si dem`), pts);
    const btns = task.points.options.map((o, i) => { const b = el('button', 'b', o); b.onclick = () => { const k = picked.indexOf(i); if (k >= 0) picked.splice(k, 1); else if (picked.length < n) picked.push(i); paint(); }; pts.append(b); return b; });
    const okP = el('button', 'b go', 'Ferdig med punktene ▸'); box.append(okP);
    const paint = () => { btns.forEach((b, i) => { const k = picked.indexOf(i); b.classList.toggle('sel', k >= 0); b.textContent = (k >= 0 ? `${k + 1}. ` : '') + task.points.options[i]; }); okP.disabled = picked.length !== n; };
    paint();
    await new Promise(ok => { okP.onclick = () => { if (!okP.disabled) ok(); }; A.set(() => { [0, 1, 2, 3, 4].slice(0, n).forEach(i => btns[i].click()); okP.click(); }); });
    const points = picked.map(i => task.points.options[i]); attention++; faces();
    doneLine(`Punkter: ${points.join(' → ')}`);
    // 6. ending
    box = stepBox();
    const en = await choice(ctx, A, box, task.endings); first &&= en.first; const ending = task.endings.options[en.pick]; faces();
    doneLine(`Avslutning: ${ending}`);
    // 7. two devices
    box = stepBox();
    $('text').textContent = task.devices.prompt;
    const dn = task.devices.n ?? 2, dpick = new Set();
    const dl = el('div', 'row'); box.append(el('div', 'lbl', `Velg ${dn} virkemidler`), dl);
    const dbtn = task.devices.options.map((o, i) => { const b = el('button', 'b', o); b.onclick = () => { dpick.has(i) ? dpick.delete(i) : dpick.size < dn && dpick.add(i); b.classList.toggle('sel', dpick.has(i)); okD.disabled = dpick.size !== dn; }; dl.append(b); return b; });
    const okD = el('button', 'b go', 'Ferdig ▸'); okD.disabled = true; box.append(okD);
    await new Promise(ok => { okD.onclick = () => { if (!okD.disabled) ok(); }; A.set(() => { dbtn[0].click(); dbtn[1].click(); okD.click(); }); });
    const devices = [...dpick].map(i => task.devices.options[i]); attention++; faces();
    doneLine(`Virkemidler: ${devices.join(', ')}`);
    // the cue card (it repeats every step, so the ticked lines go away)
    steps.querySelectorAll('.done-step').forEach(d => d.remove());
    box = stepBox();
    const card = { title: `${task.cardTitle ?? 'Huskekort'}: ${topic}`, lines: [`Publikum: ${audience.label} · ca. ${task.minutes ?? 2} minutter`, `Start: ${opening}`, ...points.map((p, i) => `${i + 1}. ${p}`), `Slutt: ${ending}`, `Virkemidler: ${devices.join(', ')}`] };
    const cue = el('div', 'cue'); cue.append(el('h3', null, card.title));
    const ol = el('div'); card.lines.forEach(l => ol.append(el('div', null, l))); cue.append(ol); box.append(cue);
    $('text').textContent = 'Her er huskekortet ditt. Last det ned og skriv det ut, eller skriv det av på et kort. Øv på talen hjemme før du holder den i klassen.';
    say(ctx, 'good', attention >= 4 ? 'Publikum ville fulgt med hele veien!' : 'Et godt utgangspunkt. Øv på åpningen – den er viktigst.');
    const dlb = el('button', 'b', '⬇ Last ned huskekortet');
    dlb.onclick = () => download('huskekort.html', `<!DOCTYPE html><html lang="no"><head><meta charset="utf-8"><title>${esc(card.title)}</title><style>body{font-family:system-ui,sans-serif;max-width:560px;margin:30px auto}.c{border:2px solid #222;border-radius:12px;padding:16px 22px;font-size:20px;line-height:1.6}</style></head><body><div class="c"><h2>${esc(card.title)}</h2>${card.lines.map(l => `<div>${esc(l)}</div>`).join('')}</div><p><small>Laget i Nyvik. Skriv ut med Ctrl+P.</small></p></body></html>`);
    box.append(dlb);
    await next(ctx, A, box, 'Ferdig ▸');
    res({ topic, audience: audience.id, opening, points, ending, devices, first, card });
  });
}
