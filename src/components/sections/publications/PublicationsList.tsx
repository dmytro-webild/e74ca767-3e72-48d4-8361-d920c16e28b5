import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLenis } from "lenis/react";
import { ArrowUpRight, BookOpen, FileText, X } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const FOCUSABLE_SELECTOR =
  'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

export type PublicationItem = {
  id: string;
  title: string;
  year: string;
  authors?: string;
  venue?: string;
};

export type StandalonePaper = {
  id: string;
  label: string;
  title: string;
  authors?: string;
  summary?: string;
};

type PublicationsListProps = {
  heavyTitle?: string;
  serifTitle?: string;
  description?: string;
  scholarLabel?: string;
  scholarHref?: string;
  standalonePapers?: StandalonePaper[];
  items?: PublicationItem[];
  ariaLabel?: string;
  className?: string;
};

const PublicationsList = ({
  heavyTitle = "Research",
  serifTitle = "Publications",
  description,
  scholarLabel = "View Google Scholar Profile",
  scholarHref,
  standalonePapers = [],
  items = [],
  ariaLabel,
  className,
}: PublicationsListProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const lenis = useLenis();
  const lenisRef = useRef(lenis);
  useEffect(() => {
    lenisRef.current = lenis;
  }, [lenis]);
  const [selectedYear, setSelectedYear] = useState<string>("All");
  const [activePaper, setActivePaper] = useState<StandalonePaper | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const dialogTitleId = useId();
  const dialogSummaryId = useId();

  const closePanel = useCallback(() => {
    setActivePaper(null);
  }, []);

  const openPanel = useCallback((paper: StandalonePaper, triggerEl: HTMLElement) => {
    triggerRef.current = triggerEl;
    setActivePaper(paper);
  }, []);

  useEffect(() => {
    if (!activePaper) return;
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    const activeLenis = lenisRef.current;
    activeLenis?.stop();

    const triggerEl = triggerRef.current;
    const frame = requestAnimationFrame(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closePanel();
        return;
      }
      if (e.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;
      const focusables = Array.from(
        panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter((el) => !el.closest("[inert]") && el.getClientRects().length > 0);
      if (focusables.length === 0) {
        e.preventDefault();
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const current = document.activeElement as HTMLElement | null;
      if (!current || !panel.contains(current)) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && current === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && current === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKeyDown);
      root.style.overflow = prevOverflow;
      activeLenis?.start();
      if (triggerEl?.isConnected) {
        triggerEl.focus({ preventScroll: true });
      }
      triggerRef.current = null;
    };
  }, [activePaper, closePanel]);

  const yearOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of items) {
      counts.set(item.year, (counts.get(item.year) ?? 0) + 1);
    }
    const years = Array.from(counts.keys()).sort((a, b) => Number(b) - Number(a));
    return [
      { label: "All", count: items.length },
      ...years.map((year) => ({ label: year, count: counts.get(year) ?? 0 })),
    ];
  }, [items]);

  const indexedItems = useMemo(
    () => items.map((item, idx) => ({ item, index: idx + 1 })),
    [items],
  );

  const visibleItems = useMemo(
    () =>
      selectedYear === "All"
        ? indexedItems
        : indexedItems.filter(({ item }) => item.year === selectedYear),
    [indexedItems, selectedYear],
  );

  if (items.length === 0 && standalonePapers.length === 0) return null;

  return (
    <section
      aria-label={ariaLabel ?? [heavyTitle, serifTitle].filter(Boolean).join(" ")}
      className={cn("relative py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="mb-[clamp(2rem,5vw,3.5rem)] flex flex-col gap-[clamp(1.25rem,2.4vw,1.75rem)] lg:flex-row lg:items-end lg:justify-between">
          <JetexTitle heavy={heavyTitle} serif={serifTitle} />
          <div className="flex max-w-[28rem] flex-col items-start gap-4">
            {description && (
              <p className="text-pretty text-[length:var(--text-body)] leading-[1.5] text-muted-foreground">
                {description}
              </p>
            )}
            {scholarHref && (
              <a
                href={scholarHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary !min-h-[2.625rem]"
              >
                <BookOpen className="size-4" aria-hidden="true" />
                {scholarLabel}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {standalonePapers.length > 0 && (
          <div className="mb-[clamp(2rem,4vw,3rem)] flex flex-col gap-4">
            {standalonePapers.map((paper, idx) => (
              <ColorBlockReveal
                key={paper.id}
                flow
                direction="right"
                colorClassName="bg-current"
                delay={idx * 0.06}
                inViewMargin="0px"
                className="rounded-[var(--radius-card)]"
                contentClassName="rounded-[var(--radius-card)]"
              >
                {paper.summary ? (
                  <article className="kit-card group relative flex w-full flex-col items-start gap-3 overflow-hidden rounded-[var(--radius-card)] border border-accent/35 p-[clamp(1.25rem,2.6vw,2rem)] text-left transition-[border-color,background-color,box-shadow] duration-200 hover:border-accent/70 hover:bg-card/90 hover:shadow-[0_12px_36px_-10px_color-mix(in_srgb,var(--deep)_85%,transparent)] focus-within:border-accent/70 focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-accent">
                    <div className="flex w-full flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full border border-accent/40 bg-accent/12 px-2.5 py-1 font-mono text-[length:var(--text-label)] uppercase tracking-[0.12em] text-accent">
                        {paper.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className="inline-flex items-center gap-1.5 font-mono text-[length:var(--text-label)] uppercase tracking-[0.14em] text-foreground/70 transition-colors duration-200 group-hover:text-accent"
                      >
                        <FileText className="size-3.5" aria-hidden="true" />
                        <span>Read summary</span>
                        <ArrowUpRight
                          className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                    <h3 className="text-balance font-sans text-[clamp(1.15rem,1.55vw,1.4rem)] font-semibold normal-case leading-[1.3] tracking-[-0.015em] text-foreground transition-colors duration-200 [font-stretch:normal] group-hover:text-accent">
                      <button
                        type="button"
                        aria-haspopup="dialog"
                        aria-expanded={activePaper?.id === paper.id}
                        onClick={(e) => openPanel(paper, e.currentTarget)}
                        className="cursor-pointer touch-manipulation text-left before:absolute before:inset-0 before:z-10 before:content-[''] focus-visible:outline-none"
                      >
                        {paper.title}
                        <span className="sr-only"> — read summary</span>
                      </button>
                    </h3>
                    {paper.authors && (
                      <p className="text-[length:var(--text-small)] leading-[1.45] text-foreground/75 [overflow-wrap:anywhere]">
                        {paper.authors}
                      </p>
                    )}
                  </article>
                ) : (
                  <article className="kit-card relative flex flex-col items-start gap-3 overflow-hidden rounded-[var(--radius-card)] border border-accent/35 p-[clamp(1.25rem,2.6vw,2rem)]">
                    <span className="rounded-full border border-accent/40 bg-accent/12 px-2.5 py-1 font-mono text-[length:var(--text-label)] uppercase tracking-[0.12em] text-accent">
                      {paper.label}
                    </span>
                    <h3 className="text-balance font-sans text-[clamp(1.15rem,1.55vw,1.4rem)] font-semibold normal-case leading-[1.3] tracking-[-0.015em] text-foreground [font-stretch:normal]">
                      {paper.title}
                    </h3>
                    {paper.authors && (
                      <p className="text-[length:var(--text-small)] leading-[1.45] text-foreground/75 [overflow-wrap:anywhere]">
                        {paper.authors}
                      </p>
                    )}
                  </article>
                )}
              </ColorBlockReveal>
            ))}
          </div>
        )}

        {standalonePapers.length > 0 && items.length > 0 && (
          <p className="mb-3 font-mono text-[length:var(--text-label)] uppercase tracking-[0.14em] text-muted-foreground">
            Google Scholar Articles
          </p>
        )}

        {items.length > 0 && (
          <>
            <div className="mb-[clamp(1.5rem,3vw,2.25rem)] flex flex-wrap items-center justify-between gap-4">
          <div role="tablist" aria-label="Filter publications by year" className="flex flex-wrap items-center gap-2">
            {yearOptions.map((option) => {
              const active = selectedYear === option.label;
              return (
                <button
                  key={option.label}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedYear(option.label)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[length:var(--text-label)] uppercase tracking-[0.14em] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                    active
                      ? "border-accent/60 bg-accent/15 text-accent"
                      : "border-border/80 bg-card/40 text-muted-foreground hover:border-foreground/35 hover:text-foreground",
                  )}
                >
                  <span>{option.label}</span>
                  <span className={cn("opacity-70", active && "text-accent")}>
                    {option.count}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[0.14em] text-muted-foreground">
            {visibleItems.length === items.length
              ? `${items.length} Publications`
              : `${visibleItems.length} of ${items.length} Publications`}
          </p>
        </div>

        <ol className="flex flex-col border-b border-border/70">
          {visibleItems.map(({ item, index }, position) => (
            <li
              key={item.id}
              className="group relative grid grid-cols-[2.25rem_minmax(0,1fr)] items-baseline gap-x-4 gap-y-2 py-[clamp(1.125rem,2.2vw,1.6rem)] transition-colors duration-200 hover:bg-card/40 sm:px-3 lg:grid-cols-[3.5rem_minmax(0,1fr)_auto] lg:gap-x-6"
            >
              <motion.div
                aria-hidden="true"
                initial={reduce ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: kit.base,
                  ease: kit.easeInOut,
                  delay: Math.min(position * 0.03, 0.24),
                }}
                className="absolute inset-x-0 top-0 h-px origin-left bg-border/80 transition-colors duration-200 group-hover:bg-accent/45"
              />

              <span
                aria-hidden="true"
                className="font-serif text-[length:var(--text-body-lg)] italic leading-none text-accent/75 transition-colors duration-200 group-hover:text-accent"
              >
                {String(index).padStart(2, "0")}
              </span>

              <div className="flex min-w-0 flex-col gap-1.5">
                <h3 className="text-balance font-sans text-[clamp(1rem,1.25vw,1.18rem)] font-semibold normal-case leading-[1.35] tracking-[-0.01em] text-foreground [font-stretch:normal]">
                  {item.title}
                </h3>
                {(item.authors || item.venue) && (
                  <div className="flex flex-col gap-0.5 text-[length:var(--text-small)] leading-[1.45]">
                    {item.authors && (
                      <p className="text-foreground/75 [overflow-wrap:anywhere]">{item.authors}</p>
                    )}
                    {item.venue && (
                      <p className="italic text-muted-foreground [overflow-wrap:anywhere]">{item.venue}</p>
                    )}
                  </div>
                )}
              </div>

              <div className="col-start-2 mt-1 lg:col-start-3 lg:mt-0 lg:justify-self-end">
                <span className="inline-flex items-center rounded-full border border-border/80 bg-card/70 px-3 py-1 font-mono text-[length:var(--text-label)] font-semibold uppercase leading-none tracking-[0.16em] text-foreground/90 whitespace-nowrap transition-colors duration-200 group-hover:border-accent/45 group-hover:text-accent">
                  {item.year}
                </span>
              </div>
            </li>
          ))}
        </ol>
          </>
        )}

        {scholarHref && (
          <ColorBlockReveal
            flow
            direction="right"
            colorClassName="bg-current"
            delay={0.08}
            className="mt-[clamp(1.75rem,3.5vw,2.75rem)] rounded-[var(--radius-card)]"
            contentClassName="kit-card flex flex-col items-start justify-between gap-4 rounded-[var(--radius-card)] border border-accent/35 p-[clamp(1.25rem,2.6vw,2rem)] sm:flex-row sm:items-center"
          >
            <div className="flex flex-col gap-1">
              <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[0.14em] text-accent">
                Full Publication Record
              </p>
              <p className="text-pretty font-serif text-[clamp(1.15rem,1.6vw,1.45rem)] italic leading-[1.25] text-foreground/90">
                Explore the complete list on Google Scholar.
              </p>
            </div>
            <a
              href={scholarHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-link shrink-0 text-foreground hover:text-accent"
            >
              {scholarLabel}
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </ColorBlockReveal>
        )}
      </div>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {activePaper && (
              <motion.div
                key={activePaper.id}
                role="presentation"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduce ? 0.12 : 0.25 }}
                onClick={closePanel}
                className="fixed inset-0 z-[130] flex items-center justify-center bg-deep/80 p-4 backdrop-blur-md sm:p-6"
              >
                <motion.div
                  ref={panelRef}
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby={dialogTitleId}
                  aria-describedby={dialogSummaryId}
                  data-lenis-prevent
                  initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 10 }}
                  transition={{ duration: reduce ? 0.12 : 0.35, ease: kit.ease }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative flex max-h-[min(88svh,44rem)] w-full max-w-[44rem] flex-col overflow-hidden rounded-[var(--radius-card)] border border-accent/35 bg-card text-foreground shadow-[0_28px_80px_-20px_color-mix(in_srgb,var(--deep)_95%,transparent)]"
                >
                  <div className="flex items-start justify-between gap-4 border-b border-border/80 px-[clamp(1.25rem,3vw,2rem)] pb-4 pt-[clamp(1.25rem,3vw,2rem)]">
                    <div className="flex min-w-0 flex-col items-start gap-2.5">
                      <span className="rounded-full border border-accent/40 bg-accent/12 px-2.5 py-1 font-mono text-[length:var(--text-label)] uppercase tracking-[0.12em] text-accent">
                        {activePaper.label}
                      </span>
                      <h2
                        id={dialogTitleId}
                        className="text-balance font-sans text-[clamp(1.15rem,1.6vw,1.45rem)] font-semibold normal-case leading-[1.3] tracking-[-0.015em] text-foreground [font-stretch:normal]"
                      >
                        {activePaper.title}
                      </h2>
                      {activePaper.authors && (
                        <p className="text-[length:var(--text-small)] leading-[1.45] text-foreground/80 [overflow-wrap:anywhere]">
                          {activePaper.authors}
                        </p>
                      )}
                    </div>
                    <button
                      ref={closeButtonRef}
                      type="button"
                      onClick={closePanel}
                      aria-label="Close summary panel"
                      className="inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-background/40 text-foreground/80 transition-colors duration-200 hover:border-accent/60 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      <X className="size-4" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="flex-1 overflow-y-auto px-[clamp(1.25rem,3vw,2rem)] py-[clamp(1.25rem,3vw,1.75rem)]">
                    <p className="mb-3 font-mono text-[length:var(--text-label)] uppercase tracking-[0.14em] text-accent">
                      Summary
                    </p>
                    <p
                      id={dialogSummaryId}
                      className="text-pretty text-[length:var(--text-body)] leading-[1.68] text-foreground/90"
                    >
                      {activePaper.summary}
                    </p>
                  </div>

                  <div className="flex items-center justify-end border-t border-border/80 px-[clamp(1.25rem,3vw,2rem)] py-4">
                    <button
                      type="button"
                      onClick={closePanel}
                      className="btn-secondary !min-h-[2.625rem]"
                    >
                      Close
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
};

export default PublicationsList;
