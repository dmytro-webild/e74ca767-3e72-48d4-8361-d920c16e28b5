import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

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
  const [selectedYear, setSelectedYear] = useState<string>("All");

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
                className="rounded-[var(--radius-card)]"
                contentClassName="kit-card relative overflow-hidden rounded-[var(--radius-card)] border border-accent/35 p-[clamp(1.25rem,2.6vw,2rem)]"
              >
                <article className="flex flex-col items-start gap-3">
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
    </section>
  );
};

export default PublicationsList;
