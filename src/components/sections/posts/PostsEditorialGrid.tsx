import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import { useKitMotion } from "@/components/kit/kitMotion";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type EditorialPost = {
  id: string;
  tag: string;
  readTime?: string;
  title: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
  href: string;
  linkLabel?: string;
};

export type FeaturedTalk = {
  badge: string;
  meta: string;
  title: string;
  summary: string;
  details: string;
  topics: string[];
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

type PostsEditorialGridProps = {
  heavyTitle?: string;
  serifTitle?: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  featuredTalk?: FeaturedTalk;
  items?: EditorialPost[];
  ariaLabel?: string;
  className?: string;
};

const PostsEditorialGrid = ({
  heavyTitle = "Technical",
  serifTitle = "Insights",
  description,
  ctaLabel = "Follow on LinkedIn",
  ctaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
  featuredTalk,
  items = [],
  ariaLabel,
  className,
}: PostsEditorialGridProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  if (items.length === 0) return null;

  return (
    <section
      aria-label={ariaLabel ?? [heavyTitle, serifTitle].filter(Boolean).join(" ")}
      className={cn("relative py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="mb-[clamp(2rem,5vw,4rem)] flex flex-col gap-[clamp(1.25rem,2.4vw,1.75rem)] lg:flex-row lg:items-end lg:justify-between">
          <JetexTitle heavy={heavyTitle} serif={serifTitle} />
          <div className="flex max-w-[26rem] flex-col items-start gap-4">
            {description && (
              <p className="text-pretty text-[length:var(--text-body)] leading-[1.5] text-muted-foreground">
                {description}
              </p>
            )}
            {(ctaHref || secondaryCtaHref) && (
              <div className="flex flex-wrap items-center gap-5">
                {ctaHref && (
                  <a
                    href={ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-link"
                  >
                    {ctaLabel}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                )}
                {secondaryCtaHref && secondaryCtaLabel && (
                  <a
                    href={secondaryCtaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-link text-foreground/80 hover:text-accent"
                  >
                    {secondaryCtaLabel}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        {featuredTalk && (
          <ColorBlockReveal
            flow
            direction="right"
            colorClassName="bg-current"
            delay={0.04}
            className="mb-[var(--gap)] rounded-[var(--radius-card)]"
            contentClassName="kit-card relative overflow-hidden rounded-[var(--radius-card)] border border-accent/35 p-[clamp(1.5rem,3vw,2.5rem)]"
          >
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-center">
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full border border-accent/40 bg-accent/12 px-2.5 py-1 font-mono text-[length:var(--text-label)] uppercase tracking-[0.12em] text-accent">
                    {featuredTalk.badge}
                  </span>
                  <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[0.14em] text-muted-foreground">
                    {featuredTalk.meta}
                  </span>
                </div>
                <h3 className="text-balance text-[clamp(1.35rem,2.1vw,1.9rem)] font-bold normal-case leading-[1.15] tracking-[-0.015em] text-foreground">
                  {featuredTalk.title}
                </h3>
                <p className="text-pretty text-[length:var(--text-small)] leading-[1.6] text-foreground/85">
                  {featuredTalk.summary}
                </p>
              </div>
              <div className="flex flex-col gap-4 border-t border-border/70 pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <p className="text-pretty text-[length:var(--text-small)] leading-[1.55] text-muted-foreground">
                  {featuredTalk.details}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {featuredTalk.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-full border border-border bg-background/50 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-foreground/75"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <a
                    href={featuredTalk.primaryHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary !min-h-[2.5rem]"
                  >
                    {featuredTalk.primaryLabel}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                  {featuredTalk.secondaryHref && featuredTalk.secondaryLabel && (
                    <a
                      href={featuredTalk.secondaryHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-link text-foreground/80 hover:text-accent"
                    >
                      {featuredTalk.secondaryLabel}
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </ColorBlockReveal>
        )}

        <ul className="grid grid-cols-1 gap-[var(--gap)] md:grid-cols-2 lg:grid-cols-3">
          {items.map((post, index) => (
            <li key={post.id} className="min-w-0">
              <ColorBlockReveal
                flow
                direction="right"
                colorClassName="bg-current"
                delay={index * 0.08}
                className="group h-full rounded-[var(--radius-card)]"
                contentClassName="kit-card flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-border/70 transition-colors duration-300 hover:border-accent/45"
              >
                <a
                  href={post.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-deep">
                    <Media
                      src={post.imageSrc}
                      alt={post.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-deep/75 via-transparent to-transparent"
                    />
                    <p className="absolute left-3.5 top-3.5 rounded-full border border-foreground/20 bg-deep/75 px-2.5 py-1 font-mono text-[length:var(--text-label)] uppercase tracking-[0.12em] text-foreground backdrop-blur-sm">
                      {post.tag}
                    </p>
                  </div>

                  <motion.div
                    initial={reduce ? false : { opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: kit.base, ease: kit.ease, delay: 0.15 + index * 0.08 }}
                    className="flex flex-1 flex-col gap-3 p-[clamp(1.25rem,2.2vw,1.75rem)]"
                  >
                    <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[0.14em] text-muted-foreground">
                      {String(index + 1).padStart(2, "0")}{post.readTime ? ` · ${post.readTime}` : ""}
                    </p>
                    <h3 className="text-balance text-[clamp(1.15rem,1.45vw,1.35rem)] font-bold normal-case leading-[1.2] tracking-[-0.01em] text-foreground">
                      {post.title}
                    </h3>
                    <p className="text-pretty text-[length:var(--text-small)] leading-[1.55] text-muted-foreground">
                      {post.summary}
                    </p>
                    <div className="mt-auto flex items-center justify-between border-t border-border/70 pt-4 text-[length:var(--text-label)] font-mono uppercase tracking-[0.14em] text-foreground/80 transition-colors duration-200 group-hover:text-accent">
                      <span>{post.linkLabel ?? "Read Note"}</span>
                      <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </div>
                  </motion.div>
                </a>
              </ColorBlockReveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default PostsEditorialGrid;
