"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Volume2, VolumeX, Gauge, Sparkles } from "lucide-react";
import { canUseWebGL } from "@/components/kit/webgl";
import { AUTHOR_AVATAR_SRC, CINEMATIC_PROJECTS, type CinematicProject } from "./projectsData";
import { mountRacingTunnelScene, type RacingTunnelController } from "./racingTunnelScene";

gsap.registerPlugin(ScrollTrigger);

const PHASE_LABELS: Record<1 | 2 | 3 | 4 | 5, { index: string; label: string }> = {
  1: { index: "01", label: "The Approach" },
  2: { index: "02", label: "Full Throttle" },
  3: { index: "03", label: "The Flyby" },
  4: { index: "04", label: "Selected Projects" },
  5: { index: "05", label: "The Horizon" },
};

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smoothstep = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

type EngineAudio = {
  setState: (throttle: number, enabled: boolean) => void;
  dispose: () => void;
};

function createEngineAudio(): EngineAudio | null {
  if (typeof window === "undefined") return null;
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;

  let ctx: AudioContext | null = null;
  let oscMain: OscillatorNode | null = null;
  let oscHarm: OscillatorNode | null = null;
  let gain: GainNode | null = null;
  let filter: BiquadFilterNode | null = null;

  const ensure = () => {
    if (ctx) return;
    ctx = new AudioCtx();
    oscMain = ctx.createOscillator();
    oscHarm = ctx.createOscillator();
    filter = ctx.createBiquadFilter();
    gain = ctx.createGain();

    oscMain.type = "sawtooth";
    oscMain.frequency.value = 68;
    oscHarm.type = "triangle";
    oscHarm.frequency.value = 136;

    filter.type = "lowpass";
    filter.frequency.value = 260;
    filter.Q.value = 4.5;

    gain.gain.value = 0;

    oscMain.connect(filter);
    oscHarm.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    oscMain.start();
    oscHarm.start();
  };

  return {
    setState: (throttle, enabled) => {
      if (!enabled) {
        if (ctx && gain) {
          gain.gain.setTargetAtTime(0, ctx.currentTime, 0.08);
        }
        return;
      }
      ensure();
      if (!ctx || !oscMain || !oscHarm || !filter || !gain) return;
      if (ctx.state === "suspended") {
        void ctx.resume();
      }
      const now = ctx.currentTime;
      const baseFreq = 62 + throttle * 165;
      oscMain.frequency.setTargetAtTime(baseFreq, now, 0.06);
      oscHarm.frequency.setTargetAtTime(baseFreq * 2.02, now, 0.06);
      filter.frequency.setTargetAtTime(220 + throttle * 1150, now, 0.06);
      gain.gain.setTargetAtTime(0.032 + throttle * 0.048, now, 0.09);
    },
    dispose: () => {
      if (ctx) {
        void ctx.close();
        ctx = null;
      }
    },
  };
}

