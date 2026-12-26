import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";
import { useKitMotion } from "@/components/kit/kitMotion";
import {
  GITHUB_OWNER_HANDLE,
  GITHUB_OWNER_URL,
  GITHUB_PROJECTS_SNAPSHOT,
  GITHUB_PROJECT_THEMES,
  getGithubRepoUrl,
  groupGithubProjectsByTheme,
  type GithubProjectSnapshot,
  type GithubProjectTheme,
  type GithubProjectThemeId,
} from "./githubProjectsData";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ThemeFilter = "all" | GithubProjectThemeId;

type GithubProjectsIndexProps = {
  items?: GithubProjectSnapshot[];
  themes?: GithubProjectTheme[];
  ariaLabel?: string;
  className?: string;
};

const GithubProjectsIndex = ({
  items = GITHUB_PROJECTS_SNAPSHOT,
  themes = GITHUB_PROJECT_THEMES,
  ariaLabel = "Selected public GitHub repositories",
  className,
}: GithubProjectsIndexProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const [activeTheme, setActiveTheme] = useState<ThemeFilter>("all");

  const groups = useMemo(
    () => groupGithubProjectsByTheme(items, themes),
    [items, themes],
  );

  const visibleGroups = useMemo(
    () =>
      activeTheme === "all"
        ? groups
        : groups.filter((group) => group.id === activeTheme),
    [activeTheme, groups],
  );

  if (items.length === 0) return null;

  return (
    <section
      aria-label={ariaLabel}
      className={cn(
        "relative scroll-mt-[6rem] border-t border-border/70 bg-background py-[clamp(2.75rem,2.25rem+2.5vw,4.5rem)] text-foreground",
        className,
      )}
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="mb-[clamp(1.5rem,2.75vw,2.25rem)] flex flex-col gap-[clamp(1rem,2vw,1.5rem)] lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col items-start gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/12 px-3 py-1 font-mono text-[length:var(--text-label)] uppercase tracking-[0.14em] text-accent">
              <span>Selected</span>
              <span aria-hidden="true" className="size-1 rounded-full bg-accent/70" />
              <span>{items.length} public repos</span>
              <span aria-hidden="true" className="size-1 rounded-full bg-accent/70" />
              <span>{groups.length} themes</span>
            </span>
            <JetexTitle
              heavy="Repository"
              serif="catalog"
              inViewMargin="0px"
              className="text-[length:var(--text-h2)] leading-[0.94]"
            />
          </div>

          <div className="flex max-w-[30rem] flex-col items-start gap-3">
            <p className="text-pretty text-[length:var(--text-small)] leading-[1.55] text-muted-foreground">
              Curated public repositories from{" "}
              <span className="text-foreground/90">github.com/{GITHUB_OWNER_HANDLE}</span>{" "}
              grouped by theme. Descriptions state each repository&apos;s scope and limits;
              listing here does not imply sole authorship, completeness, live deployment,
              benchmark results, or security guarantees.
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

        <div
          role="group"
          aria-label="Filter repositories by theme"
          className="mb-[clamp(1.75rem,3vw,2.5rem)] flex flex-wrap items-center gap-2 border-y border-border/60 py-3"
        >
          <button
            type="button"
            aria-pressed={activeTheme === "all"}
            onClick={() => setActiveTheme("all")}
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[length:var(--text-label)] uppercase tracking-[0.12em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none",
              activeTheme === "all"
                ? "border-accent/80 bg-accent/18 text-accent"
                : "border-border/80 bg-card/55 text-muted-foreground hover:border-foreground/40 hover:text-foreground",
            )}
          >
            <span>All themes</span>
            <span className="opacity-75">{items.length}</span>
          </button>

          {groups.map((group) => {
            const isSelected = activeTheme === group.id;
            return (
              <button
                key={group.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveTheme(group.id)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[length:var(--text-label)] uppercase tracking-[0.12em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none",
                  isSelected
                    ? "border-accent/80 bg-accent/18 text-accent"
                    : "border-border/80 bg-card/55 text-muted-foreground hover:border-foreground/40 hover:text-foreground",
                )}
              >
                <span>{group.label}</span>
                <span className="opacity-75">{group.items.length}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-[clamp(2.25rem,3.5vw,3.25rem)]">
          {visibleGroups.map((group) => {
            const groupIndex = groups.findIndex((entry) => entry.id === group.id);
            const headingId = `repo-theme-${group.id}`;

            return (
              <section
                key={group.id}
                id={headingId}
                aria-labelledby={`${headingId}-title`}
                className="scroll-mt-[6.5rem]"
              >
                <div className="mb-[clamp(1rem,1.8vw,1.35rem)] flex flex-col gap-2 border-b border-border/60 pb-3 sm:flex-row sm:items-end sm:justify-between">
                  <div className="flex max-w-[44rem] flex-col gap-1.5">
                    <div className="flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className="font-serif text-[length:var(--text-body-lg)] italic leading-none text-accent/80"
                      >
                        {String(groupIndex + 1).padStart(2, "0")}
                      </span>
                      <h3
                        id={`${headingId}-title`}
                        className="text-balance font-sans text-[clamp(1.15rem,1.45vw,1.35rem)] font-semibold normal-case leading-[1.2] tracking-[-0.015em] text-foreground [font-stretch:normal]"
                      >
                        {group.label}
                      </h3>
                    </div>
                    <p className="text-pretty text-[length:var(--text-small)] leading-[1.5] text-muted-foreground">
                      {group.summary}
                    </p>
                  </div>

                  <span className="w-fit shrink-0 rounded-full border border-border/80 bg-card/60 px-2.5 py-1 font-mono text-[length:var(--text-label)] uppercase tracking-[0.12em] text-muted-foreground">
                    {group.items.length} {group.items.length === 1 ? "repo" : "repos"}
                  </span>
                </div>

                <ul
                  aria-label={`${group.label} repositories`}
                  className="grid grid-cols-1 gap-[clamp(0.75rem,1.2vw,1rem)] sm:grid-cols-2 lg:grid-cols-3"
                >
                  {group.items.map((project, index) => {
                    const repoUrl = getGithubRepoUrl(project);
                    const displayPath = `${GITHUB_OWNER_HANDLE}/${project.repo}`;

                    return (
                      <motion.li
                        key={project.id}
                        initial={reduce ? false : { opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={
                          reduce
                            ? { duration: 0 }
                            : {
                                duration: 0.45,
                                ease: kit.ease,
                                delay: Math.min(index * 0.04, 0.2),
                              }
                        }
                        className="min-w-0 scroll-mt-[6rem]"
                      >
                        <article className="kit-card group relative flex h-full flex-col gap-2.5 overflow-hidden rounded-[var(--radius-card)] border border-border/80 p-[clamp(0.95rem,1.5vw,1.25rem)] transition-[border-color,background-color,box-shadow] duration-200 hover:border-accent/60 hover:bg-card/90 hover:shadow-[0_12px_36px_-10px_color-mix(in_srgb,var(--deep)_85%,transparent)] focus-within:border-accent/70 focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-accent motion-reduce:transition-none">
                          <motion.div
                            aria-hidden="true"
                            initial={reduce ? false : { scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true, amount: 0.35 }}
                            transition={
                              reduce
                                ? { duration: 0 }
                                : {
                                    duration: kit.base,
                                    ease: kit.easeInOut,
                                    delay: Math.min(index * 0.04, 0.2),
                                  }
                            }
                            className="absolute inset-x-0 top-0 h-px origin-left bg-accent/35 transition-colors duration-200 group-hover:bg-accent/80 motion-reduce:transition-none"
                          />

                          <div className="flex items-center justify-between gap-2">
                            {project.status ? (
                              <span className="rounded-full border border-border/80 bg-background/45 px-2 py-0.5 font-mono text-[length:var(--text-label)] uppercase tracking-[0.09em] text-foreground/75">
                                {project.status}
                              </span>
                            ) : (
                              <span
                                aria-hidden="true"
                                className="font-mono text-[length:var(--text-label)] uppercase tracking-[0.12em] text-muted-foreground"
                              >
                                Repo
                              </span>
                            )}
                            <span
                              aria-hidden="true"
                              className="inline-flex shrink-0 items-center gap-1 font-mono text-[length:var(--text-label)] uppercase tracking-[0.12em] text-muted-foreground transition-colors duration-200 group-hover:text-accent motion-reduce:transition-none"
                            >
                              <span>GitHub</span>
                              <ArrowUpRight
                                className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                                aria-hidden="true"
                              />
                            </span>
                          </div>

                          <h4 className="text-balance font-sans text-[clamp(1rem,1.25vw,1.15rem)] font-semibold normal-case leading-[1.25] tracking-[-0.015em] text-foreground transition-colors duration-200 [font-stretch:normal] group-hover:text-accent motion-reduce:transition-none">
                            <a
                              href={repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="break-words before:absolute before:inset-0 before:z-10 before:content-[''] focus-visible:outline-none"
                            >
                              {project.repo}
                              <span className="sr-only"> (opens on GitHub in a new tab)</span>
                            </a>
                          </h4>

                          <p className="text-pretty text-[length:var(--text-small)] leading-[1.5] text-foreground/80">
                            {project.description}
                          </p>

                          <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t border-border/60 pt-2.5">
                            <span className="min-w-0 truncate font-mono text-[length:var(--text-label)] tracking-[0.03em] text-muted-foreground">
                              {displayPath}
                            </span>

                            {project.externalLinks && project.externalLinks.length > 0 && (
                              <div className="relative z-20 flex flex-wrap items-center gap-2">
                                {project.externalLinks.map((link) => (
                                  <a
                                    key={`${project.id}-${link.href}`}
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex shrink-0 items-center gap-1 rounded-full border border-accent/45 bg-accent/10 px-2 py-0.5 font-mono text-[length:var(--text-label)] uppercase tracking-[0.09em] text-accent transition-colors duration-200 hover:border-accent hover:bg-accent/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none"
                                  >
                                    <span>{link.label}</span>
                                    <ArrowUpRight className="size-3" aria-hidden="true" />
                                    <span className="sr-only"> (opens in a new tab)</span>
                                  </a>
                                ))}
                              </div>
                            )}
                          </div>
                        </article>
                      </motion.li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default GithubProjectsIndex;
