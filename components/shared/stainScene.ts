import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

// Escena de la limpieza con remoción de manchas: los dientes frontales superiores con
// sarro y manchas de café, té y tabaco, y una boquilla que pasa de lado a lado dejando
// el esmalte limpio. Se carga con import() para que three.js no pese en la carga inicial.

export type CleanPhase = 'cleaning' | 'done';
type Options = { reducedMotion: boolean; onProgress: (phase: CleanPhase, pct: number) => void };

const ACCENT = new THREE.Color('#22D3EE');
const CLEAN_TIME = 7.5;
const HOLD_TIME = 2.8;
const RESET_TIME = 1.4;
const CYCLE = CLEAN_TIME + HOLD_TIME + RESET_TIME;

// Medio arco frontal, del incisivo central al primer premolar: ancho, alto y altura del borde.
const HALF_ROW = [
  { w: 0.86, h: 1.12, lift: 0 },
  { w: 0.66, h: 0.98, lift: 0.07 },
  { w: 0.74, h: 1.08, lift: 0.01, pointed: true },
  { w: 0.64, h: 0.92, lift: 0.06 },
];
const GAP = 0.035;
const ARCH_K = 0.11;
const DEPTH = 0.34;

const TEX_W = 1024;
const TEX_H = 320;

const surfaceZ = (x: number) => -ARCH_K * x * x;

function toothShape(w: number, h: number, pointed = false) {
  const s = new THREE.Shape();
  const r = w * 0.2;
  const hw = w / 2;
  s.moveTo(-hw + r, 0);
  if (pointed) {
    // Canino: borde con punta suave al centro.
    s.quadraticCurveTo(-hw * 0.3, -0.02, 0, -0.07);
    s.quadraticCurveTo(hw * 0.3, -0.02, hw - r, 0);
  } else {
    s.lineTo(hw - r, 0);
  }
  s.quadraticCurveTo(hw, 0, hw, r);
  s.bezierCurveTo(hw * 1.04, h * 0.45, hw * 0.84, h * 0.82, hw * 0.64, h);
  s.quadraticCurveTo(0, h * 1.1, -hw * 0.64, h);
  s.bezierCurveTo(-hw * 0.84, h * 0.82, -hw * 1.04, h * 0.45, -hw, r);
  s.quadraticCurveTo(-hw, 0, -hw + r, 0);
  return s;
}

// Encía de cada pieza: cubre la parte alta del diente, con el festón (más alto al centro,
// papila hacia abajo entre dientes).
function gumShape(w: number, h: number) {
  const s = new THREE.Shape();
  const hw = w / 2 + GAP * 1.2;
  const margin = h * 0.74;
  const papilla = h * 0.56;
  s.moveTo(-hw, papilla);
  s.quadraticCurveTo(-hw * 0.55, margin + 0.02, 0, margin + 0.05);
  s.quadraticCurveTo(hw * 0.55, margin + 0.02, hw, papilla);
  // Borde superior redondeado: desde la cámara se ve como encía, no como bloque.
  s.lineTo(hw, h + 0.12);
  s.quadraticCurveTo(hw, h + 0.3, 0, h + 0.32);
  s.quadraticCurveTo(-hw, h + 0.3, -hw, h + 0.12);
  s.closePath();
  return s;
}

// Convexidad de la cara vestibular: el centro de cada pieza sobresale un poco.
function bulge(g: THREE.BufferGeometry, w: number, amount: number) {
  const pos = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i) / (w / 2);
    const z = pos.getZ(i);
    if (z > DEPTH * 0.4) pos.setZ(i, z + amount * Math.max(0, 1 - x * x));
  }
  g.computeVertexNormals();
}