function ProjectGlassCard({
  project,
  activeWeight,
  gateGlow,
  compact = false,
}: {
  project: CinematicProject;
  activeWeight: number;
  gateGlow: number;
  compact?: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || compact) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty("--tilt-x", `${(-y * 5).toFixed(2)}deg`);
    el.style.setProperty("--tilt-y", `${(x * 7).toFixed(2)}deg`);
    el.style.setProperty("--spot-x", `${((x + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty("--spot-y", `${((y + 0.5) * 100).toFixed(1)}%`);
  };

  const handleLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty("--tilt-x", "0deg");
    el.style.setProperty("--tilt-y", "0deg");
  };

  const energy = Math.max(activeWeight, gateGlow);

  return (
    <div
      ref={cardRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{
        transform: compact
          ? undefined
          : "perspective(1200px) rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg))",
        boxShadow: `0 24px 80px -20px rgba(0, 0, 0, 0.85), 0 0 ${Math.round(18 + energy * 42)}px -6px rgba(30, 155, 255, ${(0.18 + energy * 0.42).toFixed(2)})`,
      }}
      className="group relative overflow-hidden rounded-[var(--radius-card)] border border-sky-400/25 bg-[#060d1a]/75 text-white backdrop-blur-xl transition-[border-color,box-shadow] duration-300 hover:border-sky-300/60"
    >
      {/* Dynamic specular glow reacting to passing car & cursor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(380px circle at var(--spot-x, 50%) var(--spot-y, 20%), rgba(94, 227, 255, 0.16), transparent 65%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/90 to-transparent"
        style={{ opacity: 0.35 + energy * 0.65 }}
      />

      <div className="relative z-10 p-5 sm:p-6">
        {/* Top bar: Project number + real author badge */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-xs font-medium tracking-[0.22em] text-sky-300">
              {project.number}
            </span>
            <span className="h-px w-6 bg-sky-400/40" aria-hidden="true" />
            <span className="text-[11px] uppercase tracking-[0.18em] text-slate-300">
              {project.subtitle}
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-2 rounded-full border border-white/10 bg-white/5 py-1 pl-1 pr-2.5">
            <img
              src={AUTHOR_AVATAR_SRC}
              alt="Rajeshkumar Sampathrajan"
              className="size-5 rounded-full object-cover object-top"
            />
            <span className="hidden text-[10px] font-medium uppercase tracking-[0.14em] text-slate-200 sm:inline">
              Rajesh
            </span>
          </div>
        </div>

        {/* Large cinematic title */}
        <h3 className="mt-3 font-[family-name:var(--font-heading)] text-[clamp(1.5rem,2.6vw,2.35rem)] font-semibold leading-[1.02] tracking-[-0.02em] text-white">
          {project.title}
        </h3>

        {/* Real diagram preview directly from Rajeshkumar's GitHub repository */}
        <div className="relative mt-4 overflow-hidden rounded-[var(--radius-image)] border border-sky-400/20 bg-[#091224]">
          <div className="flex items-center justify-between border-b border-white/10 bg-black/40 px-3 py-1.5 text-[10px] font-mono text-slate-300">
            <span className="truncate">{project.diagramLabel}</span>
            <span className="ml-2 flex shrink-0 items-center gap-1.5 text-sky-300">
              <span className="size-1.5 animate-pulse rounded-full bg-sky-300" />
              SOURCE
            </span>
          </div>
          <div className="relative aspect-[16/8.2] w-full overflow-hidden bg-slate-950 p-2.5">
            <img
              src={project.diagramSrc}
              alt={project.diagramAlt}
              loading="lazy"
              decoding="async"
              className="size-full object-contain brightness-[1.06] contrast-[1.06] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            {/* Animated scanner sweep */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-24 -skew-x-12 bg-gradient-to-r from-transparent via-sky-300/15 to-transparent"
              style={{
                transform: `translateX(${Math.round(energy * 420 - 80)}%) skewX(-12deg)`,
                transition: "transform 280ms linear",
              }}
            />
          </div>
          <div className="grid grid-cols-2 gap-px border-t border-white/10 bg-white/10 text-[10px]">
            {project.signals.map((sig) => (
              <div key={sig.label} className="bg-[#060d1b] px-3 py-1.5">
                <span className="block uppercase tracking-[0.14em] text-slate-400">{sig.label}</span>
                <span
                  className={
                    sig.tone === "blue"
                      ? "font-medium text-sky-300"
                      : sig.tone === "silver"
                        ? "font-medium text-slate-100"
                        : "font-medium text-amber-200/90"
                  }
                >
                  {sig.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Authentic description */}
        <p className="mt-4 text-[length:var(--text-small)] leading-[1.55] text-slate-200/90">
          {project.description}
        </p>

        {/* Tech badges */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.map((badge) => (
            <span
              key={badge}
              className="rounded-full border border-sky-400/25 bg-sky-500/10 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-sky-200"
            >
              {badge}
            </span>
          ))}
        </div>

        {/* Action row */}
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-sky-300/60 bg-sky-400/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-all duration-200 hover:bg-sky-400 hover:text-[#040914] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
          >
            {project.repoLabel}
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
            GitHub · Public
          </span>
        </div>
      </div>
    </div>
  );
}

export default function ProjectsCinematicTunnel() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const controllerRef = useRef<RacingTunnelController | null>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const progressTargetRef = useRef(0);
  const progressSmoothRef = useRef(0);
  const lastProgressRef = useRef(0);
  const audioRef = useRef<EngineAudio | null>(null);
  const soundOnRef = useRef(false);

  const [useFallback, setUseFallback] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [progressUi, setProgressUi] = useState(0);
  const [speedUi, setSpeedUi] = useState(68);
  const [phaseUi, setPhaseUi] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [gateGlows, setGateGlows] = useState<number[]>(() => CINEMATIC_PROJECTS.map(() => 0));
  const [carReady, setCarReady] = useState(false);

  useEffect(() => {
    soundOnRef.current = soundOn;
    if (!soundOn && audioRef.current) {
      audioRef.current.setState(0, false);
    }
  }, [soundOn]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !canUseWebGL()) {
      setUseFallback(true);
      return;
    }

    const section = sectionRef.current;
    const pin = pinRef.current;
    const canvasHost = canvasHostRef.current;
    if (!section || !pin || !canvasHost) return;

    const controller = mountRacingTunnelScene(canvasHost, (loaded) => {
      setCarReady(loaded);
    });
    if (!controller) {
      setUseFallback(true);
      return;
    }
    controllerRef.current = controller;
    audioRef.current = createEngineAudio();

    const ctx = gsap.context(() => {
      scrollTriggerRef.current = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "+=560%",
        pin: pin,
        scrub: 0.55,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          progressTargetRef.current = self.progress;
        },
      });
    }, section);

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let uiTimer = 0;

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dt;

      const target = progressTargetRef.current;
      const smooth = progressSmoothRef.current + (target - progressSmoothRef.current) * (1 - Math.exp(-dt * 9));
      progressSmoothRef.current = smooth;

      const vel = (smooth - lastProgressRef.current) / dt;
      lastProgressRef.current = smooth;

      const frame = controller.update(smooth, vel, dt, elapsed);
      audioRef.current?.setState(frame.throttle, soundOnRef.current);

      uiTimer += dt;
      if (uiTimer >= 0.045) {
        uiTimer = 0;
        setProgressUi(smooth);
        setSpeedUi(frame.speed);
        setPhaseUi(frame.phase);
        setGateGlows([...frame.gateGlow]);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
      scrollTriggerRef.current = null;
      controller.dispose();
      controllerRef.current = null;
      audioRef.current?.dispose();
      audioRef.current = null;
    };
  }, []);

  const jumpToProgress = (targetProgress: number) => {
    const st = scrollTriggerRef.current;
    if (!st) return;
    const scrollY = st.start + (st.end - st.start) * targetProgress;
    window.scrollTo({ top: scrollY, behavior: "smooth" });
  };

  // Lightweight fallback for reduced motion / no-WebGL devices
  if (useFallback) {
    return (
      <section
        id="projects"
        data-section="projects"
        aria-label="Projects showcase"
        className="relative overflow-hidden bg-[#030712] py-[var(--section-space)] text-white"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 45% at 50% 0%, rgba(30, 155, 255, 0.2), transparent 70%), linear-gradient(180deg, #030712 0%, #050c1d 55%, #030712 100%)",
          }}
        />
        <div className="relative mx-auto w-[var(--container)]">
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.26em] text-sky-300">
                Selected Engineering Work
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] font-semibold uppercase tracking-[-0.02em] text-white">
                Projects
              </h2>
            </div>
            <div className="flex items-center gap-3 rounded-full border border-sky-400/25 bg-white/5 py-1.5 pl-1.5 pr-4">
              <img
                src={AUTHOR_AVATAR_SRC}
                alt="Rajeshkumar Sampathrajan"
                className="size-8 rounded-full object-cover object-top"
              />
              <div className="text-xs leading-tight">
                <p className="font-semibold text-white">Rajeshkumar Sampathrajan</p>
                <p className="text-slate-300">Source: GitHub · rajesamp</p>
              </div>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {CINEMATIC_PROJECTS.map((project) => (
              <ProjectGlassCard
                key={project.id}
                project={project}
                activeWeight={0.6}
                gateGlow={0.4}
                compact
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  const approachOpacity = (1 - smoothstep(0.11, 0.22, progressUi)) * smoothstep(0.0, 0.04, progressUi + 0.04);
  const throttleOpacity = smoothstep(0.20, 0.26, progressUi) * (1 - smoothstep(0.35, 0.42, progressUi));
  const finishOpacity = smoothstep(0.90, 0.96, progressUi);
  const speedBlurStrength =
    smoothstep(0.18, 0.36, progressUi) * (1 - smoothstep(0.42, 0.50, progressUi)) * 0.72 +
    smoothstep(0.89, 0.99, progressUi) * 0.55;
  const phaseMeta = PHASE_LABELS[phaseUi];

  return (
    <section
      ref={sectionRef}
      id="projects"
      data-section="projects"
      aria-label="Cinematic Projects Showcase"
      className="relative bg-[#03060d] text-white"
    >
      <div
        ref={pinRef}
        className="relative h-svh w-full overflow-hidden bg-[#03060d]"
      >
        {/* Real-time 3D WebGL Canvas */}
        <div
          ref={canvasHostRef}
          className="absolute inset-0 size-full"
          aria-hidden="true"
        />

        {/* Subtle entry veil smoothing previous light/dark section into the dark racing tunnel */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#03060d] via-[#03060d]/60 to-transparent"
        />

        {/* Dynamic optical speed vignette / motion blur during Full Throttle & Exit */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            opacity: speedBlurStrength,
            background:
              "radial-gradient(ellipse 68% 60% at 50% 50%, transparent 45%, rgba(6, 18, 38, 0.55) 78%, rgba(2, 8, 20, 0.92) 100%)",
          }}
        />

        {/* Subtle exit blue twin-trail bloom dissolving into next portfolio section */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 transition-opacity duration-300"
          style={{
            opacity: finishOpacity,
            background:
              "radial-gradient(35% 90% at 44% 100%, rgba(94, 227, 255, 0.55), transparent 72%), radial-gradient(35% 90% at 56% 100%, rgba(30, 155, 255, 0.55), transparent 72%), linear-gradient(to top, rgba(3, 6, 13, 0.95), transparent)",
          }}
        />

        {/* Scene 1 — Approach Title Overlay */}
        <div
          aria-hidden={approachOpacity < 0.05}
          style={{
            opacity: approachOpacity,
            transform: `translate3d(0, ${Math.round((1 - approachOpacity) * -18)}px, 0)`,
          }}
          className="pointer-events-none absolute inset-x-0 top-[14%] z-10 flex flex-col items-center px-6 text-center"
        >
          <p className="font-mono text-xs uppercase tracking-[0.34em] text-sky-300">
            01 — The Approach
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-heading)] text-[clamp(2.4rem,6vw,5.6rem)] font-semibold uppercase leading-[0.94] tracking-[-0.03em] text-white drop-shadow-[0_0_40px_rgba(30,155,255,0.4)]">
            Projects
          </h2>
          <p className="mt-3 max-w-md font-serif text-[clamp(1rem,1.6vw,1.3rem)] italic text-slate-200/85">
            Scroll to engage the tunnel and enter the architecture.
          </p>
        </div>

        {/* Scene 2 — Full Throttle kinetic callout */}
        <div
          aria-hidden={throttleOpacity < 0.05}
          style={{
            opacity: throttleOpacity,
            transform: `scale(${(0.96 + throttleOpacity * 0.08).toFixed(3)})`,
          }}
          className="pointer-events-none absolute inset-x-0 bottom-[16%] z-10 flex flex-col items-center px-6 text-center"
        >
          <p className="font-mono text-xs uppercase tracking-[0.36em] text-sky-300">
            02 — Full Throttle
          </p>
          <p className="mt-2 font-[family-name:var(--font-heading)] text-[clamp(1.2rem,3vw,2.6rem)] font-semibold uppercase tracking-[0.06em] text-white/95">
            Cloud &middot; Agentic AI &middot; Guardrails
          </p>
        </div>

        {/* Scene 4 — Massive Floating Interactive Glass Project Panels */}
        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
          {CINEMATIC_PROJECTS.map((project, idx) => {
            const [enter, focusStart, focusEnd, exit] = project.window;
            const enterT = smoothstep(enter, focusStart, progressUi);
            const exitT = smoothstep(focusEnd, exit, progressUi);
            const weight = clamp01(enterT * (1 - exitT));
            const visible = weight > 0.02;
            const isInteractive = weight > 0.35;

            const sideSign = project.side === "left" ? -1 : 1;
            const slideX = sideSign * ((1 - enterT) * 26 + exitT * 18);
            const rotY = sideSign * -1 * ((1 - enterT) * 14 - exitT * 10);
            const scale = 0.88 + weight * 0.12;

            return (
              <div
                key={project.id}
                aria-hidden={!visible}
                style={{
                  opacity: weight,
                  transform: `perspective(1400px) translate3d(${slideX.toFixed(2)}%, ${((1 - weight) * 18).toFixed(1)}px, 0) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(3)})`,
                  pointerEvents: isInteractive ? "auto" : "none",
                }}
                className={`absolute top-1/2 w-[min(92vw,31rem)] -translate-y-1/2 px-3 sm:px-0 ${
                  project.side === "left"
                    ? "left-1/2 -translate-x-1/2 lg:left-[5vw] lg:translate-x-0"
                    : "left-1/2 -translate-x-1/2 lg:left-auto lg:right-[5vw] lg:translate-x-0"
                }`}
              >
                <ProjectGlassCard
                  project={project}
                  activeWeight={weight}
                  gateGlow={gateGlows[idx] ?? 0}
                />
              </div>
            );
          })}
        </div>

        {/* Scene 5 — Horizon Finish Message */}
        <div
          aria-hidden={finishOpacity < 0.05}
          style={{ opacity: finishOpacity }}
          className="pointer-events-none absolute inset-x-0 top-[20%] z-10 flex flex-col items-center px-6 text-center"
        >
          <p className="font-mono text-xs uppercase tracking-[0.34em] text-sky-300">
            05 — The Finish
          </p>
          <p className="mt-2 font-[family-name:var(--font-heading)] text-[clamp(1.6rem,3.6vw,3.1rem)] font-semibold uppercase tracking-[-0.02em] text-white">
            Engineered to Ship Safely
          </p>
        </div>

        {/* Minimal Telemetry & Phase HUD */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-between px-5 pt-20 sm:px-8 sm:pt-24">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] font-semibold tracking-[0.22em] text-sky-300">
              {phaseMeta.index}
            </span>
            <span className="h-px w-6 bg-sky-400/50" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-200/90">
              {phaseMeta.label}
            </span>
          </div>
          <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-[#040a16]/70 px-3 py-1.5 font-mono text-[11px] text-sky-200 backdrop-blur-md sm:flex">
            <Gauge className="size-3.5 text-sky-300" aria-hidden="true" />
            <span>{speedUi} KM/H</span>
            {carReady && <Sparkles className="ml-1 size-3 text-sky-300/80" aria-hidden="true" />}
          </div>
        </div>

        {/* Bottom controls: Project Chapter Selector + Optional Muted-by-Default Engine Audio */}
        <div className="absolute inset-x-0 bottom-5 z-30 flex items-end justify-between gap-4 px-5 sm:bottom-7 sm:px-8">
          <nav aria-label="Project sequence chapters" className="flex items-center gap-1.5 sm:gap-2">
            {CINEMATIC_PROJECTS.map((project, idx) => {
              const target = (project.window[1] + project.window[2]) * 0.5;
              const isActive = progressUi >= project.window[0] && progressUi <= project.window[3];
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => jumpToProgress(target)}
                  aria-label={`Jump to project ${project.number} ${project.title}`}
                  className={`group flex items-center gap-2 rounded-full border px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] backdrop-blur-md transition-all duration-200 ${
                    isActive
                      ? "border-sky-300/80 bg-sky-400/20 text-white"
                      : "border-white/15 bg-[#040a16]/65 text-slate-300 hover:border-sky-300/50 hover:text-white"
                  }`}
                >
                  <span>{project.number}</span>
                  <span className="hidden md:inline">{project.title}</span>
                  <span
                    aria-hidden="true"
                    className={`size-1 rounded-full transition-colors ${
                      (gateGlows[idx] ?? 0) > 0.35 ? "bg-sky-300" : "bg-white/25"
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setSoundOn((prev) => !prev)}
            aria-pressed={soundOn}
            aria-label={soundOn ? "Mute engine sound" : "Enable engine sound"}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/15 bg-[#040a16]/75 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-200 backdrop-blur-md transition-colors hover:border-sky-300/60 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
          >
            {soundOn ? (
              <Volume2 className="size-3.5 text-sky-300" aria-hidden="true" />
            ) : (
              <VolumeX className="size-3.5 text-slate-400" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{soundOn ? "Sound On" : "Sound Off"}</span>
          </button>
        </div>

        {/* Continuous bottom scroll progress bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[2px] bg-white/10"
        >
          <div
            className="h-full origin-left bg-gradient-to-r from-sky-500 via-cyan-300 to-sky-400"
            style={{ transform: `scaleX(${progressUi.toFixed(4)})` }}
          />
        </div>
      </div>
    </section>
  );
}
