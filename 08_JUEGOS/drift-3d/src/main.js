import * as THREE from 'three';

const canvas = document.querySelector('#scene');
const scoreEl = document.querySelector('#score');
const bestEl = document.querySelector('#best');
const speedEl = document.querySelector('#speed');
const speedBar = document.querySelector('#speedBar');
const gearEl = document.querySelector('#gear');
const angleEl = document.querySelector('#angle');
const angleBar = document.querySelector('#angleBar');
const driftStateEl = document.querySelector('#driftState');
const multiplierEl = document.querySelector('#multiplier');
const comboHintEl = document.querySelector('#comboHint');
const startScreen = document.querySelector('#startScreen');
const pauseScreen = document.querySelector('#pauseScreen');
const toast = document.querySelector('#toast');

const TRACK_RX = 52;
const TRACK_RZ = 34;
const TRACK_HALF_WIDTH = 8.2;
const MAX_SPEED = 44;
const TAU = Math.PI * 2;
const Y_AXIS = new THREE.Vector3(0, 1, 0);
const clock = new THREE.Clock();

let renderer;
try {
  renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: 'high-performance'
  });
} catch (error) {
  document.querySelector('#startButton').disabled = true;
  toast.textContent = 'Este navegador no pudo iniciar WebGL. Prueba con otro navegador actualizado.';
  toast.classList.add('show');
  throw error;
}

renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.14;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x101d22);
scene.fog = new THREE.Fog(0x101d22, 78, 210);

const camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.1, 320);
camera.position.set(0, 8, 16);

const hemi = new THREE.HemisphereLight(0x9dc9ce, 0x182a20, 2.0);
scene.add(hemi);

const moonLight = new THREE.DirectionalLight(0xc2e5e2, 2.1);
moonLight.position.set(-45, 72, 25);
scene.add(moonLight);

const warmLight = new THREE.PointLight(0xffa66b, 95, 105, 2);
warmLight.position.set(-5, 18, -22);
scene.add(warmLight);

const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(420, 420),
  new THREE.MeshStandardMaterial({ color: 0x21362d, roughness: 1 })
);
ground.rotation.x = -Math.PI / 2;
ground.position.y = -0.16;
scene.add(ground);

const grid = new THREE.GridHelper(420, 84, 0x31544c, 0x29443e);
grid.position.y = -0.13;
grid.material.transparent = true;
grid.material.opacity = 0.16;
scene.add(grid);

function trackPoint(t, offset = 0) {
  const x = TRACK_RX * Math.cos(t);
  const z = TRACK_RZ * Math.sin(t);
  const tangent = new THREE.Vector3(
    -TRACK_RX * Math.sin(t),
    0,
    TRACK_RZ * Math.cos(t)
  ).normalize();
  const normal = new THREE.Vector3(tangent.z, 0, -tangent.x).normalize();

  return new THREE.Vector3(x, 0, z).addScaledVector(normal, offset);
}

