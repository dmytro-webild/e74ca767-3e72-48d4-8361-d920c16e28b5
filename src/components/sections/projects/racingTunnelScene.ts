import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { localModelSrc } from "@/components/kit/localModelSrc";
import { createRenderer, releaseRenderer } from "@/components/kit/webgl";
import { frameBudget } from "@/components/kit/frameBudget";
import { CINEMATIC_PROJECTS, F1_MODEL_SRC } from "./projectsData";

const ELECTRIC_BLUE = 0x1e9bff;
const CYAN_GLOW = 0x5ee3ff;
const DEEP_NIGHT = 0x03060d;
const TRACK_START = -110;
const TRACK_END = 420;
const TRACK_LENGTH = TRACK_END - TRACK_START;
const HIGHWAY_START = 46;
const ROAD_WIDTH = 16;

type WheelRig = {
  pivot: THREE.Group;
  axis: "x" | "z";
  radius: number;
};

type GateVisual = {
  z: number;
  side: "left" | "right";
  group: THREE.Group;
  ringMat: THREE.MeshBasicMaterial;
  beamMat: THREE.MeshBasicMaterial;
  light: THREE.PointLight;
  panelMat: THREE.MeshPhysicalMaterial;
};

export type SceneFrameState = {
  speed: number;
  throttle: number;
  carZ: number;
  phase: 1 | 2 | 3 | 4 | 5;
  gateGlow: number[];
};

export type RacingTunnelController = {
  update: (progress: number, scrollVelocity: number, dt: number, elapsed: number) => SceneFrameState;
  dispose: () => void;
};

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smoothstep = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function makeCarbonTexture() {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#111419";
    ctx.fillRect(0, 0, size, size);
    const step = 8;
    for (let y = 0; y < size; y += step) {
      for (let x = 0; x < size; x += step) {
        const even = ((x + y) / step) % 2 === 0;
        const grad = ctx.createLinearGradient(x, y, x + step, y + step);
        if (even) {
          grad.addColorStop(0, "#1c2129");
          grad.addColorStop(0.5, "#0d1015");
          grad.addColorStop(1, "#181d25");
        } else {
          grad.addColorStop(0, "#141820");
          grad.addColorStop(0.5, "#232a35");
          grad.addColorStop(1, "#0f1318");
        }
        ctx.fillStyle = grad;
        ctx.fillRect(x, y, step, step);
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 8);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeAsphaltTextures() {
  const w = 512;
  const h = 512;
  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = w;
  colorCanvas.height = h;
  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = w;
  roughCanvas.height = h;

  const cCtx = colorCanvas.getContext("2d");
  const rCtx = roughCanvas.getContext("2d");

  if (cCtx && rCtx) {
    cCtx.fillStyle = "#080b12";
    cCtx.fillRect(0, 0, w, h);
    rCtx.fillStyle = "#5a5a5a";
    rCtx.fillRect(0, 0, w, h);

    let seed = 42;
    const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

    // Fine aggregate speckle
    for (let i = 0; i < 9000; i++) {
      const x = rand() * w;
      const y = rand() * h;
      const b = 10 + Math.floor(rand() * 20);
      cCtx.fillStyle = `rgb(${b},${b + 3},${b + 8})`;
      cCtx.fillRect(x, y, 2, 2);
      const rb = 35 + Math.floor(rand() * 140);
      rCtx.fillStyle = `rgb(${rb},${rb},${rb})`;
      rCtx.fillRect(x, y, 2, 2);
    }

    // Wet glossy tire-track streaks running down Z
    for (const cx of [w * 0.34, w * 0.66]) {
      const g = rCtx.createLinearGradient(cx - 56, 0, cx + 56, 0);
      g.addColorStop(0, "rgba(20,20,20,0)");
      g.addColorStop(0.5, "rgba(18,18,18,0.85)");
      g.addColorStop(1, "rgba(20,20,20,0)");
      rCtx.fillStyle = g;
      rCtx.fillRect(cx - 56, 0, 112, h);
    }

    // Crisp reflective dashed center line
    cCtx.fillStyle = "rgba(140, 210, 255, 0.25)";
    for (let y = 0; y < h; y += 64) {
      cCtx.fillRect(w * 0.5 - 3, y, 6, 28);
    }

    // Side wet edge glow reflections
    for (const sx of [20, w - 26]) {
      cCtx.fillStyle = "rgba(30, 155, 255, 0.85)";
      cCtx.fillRect(sx, 0, 6, h);
      rCtx.fillStyle = "#181818";
      rCtx.fillRect(sx - 20, 0, 46, h);
    }
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(1, 24);
  map.colorSpace = THREE.SRGBColorSpace;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(1, 24);

  return { map, roughnessMap };
}

function makeGlowSpriteTexture() {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.28, "rgba(94,227,255,0.75)");
    g.addColorStop(0.6, "rgba(30,155,255,0.22)");
    g.addColorStop(1, "rgba(30,155,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** High-precision procedural Formula silhouette used ONLY if the GLB network load fails */
function buildFallbackFormulaCar(carbonTex: THREE.Texture): { root: THREE.Group; wheels: WheelRig[] } {
  const root = new THREE.Group();
  const bodyMat = new THREE.MeshPhysicalMaterial({
    color: 0x0f1218,
    map: carbonTex,
    metalness: 0.45,
    roughness: 0.34,
    clearcoat: 0.9,
    clearcoatRoughness: 0.14,
  });
  const silverMat = new THREE.MeshStandardMaterial({
    color: 0xbac6d4,
    metalness: 0.92,
    roughness: 0.22,
  });
  const tireMat = new THREE.MeshStandardMaterial({
    color: 0x0a0c10,
    metalness: 0.05,
    roughness: 0.85,
  });
  const blueGlowMat = new THREE.MeshBasicMaterial({ color: CYAN_GLOW });

  // Central monocoque extruded nose-to-rear facing +Z
  const monocoque = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.44, 3.8), bodyMat);
  monocoque.position.set(0, 0.48, -0.1);
  root.add(monocoque);

  const nose = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.2, 1.35), bodyMat);
  nose.position.set(0, 0.34, 1.95);
  nose.rotation.x = 0.11;
  root.add(nose);

  // Sidepods
  for (const side of [-1, 1]) {
    const pod = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.36, 1.95), bodyMat);
    pod.position.set(side * 0.56, 0.38, -0.35);
    root.add(pod);
    const accent = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.04, 1.96), blueGlowMat);
    accent.position.set(side * 0.81, 0.44, -0.35);
    root.add(accent);
  }

  // Front wing + electric blue lip
  const frontWing = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.05, 0.48), bodyMat);
  frontWing.position.set(0, 0.18, 2.38);
  root.add(frontWing);
  const frontLip = new THREE.Mesh(new THREE.BoxGeometry(2.08, 0.025, 0.05), blueGlowMat);
  frontLip.position.set(0, 0.2, 2.61);
  root.add(frontLip);
  for (const side of [-1, 1]) {
    const endplate = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.28, 0.54), silverMat);
    endplate.position.set(side * 1.03, 0.28, 2.36);
    root.add(endplate);
  }

  // Rear wing + endplates
  const rearWing = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.06, 0.42), bodyMat);
  rearWing.position.set(0, 0.96, -2.18);
  root.add(rearWing);
  const rearEdge = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.03, 0.04), blueGlowMat);
  rearEdge.position.set(0, 0.98, -2.38);
  root.add(rearEdge);
  for (const side of [-1, 1]) {
    const rPlate = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.62, 0.56), silverMat);
    rPlate.position.set(side * 0.58, 0.72, -2.16);
    root.add(rPlate);
  }

  // Cockpit halo
  const halo = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.032, 10, 24, Math.PI), silverMat);
  halo.rotation.x = Math.PI / 2;
  halo.position.set(0, 0.76, 0.25);
  root.add(halo);

  // Airbox / engine cover fin
  const fin = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.42, 1.35), bodyMat);
  fin.position.set(0, 0.88, -1.0);
  root.add(fin);

  // 4 spinning wheels
  const wheelSpecs = [
    { x: -0.92, z: 1.56, r: 0.35, w: 0.32 },
    { x: 0.92, z: 1.56, r: 0.35, w: 0.32 },
    { x: -0.96, z: -1.62, r: 0.38, w: 0.44 },
    { x: 0.96, z: -1.62, r: 0.38, w: 0.44 },
  ];
  const wheels: WheelRig[] = [];
  for (const spec of wheelSpecs) {
    const pivot = new THREE.Group();
    pivot.position.set(spec.x, spec.r, spec.z);
    const tire = new THREE.Mesh(new THREE.CylinderGeometry(spec.r, spec.r, spec.w, 28), tireMat);
    tire.rotation.z = Math.PI / 2;
    pivot.add(tire);
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(spec.r * 0.62, spec.r * 0.62, spec.w + 0.02, 16), silverMat);
    rim.rotation.z = Math.PI / 2;
    pivot.add(rim);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(spec.r * 0.65, 0.015, 8, 24), blueGlowMat);
    ring.rotation.y = Math.PI / 2;
    ring.position.x = spec.x > 0 ? spec.w * 0.52 : -spec.w * 0.52;
    pivot.add(ring);
    root.add(pivot);
    wheels.push({ pivot, axis: "x", radius: spec.r });
  }

  return { root, wheels };
}

