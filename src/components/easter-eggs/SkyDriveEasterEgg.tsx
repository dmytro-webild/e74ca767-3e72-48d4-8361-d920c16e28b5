"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Cloud, Sparkles, X } from "lucide-react";
import { SKYDRIVE_OPEN_EVENT, SKYDRIVE_SECRET_WORD } from "./skyDriveEvent";

export default function SkyDriveEasterEgg() {
  const reduce = useReducedMotion() ?? false;
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let buffer = "";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }

      const target = e.target as HTMLElement | null;
      const isEditable =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);
      if (isEditable || e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key.length === 1) {
        buffer = (buffer + e.key.toLowerCase()).slice(-SKYDRIVE_SECRET_WORD.length);
        if (buffer === SKYDRIVE_SECRET_WORD) {
          buffer = "";
          setOpen(true);
        }
      }
    };

    const onOpenEvent = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener(SKYDRIVE_OPEN_EVENT, onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(SKYDRIVE_OPEN_EVENT, onOpenEvent);
    };
  }, []);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="SkyDrive Easter Egg"
          initial={reduce ? { opacity: 0 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0.15 : 0.3 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-deep/75 px-4 backdrop-blur-md"
        >
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: reduce ? 0.15 : 0.45, ease: [0.19, 1, 0.22, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[30rem] overflow-hidden rounded-[var(--radius-card)] border border-sky-300/35 bg-[#071122]/95 p-6 text-foreground shadow-[0_28px_80px_-20px_rgba(0,0,0,0.9),0_0_50px_-10px_rgba(56,189,248,0.35)] sm:p-8"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-sky-400/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -left-16 size-48 rounded-full bg-accent/15 blur-3xl"
            />

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close SkyDrive easter egg"
              className="absolute right-4 top-4 inline-flex size-8 items-center justify-center rounded-full border border-foreground/15 bg-foreground/5 text-foreground/70 transition-colors hover:border-sky-300/60 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
            >
              <X className="size-4" aria-hidden="true" />
            </button>

            <div className="relative z-10 flex flex-col gap-4">
              <div className="flex w-fit items-center gap-2 rounded-full border border-sky-300/30 bg-sky-400/10 px-3 py-1 font-mono text-[length:var(--text-label)] uppercase tracking-[0.16em] text-sky-200">
                <Sparkles className="size-3.5 text-sky-300" aria-hidden="true" />
                <span>Easter Egg Unlocked</span>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-[var(--radius-image)] border border-sky-300/35 bg-gradient-to-br from-sky-400/25 to-blue-600/15 text-sky-200">
                  <Cloud className="size-6" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-[family-name:var(--font-heading)] text-[clamp(1.4rem,2.6vw,1.9rem)] font-bold uppercase leading-none tracking-[-0.02em] text-white">
                    SkyDrive
                  </h2>
                  <p className="mt-1 font-serif text-[length:var(--text-body-lg)] italic leading-none text-sky-200/85">
                    Legacy cloud nostalgia meets modern AI.
                  </p>
                </div>
              </div>

              <p className="text-[length:var(--text-small)] leading-[1.6] text-foreground/80">
                Before OneDrive and multi-tenant GCP landing zones, there was SkyDrive. You found the hidden cloud node tucked between GCP, Agentic AI, Cloud Security, and OpenAI.
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {["GCP", "Agentic AI", "Cloud Security", "OpenAI", "SkyDrive"].map((chip) => (
                  <span
                    key={chip}
                    className={`rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] ${
                      chip === "SkyDrive"
                        ? "border-sky-300/60 bg-sky-400/20 text-sky-100"
                        : "border-foreground/15 bg-foreground/5 text-foreground/70"
                    }`}
                  >
                    {chip}
                  </span>
                ))}
              </div>

              <div className="mt-2 flex items-center justify-between border-t border-foreground/10 pt-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-foreground/50">
                  Type &ldquo;skydrive&rdquo; anytime
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="btn-secondary !min-h-[2.25rem] !px-4 !text-xs border-sky-300/40 text-sky-100 hover:border-sky-300"
                >
                  Back to Cloud
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
