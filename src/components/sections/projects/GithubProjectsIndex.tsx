import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import { useKitMotion } from "@/components/kit/kitMotion";
import {
  GITHUB_OWNER_HANDLE,
  GITHUB_OWNER_URL,
  GITHUB_PROJECTS_SNAPSHOT,
  getGithubRepoUrl,
  type GithubProjectSnapshot,
} from "./githubProjectsData";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type GithubProjectsIndexProps = {
  items?: GithubProjectSnapshot[];
  ariaLabel?: string;
  className?: string;
};

const GithubProjectsIndex = ({
  items = GITHUB_PROJECTS_SNAPSHOT,
  ariaLabel = "GitHub projects at a glance",
  className,
}: GithubProjectsIndexProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  if (items.length === 0) return null;

  return (
    <section
      aria-label={ariaLabel}
      className={cn(
        "relative scroll-mt-[6rem] border-t border-border/70 bg-background py-[clamp(3.5rem,3rem+3vw,6rem)] text-foreground",
        className,
      )}
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="mb-[clamp(1.75rem,3.5vw,2.75rem)] flex flex-col gap-[clamp(1rem,2vw,1.5rem)] lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col items-start gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/12 px-3 py-1 font-mono text-[length:var(--text-label)] uppercase tracking-[0.14em] text-accent">
              <span>Selected</span>
              <span aria-hidden="true" className="size-1 rounded-full bg-accent/70" />
              <span>{items.length} pinned repos</span>
            </span>
            <JetexTitle
              heavy="GitHub projects"
              serif="at a glance"
              className="text-[length:var(--text-h2)] leading-[0.94]"
            />
          </div>

          <div className="flex max-w-[26rem] flex-col items-start gap-3">
            <p className="text-pretty text-[length:var(--text-small)] leading-[1.55] text-muted-foreground">
              Selected pinned repositories on{" "}
              <span className="text-foreground/90">github.com/{GITHUB_OWNER_HANDLE}</span>.
              Select any card to open the repository directly on GitHub.
            </p>
            <a
              href={GITHUB_OWNER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-link text-foreground hover:text-accent"
            >
              View GitHub Profile
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <ul
          aria-label="Selected pinned GitHub repositories"
          className="grid grid-cols-1 gap-[var(--gap)] sm:grid-cols-2 lg:grid-cols-3"
        >
          {items.map((project, index) => {
            const repoUrl = getGithubRepoUrl(project);
            const displayPath = `${GITHUB_OWNER_HANDLE}/${project.repo}`;

            return (
              <li key={project.id} className="min-w-0 scroll-mt-[6rem]">
                <ColorBlockReveal
                  flow
                  direction="right"
                  colorClassName="bg-current"
                  delay={Math.min(index * 0.05, 0.25)}
                  inViewMargin="0px"
                  className="h-full rounded-[var(--radius-card)]"
                  contentClassName="h-full rounded-[var(--radius-card)]"
                >
                  <article className="kit-card group relative flex h-full flex-col gap-3 overflow-hidden rounded-[var(--radius-card)] border border-border/80 p-[clamp(1.15rem,2vw,1.5rem)] transition-[border-color,background-color,box-shadow] duration-200 hover:border-accent/60 hover:bg-card/90 hover:shadow-[0_12px_36px_-10px_color-mix(in_srgb,var(--deep)_85%,transparent)] focus-within:border-accent/70 focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-accent motion-reduce:transition-none">
                    <motion.div
                      aria-hidden="true"
                      initial={reduce ? false : { scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={
                        reduce
                          ? { duration: 0 }
                          : {
                              duration: kit.base,
                              ease: kit.easeInOut,
                              delay: Math.min(index * 0.05, 0.25),
                            }
                      }
                      className="absolute inset-x-0 top-0 h-px origin-left bg-accent/35 transition-colors duration-200 group-hover:bg-accent/80 motion-reduce:transition-none"
                    />

                    <div className="flex items-center justify-between gap-3">
                      <span
                        aria-hidden="true"
                        className="font-serif text-[length:var(--text-body-lg)] italic leading-none text-accent/75 transition-colors duration-200 group-hover:text-accent motion-reduce:transition-none"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span
                        aria-hidden="true"
                        className="inline-flex items-center gap-1 font-mono text-[length:var(--text-label)] uppercase tracking-[0.14em] text-muted-foreground transition-colors duration-200 group-hover:text-accent motion-reduce:transition-none"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight
                          className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                          aria-hidden="true"
                        />
                      </span>
                    </div>

                    <h3 className="text-balance font-sans text-[clamp(1.1rem,1.4vw,1.3rem)] font-semibold normal-case leading-[1.25] tracking-[-0.015em] text-foreground transition-colors duration-200 [font-stretch:normal] group-hover:text-accent motion-reduce:transition-none">
                      <a
                        href={repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="before:absolute before:inset-0 before:z-10 before:content-[''] focus-visible:outline-none"
                      >
                        {project.repo}
                        <span className="sr-only"> (opens on GitHub in a new tab)</span>
                      </a>
                    </h3>

                    <p className="text-pretty text-[length:var(--text-small)] leading-[1.55] text-foreground/80">
                      {project.description}
                    </p>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-3">
                      <span className="truncate font-mono text-[length:var(--text-label)] tracking-[0.04em] text-muted-foreground">
                        {displayPath}
                      </span>
                      {project.area && (
                        <span className="rounded-full border border-border/80 bg-background/40 px-2 py-0.5 font-mono text-[length:var(--text-label)] uppercase tracking-[0.1em] text-foreground/75">
                          {project.area}
                        </span>
                      )}
                    </div>
                  </article>
                </ColorBlockReveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default GithubProjectsIndex;
