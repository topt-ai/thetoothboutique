import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

// Escena de la sección de impresión 3D: un retenedor transparente que se imprime capa por
// capa sobre la plataforma. Se carga con import() solo cuando la sección se acerca a la
// pantalla, así three.js no pesa en la carga inicial de la página.

export type PrintPhase = 'printing' | 'done';
type Options = { reducedMotion: boolean; onProgress: (phase: PrintPhase, pct: number) => void };

const ACCENT = new THREE.Color('#22D3EE');
const PRINT_TIME = 6.5;
const HOLD_TIME = 2.6;
const FADE_TIME = 0.9;
const CYCLE = PRINT_TIME + HOLD_TIME + FADE_TIME;

// Medio arco, del incisivo central al segundo molar: ancho, profundidad y alto de cada pieza.
const HALF_ARCH = [
  { w: 0.34, d: 0.2, h: 0.62 },
  { w: 0.27, d: 0.19, h: 0.56 },
  { w: 0.3, d: 0.27, h: 0.64 },
  { w: 0.29, d: 0.32, h: 0.52 },
  { w: 0.29, d: 0.33, h: 0.5 },
  { w: 0.42, d: 0.42, h: 0.46 },
  { w: 0.4, d: 0.4, h: 0.44 },
];
const GAP = 0.025;
const BASE_Y = 0.1;

// Forma de arco dental: más cerrado al frente, más abierto atrás.
function archPoint(theta: number) {
  return new THREE.Vector3(1.38 * Math.sin(theta), 0, 1.7 * Math.cos(theta) - 0.55);
}

function buildArch() {
  const samples = 600;
  const pts: THREE.Vector3[] = [];
  const lengths = [0];
  for (let i = 0; i <= samples; i++) {
    pts.push(archPoint(-1.75 + (3.5 * i) / samples));
    if (i > 0) lengths.push(lengths[i - 1] + pts[i].distanceTo(pts[i - 1]));
  }
  const mid = lengths[samples] / 2;
  const at = (s: number) => {
    let i = lengths.findIndex((l) => l >= s);
    if (i <= 0) i = 1;
    const t = (s - lengths[i - 1]) / (lengths[i] - lengths[i - 1] || 1);
    const p = pts[i - 1].clone().lerp(pts[i], t);
    const tangent = pts[i].clone().sub(pts[i - 1]).normalize();
    return { p, tangent };
  };

  const pieces: THREE.BufferGeometry[] = [];
  const centers: THREE.Vector3[] = [];
  for (const side of [-1, 1]) {
    let s = mid + (side * GAP) / 2;
    for (const tooth of HALF_ARCH) {
      const center = s + side * (tooth.w / 2);
      const { p, tangent } = at(center);
      const g = new RoundedBoxGeometry(tooth.w, tooth.h, tooth.d, 3, Math.min(tooth.w, tooth.d) * 0.42);
      g.rotateY(Math.atan2(-tangent.z, tangent.x));
      g.translate(p.x, BASE_Y + tooth.h / 2, p.z);
      pieces.push(g);
      centers.push(new THREE.Vector3(p.x, BASE_Y + tooth.h, p.z));
      s = center + side * (tooth.w / 2 + GAP);
    }
  }

  // Franja que une las piezas a la altura de la encía: así se lee como una sola férula.
  const spanStart = Math.max(0, mid - 2.2);
  const spanEnd = Math.min(lengths[samples], mid + 2.2);
  const curvePts = [];
  for (let i = 0; i <= 40; i++) curvePts.push(at(spanStart + ((spanEnd - spanStart) * i) / 40).p);
  const band = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(curvePts), 160, 0.13, 10, false);
  band.scale(1, 0.75, 1);
  band.translate(0, BASE_Y + 0.12, 0);
  band.deleteAttribute('uv');
  for (const g of pieces) g.deleteAttribute('uv');

  // RoundedBoxGeometry no tiene índice y TubeGeometry sí: se igualan antes de unirlas.
  const parts = [...pieces, band].map((g) => (g.index ? g.toNonIndexed() : g));
  const merged = mergeGeometries(parts);
  new Set([...pieces, band, ...parts]).forEach((g) => g.dispose());
  merged.computeBoundingBox();
  return { geometry: merged, centers, top: merged.boundingBox!.max.y };
}

function glowTexture() {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(34,211,238,0.55)');
  g.addColorStop(0.45, 'rgba(34,211,238,0.16)');
  g.addColorStop(1, 'rgba(34,211,238,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  // Retícula fina: la "capa" que proyecta la impresora.
  ctx.globalCompositeOperation = 'source-atop';
  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= size; i += 16) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, size);
    ctx.moveTo(0, i);
    ctx.lineTo(size, i);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