function createTrackStrip(innerOffset, outerOffset, y, material, segments = 300) {
  const positions = [];
  const indices = [];
  for (let i = 0; i <= segments; i += 1) {
    const t = (i / segments) * TAU;
    const inner = trackPoint(t, innerOffset);
    const outer = trackPoint(t, outerOffset);
    positions.push(inner.x, y, inner.z, outer.x, y, outer.z);

    if (i < segments) {
      const a = i * 2;
      const b = a + 2;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const mesh = new THREE.Mesh(geometry, material);
  mesh.receiveShadow = false;
  scene.add(mesh);
  return mesh;
}

function createCurbStrip(offset, direction) {
  const segments = 300;
  const positions = [];
  const colors = [];
  const indices = [];
  const red = new THREE.Color(0xe85f59);
  const cream = new THREE.Color(0xdce6d9);
  const low = offset - 0.42;
  const high = offset + 0.42;

  for (let i = 0; i <= segments; i += 1) {
    const t = (i / segments) * TAU;
    const a = trackPoint(t, low * direction);
    const b = trackPoint(t, high * direction);
    positions.push(a.x, 0.09, a.z, b.x, 0.09, b.z);
    const color = Math.floor(i / 5) % 2 === 0 ? red : cream;
    colors.push(color.r, color.g, color.b, color.r, color.g, color.b);

    if (i < segments) {
      const start = i * 2;
      indices.push(start, start + 2, start + 1, start + 2, start + 3, start + 1);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  const curb = new THREE.Mesh(
    geometry,
    new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.78,
      metalness: 0.02,
      side: THREE.DoubleSide
    })
  );
  scene.add(curb);
}

const roadMaterial = new THREE.MeshStandardMaterial({
  color: 0x303a3d,
  roughness: 0.94,
  metalness: 0.06,
  side: THREE.DoubleSide
});
createTrackStrip(-TRACK_HALF_WIDTH, TRACK_HALF_WIDTH, 0.035, roadMaterial);
createTrackStrip(-TRACK_HALF_WIDTH + 0.28, TRACK_HALF_WIDTH - 0.28, 0.052,
  new THREE.MeshBasicMaterial({ color: 0x40494a, side: THREE.DoubleSide, transparent: true, opacity: 0.5 }));
createCurbStrip(TRACK_HALF_WIDTH, 1);
createCurbStrip(TRACK_HALF_WIDTH, -1);

const laneMaterial = new THREE.MeshBasicMaterial({ color: 0xc8c19b, transparent: true, opacity: 0.56 });
for (let i = 0; i < 54; i += 1) {
  const t = (i / 54) * TAU;
  const point = trackPoint(t, 0);
  const tangent = new THREE.Vector3(-TRACK_RX * Math.sin(t), 0, TRACK_RZ * Math.cos(t)).normalize();
  const dash = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.025, 2.5), laneMaterial);
  dash.position.set(point.x, 0.073, point.z);
  dash.rotation.y = Math.atan2(tangent.x, tangent.z);
  scene.add(dash);
}

function tubePath(offset, radius, color, opacity = 1) {
  const points = [];
  for (let i = 0; i <= 220; i += 1) {
    const point = trackPoint((i / 220) * TAU, offset);
    point.y = 0.55;
    points.push(point);
  }
  const curve = new THREE.CatmullRomCurve3(points, true);
  const mesh = new THREE.Mesh(
    new THREE.TubeGeometry(curve, 440, radius, 5, true),
    new THREE.MeshStandardMaterial({ color, roughness: 0.5, metalness: 0.55, transparent: opacity < 1, opacity })
  );
  scene.add(mesh);
}
tubePath(TRACK_HALF_WIDTH + 2.2, 0.19, 0x63777a, 0.9);
tubePath(-TRACK_HALF_WIDTH - 2.2, 0.19, 0x63777a, 0.9);
tubePath(TRACK_HALF_WIDTH + 2.2, 0.055, 0x73ead3, 0.5);

function addTrackDecorations() {
  const trunkGeometry = new THREE.CylinderGeometry(0.22, 0.34, 2.2, 7);
  const crownGeometry = new THREE.ConeGeometry(1.35, 3.8, 7);
  const trunkMaterial = new THREE.MeshStandardMaterial({ color: 0x4a4135, roughness: 1 });
  const crownMaterials = [
    new THREE.MeshStandardMaterial({ color: 0x254d40, roughness: 1 }),
    new THREE.MeshStandardMaterial({ color: 0x315946, roughness: 1 }),
    new THREE.MeshStandardMaterial({ color: 0x1d4238, roughness: 1 })
  ];

  for (let i = 0; i < 44; i += 1) {
    const t = (i / 44) * TAU;
    const side = i % 2 === 0 ? 1 : -1;
    const offset = side * (TRACK_HALF_WIDTH + 12 + (i % 4) * 2.2);
    const p = trackPoint(t, offset);
    const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
    trunk.position.set(p.x, 1.05, p.z);
    scene.add(trunk);

    const crown = new THREE.Mesh(crownGeometry, crownMaterials[i % crownMaterials.length]);
    crown.position.set(p.x, 3.55, p.z);
    crown.scale.setScalar(0.85 + (i % 3) * 0.12);
    scene.add(crown);
  }

  const poleMaterial = new THREE.MeshStandardMaterial({ color: 0x293c42, metalness: 0.72, roughness: 0.36 });
  const lampMaterial = new THREE.MeshBasicMaterial({ color: 0x89ffe7 });
  for (let i = 0; i < 12; i += 1) {
    const t = (i / 12) * TAU;
    const p = trackPoint(t, TRACK_HALF_WIDTH + 5.2);
    const group = new THREE.Group();
    group.position.set(p.x, 0, p.z);

    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.13, 7.2, 7), poleMaterial);
    pole.position.y = 3.6;
    group.add(pole);

    const arm = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.09, 0.09), poleMaterial);
    arm.position.set(-1.05, 6.9, 0);
    group.add(arm);

    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.18, 0.42), lampMaterial);
    lamp.position.set(-2.1, 6.8, 0);
    group.add(lamp);

    const glow = new THREE.PointLight(0x70f0d5, 12, 17, 2);
    glow.position.set(-2.1, 6.3, 0);
    group.add(glow);
    scene.add(group);
  }

  const coneGeometry = new THREE.ConeGeometry(0.32, 0.9, 8);
  const coneMaterial = new THREE.MeshStandardMaterial({ color: 0xff874f, roughness: 0.8 });
  const coneBaseMaterial = new THREE.MeshStandardMaterial({ color: 0xf0e6ce, roughness: 0.85 });
  for (let i = 0; i < 24; i += 1) {
    const t = (i / 24) * TAU;
    const p = trackPoint(t, -TRACK_HALF_WIDTH - 3.1);
    const cone = new THREE.Mesh(coneGeometry, coneMaterial);
    cone.position.set(p.x, 0.49, p.z);
    scene.add(cone);
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.12, 0.85), coneBaseMaterial);
    base.position.set(p.x, 0.08, p.z);
    scene.add(base);
  }
}
addTrackDecorations();

