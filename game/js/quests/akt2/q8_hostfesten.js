// Q8 – Høstfesten. A revision festival for Acts I–II with five stations in any order,
// then the stranger Brand arrives: cliffhanger to Act III.
import C from '../../../content/akt2/q8_hostfesten.js';

const STATIONS = ['normtyven', 'roller', 'sanksjon', 'identitet'];
const HOST = { roller: 'gunhild', sanksjon: 'halvor', identitet: 'maja' };
const SPOTS = {
  sigrid: [-1.2, -10.8], gunhild: [-11.5, 9.2], ylva: [-9, 11], halvor: [-7.5, -2.5], maja: [-5.2, 6.2],
  per: [4.2, -1.6], kari: [5.6, 3.2], edvard: [0, -3.0], arvid: [-2.99, 2.06, 0.47], eilif: [-2.31, 2.8, 0.47],   // on the log
  ivar: [7.5, -5.5], tuva: [8.6, -4.6], jon: [6.2, -4.2], sindre: [9.5, 3.5],
};
// the high seat by the fire (world/village.js: seat centre (0, -3.7), seat top 0.61 m), facing the fire
const highSeat = (G, id) => G.cast.get(id).sit(0, -3.62, 0, 0.61);
// Concepts the chronicle is checked for (Unicode-aware word starts)
const CONCEPTS = ['roll(?:e|er|en|ene)(?!konflikt)', 'forventning', 'norm', 'kjønnsroll', 'gruppepress', 'sanksjon', 'rollekonflikt',
  'sosialiser', 'verdi', 'samfunn', 'identitet', 'likestill', 'flokk'];
export const countConcepts = text => CONCEPTS.filter(c => new RegExp(`(?<!\\p{L})${c}`, 'iu').test(text)).length;

let decorated = false;
function decorate(G) {
  if (decorated) return; decorated = true;
  const { THREE, scene, world } = G;
  const pole = new THREE.MeshStandardMaterial({ color: 0x3a2a1c });
  const lamp = new THREE.MeshStandardMaterial({ color: 0xffc070, emissive: 0xff9a30, emissiveIntensity: 1.4 });
  const poleGeo = new THREE.CylinderGeometry(0.05, 0.06, 2.6, 5), lampGeo = new THREE.SphereGeometry(0.18, 10, 8);
  for (let i = 0; i < 10; i++) {
    const a = i / 10 * Math.PI * 2 + 0.3, x = Math.cos(a) * 7.5, z = Math.sin(a) * 7.5, y = world.heightAt(x, z);
    const p = new THREE.Mesh(poleGeo, pole); p.position.set(x, y + 1.3, z);
    const l = new THREE.Mesh(lampGeo, lamp); l.position.set(x, y + 2.7, z);
    scene.add(p, l);
  }
  // food table and the identity wall
  const wood = new THREE.MeshStandardMaterial({ color: 0x6e5034 });
  {
    const t = new THREE.Group(); t.position.set(4.6, world.heightAt(4.6, -2.6), -2.6); t.rotation.y = Math.atan2(-4.6, 2.6);
    const top = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.1, 0.9), wood); top.position.y = 0.78; t.add(top);
    const legGeo = new THREE.BoxGeometry(0.09, 0.78, 0.09);
    for (const [px, pz] of [[-1.05, -0.35], [1.05, -0.35], [-1.05, 0.35], [1.05, 0.35]]) { const l = new THREE.Mesh(legGeo, wood); l.position.set(px, 0.39, pz); t.add(l); }
    // bowls, bread and apples for the feast
    const bowl = new THREE.MeshStandardMaterial({ color: 0xc9b48a }), bread = new THREE.MeshStandardMaterial({ color: 0xb07a3a }), apple = new THREE.MeshStandardMaterial({ color: 0xb8322a });
    for (const bx of [-0.8, 0.1, 0.9]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.1, 0.1, 10), bowl); b.position.set(bx, 0.88, -0.1); t.add(b); }
    for (const bx of [-0.35, 0.5]) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.17, 8, 6), bread); b.scale.set(1.4, 0.6, 0.9); b.position.set(bx, 0.88, 0.22); t.add(b); }
    for (let i = 0; i < 5; i++) { const a = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 5), apple); a.position.set(0.9 + (i % 3) * 0.08 - 0.08, 0.95 + (i > 2 ? 0.05 : 0), -0.1 + (i % 2) * 0.06); t.add(a); }
    scene.add(t);
  }
  const c = document.createElement('canvas'); c.width = 256; c.height = 128;
  const x = c.getContext('2d'); x.fillStyle = '#e8dcc0'; x.fillRect(0, 0, 256, 128);
  x.fillStyle = '#3a2a1c'; x.font = 'bold 26px Georgia'; x.textAlign = 'center'; x.fillText('Identitetsveggen', 128, 34);
  for (let i = 0; i < 9; i++) { x.fillStyle = `hsl(${i * 40},45%,62%)`; x.fillRect(18 + (i % 5) * 46, 48 + (i / 5 | 0) * 38, 36, 30); }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const board = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.2, 0.08), [wood, wood, wood, wood, new THREE.MeshStandardMaterial({ map: tex }), wood]);
  board.position.set(-6.4, world.heightAt(-6.4, 7.4) + 1.5, 7.4); board.rotation.y = Math.atan2(6.4, -7.4) + Math.PI; scene.add(board);
  world.addCollider(4.6, -2.6, 1.1); world.addCollider(-6.4, 7.4, 1.0);
}