export function mountPrintingScene(canvas: HTMLCanvasElement, container: HTMLElement, { reducedMotion, onProgress }: Options) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.localClippingEnabled = true;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const envMap = pmrem.fromScene(room, 0.04).texture;
  scene.environment = envMap;
  scene.environmentIntensity = 0.55;

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  camera.position.set(0, 3.9, 6.9);
  camera.lookAt(0, 0.35, 0);

  const key = new THREE.DirectionalLight(0xffffff, 1.4);
  key.position.set(2.5, 5, 3);
  scene.add(key);
  const printLight = new THREE.PointLight(ACCENT, 6, 4, 1.6);
  scene.add(printLight);

  const rig = new THREE.Group();
  scene.add(rig);

  // Plataforma de impresión.
  const plateGeo = new RoundedBoxGeometry(3.9, 0.12, 3.0, 4, 0.06);
  const plateMat = new THREE.MeshStandardMaterial({ color: 0x0a3a46, metalness: 0.7, roughness: 0.35 });
  const plate = new THREE.Mesh(plateGeo, plateMat);
  plate.position.y = BASE_Y - 0.06;
  rig.add(plate);
  const grid = new THREE.GridHelper(3.7, 19, ACCENT, ACCENT);
  const gridMat = grid.material as THREE.LineBasicMaterial;
  gridMat.transparent = true;
  gridMat.opacity = 0.14;
  grid.position.y = BASE_Y + 0.002;
  grid.scale.z = 2.8 / 3.7;
  rig.add(grid);

  const { geometry, centers, top } = buildArch();
  const printTop = top + 0.03;

  // Plano de corte: solo se ve lo que ya se imprimió (todo lo que está por debajo de h).
  const cutBelow = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0);
  const cutAbove = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);

  const shellMat = new THREE.MeshPhysicalMaterial({
    color: 0xd8fbff,
    roughness: 0.12,
    metalness: 0,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
    transparent: true,
    opacity: 0.62,
    emissive: ACCENT,
    emissiveIntensity: 0.06,
    side: THREE.DoubleSide,
    depthWrite: false,
    clippingPlanes: [cutBelow],
  });
  const shell = new THREE.Mesh(geometry, shellMat);
  rig.add(shell);

  const edges = new THREE.EdgesGeometry(geometry, 28);
  const edgeMat = new THREE.LineBasicMaterial({ color: ACCENT, transparent: true, opacity: 0.32, clippingPlanes: [cutBelow] });
  const edgeLines = new THREE.LineSegments(edges, edgeMat);
  rig.add(edgeLines);

  // Franja brillante en la capa que se está imprimiendo.
  const bandMat = new THREE.MeshBasicMaterial({
    color: ACCENT,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 1,
    toneMapped: false,
    clippingPlanes: [cutBelow, cutAbove],
  });
  const band = new THREE.Mesh(geometry, bandMat);
  rig.add(band);

  // Hoja de luz de la capa actual.
  const sheetTex = glowTexture();
  const sheetMat = new THREE.MeshBasicMaterial({
    map: sheetTex,
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false,
  });
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(3.9, 3.0), sheetMat);
  sheet.rotation.x = -Math.PI / 2;
  rig.add(sheet);

  // Partículas que suben desde la capa recién curada.
  const COUNT = 140;
  const pPos = new Float32Array(COUNT * 3);
  const pCol = new Float32Array(COUNT * 3);
  const pLife = new Float32Array(COUNT);
  const pSpeed = new Float32Array(COUNT);
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  pGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3));
  const pMat = new THREE.PointsMaterial({
    size: 0.045,
    vertexColors: true,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  });
  const particles = new THREE.Points(pGeo, pMat);
  rig.add(particles);
  const spawn = (i: number, y: number) => {
    const c = centers[(Math.random() * centers.length) | 0];
    pPos[i * 3] = c.x + (Math.random() - 0.5) * 0.4;
    pPos[i * 3 + 1] = y;
    pPos[i * 3 + 2] = c.z + (Math.random() - 0.5) * 0.4;
    pLife[i] = Math.random();
    pSpeed[i] = 0.25 + Math.random() * 0.45;
  };
  for (let i = 0; i < COUNT; i++) spawn(i, BASE_Y);

  const setHeight = (h: number) => {
    cutBelow.constant = h;
    cutAbove.constant = -(h - 0.04);
    sheet.position.y = h + 0.001;
    printLight.position.set(0, h + 0.25, 0.3);
  };

  // Paralaje suave con el cursor.
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const onPointer = (e: PointerEvent) => {
    const r = container.getBoundingClientRect();
    pointer.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    pointer.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
  };
  container.addEventListener('pointermove', onPointer);

  const resize = () => {
    const { width, height } = container.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    // En pantallas angostas alejamos la cámara para que el arco no se corte.
    camera.position.z = width / height < 1.1 ? 8.6 : 6.9;
    camera.updateProjectionMatrix();
    if (reducedMotion) renderer.render(scene, camera);
  };
  const ro = new ResizeObserver(resize);
  ro.observe(container);
  resize();

  let lastPct = -1;
  let lastPhase: PrintPhase | null = null;
  const report = (phase: PrintPhase, pct: number) => {
    if (phase === lastPhase && pct === lastPct) return;
    lastPhase = phase;
    lastPct = pct;
    onProgress(phase, pct);
  };

  if (reducedMotion) {
    // Sin animación: el retenedor ya impreso, quieto.
    setHeight(printTop + 1);
    band.visible = false;
    sheet.visible = false;
    particles.visible = false;
    printLight.intensity = 0;
    rig.rotation.y = -0.35;
    renderer.render(scene, camera);
    report('done', 100);
  }

  const clock = new THREE.Clock(false);
  let elapsed = 0;
  let raf = 0;
  let running = false;

  const frame = () => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(clock.getDelta(), 0.05);
    elapsed += dt;
    const t = elapsed % CYCLE;

    pointer.x += (pointer.tx - pointer.x) * 0.05;
    pointer.y += (pointer.ty - pointer.y) * 0.05;
    rig.rotation.y = Math.sin(elapsed * 0.32) * 0.55 + pointer.x * 0.3;
    rig.rotation.x = pointer.y * 0.06;
    rig.position.y = Math.sin(elapsed * 0.9) * 0.03;

    let h: number;
    let shellOpacity = 0.62;
    if (t < PRINT_TIME) {
      const p = easeInOut(t / PRINT_TIME);
      h = BASE_Y + (printTop - BASE_Y) * p;
      band.visible = true;
      sheet.visible = true;
      sheetMat.opacity = 0.9;
      shellMat.emissiveIntensity = 0.06;
      report('printing', Math.round(p * 100));
    } else if (t < PRINT_TIME + HOLD_TIME) {
      const k = (t - PRINT_TIME) / HOLD_TIME;
      h = printTop + 1;
      band.visible = false;
      sheetMat.opacity = Math.max(0, 0.9 - k * 3);
      sheet.visible = sheetMat.opacity > 0;
      sheet.position.y = printTop;
      // Un pulso de luz cuando termina.
      shellMat.emissiveIntensity = 0.06 + Math.max(0, 0.35 * (1 - k * 2.2));
      report('done', 100);
    } else {
      const k = (t - PRINT_TIME - HOLD_TIME) / FADE_TIME;
      h = printTop + 1;
      shellOpacity = 0.62 * (1 - k);
      sheet.visible = false;
      band.visible = false;
    }
    if (t < PRINT_TIME) {
      setHeight(h);
      printLight.intensity = 6;
    } else {
      cutBelow.constant = h;
      printLight.intensity = Math.max(0, printLight.intensity - dt * 8);
    }
    shellMat.opacity = shellOpacity;
    edgeMat.opacity = 0.32 * (shellOpacity / 0.62);

    const printing = t < PRINT_TIME;
    for (let i = 0; i < COUNT; i++) {
      pLife[i] += dt * pSpeed[i];
      if (pLife[i] >= 1) {
        if (printing) {
          spawn(i, cutBelow.constant);
          pLife[i] = 0;
        } else {
          pLife[i] = 1;
          pPos[i * 3 + 1] = -10;
        }
      }
      pPos[i * 3 + 1] += dt * pSpeed[i] * 0.55;
      const a = printing || pLife[i] < 1 ? Math.sin(Math.PI * Math.min(pLife[i], 1)) : 0;
      pCol[i * 3] = ACCENT.r * a;
      pCol[i * 3 + 1] = ACCENT.g * a;
      pCol[i * 3 + 2] = ACCENT.b * a;
    }
    pGeo.attributes.position.needsUpdate = true;
    pGeo.attributes.color.needsUpdate = true;

    renderer.render(scene, camera);
  };

  const start = () => {
    if (running || reducedMotion) return;
    running = true;
    clock.start();
    clock.getDelta();
    raf = requestAnimationFrame(frame);
  };
  const stop = () => {
    if (!running) return;
    running = false;
    cancelAnimationFrame(raf);
    clock.stop();
  };

  return {
    start,
    stop,
    dispose() {
      stop();
      ro.disconnect();
      container.removeEventListener('pointermove', onPointer);
      geometry.dispose();
      edges.dispose();
      plateGeo.dispose();
      sheet.geometry.dispose();
      pGeo.dispose();
      grid.geometry.dispose();
      [shellMat, edgeMat, bandMat, sheetMat, pMat, plateMat, gridMat].forEach((m) => m.dispose());
      sheetTex.dispose();
      envMap.dispose();
      room.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
