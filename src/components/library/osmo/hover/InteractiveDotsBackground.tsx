"use client";

import { useEffect, useRef } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

interface InteractiveDotsBackgroundProps {
  gap?: string;
  dotSize?: string;
  shape?: "circle" | "square";
  colorInactive?: string;
  colorActive?: string;
  dotMaxScale?: number;
  pressScale?: number;
  hoverRadius?: number;
  easeDuration?: number;
  ambientWave?: boolean;
  connectLines?: boolean;
  className?: string;
}

type Ripple = { x: number; y: number; start: number };

const InteractiveDotsBackground = ({
  gap = "1.75rem",
  dotSize = "0.16rem",
  shape = "circle",
  colorInactive = "color-mix(in srgb, var(--foreground) 20%, transparent)",
  colorActive = "var(--accent)",
  dotMaxScale = 2.4,
  pressScale = 1.5,
  hoverRadius = 7.5,
  easeDuration = 0.4,
  ambientWave = false,
  connectLines = false,
  className,
}: InteractiveDotsBackgroundProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = ref.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!el || !canvas || !ctx) return;

    const allowMotion = matchMedia("(prefers-reduced-motion: no-preference)").matches;
    const hasPointer = matchMedia("(hover: hover) and (pointer: fine)").matches && allowMotion;
    const pointer = { x: 0, y: 0, cx: 0, cy: 0, active: false };
    const hover = { value: 0, from: 0, to: 0, start: 0 };
    const press = { value: 0, from: 0, to: 0, start: 0 };
    const ripples: Ripple[] = [];

    let dpr = 1;
    let size = 0;
    let spacing = 1;
    let radius = 1;
    let width = 0;
    let height = 0;
    let offsetLeft = 0;
    let offsetTop = 0;
    let raf = 0;
    let visible = false;
    let lastTime = performance.now();

    const toPx = (value: string) => {
      const probe = document.createElement("div");
      probe.style.cssText = `position:absolute;visibility:hidden;width:${value};`;
      el.appendChild(probe);
      const px = probe.getBoundingClientRect().width;
      probe.remove();
      return px || 16;
    };

    const parseColor = (color: string): [number, number, number, number] => {
      const probe = document.createElement("div");
      probe.style.color = color;
      el.appendChild(probe);
      const resolved = getComputedStyle(probe).color;
      probe.remove();
      const c = document.createElement("canvas").getContext("2d");
      if (!c) return [245, 241, 243, 0.25];
      c.fillStyle = resolved;
      c.fillRect(0, 0, 1, 1);
      const data = c.getImageData(0, 0, 1, 1).data;
      return [data[0], data[1], data[2], data[3] / 255];
    };

    const inactive = parseColor(colorInactive);
    const active = parseColor(colorActive);
    const mix = (p: number) => {
      const clamped = Math.max(0, Math.min(1, p));
      const r = Math.round(inactive[0] + (active[0] - inactive[0]) * clamped);
      const g = Math.round(inactive[1] + (active[1] - inactive[1]) * clamped);
      const b = Math.round(inactive[2] + (active[2] - inactive[2]) * clamped);
      const a = inactive[3] + (active[3] - inactive[3]) * clamped;
      return `rgba(${r},${g},${b},${a.toFixed(3)})`;
    };
    const activeRgba = (alpha: number) =>
      `rgba(${active[0]},${active[1]},${active[2]},${Math.max(0, Math.min(1, alpha)).toFixed(3)})`;

    const setEase = (s: typeof hover, to: number) => {
      s.from = s.value;
      s.to = to;
      s.start = performance.now();
    };
    const updateEase = (s: typeof hover, time: number) => {
      if (!easeDuration) {
        s.value = s.to;
        return;
      }
      const p = Math.min(Math.max((time - s.start) / (easeDuration * 1000), 0), 1);
      s.value = s.from + (s.to - s.from) * (1 - Math.pow(1 - p, 4));
    };

    const render = (time: number) => {
      const px = pointer.cx - offsetLeft;
      const py = pointer.cy - offsetTop;
      const maxScale = dotMaxScale * (1 + (pressScale - 1) * press.value);
      const t = time * 0.001;

      ctx.clearRect(0, 0, width, height);
      const cols = Math.ceil(width / spacing);
      const rows = Math.ceil(height / spacing);
      const startX = (width - cols * spacing) * 0.5;
      const startY = (height - rows * spacing) * 0.5;

      // Clean up expired ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        if (time - ripples[i].start > 1400) ripples.splice(i, 1);
      }

      const energies = connectLines ? new Float32Array((rows + 1) * (cols + 1)) : null;

      for (let row = 0; row <= rows; row++) {
        const y = startY + row * spacing;
        for (let col = 0; col <= cols; col++) {
          const x = startX + col * spacing;
          let influence = 0;

          if (hasPointer && hover.value > 0.002) {
            const d = Math.hypot(x - px, y - py);
            const raw = Math.max(0, 1 - d / radius);
            influence = raw * raw * hover.value;
          }

          if (allowMotion && ambientWave) {
            const waveA = Math.sin(col * 0.28 + row * 0.16 - t * 1.15);
            const waveB = Math.cos(col * 0.15 - row * 0.24 + t * 0.8);
            const combined = Math.max(0, (waveA * waveB + 0.15) * 0.42);
            influence = Math.max(influence, combined);
          }

          if (allowMotion && ripples.length > 0) {
            for (let ri = 0; ri < ripples.length; ri++) {
              const rp = ripples[ri];
              const age = (time - rp.start) / 1000;
              const ringR = age * Math.max(width, height) * 0.48;
              const dist = Math.hypot(x - rp.x, y - rp.y);
              const band = Math.max(0, 1 - Math.abs(dist - ringR) / (spacing * 2.8));
              const fade = Math.max(0, 1 - age / 1.4);
              influence = Math.max(influence, band * band * fade * 0.95);
            }
          }

          if (energies) energies[row * (cols + 1) + col] = influence;

          const s = size * (1 + (maxScale - 1) * influence);
          ctx.fillStyle = mix(influence);
          if (shape === "square") {
            ctx.fillRect(x - s / 2, y - s / 2, s, s);
          } else {
            ctx.beginPath();
            ctx.arc(x, y, s / 2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      if (connectLines && energies) {
        const stride = cols + 1;
        ctx.lineWidth = 1;
        for (let row = 0; row <= rows; row++) {
          const y = startY + row * spacing;
          for (let col = 0; col <= cols; col++) {
            const e0 = energies[row * stride + col];
            if (e0 < 0.26) continue;
            const x = startX + col * spacing;

            if (col < cols) {
              const eR = energies[row * stride + col + 1];
              const strength = Math.min(e0, eR);
              if (strength > 0.22) {
                ctx.strokeStyle = activeRgba((strength - 0.18) * 0.55);
                ctx.beginPath();
                ctx.moveTo(x, y);
                ctx.lineTo(x + spacing, y);
                ctx.stroke();
              }
            }

            if (row < rows) {
              const eD = energies[(row + 1) * stride + col];
              const strength = Math.min(e0, eD);
              if (strength > 0.22) {
                ctx.strokeStyle = activeRgba((strength - 0.18) * 0.55);
                ctx.beginPath();
                ctx.moveTo(x, y);
                ctx.lineTo(x, y + spacing);
                ctx.stroke();
              }
            }

            if (col < cols && row < rows && e0 > 0.45) {
              const eDiag = energies[(row + 1) * stride + col + 1];
              const strength = Math.min(e0, eDiag);
              if (strength > 0.42) {
                ctx.strokeStyle = activeRgba((strength - 0.35) * 0.4);
                ctx.beginPath();
                ctx.moveTo(x, y);
                ctx.lineTo(x + spacing, y + spacing);
                ctx.stroke();
              }
            }
          }
        }
      }
    };

    const tick = (time: number) => {
      raf = 0;
      if (!visible) return;
      const delta = Math.min((time - lastTime) / 1000, 0.1);
      lastTime = time;
      updateEase(hover, time);
      updateEase(press, time);
      if (!easeDuration) {
        pointer.cx = pointer.x;
        pointer.cy = pointer.y;
      } else {
        const k = 1 - Math.exp((-delta * 6) / easeDuration);
        pointer.cx += (pointer.x - pointer.cx) * k;
        pointer.cy += (pointer.y - pointer.cy) * k;
      }
      render(time);
      const needsAnim = ambientWave || ripples.length > 0 || pointer.active || hover.value > 0.002 || press.value > 0.002;
      if (allowMotion && needsAnim) {
        raf = requestAnimationFrame(tick);
      }
    };

    const start = () => {
      if (allowMotion && !raf && visible) {
        lastTime = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const updateBounds = () => {
      const rect = el.getBoundingClientRect();
      offsetLeft = rect.left;
      offsetTop = rect.top;
      return rect;
    };

    const resize = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      size = toPx(dotSize);
      spacing = Math.max(8, size + toPx(gap));
      radius = spacing * hoverRadius;
      const rect = updateBounds();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      render(performance.now());
      start();
    };

    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      const inside =
        pointer.x >= offsetLeft &&
        pointer.x <= offsetLeft + width &&
        pointer.y >= offsetTop &&
        pointer.y <= offsetTop + height;
      if (inside !== pointer.active) {
        pointer.active = inside;
        setEase(hover, +inside);
        if (inside) {
          pointer.cx = pointer.x;
          pointer.cy = pointer.y;
        } else {
          setEase(press, 0);
        }
      }
      start();
    };

    const onDown = (e: PointerEvent) => {
      if (!allowMotion) return;
      const rx = e.clientX - offsetLeft;
      const ry = e.clientY - offsetTop;
      if (rx >= 0 && rx <= width && ry >= 0 && ry <= height) {
        ripples.push({ x: rx, y: ry, start: performance.now() });
        if (hasPointer && pointer.active) setEase(press, 1);
        start();
      }
    };

    const onUp = () => setEase(press, 0);

    if (hasPointer) {
      window.addEventListener("pointermove", onMove, { passive: true });
    }
    if (allowMotion) {
      window.addEventListener("pointerdown", onDown, { passive: true });
      window.addEventListener("pointerup", onUp, { passive: true });
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        updateBounds();
        if (allowMotion) start();
        else render(performance.now());
      }
    });
    const ro = new ResizeObserver(resize);
    io.observe(el);
    ro.observe(el);
    resize();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [gap, dotSize, shape, colorInactive, colorActive, dotMaxScale, pressScale, hoverRadius, easeDuration, ambientWave, connectLines]);

  return (
    <div ref={ref} aria-hidden="true" className={cn("pointer-events-none absolute inset-0 size-full", className)}>
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 size-full" />
    </div>
  );
};

export default InteractiveDotsBackground;
