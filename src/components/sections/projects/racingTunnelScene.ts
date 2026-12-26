import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { createRenderer, releaseRenderer } from "@/components/kit/webgl";
import { frameBudget } from "@/components/kit/frameBudget";
import { CINEMATIC_PROJECTS } from "./projectsData";

const ELECTRIC_BLUE = 0x1e9bff;
const CYAN_GLOW = 0x5ee3ff;
const DEEP_NIGHT = 0x03060d;
const CORRIDOR_START = -110;
const CORRIDOR_END = 420;
const CORRIDOR_LENGTH = CORRIDOR_END - CORRIDOR_START;
const ATRIUM_START = 46;
const FLOOR_WIDTH = 16;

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
  flow: number;
  nodeZ: number;
  phase: 1 | 2 | 3 | 4 | 5;
  gateGlow: number[];
};

export type ArchitectureTunnelController = {
  update: (progress: number, scrollVelocity: number, dt: number, elapsed: number) => SceneFrameState;
  dispose: () => void;
};

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smoothstep = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function makeGridFloorTextures() {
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
    cCtx.fillStyle = "#060b14";
    cCtx.fillRect(0, 0, w, h);
    rCtx.fillStyle = "#525252";
    rCtx.fillRect(0, 0, w, h);

    // Subtle architectural grid lines
    cCtx.strokeStyle = "rgba(94, 227, 255, 0.14)";
    cCtx.lineWidth = 2;
    rCtx.strokeStyle = "#181818";
    rCtx.lineWidth = 4;
    for (let x = 0; x <= w; x += 64) {
      cCtx.beginPath();
      cCtx.moveTo(x, 0);
      cCtx.lineTo(x, h);
      cCtx.stroke();
      rCtx.beginPath();
      rCtx.moveTo(x, 0);
      rCtx.lineTo(x, h);
      rCtx.stroke();
    }
    for (let y = 0; y <= h; y += 64) {
      cCtx.beginPath();
      cCtx.moveTo(0, y);
      cCtx.lineTo(w, y);
      cCtx.stroke();
      rCtx.beginPath();
      rCtx.moveTo(0, y);
      rCtx.lineTo(w, y);
      rCtx.stroke();
    }

    // Center data spine line
    cCtx.fillStyle = "rgba(94, 227, 255, 0.35)";
    cCtx.fillRect(w * 0.5 - 2, 0, 4, h);

    // Edge glowing channels
    for (const sx of [20, w - 26]) {
      cCtx.fillStyle = "rgba(30, 155, 255, 0.85)";
      cCtx.fillRect(sx, 0, 6, h);
      rCtx.fillStyle = "#161616";
      rCtx.fillRect(sx - 20, 0, 46, h);
    }
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(1, 28);
  map.colorSpace = THREE.SRGBColorSpace;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(1, 28);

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

function buildSecurityCoreNode() {
  const root = new THREE.Group();

  const obsidianMat = new THREE.MeshPhysicalMaterial({
    color: 0x0b1220,
    metalness: 0.72,
    roughness: 0.24,
    clearcoat: 0.9,
    clearcoatRoughness: 0.12,
  });
  const silverMat = new THREE.MeshStandardMaterial({
    color: 0xc2d0df,
    metalness: 0.94,
    roughness: 0.18,
  });
  const glowMat = new THREE.MeshBasicMaterial({
    color: CYAN_GLOW,
    toneMapped: false,
  });
  const accentMat = new THREE.MeshBasicMaterial({
    color: ELECTRIC_BLUE,
    toneMapped: false,
  });

  // Inner luminous octahedral core representing the policy/trust center
  const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.68, 0), glowMat);
  core.position.y = 1.55;
  root.add(core);

  // Outer faceted security shell
  const shell = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.06, 0),
    new THREE.MeshPhysicalMaterial({
      color: 0x0d2140,
      emissive: ELECTRIC_BLUE,
      emissiveIntensity: 0.22,
      metalness: 0.45,
      roughness: 0.15,
      transparent: true,
      opacity: 0.38,
      wireframe: false,
    }),
  );
  shell.position.y = 1.55;
  root.add(shell);

  const wireShell = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.12, 0),
    new THREE.MeshBasicMaterial({
      color: CYAN_GLOW,
      wireframe: true,
      transparent: true,
      opacity: 0.55,
      toneMapped: false,
    }),
  );
  wireShell.position.y = 1.55;
  root.add(wireShell);

  // Precision metallic gimbal rings symbolizing layered guardrails
  const ringOuter = new THREE.Mesh(new THREE.TorusGeometry(1.58, 0.045, 16, 72), silverMat);
  ringOuter.position.y = 1.55;
  root.add(ringOuter);

  const ringMid = new THREE.Mesh(new THREE.TorusGeometry(1.36, 0.032, 16, 72), accentMat);
  ringMid.position.y = 1.55;
  root.add(ringMid);

  const ringInner = new THREE.Mesh(new THREE.TorusGeometry(1.9, 0.022, 12, 72), obsidianMat);
  ringInner.position.y = 1.55;
  ringInner.rotation.x = Math.PI / 2;
  root.add(ringInner);

  // Orbiting satellite nodes (4 nodes for the 4 featured architecture pillars)
  const satGroup = new THREE.Group();
  satGroup.position.y = 1.55;
  const satGeo = new THREE.OctahedronGeometry(0.14, 0);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const sat = new THREE.Mesh(satGeo, i % 2 === 0 ? glowMat : silverMat);
    sat.position.set(Math.cos(a) * 1.9, 0, Math.sin(a) * 1.9);
    satGroup.add(sat);
  }
  root.add(satGroup);

  // Soft floor reflection glow disc under the floating core
  const glowCanvas = document.createElement("canvas");
  glowCanvas.width = 256;
  glowCanvas.height = 256;
  const gCtx = glowCanvas.getContext("2d");
  if (gCtx) {
    const g = gCtx.createRadialGradient(128, 128, 6, 128, 128, 120);
    g.addColorStop(0, "rgba(94, 227, 255, 0.72)");
    g.addColorStop(0.45, "rgba(30, 155, 255, 0.25)");
    g.addColorStop(1, "rgba(30, 155, 255, 0)");
    gCtx.fillStyle = g;
    gCtx.fillRect(0, 0, 256, 256);
  }
  const underglowTex = new THREE.CanvasTexture(glowCanvas);
  underglowTex.colorSpace = THREE.SRGBColorSpace;
  const underglow = new THREE.Mesh(
    new THREE.PlaneGeometry(5.6, 5.6),
    new THREE.MeshBasicMaterial({
      map: underglowTex,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  underglow.rotation.x = -Math.PI / 2;
  underglow.position.y = 0.04;
  root.add(underglow);

  return { root, core, shell, wireShell, ringOuter, ringMid, ringInner, satGroup, underglowTex };
}

export function mountArchitectureTunnelScene(
  container: HTMLElement,
): ArchitectureTunnelController | null {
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

  const nodeSpot = new THREE.PointLight(CYAN_GLOW, 40, 26, 1.5);
  scene.add(nodeSpot);

  const nodeUnder = new THREE.PointLight(ELECTRIC_BLUE, 26, 12, 1.8);
  scene.add(nodeUnder);

  const gridFloor = makeGridFloorTextures();
  const glowTex = makeGlowSpriteTexture();

  const floorGeo = new THREE.PlaneGeometry(FLOOR_WIDTH, CORRIDOR_LENGTH);
  const floorMat = new THREE.MeshPhysicalMaterial({
    color: 0x0b111d,
    map: gridFloor.map,
    roughnessMap: gridFloor.roughnessMap,
    roughness: 0.36,
    metalness: 0.42,
    clearcoat: 0.55,
    clearcoatRoughness: 0.22,
    envMapIntensity: 1.5,
  });
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, 0, (CORRIDOR_START + CORRIDOR_END) * 0.5);
  scene.add(floor);

  const deckGeo = new THREE.PlaneGeometry(90, CORRIDOR_LENGTH);
  const deckMat = new THREE.MeshStandardMaterial({
    color: 0x050810,
    roughness: 0.72,
    metalness: 0.32,
  });
  const deck = new THREE.Mesh(deckGeo, deckMat);
  deck.rotation.x = -Math.PI / 2;
  deck.position.set(0, -0.06, (CORRIDOR_START + CORRIDOR_END) * 0.5);
  scene.add(deck);

  const railGeo = new THREE.BoxGeometry(0.12, 0.14, CORRIDOR_LENGTH);
  const railMat = new THREE.MeshBasicMaterial({ color: ELECTRIC_BLUE, toneMapped: false });
  const railInnerMat = new THREE.MeshBasicMaterial({ color: CYAN_GLOW, toneMapped: false });
  for (const side of [-1, 1]) {
    const rail = new THREE.Mesh(railGeo, railMat);
    rail.position.set(side * (FLOOR_WIDTH * 0.5 - 0.18), 0.1, (CORRIDOR_START + CORRIDOR_END) * 0.5);
    scene.add(rail);
    const guard = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.05, CORRIDOR_LENGTH), railInnerMat);
    guard.position.set(side * (FLOOR_WIDTH * 0.5 - 0.55), 0.03, (CORRIDOR_START + CORRIDOR_END) * 0.5);
    scene.add(guard);
  }

  // Enclosed illuminated architecture corridor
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
  for (let z = -98; z <= ATRIUM_START; z += archStep) {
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

  const shellGeo = new THREE.CylinderGeometry(8.65, 8.65, ATRIUM_START - -105, 24, 1, true, 0, Math.PI);
  shellGeo.rotateZ(Math.PI / 2);
  shellGeo.rotateY(Math.PI / 2);
  const shellMat = new THREE.MeshStandardMaterial({
    color: 0x050912,
    roughness: 0.65,
    metalness: 0.4,
    side: THREE.BackSide,
  });
  const tunnelShell = new THREE.Mesh(shellGeo, shellMat);
  tunnelShell.position.set(0, 0, (ATRIUM_START - 105) * 0.5);
  scene.add(tunnelShell);

  // Open cloud infrastructure atrium columns & overhead beams
  const pylonGeo = new THREE.BoxGeometry(0.45, 16, 0.75);
  const pylonMat = new THREE.MeshStandardMaterial({ color: 0x0c1322, metalness: 0.7, roughness: 0.32 });
  const pylonLightGeo = new THREE.BoxGeometry(0.09, 13.5, 0.14);
  const beamGeo = new THREE.BoxGeometry(20, 0.14, 0.32);

  for (let z = ATRIUM_START + 14; z <= CORRIDOR_END; z += isMobile ? 30 : 22) {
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

  // Background server/cloud rack monoliths along the horizon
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
    tower.position.set(side * (24 + tRand() * 34), h * 0.5 - 1, ATRIUM_START + 20 + tRand() * 340);
    scene.add(tower);
  }

  // 4 architectural gates aligned with the 4 project panels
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

    const arch = new THREE.Mesh(new THREE.TorusGeometry(9.2, 0.1, 8, 32, Math.PI), ringMat);
    group.add(arch);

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

  // Central procedural 3D Cloud Security Core
  const coreNode = buildSecurityCoreNode();
  coreNode.root.position.set(0, 0, -58);
  scene.add(coreNode.root);

  // Twin electric-blue data-stream ribbons trailing the core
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

  // Ambient data particles drifting through the corridor
  const PARTICLE_COUNT = isMobile ? 240 : 520;
  const pPos = new Float32Array(PARTICLE_COUNT * 3);
  const pSpeed = new Float32Array(PARTICLE_COUNT);
  const pSide = new Float32Array(PARTICLE_COUNT);
  let pSeed = 77;
  const pRand = () => ((pSeed = (pSeed * 16807) % 2147483647) - 1) / 2147483646;
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    pPos[i * 3] = (pRand() - 0.5) * 18;
    pPos[i * 3 + 1] = 0.08 + pRand() * 6.5;
    pPos[i * 3 + 2] = -80 + pRand() * 440;
    pSpeed[i] = 0.5 + pRand() * 1.1;
    pSide[i] = pRand();
  }
  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
  const particleMat = new THREE.PointsMaterial({
    color: CYAN_GLOW,
    map: glowTex,
    size: isMobile ? 0.3 : 0.25,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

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
  let lastDrawn = -1;
  const gateGlow = CINEMATIC_PROJECTS.map(() => 0);

  const updateTrailRibbon = (
    ribbon: ReturnType<typeof makeTrailRibbon>,
    side: -1 | 1,
    nodeZ: number,
    trailLen: number,
    width: number,
    elapsed: number,
    flare: number,
  ) => {
    for (let i = 0; i < TRAIL_POINTS; i++) {
      const t = i / (TRAIL_POINTS - 1);
      const z = nodeZ - 1.4 - t * trailLen;
      const spreadX = side * (0.95 + t * flare * 2.4 + Math.sin(elapsed * 4 + t * 5) * 0.04 * t);
      const y = 0.65 + t * 0.22 + Math.sin(elapsed * 3.5 + t * 3) * 0.04;
      const halfW = width * (1 - t * 0.72) * (1 + flare * 0.7);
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

    let nodeZ = -58;
    let phase: 1 | 2 | 3 | 4 | 5 = 1;
    let flow = 0.25;

    if (p < 0.18) {
      const t = p / 0.18;
      nodeZ = lerp(-58, -26, smoothstep(0, 1, t));
      phase = 1;
      flow = lerp(0.18, 0.45, t);
    } else if (p < 0.38) {
      const t = (p - 0.18) / 0.2;
      nodeZ = lerp(-26, 2.2, Math.pow(t, 1.28));
      phase = 2;
      flow = lerp(0.45, 1.0, t);
    } else if (p < 0.48) {
      const t = (p - 0.38) / 0.10;
      nodeZ = lerp(2.2, 88, smoothstep(0, 1, t));
      phase = 3;
      flow = 0.92;
    } else if (p < 0.90) {
      const t = (p - 0.48) / 0.42;
      const wave = Math.sin(t * Math.PI * 10) * 0.008;
      nodeZ = lerp(88, 318, clamp01(t - wave));
      phase = 4;
      flow = 0.68 + Math.abs(Math.cos(t * Math.PI * 10)) * 0.16;
    } else {
      const t = (p - 0.90) / 0.10;
      nodeZ = lerp(318, 382, Math.pow(t, 1.25));
      phase = 5;
      flow = 0.98;
    }

    const hoverY = Math.sin(elapsed * 2.1) * 0.14;
    coreNode.root.position.set(0, hoverY, nodeZ);
    coreNode.core.rotation.y = elapsed * 0.8 + p * 8;
    coreNode.core.rotation.x = elapsed * 0.45;
    coreNode.shell.rotation.y = -elapsed * 0.32 - p * 4;
    coreNode.wireShell.rotation.y = -elapsed * 0.32 - p * 4;
    coreNode.ringOuter.rotation.x = elapsed * 0.55 + p * 6;
    coreNode.ringOuter.rotation.y = elapsed * 0.38;
    coreNode.ringMid.rotation.y = -elapsed * 0.9 - p * 9;
    coreNode.ringMid.rotation.z = elapsed * 0.42;
    coreNode.satGroup.rotation.y = elapsed * 0.72 + p * 5;

    nodeSpot.position.set(0, 5.2, nodeZ + 2.8);
    nodeSpot.intensity = 34 + flow * 40;
    nodeUnder.position.set(0, 0.5, nodeZ);
    nodeUnder.intensity = 22 + flow * 24;

    let targetFov = 46;
    let camRoll = 0;

    if (p < 0.18) {
      const t = smoothstep(0, 1, p / 0.18);
      camPos.set(0, lerp(1.9, 1.75, t), lerp(11.5, 9.4, t));
      lookTarget.set(0, lerp(1.4, 1.45, t), nodeZ);
      targetFov = lerp(42, 48, t);
    } else if (p < 0.38) {
      const t = (p - 0.18) / 0.2;
      camPos.set(Math.sin(t * Math.PI) * 0.25, lerp(1.75, 1.65, t), lerp(9.4, 6.8, t));
      lookTarget.set(0, 1.5, Math.min(nodeZ, 4.5));
      targetFov = lerp(48, 66, Math.pow(t, 1.15));
    } else if (p < 0.48) {
      const t = smoothstep(0, 1, (p - 0.38) / 0.10);
      const frontZ = nodeZ + 6.5;
      const rearZ = nodeZ - 8.8;
      const arcLift = Math.sin(t * Math.PI) * 2.8;
      camPos.set(Math.sin(t * Math.PI) * 1.6, lerp(1.65, 2.55, t) + arcLift, lerp(frontZ, rearZ, t));
      const lookZ = lerp(nodeZ + 1.0, nodeZ + 22, smoothstep(0.18, 0.92, t));
      lookTarget.set(0, 1.45, lookZ);
      targetFov = lerp(66, 50, t);
      camRoll = Math.sin(t * Math.PI) * 0.05;
    } else if (p < 0.90) {
      let steerX = 0;
      let liftY = 0;
      for (const proj of CINEMATIC_PROJECTS) {
        const [a, b, c, d] = proj.window;
        if (p >= a && p <= d) {
          const wIn = smoothstep(a, b, p);
          const wOut = 1 - smoothstep(c, d, p);
          const weight = wIn * wOut;
          const dir = proj.side === "left" ? -1 : 1;
          steerX += dir * 1.65 * weight;
          liftY += 0.35 * weight;
        }
      }
      camPos.set(steerX, 2.5 + liftY, nodeZ - 8.8);
      lookTarget.set(-steerX * 0.32, 1.35, nodeZ + 22);
      targetFov = 50 + clamp01(Math.abs(scrollVelocity) * 2) * 4;
      camRoll = -steerX * 0.015;
    } else {
      const t = smoothstep(0, 1, (p - 0.90) / 0.10);
      camPos.set(0, lerp(2.5, 3.2, t), lerp(318 - 8.8, 336, t));
      lookTarget.set(0, lerp(1.35, 1.1, t), lerp(318 + 22, 405, t));
      targetFov = lerp(50, 62, t);
    }

    camera.position.copy(camPos);
    camera.lookAt(lookTarget);
    camera.rotation.z += camRoll;

    if (Math.abs(camera.fov - targetFov) > 0.05) {
      camera.fov = lerp(camera.fov, targetFov, 1 - Math.exp(-dt * 10));
      camera.updateProjectionMatrix();
    }

    const atriumMix = smoothstep(0.42, 0.56, p);
    const fogObj = scene.fog as THREE.FogExp2;
    fogObj.density = lerp(0.0155, 0.0095, atriumMix);

    const trailLen = phase === 5 ? lerp(18, 52, smoothstep(0.90, 1, p)) : 12 + flow * 16;
    const trailFlare = phase === 5 ? smoothstep(0.90, 1, p) : 0;
    const trailWidth = phase === 5 ? 0.22 : 0.11 + flow * 0.05;
    updateTrailRibbon(trailL, -1, nodeZ, trailLen, trailWidth, elapsed, trailFlare);
    updateTrailRibbon(trailR, 1, nodeZ, trailLen, trailWidth, elapsed, trailFlare);
    trailL.mat.uniforms.uOpacity.value = 0.52 + flow * 0.42;
    trailR.mat.uniforms.uOpacity.value = 0.52 + flow * 0.42;

    for (let i = 0; i < gates.length; i++) {
      const gate = gates[i];
      const dist = Math.abs(nodeZ - gate.z);
      const prox = clamp01(1 - dist / 46);
      gateGlow[i] = prox;
      gate.ringMat.opacity = 0.18 + prox * 0.82;
      gate.beamMat.opacity = 0.05 + prox * 0.34;
      gate.panelMat.emissiveIntensity = 0.1 + prox * 1.15;
      gate.panelMat.opacity = 0.08 + prox * 0.28;
      gate.light.intensity = prox * 62;
    }

    const pArr = particleGeo.attributes.position.array as Float32Array;
    const pFlow = (8 + flow * 36) * dt;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const zIdx = i * 3 + 2;
      pArr[zIdx] -= pFlow * pSpeed[i];
      if (pArr[zIdx] < nodeZ - 65) {
        pArr[zIdx] = nodeZ + 95 + pSide[i] * 35;
      } else if (pArr[zIdx] > nodeZ + 135) {
        pArr[zIdx] = nodeZ - 55;
      }
    }
    particleGeo.attributes.position.needsUpdate = true;
    particleMat.opacity = 0.35 + flow * 0.45;

    renderer.render(scene, camera);

    return {
      flow,
      nodeZ,
      phase,
      gateGlow,
    };
  };

  const dispose = () => {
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
    gridFloor.map.dispose();
    gridFloor.roughnessMap.dispose();
    glowTex.dispose();
    coreNode.underglowTex.dispose();
    envTex.dispose();
    pmrem.dispose();
    releaseRenderer(renderer);
    renderer.domElement.remove();
  };

  return { update, dispose };
}
