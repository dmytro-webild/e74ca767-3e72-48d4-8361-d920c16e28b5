import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { MotionConfig } from "motion/react";
import ContourLinesBackground from "@/components/backgrounds/ContourLinesBackground";
import JetexTitle from "@/components/kit/JetexTitle";
import GithubProjectsIndex from "@/components/sections/projects/GithubProjectsIndex";
import {
  GITHUB_OWNER_HANDLE,
  GITHUB_OWNER_URL,
  GITHUB_PROJECTS_SNAPSHOT,
} from "@/components/sections/projects/githubProjectsData";

const AI_PAGE_TITLE = "AI & Open-Source Repositories | Rajeshkumar Sampathrajan";

export default function AiPage() {
  const [headerScrolled, setHeaderScrolled] = useState(false);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = AI_PAGE_TITLE;
    window.scrollTo({ top: 0, behavior: "auto" });

    return () => {
      document.title = previousTitle;
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setHeaderScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const repoCount = GITHUB_PROJECTS_SNAPSHOT.length;

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-svh bg-background text-foreground">
        <div
          aria-hidden="true"
          className={`pointer-events-none fixed inset-x-0 top-0 z-[60] h-[5rem] border-b transition-colors duration-200 motion-reduce:transition-none ${
            headerScrolled
              ? "border-border/80 bg-background"
              : "border-transparent bg-background lg:bg-transparent"
          }`}
        />

        <ContourLinesBackground className="text-foreground/8" />

        <div
          id="ai-hero"
          data-webild-section="AiPageHeader"
          data-webild-section-id="AiPageHeader-1"
          data-section="ai-hero"
          className="relative z-10 scroll-mt-[6rem] pb-[clamp(2.5rem,2rem+2vw,4rem)] pt-[clamp(6.5rem,5.5rem+4vw,9rem)]"
        >
          <div className="mx-auto w-[var(--container)]">
            <div className="mb-[clamp(1.5rem,3vw,2.5rem)] flex flex-wrap items-center justify-between gap-4">
              <Link
                to="/"
                className="btn-link text-foreground/80 transition-colors hover:text-accent motion-reduce:transition-none"
              >
                <ArrowLeft className="size-3.5" aria-hidden="true" />
                Back to Home
              </Link>

              <span className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/70 px-3 py-1 font-mono text-[length:var(--text-label)] uppercase tracking-[0.14em] text-muted-foreground">
                <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
                <span>/ai</span>
                <span aria-hidden="true" className="text-foreground/30">·</span>
                <span>{repoCount} selected repos</span>
              </span>
            </div>

            <div className="flex flex-col gap-[clamp(1.5rem,3vw,2.25rem)] lg:flex-row lg:items-end lg:justify-between">
              <div className="flex max-w-[44rem] flex-col items-start gap-4">
                <p className="font-mono text-[length:var(--text-label)] font-medium uppercase tracking-[0.16em] text-accent">
                  Selected Public Repositories · github.com/{GITHUB_OWNER_HANDLE}
                </p>
                <JetexTitle
                  as="h1"
                  heavy="AI & Open-Source"
                  serif="Projects"
                  inViewMargin="0px"
                  className="text-[length:var(--text-h1)] leading-[0.92]"
                />
                <p className="max-w-[38rem] text-pretty text-[length:var(--text-body)] leading-[1.6] text-foreground/80">
                  Selected public repositories from{" "}
                  <span className="text-foreground">github.com/{GITHUB_OWNER_HANDLE}</span>{" "}
                  organized by theme — covering agent security and investigation, research and
                  evaluation, agent workflows and infrastructure, applied tools, and learning and
                  visualization.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={GITHUB_OWNER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex items-center gap-2"
                >
                  <span>GitHub / {GITHUB_OWNER_HANDLE}</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
                <Link to="/#projects" className="btn-secondary">
                  View Main Projects
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div
          id="github-projects"
          data-webild-section="GithubProjectsIndex"
          data-webild-section-id="GithubProjectsIndex-1"
          data-section="github-projects"
          className="relative z-10 scroll-mt-[6rem]"
        >
          <GithubProjectsIndex />
        </div>

        <section
          id="ai-index-note"
          data-webild-section="AiPageNote"
          data-webild-section-id="AiPageNote-1"
          data-section="ai-index-note"
          aria-label="More on GitHub"
          className="relative z-10 scroll-mt-[6rem] border-t border-border/60 py-[clamp(2.75rem,2.25rem+2vw,4.25rem)]"
        >
          <div className="mx-auto flex w-[var(--container)] flex-col gap-6 rounded-[var(--radius-card)] border border-border/80 bg-card/65 p-[clamp(1.35rem,2.5vw,2rem)] backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-[40rem]">
              <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[0.14em] text-accent">
                More on GitHub
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-heading)] text-[clamp(1.15rem,1.6vw,1.45rem)] font-semibold leading-[1.2] text-foreground">
                Explore the full profile
              </h2>
              <p className="mt-2 text-pretty text-[length:var(--text-small)] leading-[1.55] text-muted-foreground">
                This is a curated selection of public repositories rather than a complete or
                automatically synced list, and entries do not imply sole authorship, live
                deployment, benchmark results, or security guarantees. Browse GitHub directly
                for additional repositories, source history, and documentation.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <Link to="/" className="btn-secondary">
                Home
              </Link>
              <a
                href={GITHUB_OWNER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-link text-foreground hover:text-accent"
              >
                Browse GitHub
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </div>
    </MotionConfig>
  );
}
