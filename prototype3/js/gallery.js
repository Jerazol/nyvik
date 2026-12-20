// Character gallery: a turntable stage that shows one character at a time.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ROSTER, createCharacter, animate } from './characters.js';

export class Gallery {
  constructor(renderer, env, ui) {
    this.renderer = renderer;
    this.ui = ui;
    this.isOpen = false;
    this.index = 0;
    this.spin = 0; this.spinVel = 0.35;
    this.greetT = 0;

    const s = this.scene = new THREE.Scene();
    s.background = new THREE.Color(0x15181e);
    s.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(renderer), 0.04).texture;
    s.fog = new THREE.Fog(0x15181e, 8, 22);
    this.camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);

    s.add(new THREE.HemisphereLight(0x8899bb, 0x221a14, 0.4));
    const key = new THREE.SpotLight(0xffe2b8, 90, 30, 0.45, 0.6, 2);
    key.position.set(3.5, 7, 5); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0005;
    s.add(key, key.target);
    const rim = new THREE.DirectionalLight(0x88a8ff, 2.2); rim.position.set(-4, 4, -6);
    s.add(rim);
    const fill = new THREE.PointLight(0xffaa66, 6, 12, 2); fill.position.set(-3, 1.5, 3);
    s.add(fill);

    const floor = new THREE.Mesh(new THREE.CircleGeometry(30, 64), new THREE.MeshStandardMaterial({ color: 0x23262c, roughness: 0.95 }));
    floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; s.add(floor);
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.55, 0.25, 64), new THREE.MeshStandardMaterial({ color: 0x3e3a36, roughness: 0.75 }));
    ped.position.y = 0.125; ped.castShadow = ped.receiveShadow = true; s.add(ped);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.42, 0.03, 8, 64), new THREE.MeshStandardMaterial({ color: 0xc9a23a, metalness: 1, roughness: 0.3 }));
    ring.rotation.x = Math.PI / 2; ring.position.y = 0.25; s.add(ring);

    this.turntable = new THREE.Group(); this.turntable.position.y = 0.25; s.add(this.turntable);

    // Drag to rotate
    let dragging = false, lastX = 0;
    renderer.domElement.addEventListener('pointerdown', e => { if (this.isOpen) { dragging = true; lastX = e.clientX; } });
    addEventListener('pointerup', () => { dragging = false; });
    addEventListener('pointermove', e => {
      if (!dragging || !this.isOpen) return;
      this.spinVel = (e.clientX - lastX) * 0.6; this.spin += (e.clientX - lastX) * 0.01; lastX = e.clientX;
    });

    // Chip list
    ROSTER.forEach((d, i) => {
      const b = document.createElement('button');
      b.textContent = d.name; b.title = d.title;
      b.onclick = () => this.show(i);
      ui.chips.appendChild(b);
    });
    ui.prev.onclick = () => this.show(this.index - 1);
    ui.next.onclick = () => this.show(this.index + 1);
    ui.hi.onclick = () => this.greet();
  }

  open(index = this.index) { this.isOpen = true; this.ui.root.hidden = false; this.show(index); }
  close() { this.isOpen = false; this.ui.root.hidden = true; }

  show(i) {
    this.index = (i + ROSTER.length) % ROSTER.length;
    if (this.char) this.turntable.remove(this.char.root);
    this.char = createCharacter(ROSTER[this.index].id);
    this.turntable.add(this.char.root);
    this.spin = 0.5; this.spinVel = 0.35; this.greetT = 0;
    const d = ROSTER[this.index];
    this.ui.name.textContent = d.name;
    this.ui.title.textContent = d.title;
    this.ui.desc.textContent = d.desc;
    this.ui.says.textContent = '';
    this.ui.count.textContent = `${this.index + 1} / ${ROSTER.length}`;
    [...this.ui.chips.children].forEach((b, j) => b.classList.toggle('active', j === this.index));
    const h = this.char.height, size = Math.max(h, this.char.width * 1.2, 0.8);
    const dist = size * 1.7 + 0.9;
    const ox = -dist * 0.12;
    this.camera.position.set(ox, 0.25 + h * 0.62, dist);
    this.camera.lookAt(ox, 0.25 + h * 0.5, 0);
  }

  greet() {
    this.greetT = 2.5;
    this.spin = 0; this.spinVel = 0;
    this.ui.says.textContent = `“${ROSTER[this.index].hi}”`;
  }

  update(dt, t) {
    if (!this.isOpen) return;
    if (this.greetT > 0) {
      this.greetT -= dt;
      this.spin += (0 - Math.atan2(Math.sin(this.spin), Math.cos(this.spin))) * Math.min(1, dt * 6);
    } else {
      this.spinVel += (0.35 - this.spinVel) * Math.min(1, dt * 2);
      this.spin += this.spinVel * dt;
    }
    this.turntable.rotation.y = this.spin;
    animate(this.char, dt, t, { greeting: this.greetT > 0 });
  }

  render() {
    const c = this.renderer.domElement;
    this.camera.aspect = c.clientWidth / c.clientHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.render(this.scene, this.camera);
  }
}