function makeCar() {
  const car = new THREE.Group();
  const bodyMaterial = new THREE.MeshStandardMaterial({
    color: 0x20cbb6,
    metalness: 0.68,
    roughness: 0.27
  });
  const darkMaterial = new THREE.MeshStandardMaterial({ color: 0x101b22, metalness: 0.55, roughness: 0.37 });
  const glassMaterial = new THREE.MeshStandardMaterial({
    color: 0x122b34,
    metalness: 0.5,
    roughness: 0.17,
    transparent: true,
    opacity: 0.92
  });
  const trimMaterial = new THREE.MeshStandardMaterial({ color: 0xdbe7e2, metalness: 0.78, roughness: 0.3 });
  const orangeMaterial = new THREE.MeshStandardMaterial({ color: 0xff9a59, emissive: 0x6d2108, emissiveIntensity: 0.7 });
  const tireMaterial = new THREE.MeshStandardMaterial({ color: 0x111416, roughness: 0.96 });
  const rimMaterial = new THREE.MeshStandardMaterial({ color: 0xc9dedc, metalness: 0.86, roughness: 0.22 });
  const headlightMaterial = new THREE.MeshBasicMaterial({ color: 0xc9fff4 });
  const tailMaterial = new THREE.MeshBasicMaterial({ color: 0xff454d });

  function addBox(parent, size, position, material, rotation = [0, 0, 0]) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(size[0], size[1], size[2]), material);
    mesh.position.set(position[0], position[1], position[2]);
    mesh.rotation.set(rotation[0], rotation[1], rotation[2]);
    parent.add(mesh);
    return mesh;
  }

  addBox(car, [2.05, 0.58, 4.25], [0, 0.72, 0], bodyMaterial);
  addBox(car, [1.94, 0.2, 1.02], [0, 1.0, -1.52], bodyMaterial);
  addBox(car, [1.94, 0.17, 0.9], [0, 1.0, 1.58], bodyMaterial);
  addBox(car, [1.58, 0.67, 1.92], [0, 1.25, 0.03], glassMaterial, [-0.03, 0, 0]);
  addBox(car, [1.7, 0.09, 1.96], [0, 1.62, 0.03], bodyMaterial);
  addBox(car, [2.1, 0.13, 0.23], [0, 0.58, -2.12], darkMaterial);
  addBox(car, [2.12, 0.17, 0.24], [0, 0.56, 2.12], darkMaterial);
  addBox(car, [1.9, 0.08, 0.08], [0, 1.68, 1.07], darkMaterial);
  addBox(car, [0.09, 0.08, 0.8], [-0.79, 1.68, 0.69], darkMaterial);
  addBox(car, [0.09, 0.08, 0.8], [0.79, 1.68, 0.69], darkMaterial);
  addBox(car, [0.22, 0.12, 0.28], [0, 0.9, 2.0], orangeMaterial);

  addBox(car, [0.48, 0.12, 0.1], [-0.68, 0.83, -2.145], headlightMaterial);
  addBox(car, [0.48, 0.12, 0.1], [0.68, 0.83, -2.145], headlightMaterial);
  addBox(car, [0.47, 0.15, 0.1], [-0.66, 0.83, 2.15], tailMaterial);
  addBox(car, [0.47, 0.15, 0.1], [0.66, 0.83, 2.15], tailMaterial);

  const wheelPivots = [];
  const wheelSpinners = [];
  const tireGeometry = new THREE.CylinderGeometry(0.39, 0.39, 0.28, 18);
  const rimGeometry = new THREE.CylinderGeometry(0.235, 0.235, 0.294, 16);
  const hubGeometry = new THREE.CylinderGeometry(0.075, 0.075, 0.305, 12);

  for (const x of [-1.01, 1.01]) {
    for (const z of [-1.35, 1.35]) {
      const pivot = new THREE.Group();
      pivot.position.set(x, 0.41, z);
      car.add(pivot);

      const spinner = new THREE.Group();
      pivot.add(spinner);

      const tire = new THREE.Mesh(tireGeometry, tireMaterial);
      tire.rotation.z = Math.PI / 2;
      spinner.add(tire);

      const rim = new THREE.Mesh(rimGeometry, rimMaterial);
      rim.rotation.z = Math.PI / 2;
      spinner.add(rim);

      const hub = new THREE.Mesh(hubGeometry, darkMaterial);
      hub.rotation.z = Math.PI / 2;
      spinner.add(hub);

      wheelPivots.push({ pivot, front: z < 0 });
      wheelSpinners.push(spinner);
    }
  }

  const underglow = new THREE.Mesh(
    new THREE.PlaneGeometry(2.1, 3.7),
    new THREE.MeshBasicMaterial({ color: 0x37f2d0, transparent: true, opacity: 0.18, side: THREE.DoubleSide })
  );
  underglow.rotation.x = -Math.PI / 2;
  underglow.position.y = 0.13;
  car.add(underglow);

  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(1.7, 28),
    new THREE.MeshBasicMaterial({ color: 0x030608, transparent: true, opacity: 0.38, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.035;
  shadow.scale.set(1, 1.48, 1);
  car.add(shadow);

  scene.add(car);
  return { group: car, wheelPivots, wheelSpinners };
}

const carRig = makeCar();
const car = carRig.group;
const carPosition = new THREE.Vector3(TRACK_RX, 0, 0);
let heading = Math.PI;
let velocity = new THREE.Vector3();
let forwardSpeed = 0;
let lateralSpeed = 0;

const input = { left: false, right: false, gas: false, brake: false, drift: false };
const keyMap = {
  KeyW: 'gas', ArrowUp: 'gas',
  KeyS: 'brake', ArrowDown: 'brake',
  KeyA: 'left', ArrowLeft: 'left',
  KeyD: 'right', ArrowRight: 'right',
  Space: 'drift'
};

function setInput(name, active) {
  if (Object.prototype.hasOwnProperty.call(input, name)) input[name] = active;
  document.querySelectorAll('[data-control="' + name + '"]').forEach((button) => {
    button.classList.toggle('active', active);
  });
}

function clearInput() {
  Object.keys(input).forEach((key) => setInput(key, false));
}

window.addEventListener('keydown', (event) => {
  const control = keyMap[event.code];
  if (control) {
    event.preventDefault();
    setInput(control, true);
  }
  if (event.code === 'KeyR' && !event.repeat) resetSession();
  if (event.code === 'Escape' && state.started) togglePause();
});
window.addEventListener('keyup', (event) => {
  const control = keyMap[event.code];
  if (control) {
    event.preventDefault();
    setInput(control, false);
  }
});
window.addEventListener('blur', clearInput);

document.querySelectorAll('[data-control]').forEach((button) => {
  const control = button.dataset.control;
  button.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    if (button.setPointerCapture) button.setPointerCapture(event.pointerId);
    setInput(control, true);
  });
  const release = (event) => {
    event.preventDefault();
    setInput(control, false);
  };
  button.addEventListener('pointerup', release);
  button.addEventListener('pointercancel', release);
  button.addEventListener('lostpointercapture', () => setInput(control, false));
  button.addEventListener('contextmenu', (event) => event.preventDefault());
});