function attachCarAccents(carRoot: THREE.Group, targetLength: number) {
  const accentGroup = new THREE.Group();
  const cyanMat = new THREE.MeshBasicMaterial({ color: CYAN_GLOW, toneMapped: false });
  const blueMat = new THREE.MeshBasicMaterial({ color: ELECTRIC_BLUE, transparent: true, opacity: 0.85, toneMapped: false });

  // Underbody neon strips
  for (const side of [-1, 1]) {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.025, targetLength * 0.58), cyanMat);
    strip.position.set(side * 0.78, 0.09, -0.1);
    accentGroup.add(strip);
  }

  // Front wing electric-blue razor LED
  const frontBlade = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.022, 0.045), cyanMat);
  frontBlade.position.set(0, 0.17, targetLength * 0.46);
  accentGroup.add(frontBlade);

  // Rear rain light bar + twin diffuser glow bars
  const rainBar = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.09, 0.04), cyanMat);
  rainBar.position.set(0, 0.42, -targetLength * 0.48);
  accentGroup.add(rainBar);

  for (const side of [-1, 1]) {
    const tailEdge = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.48, 0.04), blueMat);
    tailEdge.position.set(side * 0.56, 0.68, -targetLength * 0.46);
    accentGroup.add(tailEdge);
  }

  // Ground underglow wash plane
  const underglowCanvas = document.createElement("canvas");
  underglowCanvas.width = 128;
  underglowCanvas.height = 256;
  const uCtx = underglowCanvas.getContext("2d");
  if (uCtx) {
    const g = uCtx.createRadialGradient(64, 128, 6, 64, 128, 120);
    g.addColorStop(0, "rgba(40,180,255,0.68)");
    g.addColorStop(0.55, "rgba(20,120,255,0.2)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    uCtx.fillStyle = g;
    uCtx.fillRect(0, 0, 128, 256);
  }
  const underglowTex = new THREE.CanvasTexture(underglowCanvas);
  const underglow = new THREE.Mesh(
    new THREE.PlaneGeometry(3.2, targetLength * 1.4),
    new THREE.MeshBasicMaterial({
      map: underglowTex,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  underglow.rotation.x = -Math.PI / 2;
  underglow.position.set(0, 0.02, 0);
  accentGroup.add(underglow);

  // Volumetric headlight cones shooting forward along +Z
  const coneGeo = new THREE.ConeGeometry(0.95, 11.5, 20, 1, true);
  coneGeo.rotateX(-Math.PI / 2);
  coneGeo.translate(0, 0, 5.75);
  const coneMat = new THREE.MeshBasicMaterial({
    color: 0x8be6ff,
    transparent: true,
    opacity: 0.14,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  for (const side of [-1, 1]) {
    const cone = new THREE.Mesh(coneGeo, coneMat);
    cone.position.set(side * 0.42, 0.28, targetLength * 0.36);
    accentGroup.add(cone);
  }

  carRoot.add(accentGroup);
  return underglowTex;
}

function normalizeAndStyleF1(
  gltfScene: THREE.Group,
  carbonTex: THREE.Texture,
  targetLength: number,
): { wrapped: THREE.Group; wheels: WheelRig[] } {
  const wrapped = new THREE.Group();
  wrapped.add(gltfScene);

  gltfScene.updateMatrixWorld(true);
  let box = new THREE.Box3().setFromObject(gltfScene);
  let size = box.getSize(new THREE.Vector3());

  // Align car length along Z axis
  if (size.x > size.z) {
    gltfScene.rotation.y = Math.PI / 2;
    gltfScene.updateMatrixWorld(true);
    box = new THREE.Box3().setFromObject(gltfScene);
    size = box.getSize(new THREE.Vector3());
  }

  const maxLen = Math.max(size.x, size.z, 0.001);
  const scaleFactor = targetLength / maxLen;
  gltfScene.scale.setScalar(scaleFactor);
  gltfScene.updateMatrixWorld(true);
  box = new THREE.Box3().setFromObject(gltfScene);
  const ctr = box.getCenter(new THREE.Vector3());
  gltfScene.position.set(-ctr.x, -box.min.y, -ctr.z);
  gltfScene.updateMatrixWorld(true);

  // Detect which end is the nose (+Z vs -Z) by comparing average cross-section height
  // Nose end is significantly lower than rear wing end
  let frontY = 0;
  let frontCount = 0;
  let backY = 0;
  let backCount = 0;
  const tmpPos = new THREE.Vector3();
  gltfScene.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh || !mesh.geometry) return;
    mesh.geometry.computeBoundingBox();
    const gBox = mesh.geometry.boundingBox;
    if (!gBox) return;
    gBox.getCenter(tmpPos).applyMatrix4(mesh.matrixWorld);
    if (tmpPos.z > 0.6) {
      frontY += tmpPos.y;
      frontCount++;
    } else if (tmpPos.z < -0.6) {
      backY += tmpPos.y;
      backCount++;
    }
  });
  // If +Z is higher than -Z, rotate 180 so nose faces +Z
  if (frontCount > 0 && backCount > 0 && frontY / frontCount > backY / backCount + 0.04) {
    gltfScene.rotation.y += Math.PI;
    gltfScene.updateMatrixWorld(true);
    const reBox = new THREE.Box3().setFromObject(gltfScene);
    const reCtr = reBox.getCenter(new THREE.Vector3());
    gltfScene.position.x -= reCtr.x;
    gltfScene.position.y -= reBox.min.y;
    gltfScene.position.z -= reCtr.z;
    gltfScene.updateMatrixWorld(true);
  }

  // Style materials to matte-black carbon-fiber, metallic silver & electric-blue accents
  const carbonBodyMat = new THREE.MeshPhysicalMaterial({
    color: 0x101319,
    map: carbonTex,
    metalness: 0.48,
    roughness: 0.32,
    clearcoat: 0.92,
    clearcoatRoughness: 0.12,
    envMapIntensity: 1.8,
  });
  const silverAccentMat = new THREE.MeshStandardMaterial({
    color: 0xc8d3e0,
    metalness: 0.94,
    roughness: 0.2,
    envMapIntensity: 1.8,
  });
  const electricTrimMat = new THREE.MeshStandardMaterial({
    color: ELECTRIC_BLUE,
    emissive: ELECTRIC_BLUE,
    emissiveIntensity: 1.45,
    roughness: 0.2,
    metalness: 0.6,
  });

  const wheelCandidates: THREE.Mesh[] = [];
  gltfScene.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh) return;
    const mat = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
    const name = `${mesh.name} ${mesh.parent?.name ?? ""} ${mat?.name ?? ""}`.toLowerCase();

    if (/wheel|tyre|tire|rim|brake/.test(name)) {
      if (/wheel|tyre|tire|rim/.test(name) && !/caliper|brake/.test(name)) {
        wheelCandidates.push(mesh);
      }
      if (/rim|hub/.test(name)) {
        mesh.material = silverAccentMat;
      } else if (/tyre|tire/.test(name) && mat instanceof THREE.MeshStandardMaterial) {
        const tm = mat.clone();
        tm.color.setHex(0x0c0e12);
        tm.roughness = 0.88;
        tm.metalness = 0.08;
        mesh.material = tm;
      }
      return;
    }

    if (/wishbone|suspension|halo|exhaust|metal|steel|chrome|alloy|strut/.test(name)) {
      mesh.material = silverAccentMat;
    } else if (/glass|visor|windshield/.test(name)) {
      mesh.material = new THREE.MeshPhysicalMaterial({
        color: 0x050911,
        metalness: 0.15,
        roughness: 0.06,
        clearcoat: 1,
        envMapIntensity: 2.0,
      });
    } else if (/accent|stripe|decal|light|led|rear_light|emissive/.test(name)) {
      mesh.material = electricTrimMat;
    } else if (/wing|body|chassis|cowling|sidepod|nose|cockpit|floor|diffuser|paint|carbon|aero/.test(name)) {
      mesh.material = carbonBodyMat;
    } else if (mat instanceof THREE.MeshStandardMaterial) {
      // Preserve dark matte technical finish for any unnamed primary panels
      const cloned = mat.clone();
      cloned.color.multiplyScalar(0.32).lerp(new THREE.Color(0x0d1118), 0.55);
      cloned.roughness = Math.min(cloned.roughness, 0.36);
      cloned.metalness = Math.max(cloned.metalness, 0.42);
      cloned.envMapIntensity = 1.6;
      mesh.material = cloned;
    }
  });

  // Rig wheel pivots around their exact local world center
  const wheels: WheelRig[] = [];
  const wBox = new THREE.Box3();
  const wCenter = new THREE.Vector3();
  const wSize = new THREE.Vector3();
  const wrappedInv = new THREE.Matrix4();
  wrapped.updateMatrixWorld(true);
  wrappedInv.copy(wrapped.matrixWorld).invert();

  const seenWheels = new Set<THREE.Object3D>();
  for (const wMesh of wheelCandidates) {
    if (seenWheels.has(wMesh) || wMesh.geometry.attributes.position === undefined) continue;
    wBox.setFromObject(wMesh);
    wBox.getSize(wSize);
    const radius = Math.max(wSize.y, wSize.z) * 0.5;
    if (radius < 0.15 || radius > 0.65) continue;
    wBox.getCenter(wCenter).applyMatrix4(wrappedInv);
    const pivot = new THREE.Group();
    pivot.position.copy(wCenter);
    wrapped.add(pivot);
    pivot.updateMatrixWorld(true);
    pivot.attach(wMesh);
    wheels.push({ pivot, axis: "x", radius });
    seenWheels.add(wMesh);
  }

  return { wrapped, wheels };
}