function gather(G) {
  highSeat(G, 'sigrid');
  const ring = ['edvard', 'halvor', 'gunhild', 'ylva', 'ivar', 'tuva', 'jon', 'sindre', 'maja', 'kari', 'per', 'arvid', 'eilif'];
  ring.forEach((id, i) => {
    const a = Math.PI * 0.25 + (i / (ring.length - 1)) * Math.PI * 1.5;
    const r = 5.2 + (i % 2) * 0.8, x = Math.sin(a) * r, z = Math.cos(a) * r;
    G.cast.get(id).place(x, z, Math.atan2(-x, -z));
  });
}

export default {
  async start(G, s) {
    decorate(G);
    s.done ??= {}; s.suspects ??= {};
    if (s.step === 'start') {
      G.sky.setTime('dag', 0.01); G.state.day = 'dag';
      for (const [id, [x, z, seat]] of Object.entries(SPOTS)) { const n = G.cast.get(id); if (seat) n.sit(x, z, Math.atan2(-x, -z), seat); else n.place(x, z); }
      G.player.place(-2, 9, 0);
      await G.ui.lines(C.intro);
      const stole = G.state.sanctions.some(x => x.formal && !x.positive);
      await G.ui.say(stole ? C.edvardStjal : C.edvardAerlig);
      s.step = 'stations';
    } else if (s.step === 'stations') {
      for (const [id, [x, z, seat]] of Object.entries(SPOTS)) { const n = G.cast.get(id); if (seat) n.sit(x, z, Math.atan2(-x, -z), seat); else n.place(x, z); }
    }
  },

  async interact(G, id, s) {
    const { ui, state } = G;
    if (s.step !== 'stations') return false;
    const allStations = STATIONS.every(k => s.done[k]);
    // Station 1: Normtyven
    if (id === 'sigrid' && !s.normIntro) { await ui.lines(C.normtyvenIntro); s.normIntro = true; return true; }
    const sus = C.suspects.find(x => x.id === id);
    if (sus && s.normIntro && !s.suspects[id]) {
      await ui.say('forteller', sus.see);
      const pick = await ui.choose('forteller', 'Normbrudd eller helt greit?', C.suspectOptions);
      if ((pick === 0) === sus.breaks) {
        s.suspects[id] = true; G.bonus(3); await ui.say('forteller', sus.why);
        if (C.suspects.every(x => s.suspects[x.id])) { await ui.say(C.normtyvenDone); s.done.normtyven = true; }
      } else await ui.say('forteller', C.suspectWrong);
      return true;
    }
    // Stations 2–4
    if (id === 'gunhild' && !s.done.roller) {
      await ui.say(C.rolleIntro);
      await ui.sort(C.sort_roller, 'festen');
      await ui.ask(C.q_rollekonflikt, 'festen');
      s.done.roller = true; return true;
    }
    if (id === 'halvor' && !s.done.sanksjon) {
      await ui.say(C.sanksjonIntro);
      await ui.sort(C.sort_sanksjon, 'festen');
      s.done.sanksjon = true; return true;
    }
    if (id === 'maja' && !s.done.identitet) {
      await ui.lines(C.idIntro);
      await ui.sort(C.sort_identitet, 'festen');
      ui.unlock('identitet');
      await ui.ask(C.q_flokk, 'festen');
      s.done.identitet = true; return true;
    }
    // Station 5: Krøniken
    if ((id === 'sigrid' || id === 'lawstone') && !s.done.krone) {
      if (!allStations) { await ui.say(C.kronikeLocked); return true; }
      await ui.lines(C.kronikeIntro);
      let n = 0;
      for (;;) {
        const w = C.kronikeWrite;
        const text = await ui.write(w.by, w.prompt, w.min, w.key);
        n = countConcepts(text);
        if (n >= 3) break;
        await ui.say('sigrid', C.kronikeMore[1].replace('{n}', n));
      }
      await ui.say(C.kronikeDone);
      state.choices.kronike = C.choice.replace('{n}', n);
      G.bonus(10, 'Krøniken er skrevet');
      s.done.krone = true;
      await this.finale(G, s);
      return true;
    }
    return false;
  },

  async finale(G, s) {
    const { ui, cast } = G;
    G.sky.setTime('kveld', 4); G.state.day = 'kveld';
    gather(G);
    G.player.place(0, 4.6, 0);
    await ui.lines(C.finale);
    const brand = cast.get('brand');
    brand.place(0, -14, 0);
    ui.close();
    await brand.walkTo(0, -6.2, 1.6);
    for (const n of cast.npcs.values()) if (n.visible && n.id !== 'brand') n.faceAngle = Math.atan2(-n.root.position.x, -6.2 - n.root.position.z);
    await ui.lines(C.brand);
    await ui.lines(C.cliff);
    s.step = 'done';
    G.complete();
  },

  wants: (G, id, s) => s.step === 'stations' && id === 'lawstone' && STATIONS.every(k => s.done[k]) && !s.done.krone,
  label(G, id, s) {
    if (s.step !== 'stations') return null;
    if (s.normIntro && !s.suspects[id] && C.suspects.some(x => x.id === id)) return `Se hva ${G.cast.get(id).name} gjør`;
    if (id === 'lawstone' || (id === 'sigrid' && STATIONS.every(k => s.done[k]))) return 'Skriv i Krøniken';
    const st = Object.entries(HOST).find(([, who]) => who === id)?.[0];
    if (st && !s.done[st]) return `${C.stationNames[st]} (${G.cast.get(id).name})`;
    if (id === 'sigrid' && !s.normIntro) return `${C.stationNames.normtyven} (Sigrid)`;
    return null;
  },
  objective(G, s) {
    if (s.step !== 'stations') return '';
    if (STATIONS.every(k => s.done[k])) return C.obj.krone;
    const left = STATIONS.filter(k => !s.done[k]).map(k => C.stationNames[k]);
    return `${C.obj.stations}: ${left.join(', ')}`;
  },
  markers(G, s) {
    if (s.step !== 'stations') return [];
    if (STATIONS.every(k => s.done[k])) return ['sigrid'];
    const m = [];
    if (!s.normIntro) m.push('sigrid');
    else if (!s.done.normtyven) m.push(...C.suspects.filter(x => !s.suspects[x.id]).map(x => x.id));
    for (const [k, who] of Object.entries(HOST)) if (!s.done[k]) m.push(who);
    return m;
  },
  target(G, s) { return this.markers(G, s)[0] ?? null; },
};