const smokeCanvas = document.createElement('canvas');
smokeCanvas.width = 64;
smokeCanvas.height = 64;
const smokeContext = smokeCanvas.getContext('2d');
const smokeGradient = smokeContext.createRadialGradient(32, 32, 2, 32, 32, 31);
smokeGradient.addColorStop(0, 'rgba(235,245,242,0.82)');
smokeGradient.addColorStop(0.35, 'rgba(205,221,218,0.42)');
smokeGradient.addColorStop(1, 'rgba(180,195,192,0)');
smokeContext.fillStyle = smokeGradient;
smokeContext.fillRect(0, 0, 64, 64);
const smokeTexture = new THREE.CanvasTexture(smokeCanvas);

const smokeParticles = [];
const smokeGeometry = new THREE.SpriteMaterial({
  map: smokeTexture,
  transparent: true,
  opacity: 0,
  depthWrite: false,
  color: 0xc7d7d3
});
for (let i = 0; i < 72; i += 1) {
  const material = smokeGeometry.clone();
  const sprite = new THREE.Sprite(material);
  sprite.visible = false;
  sprite.scale.set(0.7, 0.7, 0.7);
  scene.add(sprite);
  smokeParticles.push({ sprite, material, life: 0, maxLife: 1, drift: 0 });
}