export function mountRacingTunnelScene(
  container: HTMLElement,
  onCarLoadState?: (loaded: boolean) => void,
): RacingTunnelController | null {
  const renderer = createRenderer({
    antialias: true,
    powerPreference: "high-performance",
    alpha: false,
  });
  if (!renderer) return null;

  const isMobile = window.innerWidth < 768;
  const budget = frameBudget();
  const maxDpr = isMobile ? 1.25 : 1.5;

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, maxDpr));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.22;
  renderer.setClearColor(DEEP_NIGHT, 1);
  renderer.domElement.style.cssText = "width:100%;height:100%;display:block;";
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(DEEP_NIGHT);
  scene.fog = new THREE.FogExp2(DEEP_NIGHT, 0.0145);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;

  const camera = new THREE.PerspectiveCamera(44, 1, 0.15, 280);

  // Lighting rig — moody luxury motorsport studio meets electric-blue tunnel
  const ambient = new THREE.AmbientLight(0x162440, 0.9);
  scene.add(ambient);

  const keyLight = new THREE.DirectionalLight(0xd9ecff, 2.2);
  keyLight.position.set(12, 24, 18);
  scene.add(keyLight);

  const rimLeft = new THREE.DirectionalLight(ELECTRIC_BLUE, 2.6);
  rimLeft.position.set(-18, 6, -12);
  scene.add(rimLeft);

  const rimRight = new THREE.DirectionalLight(CYAN_GLOW, 2.0);
  rimRight.position.set(18, 5, 14);
  scene.add(rimRight);

  const carSpot = new THREE.PointLight(CYAN_GLOW, 40, 26, 1.5);
  scene.add(carSpot);

  const carUnder = new THREE.PointLight(ELECTRIC_BLUE, 26, 10, 1.8);
  scene.add(carUnder);

  // Track asphalt surface
  const carbonTex = makeCarbonTexture();
  const asphalt = makeAsphaltTextures();
  const glowTex = makeGlowSpriteTexture();

  const roadGeo = new THREE.PlaneGeometry(ROAD_WIDTH, TRACK_LENGTH);
  const roadMat = new THREE.MeshPhysicalMaterial({
    color: 0x0c111b,
    map: asphalt.map,
    roughnessMap: asphalt.roughnessMap,
    roughness: 0.42,
    metalness: 0.35,
    clearcoat: 0.55,
    clearcoatRoughness: 0.24,
    envMapIntensity: 1.5,
  });
  const road = new THREE.Mesh(roadGeo, roadMat);
  road.rotation.x = -Math.PI / 2;
  road.position.set(0, 0, (TRACK_START + TRACK_END) * 0.5);
  scene.add(road);

  // Glossy side apron decks
  const deckGeo = new THREE.PlaneGeometry(90, TRACK_LENGTH);
  const deckMat = new THREE.MeshStandardMaterial({
    color: 0x050810,
    roughness: 0.72,
    metalness: 0.32,
  });
  const deck = new THREE.Mesh(deckGeo, deckMat);
  deck.rotation.x = -Math.PI / 2;
  deck.position.set(0, -0.06, (TRACK_START + TRACK_END) * 0.5);
  scene.add(deck);

  // Continuous electric-blue road edge rails
  const railGeo = new THREE.BoxGeometry(0.12, 0.14, TRACK_LENGTH);
  const railMat = new THREE.MeshBasicMaterial({ color: ELECTRIC_BLUE, toneMapped: false });
  const railInnerMat = new THREE.MeshBasicMaterial({ color: CYAN_GLOW, toneMapped: false });
  for (const side of [-1, 1]) {
    const rail = new THREE.Mesh(railGeo, railMat);
    rail.position.set(side * (ROAD_WIDTH * 0.5 - 0.18), 0.1, (TRACK_START + TRACK_END) * 0.5);
    scene.add(rail);
    const guard = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.05, TRACK_LENGTH), railInnerMat);
    guard.position.set(side * (ROAD_WIDTH * 0.5 - 0.55), 0.03, (TRACK_START + TRACK_END) * 0.5);
    scene.add(guard);
  }

  // SCENE 1–2: Enclosed futuristic racing tunnel with illuminated overhead arches
  const archFrameGeo = new THREE.TorusGeometry(8.2, 0.28, 8, 28, Math.PI);
  const archGlowGeo = new THREE.TorusGeometry(7.85, 0.085, 6, 28, Math.PI);
  const archFrameMat = new THREE.MeshStandardMaterial({
    color: 0x0d131f,
    metalness: 0.78,
    roughness: 0.32,
  });
  const archGlowMat = new THREE.MeshBasicMaterial({ color: 0x45b8ff, toneMapped: false });
  const stripGeo = new THREE.BoxGeometry(5.6, 0.1, 0.38);
  const stripMat = new THREE.MeshBasicMaterial({ color: 0xdff6ff, toneMapped: false });

  const archStep = isMobile ? 11 : 8;
  for (let z = -98; z <= HIGHWAY_START; z += archStep) {
    const arch = new THREE.Mesh(archFrameGeo, archFrameMat);
    arch.position.set(0, 0, z);
    scene.add(arch);

    const glow = new THREE.Mesh(archGlowGeo, archGlowMat);
    glow.position.set(0, 0, z);
    scene.add(glow);

    const overhead = new THREE.Mesh(stripGeo, stripMat);
    overhead.position.set(0, 7.65, z);
    scene.add(overhead);
  }

  // Tunnel dark outer shell
  const shellGeo = new THREE.CylinderGeometry(8.65, 8.65, HIGHWAY_START - (-105), 24, 1, true, 0, Math.PI);
  shellGeo.rotateZ(Math.PI / 2);
  shellGeo.rotateY(Math.PI / 2);
  const shellMat = new THREE.MeshStandardMaterial({
    color: 0x050912,
    roughness: 0.65,
    metalness: 0.4,
    side: THREE.BackSide,
  });
  const tunnelShell = new THREE.Mesh(shellGeo, shellMat);
  tunnelShell.position.set(0, 0, (HIGHWAY_START - 105) * 0.5);
  scene.add(tunnelShell);

  // SCENE 3–5: Expansive futuristic elevated highway gantries & horizon pylons
  const pylonGeo = new THREE.BoxGeometry(0.45, 16, 0.75);
  const pylonMat = new THREE.MeshStandardMaterial({ color: 0x0c1322, metalness: 0.7, roughness: 0.32 });
  const pylonLightGeo = new THREE.BoxGeometry(0.09, 13.5, 0.14);
  const beamGeo = new THREE.BoxGeometry(20, 0.14, 0.32);

  for (let z = HIGHWAY_START + 14; z <= TRACK_END; z += isMobile ? 30 : 22) {
    for (const side of [-1, 1]) {
      const pylon = new THREE.Mesh(pylonGeo, pylonMat);
      pylon.position.set(side * 10.2, 8, z);
      scene.add(pylon);

      const lightBar = new THREE.Mesh(pylonLightGeo, archGlowMat);
      lightBar.position.set(side * 9.9, 7.2, z);
      scene.add(lightBar);
    }
    if (z % 44 === 0) {
      const cross = new THREE.Mesh(beamGeo, pylonMat);
      cross.position.set(0, 15.6, z);
      scene.add(cross);
      const crossGlow = new THREE.Mesh(new THREE.BoxGeometry(14, 0.08, 0.16), railInnerMat);
      crossGlow.position.set(0, 15.45, z);
      scene.add(crossGlow);
    }
  }

  // Distant ambient cyber skyline columns flanking the highway horizon
  const towerGeo = new THREE.BoxGeometry(1, 1, 1);
  const towerMat = new THREE.MeshStandardMaterial({
    color: 0x060b16,
    emissive: 0x092447,
    emissiveIntensity: 0.45,
    roughness: 0.6,
  });
  const towerCount = isMobile ? 22 : 40;
  let tSeed = 19;
  const tRand = () => ((tSeed = (tSeed * 16807) % 2147483647) - 1) / 2147483646;
  for (let i = 0; i < towerCount; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const h = 14 + tRand() * 44;
    const w = 4 + tRand() * 9;
    const d = 5 + tRand() * 10;
    const tower = new THREE.Mesh(towerGeo, towerMat);
    tower.scale.set(w, h, d);
    tower.position.set(side * (24 + tRand() * 34), h * 0.5 - 1, HIGHWAY_START + 20 + tRand() * 340);
    scene.add(tower);
  }

  // 4 World-space Project Reveal Light Gates synchronized to the 4 projects
  const gates: GateVisual[] = [];
  const gatePostGeo = new THREE.BoxGeometry(0.18, 8.6, 0.18);
  const gatePanelGeo = new THREE.PlaneGeometry(7.2, 4.4);
  for (const project of CINEMATIC_PROJECTS) {
    const worldZ = Math.abs(project.gateZ);
    const dir = project.side === "left" ? 1 : -1;
    const group = new THREE.Group();
    group.position.set(0, 0, worldZ);

    const ringMat = new THREE.MeshBasicMaterial({
      color: ELECTRIC_BLUE,
      transparent: true,
      opacity: 0.25,
      toneMapped: false,
    });
    const beamMat = new THREE.MeshBasicMaterial({
      color: CYAN_GLOW,
      transparent: true,
      opacity: 0.08,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    // Overhead scan arch framing the project gate
    const arch = new THREE.Mesh(new THREE.TorusGeometry(9.2, 0.1, 8, 32, Math.PI), ringMat);
    group.add(arch);

    // Side glowing architectural pane mirroring the DOM glass panel
    const panelMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b2548,
      emissive: ELECTRIC_BLUE,
      emissiveIntensity: 0.18,
      roughness: 0.12,
      metalness: 0.25,
      transparent: true,
      opacity: 0.18,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const panel = new THREE.Mesh(gatePanelGeo, panelMat);
    panel.position.set(dir * 9.8, 3.6, 0);
    panel.rotation.y = dir * -0.32;
    group.add(panel);

    const post = new THREE.Mesh(gatePostGeo, beamMat);
    post.position.set(dir * 6.4, 4.3, 0);
    group.add(post);

    const light = new THREE.PointLight(CYAN_GLOW, 0, 28, 1.5);
    light.position.set(dir * 7.2, 4.0, 0);
    group.add(light);

    scene.add(group);
    gates.push({ z: worldZ, side: project.side, group, ringMat, beamMat, light, panelMat });
  }

  // Hero Car container (starts with fallback or real GLB right on load)
  const carGroup = new THREE.Group();
  carGroup.position.set(0, 0, -58);
  scene.add(carGroup);

  const TARGET_CAR_LENGTH = 5.1;
  let activeWheels: WheelRig[] = [];
  let activeModelRoot: THREE.Object3D | null = null;
  let disposed = false;

  const underglowTex = attachCarAccents(carGroup, TARGET_CAR_LENGTH);

  // Put lightweight procedural silhouette in place until GLB arrives (avoids blank gap)
  const fallback = buildFallbackFormulaCar(carbonTex);
  carGroup.add(fallback.root);
  activeModelRoot = fallback.root;
  activeWheels = fallback.wheels;

  const gltfLoader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  gltfLoader.load(
    localModelSrc(F1_MODEL_SRC),
    (gltf) => {
      if (disposed) return;
      if (activeModelRoot) {
        carGroup.remove(activeModelRoot);
      }
      const styled = normalizeAndStyleF1(gltf.scene, carbonTex, TARGET_CAR_LENGTH);
      carGroup.add(styled.wrapped);
      activeModelRoot = styled.wrapped;
      activeWheels = styled.wheels;
      onCarLoadState?.(true);
    },
    undefined,
    () => {
      // Keep sleek procedural carbon-fiber Formula chassis if offline or blocked
      onCarLoadState?.(false);
    },
  );

  // Twin dynamic electric-blue light trail ribbons streaming from rear wing/diffuser
  const TRAIL_POINTS = 40;
  const makeTrailRibbon = () => {
    const positions = new Float32Array(TRAIL_POINTS * 2 * 3);
    const alphas = new Float32Array(TRAIL_POINTS * 2);
    const indices: number[] = [];
    for (let i = 0; i < TRAIL_POINTS - 1; i++) {
      const a = i * 2;
      indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("aAlpha", new THREE.BufferAttribute(alphas, 1));
    geo.setIndex(indices);
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color(CYAN_GLOW) },
        uOpacity: { value: 0.8 },
      },
      vertexShader: `
        attribute float aAlpha;
        varying float vAlpha;
        void main() {
          vAlpha = aAlpha;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform float uOpacity;
        varying float vAlpha;
        void main() {
          gl_FragColor = vec4(uColor * (1.25 * vAlpha), vAlpha * uOpacity);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.frustumCulled = false;
    scene.add(mesh);
    return { mesh, geo, mat, positions, alphas };
  };
  const trailL = makeTrailRibbon();
  const trailR = makeTrailRibbon();

  // Flying sparks & glowing atmospheric speed particles
  const PARTICLE_COUNT = isMobile ? 280 : 620;
  const pPos = new Float32Array(PARTICLE_COUNT * 3);
  const pSpeed = new Float32Array(PARTICLE_COUNT);
  const pSide = new Float32Array(PARTICLE_COUNT);
  let pSeed = 77;
  const pRand = () => ((pSeed = (pSeed * 16807) % 2147483647) - 1) / 2147483646;
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    pPos[i * 3] = (pRand() - 0.5) * 18;
    pPos[i * 3 + 1] = 0.08 + pRand() * 6.5;
    pPos[i * 3 + 2] = -80 + pRand() * 440;
    pSpeed[i] = 0.6 + pRand() * 1.4;
    pSide[i] = pRand();
  }
  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
  const particleMat = new THREE.PointsMaterial({
    color: CYAN_GLOW,
    map: glowTex,
    size: isMobile ? 0.34 : 0.28,
    transparent: true,
    opacity: 0.78,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  // Rear diffuser sparks burst following the car
  const SPARK_COUNT = isMobile ? 55 : 120;
  const sPos = new Float32Array(SPARK_COUNT * 3);
  const sVel = new Float32Array(SPARK_COUNT * 3);
  const sLife = new Float32Array(SPARK_COUNT);
  for (let i = 0; i < SPARK_COUNT; i++) {
    sLife[i] = pRand();
    sPos[i * 3] = (pRand() - 0.5) * 1.4;
    sPos[i * 3 + 1] = 0.05 + pRand() * 0.6;
    sPos[i * 3 + 2] = -2.4 - pRand() * 8;
    sVel[i * 3] = (pRand() - 0.5) * 2.2;
    sVel[i * 3 + 1] = 0.4 + pRand() * 2.0;
    sVel[i * 3 + 2] = -6 - pRand() * 14;
  }
  const sparkGeo = new THREE.BufferGeometry();
  sparkGeo.setAttribute("position", new THREE.BufferAttribute(sPos, 3));
  const sparkMat = new THREE.PointsMaterial({
    color: 0xffd7a8,
    map: glowTex,
    size: 0.22,
    transparent: true,
    opacity: 0.82,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const sparks = new THREE.Points(sparkGeo, sparkMat);
  carGroup.add(sparks);

  const resize = () => {
    const w = container.clientWidth || 1;
    const h = container.clientHeight || 1;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, maxDpr) * budget.scale());
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(container);

  const lookTarget = new THREE.Vector3();
  const camPos = new THREE.Vector3();
  let lastCarZ = -58;
  let wheelAngle = 0;
  let lastDrawn = -1;
  const gateGlow = CINEMATIC_PROJECTS.map(() => 0);

  const updateTrailRibbon = (
    ribbon: ReturnType<typeof makeTrailRibbon>,
    side: -1 | 1,
    carZ: number,
    trailLen: number,
    width: number,
    elapsed: number,
    flare: number,
  ) => {
    for (let i = 0; i < TRAIL_POINTS; i++) {
      const t = i / (TRAIL_POINTS - 1);
      const z = carZ - TARGET_CAR_LENGTH * 0.45 - t * trailLen;
      const spreadX = side * (0.58 + t * flare * 2.6 + Math.sin(elapsed * 8 + t * 5) * 0.03 * t);
      const y = 0.28 + t * 0.08 + Math.sin(elapsed * 6 + t * 3) * 0.02;
      const halfW = width * (1 - t * 0.72) * (1 + flare * 0.8);
      const idx = i * 6;
      ribbon.positions[idx] = spreadX - halfW;
      ribbon.positions[idx + 1] = y;
      ribbon.positions[idx + 2] = z;
      ribbon.positions[idx + 3] = spreadX + halfW;
      ribbon.positions[idx + 4] = y;
      ribbon.positions[idx + 5] = z;
      ribbon.alphas[i * 2] = Math.pow(1 - t, 1.45);
      ribbon.alphas[i * 2 + 1] = Math.pow(1 - t, 1.45);
    }
    ribbon.geo.attributes.position.needsUpdate = true;
    ribbon.geo.attributes.aAlpha.needsUpdate = true;
  };

  const update = (progress: number, scrollVelocity: number, dt: number, elapsed: number): SceneFrameState => {
    const p = clamp01(progress);

    const nowMs = performance.now();
    if (lastDrawn > 0 && budget.measure(nowMs - lastDrawn)) {
      resize();
    }
    lastDrawn = nowMs;

    // 1. Piecewise continuous car position down +Z across all 5 scenes
    let carZ = -58;
    let phase: 1 | 2 | 3 | 4 | 5 = 1;
    let throttle = 0.25;

    if (p < 0.18) {
      // Scene 1: Approach far away down the dead center of the tunnel
      const t = p / 0.18;
      carZ = lerp(-58, -26, smoothstep(0, 1, t));
      phase = 1;
      throttle = lerp(0.18, 0.45, t);
    } else if (p < 0.38) {
      // Scene 2: Full throttle straight toward camera until dominating viewport
      const t = (p - 0.18) / 0.2;
      carZ = lerp(-26, 2.2, Math.pow(t, 1.32));
      phase = 2;
      throttle = lerp(0.45, 1.0, t);
    } else if (p < 0.50) {
      // Scene 3: Flyby surge onto the open futuristic highway
      const t = (p - 0.38) / 0.12;
      carZ = lerp(2.2, 82, smoothstep(0, 1, t));
      phase = 3;
      throttle = 0.96;
    } else if (p < 0.89) {
      // Scene 4: Cruise down the highway with brief visual slow-downs at each project window
      const t = (p - 0.50) / 0.39;
      // Subtle focus-window dampening curve
      const wave = Math.sin(t * Math.PI * 8) * 0.011;
      carZ = lerp(82, 276, clamp01(t - wave));
      phase = 4;
      throttle = 0.72 + Math.abs(Math.cos(t * Math.PI * 8)) * 0.16;
    } else {
      // Scene 5: Full throttle exit leaving twin glowing blue light trails
      const t = (p - 0.89) / 0.11;
      carZ = lerp(276, 368, Math.pow(t, 1.25));
      phase = 5;
      throttle = 1.0;
    }

    const dz = carZ - lastCarZ;
    lastCarZ = carZ;
    const motionSpeed = Math.abs(dz) / Math.max(dt, 0.008) + Math.abs(scrollVelocity) * 40;
    const speedNorm = clamp01(motionSpeed / 120);

    // Subtle chassis vibration & pitch dive/squat
    const bob = Math.sin(elapsed * 11) * 0.012 * throttle;
    carGroup.position.set(0, bob, carZ);
    carGroup.rotation.x = -throttle * 0.012;

    // Spin wheels proportionally to forward distance (+ base idle creep)
    wheelAngle += dz * 1.45 + dt * (1.8 + throttle * 16);
    for (const w of activeWheels) {
      w.pivot.rotation[w.axis] = wheelAngle;
    }

    // Dynamic lights hugging the car
    carSpot.position.set(0, 4.6, carZ + 2.8);
    carSpot.intensity = 34 + throttle * 46;
    carUnder.position.set(0, 0.5, carZ);
    carUnder.intensity = 22 + throttle * 26;

    // 2. Smooth Scroll-Controlled Camera Choreography
    let targetFov = 46;
    let camRoll = 0;
    let shake = 0;

    if (p < 0.18) {
      const t = smoothstep(0, 1, p / 0.18);
      camPos.set(0, lerp(1.52, 1.24, t), lerp(10.5, 8.8, t));
      lookTarget.set(0, lerp(0.9, 0.72, t), carZ);
      targetFov = lerp(42, 50, t);
      shake = 0.008 * t;
    } else if (p < 0.38) {
      const t = (p - 0.18) / 0.2;
      camPos.set(Math.sin(t * Math.PI) * 0.28, lerp(1.24, 1.04, t), lerp(8.8, 6.2, t));
      lookTarget.set(0, lerp(0.72, 0.58, t), Math.min(carZ, 4.5));
      targetFov = lerp(50, 78, Math.pow(t, 1.15));
      shake = 0.025 + t * 0.055;
    } else if (p < 0.50) {
      // Smooth continuous arc over front wing -> cockpit -> third-person chase camera behind rear wing
      const t = smoothstep(0, 1, (p - 0.38) / 0.12);
      const frontZ = carZ + 6.0;
      const rearZ = carZ - 8.4;
      const arcLift = Math.sin(t * Math.PI) * 2.55;
      camPos.set(
        Math.sin(t * Math.PI) * 1.35,
        lerp(1.06, 2.38, t) + arcLift,
        lerp(frontZ, rearZ, t),
      );
      const lookZ = lerp(carZ + 1.0, carZ + 22, smoothstep(0.18, 0.92, t));
      lookTarget.set(0, lerp(0.85, 1.05, t), lookZ);
      targetFov = lerp(78, 52, t);
      camRoll = Math.sin(t * Math.PI) * 0.085;
      shake = lerp(0.06, 0.015, t);
    } else if (p < 0.89) {
      // Chase camera with smooth lateral drift toward whichever project gate is in focus
      let steerX = 0;
      let liftY = 0;
      for (const proj of CINEMATIC_PROJECTS) {
        const [a, b, c, d] = proj.window;
        if (p >= a && p <= d) {
          const wIn = smoothstep(a, b, p);
          const wOut = 1 - smoothstep(c, d, p);
          const weight = wIn * wOut;
          // Shift camera slightly toward the opposite side so the massive glass panel frames beautifully
          const dir = proj.side === "left" ? -1 : 1;
          steerX += dir * 1.65 * weight;
          liftY += 0.35 * weight;
        }
      }
      camPos.set(steerX, 2.36 + liftY, carZ - 8.6);
      lookTarget.set(-steerX * 0.32, 1.15, carZ + 22);
      targetFov = 52 + speedNorm * 5;
      camRoll = -steerX * 0.018;
      shake = 0.012 + speedNorm * 0.018;
    } else {
      // Scene 5: Camera holds back as car rockets off into the horizon leaving twin blue light trails
      const t = smoothstep(0, 1, (p - 0.89) / 0.11);
      camPos.set(0, lerp(2.36, 3.1, t), lerp(276 - 8.6, 294, t));
      lookTarget.set(0, lerp(1.15, 0.9, t), lerp(276 + 22, 375, t));
      targetFov = lerp(52, 68, t);
      shake = lerp(0.018, 0.005, t);
    }

    // Apply subtle speed-scaled camera vibration
    const vibX = Math.sin(elapsed * 43) * shake;
    const vibY = Math.cos(elapsed * 37) * shake * 0.7;
    camera.position.set(camPos.x + vibX, camPos.y + vibY, camPos.z);
    camera.lookAt(lookTarget);
    camera.rotation.z += camRoll;

    if (Math.abs(camera.fov - targetFov) > 0.05) {
      camera.fov = lerp(camera.fov, targetFov, 1 - Math.exp(-dt * 10));
      camera.updateProjectionMatrix();
    }

    // Lighten fog subtly once outside the enclosed tunnel onto the open cyber-highway
    const highwayMix = smoothstep(0.42, 0.56, p);
    const fogObj = scene.fog as THREE.FogExp2;
    fogObj.density = lerp(0.0155, 0.0095, highwayMix);

    // 3. Update twin glowing rear electric-blue trails
    const trailLen = phase === 5 ? lerp(18, 56, smoothstep(0.89, 1, p)) : 12 + throttle * 16;
    const trailFlare = phase === 5 ? smoothstep(0.89, 1, p) : 0;
    const trailWidth = phase === 5 ? 0.24 : 0.12 + throttle * 0.06;
    updateTrailRibbon(trailL, -1, carZ, trailLen, trailWidth, elapsed, trailFlare);
    updateTrailRibbon(trailR, 1, carZ, trailLen, trailWidth, elapsed, trailFlare);
    trailL.mat.uniforms.uOpacity.value = 0.55 + throttle * 0.45;
    trailR.mat.uniforms.uOpacity.value = 0.55 + throttle * 0.45;

    // 4. Update glowing highway project gates reactive to passing car distance
    for (let i = 0; i < gates.length; i++) {
      const gate = gates[i];
      const dist = Math.abs(carZ - gate.z);
      const prox = clamp01(1 - dist / 46);
      gateGlow[i] = prox;
      gate.ringMat.opacity = 0.18 + prox * 0.82;
      gate.beamMat.opacity = 0.05 + prox * 0.34;
      gate.panelMat.emissiveIntensity = 0.1 + prox * 1.15;
      gate.panelMat.opacity = 0.08 + prox * 0.28;
      gate.light.intensity = prox * 62;
    }

    // 5. Update speed particles streaking along track
    const pArr = particleGeo.attributes.position.array as Float32Array;
    const pFlow = (10 + throttle * 48) * dt;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const zIdx = i * 3 + 2;
      pArr[zIdx] -= pFlow * pSpeed[i];
      if (pArr[zIdx] < carZ - 65) {
        pArr[zIdx] = carZ + 95 + pSide[i] * 35;
      } else if (pArr[zIdx] > carZ + 135) {
        pArr[zIdx] = carZ - 55;
      }
    }
    particleGeo.attributes.position.needsUpdate = true;
    particleMat.opacity = 0.35 + throttle * 0.5;

    // 6. Update sparks flying off rear diffuser
    const sArr = sparkGeo.attributes.position.array as Float32Array;
    for (let i = 0; i < SPARK_COUNT; i++) {
      sLife[i] -= dt * (1.2 + throttle * 1.8);
      if (sLife[i] <= 0) {
        sLife[i] = 0.4 + pSide[i % PARTICLE_COUNT] * 0.6;
        sArr[i * 3] = (Math.random() - 0.5) * 1.1;
        sArr[i * 3 + 1] = 0.08 + Math.random() * 0.22;
        sArr[i * 3 + 2] = -2.2;
      } else {
        sArr[i * 3] += sVel[i * 3] * dt;
        sArr[i * 3 + 1] = Math.max(0.03, sArr[i * 3 + 1] + (sVel[i * 3 + 1] - 4.2 * (1 - sLife[i])) * dt);
        sArr[i * 3 + 2] += sVel[i * 3 + 2] * dt * (0.6 + throttle);
      }
    }
    sparkGeo.attributes.position.needsUpdate = true;
    sparkMat.opacity = 0.2 + Math.pow(throttle, 1.5) * 0.78;

    renderer.render(scene, camera);

    return {
      speed: Math.round(68 + throttle * 254 + speedNorm * 18),
      throttle,
      carZ,
      phase,
      gateGlow,
    };
  };

  const dispose = () => {
    disposed = true;
    ro.disconnect();
    scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
        obj.geometry.dispose();
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const m of mats) {
          m.dispose();
        }
      }
    });
    carbonTex.dispose();
    asphalt.map.dispose();
    asphalt.roughnessMap.dispose();
    glowTex.dispose();
    underglowTex.dispose();
    envTex.dispose();
    pmrem.dispose();
    releaseRenderer(renderer);
    renderer.domElement.remove();
  };

  return { update, dispose };
}