function buildRow() {
  const teeth: THREE.BufferGeometry[] = [];
  const gums: THREE.BufferGeometry[] = [];
  const spans: { x0: number; x1: number; h: number; lift: number }[] = [];

  for (const side of [-1, 1]) {
    let x = (side * GAP) / 2;
    for (const t of HALF_ROW) {
      const cx = x + side * (t.w / 2);
      const angle = Math.atan(-2 * ARCH_K * cx);

      const tooth = new THREE.ExtrudeGeometry(toothShape(t.w, t.h, t.pointed), {
        depth: DEPTH,
        bevelEnabled: true,
        bevelThickness: 0.09,
        bevelSize: 0.07,
        bevelSegments: 6,
        curveSegments: 18,
      });
      tooth.translate(0, 0, -DEPTH / 2);
      bulge(tooth, t.w, 0.06);
      tooth.rotateY(-angle);
      tooth.translate(cx, t.lift, surfaceZ(cx));
      teeth.push(tooth);

      const gum = new THREE.ExtrudeGeometry(gumShape(t.w, t.h), {
        depth: DEPTH + 0.12,
        bevelEnabled: true,
        bevelThickness: 0.12,
        bevelSize: 0.08,
        bevelSegments: 8,
        curveSegments: 14,
      });
      gum.translate(0, 0, -(DEPTH + 0.12) / 2 + 0.05);
      bulge(gum, t.w + GAP * 2.4, 0.08);
      gum.rotateY(-angle);
      gum.translate(cx, t.lift, surfaceZ(cx));
      gums.push(gum);

      spans.push({ x0: cx - t.w / 2, x1: cx + t.w / 2, h: t.h, lift: t.lift });
      x = cx + side * (t.w / 2 + GAP);
    }
  }

  const toothGeo = mergeGeometries(teeth)!;
  const gumGeo = mergeGeometries(gums)!;
  [...teeth, ...gums].forEach((g) => g.dispose());

  // UV en espacio de mundo, vista de frente: una sola textura para toda la fila.
  toothGeo.computeBoundingBox();
  const box = toothGeo.boundingBox!;
  const bounds = { minX: box.min.x, maxX: box.max.x, minY: box.min.y, maxY: box.max.y };
  const pos = toothGeo.attributes.position as THREE.BufferAttribute;
  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    uv[i * 2] = (pos.getX(i) - bounds.minX) / (bounds.maxX - bounds.minX);
    uv[i * 2 + 1] = (pos.getY(i) - bounds.minY) / (bounds.maxY - bounds.minY);
  }
  toothGeo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));

  return { toothGeo, gumGeo, bounds, spans };
}