let smokeTimer = 0;
function spawnSmoke(rightOffset) {
  const forward = new THREE.Vector3(0, 0, -1).applyAxisAngle(Y_AXIS, heading);
  const right = new THREE.Vector3(1, 0, 0).applyAxisAngle(Y_AXIS, heading);
  const particle = smokeParticles.find((entry) => entry.life <= 0);
  if (!particle) return;

  const offset = new THREE.Vector3()
    .copy(carPosition)
    .addScaledVector(forward, -1.18)
    .addScaledVector(right, rightOffset);
  offset.y = 0.48 + Math.random() * 0.12;

  particle.sprite.position.copy(offset);
  particle.sprite.visible = true;
  particle.life = 0.7 + Math.random() * 0.35;
  particle.maxLife = particle.life;
  particle.drift = lateralSpeed * 0.12;
  particle.sprite.scale.setScalar(0.65 + Math.random() * 0.28);
  particle.material.opacity = 0.42;
}

function updateSmoke(delta) {
  for (const particle of smokeParticles) {
    if (particle.life <= 0) continue;
    particle.life -= delta;
    if (particle.life <= 0) {
      particle.sprite.visible = false;
      particle.material.opacity = 0;
      continue;
    }
    const lifeRatio = particle.life / particle.maxLife;
    particle.sprite.position.y += delta * (0.75 + (1 - lifeRatio) * 0.9);
    particle.sprite.position.x += particle.drift * delta;
    const scale = 0.75 + (1 - lifeRatio) * 1.7;
    particle.sprite.scale.setScalar(scale);
    particle.material.opacity = 0.38 * lifeRatio;
  }
}

const state = {
  started: false,
  paused: false,
  score: 0,
  best: Number(localStorage.getItem('neon-drift-best') || 0),
  combo: 1,
  driftSeconds: 0,
  lastScore: 0,
  toastTimer: 0
};

bestEl.textContent = String(state.best).padStart(6, '0');

function toastMessage(message) {
  toast.textContent = message;
  toast.classList.add('show');
  state.toastTimer = 1.8;
}

function trackDistance(position) {
  const angle = Math.atan2(position.z / TRACK_RZ, position.x / TRACK_RX);
  const center = new THREE.Vector3(TRACK_RX * Math.cos(angle), 0, TRACK_RZ * Math.sin(angle));
  const tangent = new THREE.Vector3(
    -TRACK_RX * Math.sin(angle),
    0,
    TRACK_RZ * Math.cos(angle)
  ).normalize();
  const outward = new THREE.Vector3(tangent.z, 0, -tangent.x).normalize();
  const offset = new THREE.Vector3().subVectors(position, center).dot(outward);
  return { offset, distance: Math.abs(offset) };
}

