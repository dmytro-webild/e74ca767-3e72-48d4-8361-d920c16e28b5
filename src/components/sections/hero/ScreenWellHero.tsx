"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import * as THREE from "three";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { createRenderer, releaseRenderer } from "@/components/kit/webgl";
import { FilmWaves, waveGlsl } from "@/components/kit/filmWaves";
import { frameBudget } from "@/components/kit/frameBudget";
import WeightShiftHeading from "@/components/showcase/WeightShiftHeading";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import CharacterStaggerButton from "@/components/library/osmo/buttons/CharacterStaggerButton";
import Media from "@/components/kit/Media";
import { triggerSkyDriveEasterEgg } from "@/components/easter-eggs/skyDriveEvent";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type HeroAction = { text: string; href: string };

type ScreenWellHeroProps = {
  screens?: string[];
  eyebrow?: string;
  title?: string;
  serifTitle?: string;
  profileImageSrc?: string;
  profileImageAlt?: string;
  primaryButton?: HeroAction;
  secondaryButton?: HeroAction;
  marquee?: string[];
  introDelay?: number;
  length?: number;
  ariaLabel?: string;
  className?: string;
  titleClassName?: string;
};

const RADIUS = 5;
const FILL = 0.78;
const RING_GAP = 0.4;
const PANEL_ASPECT = 1.58;
const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const range = (v: number, a: number, b: number) => clamp01((v - a) / (b - a));
const hash = (n: number) => {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
};

function makeRoundedMask() {
  const w = 640;
  const h = 404;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "#fff";
  ctx.beginPath();
  ctx.roundRect(4, 4, w - 8, h - 8, 28);
  ctx.fill();
  return new THREE.CanvasTexture(canvas);
}

function makeFallbackTexture() {
  const w = 512;
  const h = 324;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#1d181b");
    grad.addColorStop(0.5, "#2e272b");
    grad.addColorStop(1, "#141013");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(232,185,204,0.18)";
    ctx.lineWidth = 2;
    for (let y = 32; y < h; y += 36) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeCurvedScreen(width: number, height: number) {
  const geometry = new THREE.PlaneGeometry(width, height, 32, 16);
  const pos = geometry.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const phi = pos.getX(i) / RADIUS;
    pos.setX(i, Math.sin(phi) * RADIUS);
    pos.setZ(i, RADIUS - Math.cos(phi) * RADIUS);
  }
  geometry.computeBoundingSphere();
  geometry.computeVertexNormals();
  return geometry;
}

function makeCurvedBorder(width: number, height: number) {
  const pad = 0.04;
  const w = width + pad;
  const h = height + pad;
  const geometry = new THREE.PlaneGeometry(w, h, 32, 16);
  const pos = geometry.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const phi = pos.getX(i) / (RADIUS + 0.02);
    pos.setX(i, Math.sin(phi) * (RADIUS + 0.02));
    pos.setZ(i, (RADIUS + 0.02) - Math.cos(phi) * (RADIUS + 0.02) - 0.02);
  }
  geometry.computeBoundingSphere();
  return geometry;
}

function makeBorderMask() {
  const w = 640;
  const h = 404;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(6, 6, w - 12, h - 12, 28);
    ctx.stroke();
  }
  return new THREE.CanvasTexture(canvas);
}

function buildSpineCurve(depth: number, isMobile: boolean) {
  const ampX = isMobile ? 2.4 : 4.2;
  const ampZ = isMobile ? 1.5 : 2.6;
  const points: THREE.Vector3[] = [];
  const samples = 10;
  for (let i = 0; i < samples; i++) {
    const t = i / (samples - 1);
    const x = Math.sin(t * Math.PI * 1.28) * ampX;
    const y = -t * depth;
    const z = (Math.cos(t * Math.PI * 0.92) - 1) * ampZ;
    points.push(new THREE.Vector3(x, y, z));
  }
  return new THREE.CatmullRomCurve3(points, false, "catmullrom", 0.5);
}

function readThemeColor(el: HTMLElement, variable: string, fallback: number) {
  const raw = getComputedStyle(el).getPropertyValue(variable).trim();
  const color = new THREE.Color(fallback);
  if (raw) {
    try {
      color.setStyle(raw);
    } catch {
      return color;
    }
  }
  return color;
}