// Generador pseudoaleatorio con semilla: las manchas salen siempre iguales.
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function mountStainScene(canvas: HTMLCanvasElement, container: HTMLElement, { reducedMotion, onProgress }: Options) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const envMap = pmrem.fromScene(room, 0.04).texture;
  scene.environment = envMap;
  scene.environmentIntensity = 0.7;

  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 60);
  const lookAt = new THREE.Vector3(0, 0.55, 0);

  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(1.5, 3, 5);
  scene.add(key);
  const rim = new THREE.DirectionalLight(ACCENT, 0.6);
  rim.position.set(-4, 2, -3);
  scene.add(rim);
  // Brillo que recorre el esmalte cuando termina la limpieza.
  const shine = new THREE.PointLight(0xffffff, 0, 3, 1.4);
  scene.add(shine);
  const tipLight = new THREE.PointLight(ACCENT, 0, 1.6, 1.6);
  scene.add(tipLight);

  const rig = new THREE.Group();
  scene.add(rig);

  const { toothGeo, gumGeo, bounds, spans } = buildRow();
  const toU = (x: number) => (x - bounds.minX) / (bounds.maxX - bounds.minX);
  const toV = (y: number) => (y - bounds.minY) / (bounds.maxY - bounds.minY);
  const toPxX = (u: number) => u * TEX_W;
  const toPxY = (v: number) => (1 - v) * TEX_H;

  // Capa de manchas: se pinta una vez y la boquilla la va borrando.
  const stain = document.createElement('canvas');
  stain.width = TEX_W;
  stain.height = TEX_H;
  const sctx = stain.getContext('2d')!;

  const paintStains = () => {
    const rand = rng(29);
    sctx.globalCompositeOperation = 'source-over';
    sctx.clearRect(0, 0, TEX_W, TEX_H);
    // Tono opaco general: el diente se ve apagado antes de limpiar.
    sctx.fillStyle = 'rgba(176,146,92,0.22)';
    sctx.fillRect(0, 0, TEX_W, TEX_H);

    for (const sp of spans) {
      const x0 = toPxX(toU(sp.x0));
      const x1 = toPxX(toU(sp.x1));
      const w = x1 - x0;
      const yEdge = toPxY(toV(sp.lift));
      const yGum = toPxY(toV(sp.lift + sp.h * 0.74));
      const toothPx = yEdge - yGum;

      // Sarro y manchas oscuras junto a la encía.
      for (let i = 0; i < 26; i++) {
        const cx = x0 + w * (0.08 + rand() * 0.84);
        const cy = yGum + toothPx * (0.02 + rand() * 0.28);
        const r = 10 + rand() * 22;
        const g = sctx.createRadialGradient(cx, cy, 0, cx, cy, r);
        const dark = rand() > 0.55;
        g.addColorStop(0, dark ? 'rgba(92,62,30,0.62)' : 'rgba(196,164,78,0.7)');
        g.addColorStop(1, 'rgba(120,90,40,0)');
        sctx.fillStyle = g;
        sctx.beginPath();
        sctx.ellipse(cx, cy, r * 1.4, r, 0, 0, Math.PI * 2);
        sctx.fill();
      }

      // Manchas entre diente y diente, donde el cepillo no llega.
      for (const edge of [x0, x1]) {
        for (let i = 0; i < 9; i++) {
          const cy = yGum + toothPx * (0.05 + rand() * 0.75);
          const r = 7 + rand() * 12;
          const g = sctx.createRadialGradient(edge, cy, 0, edge, cy, r * 1.8);
          g.addColorStop(0, 'rgba(78,52,26,0.6)');
          g.addColorStop(1, 'rgba(78,52,26,0)');
          sctx.fillStyle = g;
          sctx.beginPath();
          sctx.ellipse(edge, cy, r, r * 1.8, 0, 0, Math.PI * 2);
          sctx.fill();
        }
      }

      // Pigmento disperso de café, té o tabaco en toda la cara.
      for (let i = 0; i < 70; i++) {
        const cx = x0 + w * rand();
        const cy = yGum + toothPx * rand();
        const r = 2 + rand() * 6;
        sctx.fillStyle = `rgba(${110 + rand() * 50},${80 + rand() * 40},${40 + rand() * 20},${0.18 + rand() * 0.3})`;
        sctx.beginPath();
        sctx.arc(cx, cy, r, 0, Math.PI * 2);
        sctx.fill();
      }
    }
  };
  paintStains();

  // Textura final: esmalte limpio de base y la capa de manchas encima.
  const map = document.createElement('canvas');
  map.width = TEX_W;
  map.height = TEX_H;
  const mctx = map.getContext('2d')!;
  const enamel = mctx.createLinearGradient(0, TEX_H, 0, 0);
  enamel.addColorStop(0, '#e6eef1');
  enamel.addColorStop(0.18, '#f7f6f1');
  enamel.addColorStop(0.7, '#f4efe4');
  enamel.addColorStop(1, '#efe6d6');
  const mapTex = new THREE.CanvasTexture(map);
  mapTex.colorSpace = THREE.SRGBColorSpace;
  mapTex.anisotropy = 4;
  let stainAlpha = 1;
  const composite = () => {
    mctx.globalAlpha = 1;
    mctx.fillStyle = enamel;
    mctx.fillRect(0, 0, TEX_W, TEX_H);
    mctx.globalAlpha = stainAlpha;
    mctx.drawImage(stain, 0, 0);
    mctx.globalAlpha = 1;
    mapTex.needsUpdate = true;
  };
  composite();

  const toothMat = new THREE.MeshPhysicalMaterial({
    map: mapTex,
    roughness: 0.3,
    metalness: 0,
    clearcoat: 0.6,
    clearcoatRoughness: 0.25,
    sheen: 0.3,
    sheenColor: new THREE.Color('#ffffff'),
  });
  const teeth = new THREE.Mesh(toothGeo, toothMat);
  rig.add(teeth);

  const gumMat = new THREE.MeshPhysicalMaterial({
    color: 0xd9848c,
    roughness: 0.55,
    clearcoat: 0.4,
    clearcoatRoughness: 0.4,
    sheen: 0.5,
    sheenColor: new THREE.Color('#ffc9cf'),
  });
  const gums = new THREE.Mesh(gumGeo, gumMat);
  rig.add(gums);

  // Boquilla de limpieza: cuerpo fino y punta brillante.
  const tool = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xe9eef0, metalness: 0.85, roughness: 0.22 });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.095, 2.6, 24), bodyMat);
  body.rotation.x = Math.PI / 2;
  body.position.z = 1.55;
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.07, 0.34, 20), bodyMat);
  neck.rotation.x = Math.PI / 2;
  neck.position.z = 0.17;
  const tipMat = new THREE.MeshBasicMaterial({ color: ACCENT, toneMapped: false });
  const tip = new THREE.Mesh(new THREE.SphereGeometry(0.032, 16, 12), tipMat);
  tool.add(body, neck, tip);
  rig.add(tool);

  // Rocío: sale de la punta, toca el esmalte y se abre.
  const COUNT = 220;
  const pPos = new Float32Array(COUNT * 3);
  const pCol = new Float32Array(COUNT * 3);
  const pLife = new Float32Array(COUNT);
  const pSpeed = new Float32Array(COUNT);
  const pDir = new Float32Array(COUNT * 3);
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  pGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3));
  const pMat = new THREE.PointsMaterial({
    size: 0.03,
    vertexColors: true,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  });
  const particles = new THREE.Points(pGeo, pMat);
  rig.add(particles);
  const tipWorld = new THREE.Vector3();
  const target = new THREE.Vector3();
  const spawn = (i: number) => {
    pLife[i] = Math.random() * 0.2;
    pSpeed[i] = 1.6 + Math.random() * 1.4;
    const a = Math.random() * Math.PI * 2;
    pDir[i * 3] = Math.cos(a);
    pDir[i * 3 + 1] = Math.sin(a);
    pDir[i * 3 + 2] = 0.4 + Math.random() * 0.6;
  };
  for (let i = 0; i < COUNT; i++) {
    spawn(i);
    pLife[i] = 1 + Math.random();
  }

  // Recorrido de la boquilla: avanza de izquierda a derecha en zigzag sobre cada pieza.
  const U0 = 0.03;
  const U1 = 0.97;
  const sweeps = 11;
  const pathAt = (p: number) => {
    const u = U0 + (U1 - U0) * p;
    const v = 0.12 + 0.56 * (0.5 + 0.5 * Math.sin(p * Math.PI * 2 * sweeps - Math.PI / 2));
    return { u, v };
  };
  const placeTool = (u: number, v: number) => {
    const x = bounds.minX + u * (bounds.maxX - bounds.minX);
    const y = bounds.minY + v * (bounds.maxY - bounds.minY);
    target.set(x, y, surfaceZ(x) + DEPTH / 2 + 0.14);
    tool.position.set(x + 0.08, y - 0.06, target.z + 0.16);
    tool.lookAt(rig.localToWorld(new THREE.Vector3(x + 1.2, y - 1.4, target.z + 4)));
    tip.getWorldPosition(tipWorld);
    rig.worldToLocal(tipWorld);
    tipLight.position.copy(tipWorld);
  };

  const erase = (u: number, v: number, radius: number, strength: number) => {
    const x = toPxX(u);
    const y = toPxY(v);
    const g = sctx.createRadialGradient(x, y, 0, x, y, radius);
    g.addColorStop(0, `rgba(0,0,0,${strength})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    sctx.globalCompositeOperation = 'destination-out';
    sctx.fillStyle = g;
    sctx.beginPath();
    sctx.arc(x, y, radius, 0, Math.PI * 2);
    sctx.fill();
    sctx.globalCompositeOperation = 'source-over';
  };
  // Lo que ya quedó atrás de la boquilla termina de aclararse poco a poco.
  const clearBehind = (u: number, strength: number) => {
    const x = toPxX(u) - 70;
    if (x <= 0) return;
    sctx.globalCompositeOperation = 'destination-out';
    sctx.fillStyle = `rgba(0,0,0,${strength})`;
    sctx.fillRect(0, 0, x, TEX_H);
    sctx.globalCompositeOperation = 'source-over';
  };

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
    const aspect = width / height;
    // Distancia para que la fila completa (más un margen) quepa a lo ancho.
    const rowWidth = bounds.maxX - bounds.minX + 0.8;
    const halfFov = THREE.MathUtils.degToRad(camera.fov / 2);
    const fitDist = rowWidth / 2 / (Math.tan(halfFov) * aspect);
    if (aspect < 0.8) {
      // Panel alto (fondo de un hero en celular): la fila va arriba, el texto ocupa la mitad de abajo.
      const d = Math.max(fitDist, 9);
      camera.position.set(0, 0.45, d);
      lookAt.set(0, 0.5 - d * 0.165, 0);
    } else {
      const d = Math.max(fitDist, 6.8);
      camera.position.set(0, 0.35, d);
      lookAt.set(0, 0.5, 0);
    }
    camera.lookAt(lookAt);
    camera.updateProjectionMatrix();
    if (reducedMotion) renderer.render(scene, camera);
  };
  const ro = new ResizeObserver(resize);
  ro.observe(container);
  resize();

  let lastPct = -1;
  let lastPhase: CleanPhase | null = null;
  const report = (phase: CleanPhase, pct: number) => {
    if (phase === lastPhase && pct === lastPct) return;
    lastPhase = phase;
    lastPct = pct;
    onProgress(phase, pct);
  };

  if (reducedMotion) {
    // Sin animación: mitad limpia y mitad con manchas, para que se entienda el cambio.
    sctx.globalCompositeOperation = 'destination-out';
    sctx.fillRect(0, 0, TEX_W / 2, TEX_H);
    sctx.globalCompositeOperation = 'source-over';
    composite();
    placeTool(0.5, 0.4);
    tipLight.intensity = 1.5;
    particles.visible = false;
    renderer.render(scene, camera);
    report('cleaning', 50);
  }

  const clock = new THREE.Clock(false);
  let elapsed = 0;
  let raf = 0;
  let running = false;
  let lastCycle = -1;
  let lastP = 0;

  const frame = () => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(clock.getDelta(), 0.05);
    elapsed += dt;
    const cycle = Math.floor(elapsed / CYCLE);
    const t = elapsed % CYCLE;
    if (cycle !== lastCycle) {
      lastCycle = cycle;
      lastP = 0;
      paintStains();
      stainAlpha = 1;
    }

    pointer.x += (pointer.tx - pointer.x) * 0.05;
    pointer.y += (pointer.ty - pointer.y) * 0.05;
    rig.rotation.y = Math.sin(elapsed * 0.28) * 0.12 + pointer.x * 0.18;
    rig.rotation.x = 0.04 + pointer.y * 0.05;
    rig.position.y = Math.sin(elapsed * 0.8) * 0.02;

    const cleaning = t < CLEAN_TIME;
    if (cleaning) {
      const p = t / CLEAN_TIME;
      // Varios pasos de borrado entre cuadros para que el trazo no quede punteado.
      const steps = Math.max(1, Math.ceil((p - lastP) * 600));
      for (let s = 1; s <= steps; s++) {
        const q = lastP + ((p - lastP) * s) / steps;
        const { u, v } = pathAt(q);
        erase(u, v, 46, 0.22);
      }
      lastP = p;
      const { u, v } = pathAt(p);
      clearBehind(u, 0.035);
      composite();
      placeTool(u, v);
      tool.visible = true;
      tipLight.intensity = 2.2;
      shine.intensity = 0;
      report('cleaning', Math.round(p * 100));
    } else if (t < CLEAN_TIME + HOLD_TIME) {
      const k = (t - CLEAN_TIME) / HOLD_TIME;
      if (stainAlpha > 0) {
        sctx.clearRect(0, 0, TEX_W, TEX_H);
        stainAlpha = 0;
        composite();
      }
      // La boquilla se retira y un brillo recorre el esmalte limpio.
      tool.position.z += dt * 2.5;
      tool.position.x += dt * 1.2;
      tool.visible = k < 0.4;
      tipLight.intensity = Math.max(0, tipLight.intensity - dt * 6);
      const sx = bounds.minX - 0.5 + (bounds.maxX - bounds.minX + 1) * Math.min(1, k * 1.4);
      shine.position.set(sx, 0.75, surfaceZ(sx) + 1.1);
      shine.intensity = 14 * Math.sin(Math.PI * Math.min(1, k * 1.4));
      report('done', 100);
    } else {
      const k = (t - CLEAN_TIME - HOLD_TIME) / RESET_TIME;
      // Las manchas regresan suavemente y el ciclo empieza otra vez.
      if (k < 0.05) paintStains();
      stainAlpha = Math.min(1, k);
      composite();
      tool.visible = false;
      shine.intensity = 0;
    }

    const emitting = cleaning;
    for (let i = 0; i < COUNT; i++) {
      pLife[i] += dt * pSpeed[i];
      if (pLife[i] >= 1 && emitting) spawn(i);
      const life = pLife[i];
      if (life >= 1) {
        pPos[i * 3 + 1] = -50;
        continue;
      }
      if (life < 0.35) {
        // Del extremo de la punta hacia el esmalte.
        const k = life / 0.35;
        pPos[i * 3] = tipWorld.x + (target.x - tipWorld.x) * k;
        pPos[i * 3 + 1] = tipWorld.y + (target.y - tipWorld.y) * k;
        pPos[i * 3 + 2] = tipWorld.z + (target.z - tipWorld.z) * k;
      } else {
        // Se abre sobre la superficie y rebota hacia afuera.
        const k = (life - 0.35) / 0.65;
        const spread = 0.05 + k * 0.32;
        pPos[i * 3] = target.x + pDir[i * 3] * spread;
        pPos[i * 3 + 1] = target.y + pDir[i * 3 + 1] * spread * 0.8 - k * k * 0.12;
        pPos[i * 3 + 2] = target.z + pDir[i * 3 + 2] * spread * 0.6;
      }
      const a = Math.sin(Math.PI * life) * 0.9;
      pCol[i * 3] = (0.75 + ACCENT.r * 0.25) * a;
      pCol[i * 3 + 1] = (0.75 + ACCENT.g * 0.25) * a;
      pCol[i * 3 + 2] = (0.75 + ACCENT.b * 0.25) * a;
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
      toothGeo.dispose();
      gumGeo.dispose();
      pGeo.dispose();
      tool.traverse((o) => {
        if (o instanceof THREE.Mesh) o.geometry.dispose();
      });
      [toothMat, gumMat, bodyMat, tipMat, pMat].forEach((m) => m.dispose());
      mapTex.dispose();
      envMap.dispose();
      room.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