function resetCar() {
  carPosition.set(TRACK_RX, 0, 0);
  heading = Math.PI;
  forwardSpeed = 0;
  lateralSpeed = 0;
  velocity.set(0, 0, 0);
  car.position.copy(carPosition);
  car.rotation.y = heading;
  camera.position.set(TRACK_RX - 2, 7, 12);
  camera.lookAt(carPosition);
  clearInput();
}

function resetSession() {
  resetCar();
  state.score = 0;
  state.combo = 1;
  state.driftSeconds = 0;
  scoreEl.textContent = '000000';
  multiplierEl.textContent = 'x1.0';
  toastMessage('SESSION RESET');
  state.paused = false;
  state.started = true;
  startScreen.classList.add('hidden');
  pauseScreen.classList.add('hidden');
  document.querySelector('#pauseButton').textContent = 'Ⅱ';
  clearInput();
}

function togglePause() {
  if (!state.started) return;
  state.paused = !state.paused;
  clearInput();
  pauseScreen.classList.toggle('hidden', !state.paused);
  document.querySelector('#pauseButton').textContent = state.paused ? '▶' : 'Ⅱ';
}

document.querySelector('#startButton').addEventListener('click', () => {
  state.started = true;
  state.paused = false;
  startScreen.classList.add('hidden');
  toastMessage('FIND YOUR LINE');
  canvas.focus();
});
document.querySelector('#pauseButton').addEventListener('click', togglePause);
document.querySelector('#resumeButton').addEventListener('click', togglePause);
document.querySelector('#resetButton').addEventListener('click', resetSession);

function updatePhysics(delta) {
  const forward = new THREE.Vector3(0, 0, -1).applyAxisAngle(Y_AXIS, heading);
  const right = new THREE.Vector3(1, 0, 0).applyAxisAngle(Y_AXIS, heading);
  forwardSpeed = velocity.dot(forward);
  lateralSpeed = velocity.dot(right);

  const steer = (input.right ? 1 : 0) - (input.left ? 1 : 0);
  const handbrake = input.drift && Math.abs(forwardSpeed) > 4;

  if (input.gas) {
    forwardSpeed += 24 * delta;
  }
  if (input.brake) {
    if (forwardSpeed > 1.2) forwardSpeed -= 36 * delta;
    else forwardSpeed -= 13 * delta;
  }

  forwardSpeed = THREE.MathUtils.clamp(forwardSpeed, -10, MAX_SPEED);
  const steerAuthority = THREE.MathUtils.clamp(Math.abs(forwardSpeed) / 14, 0, 1);
  const turnRate = 0.28 + steerAuthority * (handbrake ? 1.28 : 0.88);
  heading += steer * turnRate * (forwardSpeed >= 0 ? 1 : -1) * delta;

  const newForward = new THREE.Vector3(0, 0, -1).applyAxisAngle(Y_AXIS, heading);
  const newRight = new THREE.Vector3(1, 0, 0).applyAxisAngle(Y_AXIS, heading);
  const lateralGrip = handbrake ? 1.35 : 8.4;
  lateralSpeed *= Math.exp(-lateralGrip * delta);
  const longitudinalDrag = input.gas || input.brake ? 0.12 : 0.46;
  forwardSpeed *= Math.exp(-longitudinalDrag * delta);

  const metrics = trackDistance(carPosition);
  const offRoad = metrics.distance > TRACK_HALF_WIDTH - 0.25;
  if (offRoad) {
    forwardSpeed *= Math.exp(-1.7 * delta);
    lateralSpeed *= Math.exp(-2.6 * delta);
  }

  velocity.copy(newForward).multiplyScalar(forwardSpeed)
    .addScaledVector(newRight, lateralSpeed);

  const currentSpeed = velocity.length();
  if (currentSpeed > MAX_SPEED) velocity.setLength(MAX_SPEED);
  carPosition.addScaledVector(velocity, delta);

  const speed = velocity.length();
  const angle = Math.atan2(lateralSpeed, Math.max(Math.abs(forwardSpeed), 0.1)) * (180 / Math.PI);
  const absoluteAngle = Math.abs(angle);
  const drifting = !offRoad && speed > 7 && absoluteAngle > 11 && !input.brake;

  if (drifting) {
    state.driftSeconds += delta;
    state.combo = Math.min(5, state.combo + delta * 0.72);
    const angleQuality = THREE.MathUtils.clamp(absoluteAngle, 12, 48);
    const gained = (speed * 0.62 + angleQuality * 1.45) * state.combo * delta;
    state.score += gained;
    if (state.score > state.best) {
      state.best = Math.floor(state.score);
      localStorage.setItem('neon-drift-best', String(state.best));
    }

    smokeTimer -= delta;
    if (smokeTimer <= 0) {
      spawnSmoke(-0.78);
      spawnSmoke(0.78);
      smokeTimer = 0.045;
    }
  } else {
    state.driftSeconds = Math.max(0, state.driftSeconds - delta * 1.6);
    state.combo = Math.max(1, state.combo - delta * 1.35);
    smokeTimer = 0;
  }

  car.position.copy(carPosition);
  car.rotation.y = heading;
  const wheelSteer = steer * 0.42;
  for (const wheel of carRig.wheelPivots) {
    wheel.pivot.rotation.y = wheel.front ? wheelSteer : 0;
  }
  for (const wheel of carRig.wheelSpinners) {
    wheel.rotation.x += forwardSpeed * delta * 2.1;
  }

  updateSmoke(delta);
  updateHUD(speed, angle, drifting, offRoad);
}