function fitCoverTexture(tex: THREE.Texture, phase: number) {
  const img = tex.image as { width?: number; height?: number; naturalWidth?: number; naturalHeight?: number } | undefined;
  const iw = img?.naturalWidth || img?.width || 0;
  const ih = img?.naturalHeight || img?.height || 0;
  if (!iw || !ih) {
    return { repeatX: 1, repeatY: 0.78, spareX: 0, spareY: 0.22, basePhase: phase };
  }
  const imgAspect = iw / ih;
  if (imgAspect > PANEL_ASPECT) {
    const rx = PANEL_ASPECT / imgAspect;
    const ry = 1;
    return { repeatX: rx, repeatY: ry, spareX: 1 - rx, spareY: 0, basePhase: phase };
  }
  const rx = 1;
  const ry = Math.min(0.84, imgAspect / PANEL_ASPECT);
  return { repeatX: rx, repeatY: ry, spareX: 0, spareY: 1 - ry, basePhase: phase };
}

type PanelMeta = {
  still: boolean;
  phase: number;
  repeatX: number;
  repeatY: number;
  spareX: number;
  spareY: number;
  texture: THREE.Texture;
};

const ScreenWellHero = ({
  screens = [],
  eyebrow,
  title = "Rajeshkumar Sampathrajan",
  serifTitle,
  profileImageSrc,
  profileImageAlt = "Portrait",
  primaryButton,
  secondaryButton,
  marquee = [],
  introDelay = 2.0,
  length = 3.2,
  ariaLabel,
  className,
  titleClassName,
}: ScreenWellHeroProps) => {
  const reduce = useReducedMotion() ?? false;
  const sectionRef = useRef<HTMLElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const fadeRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const tickerRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);
  const archRef = useRef<HTMLDivElement>(null);
  const avatarClicksRef = useRef({ count: 0, timer: 0 });
  const [webglFailed, setWebglFailed] = useState(false);

  const handleAvatarClick = () => {
    const state = avatarClicksRef.current;
    window.clearTimeout(state.timer);
    state.count += 1;
    if (state.count >= 3) {
      state.count = 0;
      triggerSkyDriveEasterEgg();
      return;
    }
    state.timer = window.setTimeout(() => {
      state.count = 0;
    }, 900);
  };

  const screensKey = screens.join("|");

  useEffect(() => {
    if (reduce || !screens.length) return;
    const host = canvasHostRef.current;
    const section = sectionRef.current;
    if (!host || !section) return;

    const renderer = createRenderer({ antialias: true, powerPreference: "high-performance" });
    if (!renderer) {
      setWebglFailed(true);
      return;
    }

    const isMobile = window.innerWidth < 768;
    const perRing = isMobile ? 9 : 12;
    const ringCount = isMobile ? 13 : 16;

    const slotAngle = (Math.PI * 2) / perRing;
    const panelW = RADIUS * slotAngle * FILL;
    const panelH = panelW / PANEL_ASPECT;
    const ringStep = panelH * (1 + RING_GAP);
    const depth = ringCount * ringStep + 1.4;

    const tone = readThemeColor(section, "--background", 0x0e0b0d);
    const accentColor = readThemeColor(section, "--accent", 0xe8b9cc);
    const fgColor = readThemeColor(section, "--foreground", 0xf5f1f3);

    const budget = frameBudget();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(tone, 1);
    host.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = "width:100%;height:100%;display:block";

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(tone.getHex(), 0.044);
    const camera = new THREE.PerspectiveCamera(62, 1, 0.05, 90);

    const spine = buildSpineCurve(depth, isMobile);

    const shaftGeo = new THREE.TubeGeometry(spine, 96, RADIUS + 0.16, 32, false);
    const shaftMat = new THREE.MeshBasicMaterial({ color: tone, side: THREE.BackSide, depthTest: false });
    const shaft = new THREE.Mesh(shaftGeo, shaftMat);
    shaft.renderOrder = 0;
    scene.add(shaft);

    const fallbackTex = makeFallbackTexture();
    const textureLoader = new THREE.TextureLoader();
    textureLoader.setCrossOrigin("anonymous");
    const videos: HTMLVideoElement[] = [];
    const baseTextures: THREE.Texture[] = [];
    const panelMetas: PanelMeta[] = [];
    const materials: THREE.MeshBasicMaterial[] = [];
    const failedSources = new Set<THREE.Texture["source"]>();

    const sourceList = screens.filter(Boolean);
    sourceList.forEach((src) => {
      if (/\.(mp4|webm|mov)(\?|$)/i.test(src)) {
        const video = document.createElement("video");
        video.src = src;
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.preload = "auto";
        video.crossOrigin = "anonymous";
        video.currentTime = Math.random() * 4;
        videos.push(video);
        const t = new THREE.VideoTexture(video);
        t.colorSpace = THREE.SRGBColorSpace;
        t.anisotropy = renderer.capabilities.getMaxAnisotropy();
        baseTextures.push(t);
      } else {
        const t: THREE.Texture = textureLoader.load(
          src,
          (loaded) => {
            loaded.colorSpace = THREE.SRGBColorSpace;
            for (const meta of panelMetas) {
              if (!meta.still) continue;
              if (meta.texture.source === loaded.source) {
                const fit = fitCoverTexture(loaded, meta.phase);
                meta.repeatX = fit.repeatX;
                meta.repeatY = fit.repeatY;
                meta.spareX = fit.spareX;
                meta.spareY = fit.spareY;
                meta.texture.repeat.set(fit.repeatX, fit.repeatY);
                meta.texture.needsUpdate = true;
              }
            }
          },
          undefined,
          () => {
            failedSources.add(t.source);
            for (const meta of panelMetas) {
              if (meta.texture.source === t.source) {
                meta.still = false;
              }
            }
            for (const m of materials) {
              if (m.map && m.map.source === t.source) {
                m.map.dispose();
                m.map = fallbackTex;
                m.needsUpdate = true;
              }
            }
          },
        );
        t.colorSpace = THREE.SRGBColorSpace;
        t.anisotropy = renderer.capabilities.getMaxAnisotropy();
        baseTextures.push(t);
      }
    });

    const sharedMaterials = new Map<THREE.Texture, THREE.MeshBasicMaterial>();
    const filmWaves = new FilmWaves();
    filmWaves.setScale({
      speed: 1.65,
      wavelength: 0.4,
      height: 0.1,
      reach: 0.24,
      drag: 0.011,
      spacing: 0.045,
      fullSpeed: 4.2,
    });
    const press = { uAspect: { value: 1 }, ...filmWaves.uniforms };

    const addWave = (material: THREE.MeshBasicMaterial) => {
      material.onBeforeCompile = (shader) => {
        Object.assign(shader.uniforms, press);
        shader.vertexShader = shader.vertexShader
          .replace("#include <common>", `#include <common>
uniform float uAspect;
${waveGlsl}`)
          .replace(
            "#include <project_vertex>",
            `vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
            vec4 flat_ = projectionMatrix * mvPosition;
            vec2 sp = flat_.xy / flat_.w * vec2(uAspect, 1.0);
            mvPosition.z += waveHeight(sp);
            vec4 clip = projectionMatrix * mvPosition;
            clip.xy += waveDrag(sp) * vec2(1.0 / uAspect, 1.0) * clip.w;
            gl_Position = clip;`,
          );
      };
    };

    const screenGeo = makeCurvedScreen(panelW, panelH);
    const borderGeo = makeCurvedBorder(panelW, panelH);
    const roundedMask = makeRoundedMask();
    const borderMask = makeBorderMask();
    const borderMat = new THREE.MeshBasicMaterial({
      color: accentColor,
      alphaMap: borderMask,
      transparent: true,
      opacity: 0.28,
      depthTest: false,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    addWave(borderMat);

    const twistGroups: THREE.Group[] = [];
    const ringTrackMeshes: { mesh: THREE.Mesh<THREE.TorusGeometry, THREE.MeshBasicMaterial>; baseOpacity: number; phase: number }[] = [];

    const downAxis = new THREE.Vector3(0, -1, 0);
    const zAxis = new THREE.Vector3(0, 0, 1);

    const siteAt: number[][] = [];
    let seed = 11;
    const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    for (let ring = 0; ring < ringCount && baseTextures.length; ring++) {
      const row: number[] = [];
      for (let slot = 0; slot < perRing; slot++) {
        const banned = new Set<number>();
        if (slot > 0) banned.add(row[slot - 1]);
        if (slot === perRing - 1) banned.add(row[0]);
        const above = siteAt[ring - 1];
        if (above) {
          const indices = ring % 2 === 1 ? [slot, slot + 1] : [slot - 1, slot];
          indices.forEach((j) => banned.add(above[(j + perRing) % perRing]));
        }
        const options = baseTextures.map((_, i) => i).filter((i) => !banned.has(i));
        const pool = options.length ? options : baseTextures.map((_, i) => i);
        row.push(pool[Math.floor(rand() * pool.length)]);
      }
      siteAt.push(row);
    }

    const trackGeo = new THREE.TorusGeometry(RADIUS - 0.14, 0.015, 8, 72);
    const trackMaterials: THREE.MeshBasicMaterial[] = [];

    for (let ring = 0; ring < siteAt.length; ring++) {
      const t = (ring + 0.5) / siteAt.length;
      const point = spine.getPointAt(t);
      const tangent = spine.getTangentAt(t).normalize();

      const anchor = new THREE.Group();
      anchor.position.copy(point);
      anchor.quaternion.setFromUnitVectors(downAxis, tangent);

      const twistGroup = new THREE.Group();
      anchor.add(twistGroup);

      for (let slot = 0; slot < perRing; slot++) {
        const base = baseTextures[siteAt[ring][slot]];
        const isVideo = base instanceof THREE.VideoTexture;
        let material = isVideo ? sharedMaterials.get(base) : undefined;
        let mapRef: THREE.Texture = base;

        if (!material) {
          const isFailed = !isVideo && failedSources.has(base.source);
          mapRef = isFailed ? fallbackTex : isVideo ? base : base.clone();
          if (!isVideo && !isFailed) {
            const fit = fitCoverTexture(base, ring * 1.7 + slot * 0.9);
            mapRef.repeat.set(fit.repeatX, fit.repeatY);
            mapRef.offset.set(fit.spareX * 0.5, fit.spareY * hash(ring * 31 + slot));
            panelMetas.push({
              still: true,
              phase: ring * 1.7 + slot * 0.9,
              repeatX: fit.repeatX,
              repeatY: fit.repeatY,
              spareX: fit.spareX,
              spareY: fit.spareY,
              texture: mapRef,
            });
          }
          material = new THREE.MeshBasicMaterial({
            map: mapRef,
            alphaMap: roundedMask,
            color: 0xefefef,
            transparent: true,
            depthTest: false,
            depthWrite: false,
          });
          addWave(material);
          materials.push(material);
          if (isVideo) sharedMaterials.set(base, material);
        }

        const a = slotAngle * slot + (ring % 2) * (slotAngle / 2);
        const mesh = new THREE.Mesh(screenGeo, material);
        mesh.position.set(Math.cos(a) * RADIUS, 0, Math.sin(a) * RADIUS);
        mesh.rotation.y = -a - Math.PI / 2;
        mesh.renderOrder = 10;
        twistGroup.add(mesh);

        const frameMesh = new THREE.Mesh(borderGeo, borderMat);
        frameMesh.position.copy(mesh.position);
        frameMesh.rotation.copy(mesh.rotation);
        frameMesh.renderOrder = 11;
        twistGroup.add(frameMesh);
      }

      if (ring % 2 === 0) {
        const ringMat = new THREE.MeshBasicMaterial({
          color: ring % 4 === 0 ? accentColor : fgColor,
          transparent: true,
          opacity: ring % 4 === 0 ? 0.24 : 0.08,
          depthTest: false,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        });
        trackMaterials.push(ringMat);
        const trackMesh = new THREE.Mesh(trackGeo, ringMat);
        trackMesh.position.copy(point);
        trackMesh.quaternion.setFromUnitVectors(zAxis, tangent);
        trackMesh.renderOrder = 8;
        scene.add(trackMesh);
        ringTrackMeshes.push({ mesh: trackMesh, baseOpacity: ringMat.opacity, phase: ring * 0.7 });
      }

      scene.add(anchor);
      twistGroups.push(twistGroup);
    }

    const twistStrength = twistGroups.map((_, i) => (i % 2 === 0 ? 1 : -1) * (0.48 + (i / ringCount) * 0.52));
    const idleTwistRate = twistGroups.map((_, i) => (i % 2 === 0 ? 1 : -1) * (0.045 + (i % 3) * 0.012));

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const hover = new THREE.Vector2(9, 9);
    const canvasEl = renderer.domElement;

    const onPointer = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
      const rect = canvasEl.getBoundingClientRect();
      hover.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    const resize = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5) * budget.scale());
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      press.uAspect.value = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    const progressFromScroll = () => {
      const rect = section.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      return total > 0 ? clamp01(-rect.top / total) : 0;
    };

    let raf = 0;
    let last = performance.now();
    let elapsed = 0;
    let smoothP = progressFromScroll();
    let scrollVel = 0;
    let currentFov = 62;
    let lastCopyKey = "";
    let lastTickerKey = "";
    let lastCueKey = "";
    let lastArchKey = "";
    let visible = true;

    const syncVideos = () => videos.forEach((v) => (visible && !document.hidden ? v.play().catch(() => {}) : v.pause()));
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncVideos();
    });
    io.observe(section);
    document.addEventListener("visibilitychange", syncVideos);

    let lost = false;
    let lastDrawn = -1;
    const onLost = (e: Event) => {
      e.preventDefault();
      lost = true;
    };
    const onRestored = () => {
      lost = false;
      lastDrawn = -1;
    };
    canvasEl.addEventListener("webglcontextlost", onLost);
    canvasEl.addEventListener("webglcontextrestored", onRestored);

    const camPos = new THREE.Vector3();
    const lookPos = new THREE.Vector3();
    const lookDir = new THREE.Vector3();
    const baseUp = new THREE.Vector3(0, 1, 0);
    const camUp = new THREE.Vector3();
    const camRight = new THREE.Vector3();
    const tangentNow = new THREE.Vector3();
    const tangentAhead = new THREE.Vector3();
    const curveDelta = new THREE.Vector3();

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!visible || document.hidden) {
        lastDrawn = -1;
        return;
      }
      if (lastDrawn > 0 && budget.measure(now - lastDrawn)) resize();
      lastDrawn = now;
      elapsed += dt;

      const targetP = progressFromScroll();
      const prevP = smoothP;
      smoothP += (targetP - smoothP) * (1 - Math.exp(-dt * 8.5));
      const instVel = (smoothP - prevP) / Math.max(0.008, dt);
      scrollVel += (instVel - scrollVel) * (1 - Math.exp(-dt * 10));

      const p = smoothP;
      const speedBoost = Math.min(1, Math.abs(scrollVel) * 2.2);

      // Update headline sinking cleanly into the tunnel vanishing point
      const copyScale = (1 - 0.34 * range(p, 0, 0.8)).toFixed(3);
      const copyAlpha = (1 - range(p, 0.45, 0.76)).toFixed(3);
      const copyBlur = (range(p, 0.18, 0.75) * 6).toFixed(2);
      const copyKey = `${copyScale}|${copyAlpha}|${copyBlur}`;
      if (copyRef.current && copyKey !== lastCopyKey) {
        lastCopyKey = copyKey;
        copyRef.current.style.transform = `scale(${copyScale})`;
        copyRef.current.style.opacity = copyAlpha;
        copyRef.current.style.filter = Number(copyBlur) > 0.05 ? `blur(${copyBlur}px)` : "none";
        copyRef.current.style.visibility = Number(copyAlpha) < 0.02 ? "hidden" : "visible";
      }

      const tickerAlpha = (1 - range(p, 0, 0.15)).toFixed(3);
      if (tickerRef.current && tickerAlpha !== lastTickerKey) {
        lastTickerKey = tickerAlpha;
        tickerRef.current.style.opacity = tickerAlpha;
      }

      const cueAlpha = (1 - range(p, 0, 0.08)).toFixed(3);
      if (cueRef.current && cueAlpha !== lastCueKey) {
        lastCueKey = cueAlpha;
        cueRef.current.style.opacity = cueAlpha;
      }

      const archProgress = range(p, 0.82, 1);
      const archKey = archProgress.toFixed(3);
      if (archRef.current && archKey !== lastArchKey) {
        lastArchKey = archKey;
        archRef.current.style.opacity = archKey;
        archRef.current.style.transform = `translate3d(0, ${(1 - archProgress) * 18}%, 0)`;
      }

      // Dynamic counter-rotating helix twist + velocity flare
      for (let i = 0; i < twistGroups.length; i++) {
        twistGroups[i].rotation.y = p * twistStrength[i] * 1.4 + elapsed * idleTwistRate[i] + speedBoost * (i % 2 === 0 ? 0.06 : -0.06);
      }

      // Pulse curved glowing accent rings along the tunnel
      for (const entry of ringTrackMeshes) {
        const pulse = 0.72 + 0.28 * Math.sin(elapsed * 2.2 - entry.phase + p * 12);
        entry.mesh.material.opacity = entry.baseOpacity * (pulse + speedBoost * 0.45);
      }

      // Subtle border glow boost when diving fast
      borderMat.opacity = 0.24 + speedBoost * 0.24 + 0.06 * Math.sin(elapsed * 1.8);

      pointer.x += (pointer.tx - pointer.x) * (1 - Math.exp(-dt * 3.4));
      pointer.y += (pointer.ty - pointer.y) * (1 - Math.exp(-dt * 3.4));

      // Follow the smooth curved S-bend spine
      const camT = THREE.MathUtils.lerp(0.01, 0.82, p);
      const lookT = Math.min(0.99, camT + 0.17);
      spine.getPointAt(camT, camPos);
      spine.getPointAt(lookT, lookPos);
      spine.getTangentAt(camT, tangentNow).normalize();
      spine.getTangentAt(lookT, tangentAhead).normalize();

      // Bank organically into the curve + spiral twist roll
      curveDelta.subVectors(tangentAhead, tangentNow);
      const bankRoll = -curveDelta.x * 1.35;
      const roll = p * 1.25 + bankRoll + Math.sin(elapsed * 0.45) * 0.035 + pointer.x * 0.04;

      lookDir.subVectors(lookPos, camPos).normalize();
      camRight.crossVectors(lookDir, baseUp).normalize();
      if (camRight.lengthSq() < 0.001) camRight.set(1, 0, 0);
      camUp.crossVectors(camRight, lookDir).normalize();
      camUp.applyAxisAngle(lookDir, roll);

      camera.position.copy(camPos)
        .addScaledVector(camRight, pointer.x * 0.48)
        .addScaledVector(camUp, -pointer.y * 0.36);
      camera.up.copy(camUp);
      camera.lookAt(
        lookPos.x + camRight.x * pointer.x * 1.05 - camUp.x * pointer.y * 0.75,
        lookPos.y + camRight.y * pointer.x * 1.05 - camUp.y * pointer.y * 0.75,
        lookPos.z + camRight.z * pointer.x * 1.05 - camUp.z * pointer.y * 0.75,
      );

      // Velocity-reactive speed warp FOV
      const targetFov = 62 + speedBoost * 12;
      if (Math.abs(targetFov - currentFov) > 0.05) {
        currentFov += (targetFov - currentFov) * (1 - Math.exp(-dt * 6));
        camera.fov = currentFov;
        camera.updateProjectionMatrix();
      }

      // Gentle breathing pan within each photo's spare cover margin
      for (const meta of panelMetas) {
        const wave = 0.5 + 0.5 * Math.sin(meta.phase + p * 10 + elapsed * 0.32);
        if (meta.spareY > 0.005) {
          meta.texture.offset.y = meta.spareY * wave;
        } else if (meta.spareX > 0.005) {
          meta.texture.offset.x = meta.spareX * wave;
        }
      }

      const onCanvas = Math.abs(hover.x) <= 1 && Math.abs(hover.y) <= 1;
      filmWaves.update(now, hover.x * press.uAspect.value, hover.y, onCanvas);

      if (!lost) renderer.render(scene, camera);

      const fadeValue = (0.38 * range(p, 0.72, 1)).toFixed(3);
      if (fadeRef.current && fadeRef.current.style.opacity !== fadeValue) fadeRef.current.style.opacity = fadeValue;
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointer);
      canvasEl.removeEventListener("webglcontextlost", onLost);
      canvasEl.removeEventListener("webglcontextrestored", onRestored);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", syncVideos);
      materials.forEach((m) => {
        if (m.map && m.map !== fallbackTex) m.map.dispose();
        m.dispose();
      });
      trackMaterials.forEach((m) => m.dispose());
      borderMat.dispose();
      baseTextures.forEach((t) => t.dispose());
      fallbackTex.dispose();
      videos.forEach((v) => {
        v.pause();
        v.removeAttribute("src");
        v.load();
      });
      screenGeo.dispose();
      borderGeo.dispose();
      trackGeo.dispose();
      roundedMask.dispose();
      borderMask.dispose();
      shaftGeo.dispose();
      shaftMat.dispose();
      releaseRenderer(renderer);
      renderer.domElement.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screensKey, reduce]);

  const showFallback = reduce || webglFailed;
  const fallbackScreens = screens.slice(0, 8);
  const tickerItems = marquee.filter(Boolean);

  return (
    <section
      ref={sectionRef}
      className={cn("relative bg-background text-foreground", className)}
      style={{ height: reduce ? "100svh" : `${Math.max(2, length) * 100}svh` }}
      aria-label={ariaLabel || title}
    >
      <div className="sticky top-0 h-svh w-full overflow-hidden">
        {showFallback ? (
          <div aria-hidden="true" className="absolute inset-0 grid grid-cols-2 gap-3 overflow-hidden p-4 opacity-45 lg:grid-cols-4">
            {fallbackScreens.map((src, i) => (
              <div key={`${src}-${i}`} className="overflow-hidden rounded-[var(--radius-card)] border border-accent/20">
                <Media src={src} alt="" className="size-full object-cover" />
              </div>
            ))}
          </div>
        ) : (
          <motion.div
            ref={canvasHostRef}
            initial={{ scale: 1.09, opacity: 0.65 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.7, ease: EXPO_OUT, delay: Math.max(0, introDelay - 0.3) }}
            className="absolute inset-0 will-change-transform"
          />
        )}

        {/* Curved radial vignette framing the glowing tunnel depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_78%_72%_at_50%_48%,color-mix(in_srgb,var(--background)_62%,transparent)_0%,color-mix(in_srgb,var(--background)_26%,transparent)_46%,color-mix(in_srgb,var(--background)_82%,transparent)_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,color-mix(in_srgb,var(--accent)_9%,transparent)_0%,transparent_55%)]"
        />

        <div ref={fadeRef} aria-hidden="true" className="pointer-events-none absolute inset-0 bg-background opacity-0" />

        {/* Center hero stack — no box, sinks gracefully into the tunnel on scroll */}
        <div
          ref={copyRef}
          className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-[var(--gutter)] text-center will-change-transform"
        >
          <div className="mx-auto flex w-full max-w-[68rem] flex-col items-center">
            {profileImageSrc && (
              <motion.div
                onClick={handleAvatarClick}
                initial={reduce ? false : { opacity: 0, scale: 0.72, filter: "blur(10px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                transition={{ duration: 1.05, ease: EXPO_OUT, delay: introDelay }}
                className="pointer-events-auto relative mb-[clamp(1rem,2.2svh,1.6rem)] flex size-[clamp(5.25rem,8vw,6.75rem)] items-center justify-center rounded-full"
              >
                <motion.div
                  aria-hidden="true"
                  animate={reduce ? undefined : { rotate: 360 }}
                  transition={{ duration: 14, ease: "linear", repeat: Infinity }}
                  className="absolute -inset-[3px] rounded-full bg-[conic-gradient(from_0deg,color-mix(in_srgb,var(--accent)_90%,transparent),transparent_42%,color-mix(in_srgb,var(--foreground)_55%,transparent)_70%,transparent_90%,color-mix(in_srgb,var(--accent)_90%,transparent))] will-change-transform"
                />
                <div className="relative size-full overflow-hidden rounded-full border-2 border-background bg-foreground shadow-[0_12px_36px_-10px_color-mix(in_srgb,var(--deep)_85%,transparent)]">
                  <Media
                    src={profileImageSrc}
                    alt={profileImageAlt}
                    decoding="async"
                    className="size-full object-cover object-top"
                  />
                </div>
              </motion.div>
            )}

            {eyebrow && (
              <ColorBlockReveal
                flow
                direction="right"
                colorClassName="bg-accent"
                delay={introDelay + 0.12}
                inViewMargin="0px"
                className="mb-[clamp(0.75rem,1.6svh,1.2rem)] w-fit max-w-full"
              >
                <p className="font-mono text-[length:var(--text-label)] font-medium uppercase leading-[1.2] tracking-[0.14em] text-foreground/80">
                  {eyebrow}
                </p>
              </ColorBlockReveal>
            )}

            {title && (
              <ColorBlockReveal
                flow
                direction="right"
                colorClassName="bg-current"
                delay={introDelay + 0.24}
                inViewMargin="0px"
                className="-my-[0.08em] w-fit max-w-full"
                contentClassName="block px-[0.12em] py-[0.08em]"
              >
                <WeightShiftHeading
                  as="h1"
                  lines={[title]}
                  min={220}
                  max={900}
                  reach={2.6}
                  speed={1.05}
                  className={cn(
                    "whitespace-normal text-center text-[length:min(clamp(2.2rem,1.1rem+4.8vw,5.6rem),7.4vw)] leading-[0.88] tracking-[var(--heading-tracking)] text-foreground [filter:drop-shadow(0_14px_42px_color-mix(in_srgb,var(--background)_88%,transparent))]",
                    titleClassName,
                  )}
                />
              </ColorBlockReveal>
            )}

            {serifTitle && (
              <ColorBlockReveal
                flow
                direction="right"
                colorClassName="bg-current"
                delay={introDelay + 0.42}
                inViewMargin="0px"
                className="mt-[clamp(0.6rem,1.4svh,1.1rem)] w-fit max-w-full pb-[0.12em]"
              >
                <p className="text-balance font-serif text-[length:var(--text-h3)] font-normal italic leading-[1.1] text-foreground/90 [filter:drop-shadow(0_8px_28px_color-mix(in_srgb,var(--background)_80%,transparent))]">
                  {serifTitle}
                </p>
              </ColorBlockReveal>
            )}

            {(primaryButton || secondaryButton) && (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: EXPO_OUT, delay: introDelay + 0.56 }}
                className="pointer-events-auto mt-[clamp(1.35rem,3svh,2.25rem)] flex flex-wrap items-center justify-center gap-3"
              >
                {primaryButton && (
                  <CharacterStaggerButton unstyled text={primaryButton.text} href={primaryButton.href} className="btn-primary" />
                )}
                {secondaryButton && (
                  <CharacterStaggerButton
                    unstyled
                    text={secondaryButton.text}
                    href={secondaryButton.href}
                    className="btn-secondary bg-background/35 backdrop-blur-sm"
                  />
                )}
              </motion.div>
            )}
          </div>
        </div>

        {/* Subtle bottom ticker using existing marquee lines */}
        {tickerItems.length > 0 && (
          <div
            ref={tickerRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-[clamp(0.85rem,2.4svh,1.5rem)] z-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
          >
            <motion.div
              animate={reduce ? undefined : { x: ["0%", "-50%"] }}
              transition={{ duration: 38, ease: "linear", repeat: Infinity }}
              className="flex w-max items-center will-change-transform"
            >
              {Array.from({ length: 4 }, (_, loopIndex) =>
                tickerItems.map((line, i) => (
                  <p
                    key={`${loopIndex}-${i}`}
                    className={cn(
                      "shrink-0 whitespace-nowrap pr-8 text-[length:var(--text-label)] uppercase tracking-[0.14em]",
                      i % 2 === 0 ? "font-serif italic text-foreground/65" : "font-mono font-medium text-foreground/50",
                    )}
                  >
                    {line} <span className="ml-8 text-accent/70">·</span>
                  </p>
                )),
              )}
            </motion.div>
          </div>
        )}

        {/* Minimal scroll pulse indicator */}
        {!reduce && (
          <div
            ref={cueRef}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[clamp(2.8rem,6svh,4rem)] left-1/2 z-10 -translate-x-1/2"
          >
            <div className="relative h-9 w-px overflow-hidden bg-foreground/20">
              <motion.div
                animate={{ y: ["-100%", "100%"] }}
                transition={{ duration: 1.8, ease: "easeInOut", repeat: Infinity }}
                className="h-1/2 w-full bg-accent"
              />
            </div>
          </div>
        )}

        {/* Curved bow arch handoff into the light section below */}
        <div
          ref={archRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 opacity-0 will-change-transform"
        >
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="block h-[clamp(2.5rem,7vw,6rem)] w-full fill-secondary"
          >
            <path d="M0 100 Q50 -40 100 100 Z" />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default ScreenWellHero;