function updateHUD(speed, angle, drifting, offRoad) {
  const kmh = Math.round(speed * 3.6);
  const absAngle = Math.min(60, Math.abs(angle));
  speedEl.textContent = String(kmh).padStart(3, '0');
  speedBar.style.width = Math.min(100, (speed / MAX_SPEED) * 100) + '%';
  gearEl.textContent = String(Math.max(1, Math.min(5, Math.floor(kmh / 32) + 1)));
  angleEl.textContent = String(Math.round(angle));
  angleBar.style.width = (absAngle / 60) * 100 + '%';
  angleBar.style.background = offRoad ? '#ff6f74' : drifting ? '#ffab68' : '#73f0d7';
  driftStateEl.textContent = offRoad ? 'OFF TRACK' : drifting ? 'DRIFTING' : speed > 4 ? 'GRIP' : 'IDLE';
  driftStateEl.style.color = offRoad ? '#ff6f74' : drifting ? '#ffab68' : '#73f0d7';
  multiplierEl.textContent = 'x' + state.combo.toFixed(1);
  comboHintEl.textContent = drifting ? 'Keep the angle!' : 'Build your line';
  scoreEl.textContent = String(Math.floor(state.score)).padStart(6, '0');
  bestEl.textContent = String(state.best).padStart(6, '0');
}

function updateCamera(delta) {
  const cameraOffset = new THREE.Vector3(0, 5.2, 10.8).applyAxisAngle(Y_AXIS, heading);
  const desiredPosition = new THREE.Vector3().copy(carPosition).add(cameraOffset);
  const lookTarget = new THREE.Vector3().copy(carPosition)
    .add(new THREE.Vector3(0, 1.2, 0))
    .add(new THREE.Vector3(0, 0, -1).applyAxisAngle(Y_AXIS, heading).multiplyScalar(5.5));

  const smooth = 1 - Math.exp(-5.5 * delta);
  camera.position.lerp(desiredPosition, smooth);
  camera.lookAt(lookTarget);
  camera.fov = THREE.MathUtils.lerp(camera.fov, 62 + (velocity.length() / MAX_SPEED) * 7, smooth);
  camera.updateProjectionMatrix();
}

function gameLoop() {
  const delta = Math.min(clock.getDelta(), 0.04);
  if (state.started && !state.paused) {
    updatePhysics(delta);
    updateCamera(delta);
  } else {
    updateSmoke(delta);
  }

  if (state.toastTimer > 0) {
    state.toastTimer -= delta;
    if (state.toastTimer <= 0) toast.classList.remove('show');
  }

  renderer.render(scene, camera);
}

function onResize() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setSize(width, height);
}
window.addEventListener('resize', onResize);

car.position.copy(carPosition);
car.rotation.y = heading;
camera.position.set(TRACK_RX - 2, 7, 12);
camera.lookAt(carPosition);

renderer.setAnimationLoop(gameLoop);
