import { Link } from "react-router-dom";
import { ArrowUp, ArrowUpRight, Cloud } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import ContourLinesBackground from "@/components/backgrounds/ContourLinesBackground";
import { triggerSkyDriveEasterEgg } from "@/components/easter-eggs/skyDriveEvent";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Link = { label: string; href?: string };

type FooterTabPanelProps = {
  titleHeavy?: string;
  brand?: string;
  logoSrc?: string;
  titleSerif?: string;
  imageSrc?: string;
  imageAlt?: string;
  pagesTitle?: string;
  pages?: Link[];
  socialsTitle?: string;
  socials?: Link[];
  buttonText?: string;
  buttonHref?: string;
  legal?: Link[];
  signaturePath?: string;
  ariaLabel?: string;
  className?: string;
};

const FooterTabPanel = ({
  titleHeavy = "Rajeshkumar Sampathrajan",
  brand,
  logoSrc,
  titleSerif = "Cloud Architecture & AI Security",
  pagesTitle = "Navigation",
  pages = [],
  socialsTitle = "Connect",
  socials = [],
  buttonText,
  buttonHref = "#contact-form-portrait",
  legal = [],
  className,
}: FooterTabPanelProps) => {
  const isExternal = (href?: string) => Boolean(href && /^https?:\/\//.test(href));
  const isInternalRoute = (href?: string) => Boolean(href && href.startsWith("/"));

  return (
    <div
      className={cn(
        "relative bg-secondary px-[0.8125rem] pb-[0.8125rem] pt-[clamp(0.75rem,2vw,1.5rem)] text-secondary-foreground",
        className,
      )}
    >
      <div className="relative isolate overflow-hidden rounded-[var(--radius-card)] bg-deep text-deep-foreground">
        <div aria-hidden="true" className="kit-pattern !absolute">
          <ContourLinesBackground className="text-foreground/6" />
        </div>

        <div className="relative mx-auto w-[var(--container)] py-[clamp(2.5rem,5vw,3.75rem)]">
          <div className="flex flex-col gap-[clamp(2rem,4vw,3rem)] lg:flex-row lg:items-start lg:justify-between">
            <div className="flex max-w-[26rem] flex-col items-start gap-2.5">
              {logoSrc ? (
                <img
                  src={logoSrc}
                  alt={brand ?? titleHeavy}
                  loading="lazy"
                  decoding="async"
                  className="mb-1 block h-8 w-auto max-w-[12rem] object-contain"
                />
              ) : (
                brand && (
                  <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[0.16em] text-accent">
                    {brand}
                  </p>
                )
              )}
              <p className="font-[family-name:var(--font-heading)] text-[clamp(1.25rem,2.1vw,1.75rem)] font-bold uppercase leading-[1.05] tracking-[-0.02em] text-foreground">
                {titleHeavy}
              </p>
              {titleSerif && (
                <p className="font-serif text-[clamp(1.1rem,1.5vw,1.35rem)] italic leading-[1.2] text-deep-foreground/70">
                  {titleSerif}
                </p>
              )}
              {buttonText && (
                isInternalRoute(buttonHref) ? (
                  <Link to={buttonHref} className="btn-link mt-3 text-foreground/85 hover:text-accent">
                    {buttonText}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                ) : (
                  <a href={buttonHref} className="btn-link mt-3 text-foreground/85 hover:text-accent">
                    {buttonText}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                )
              )}
            </div>

            <div className="flex flex-wrap gap-x-[clamp(2.5rem,6vw,5rem)] gap-y-8">
              {pages.length > 0 && (
                <nav aria-label={pagesTitle} className="flex flex-col gap-3">
                  <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[0.16em] text-deep-foreground/45">
                    {pagesTitle}
                  </p>
                  <ul className="flex flex-col gap-2">
                    {pages.map((link) => (
                      <li key={`${link.label}-${link.href ?? ""}`}>
                        {isInternalRoute(link.href) ? (
                          <Link
                            to={link.href ?? "/"}
                            className="text-[length:var(--text-small)] text-deep-foreground/80 transition-colors duration-[var(--dur-fast)] hover:text-accent"
                          >
                            {link.label}
                          </Link>
                        ) : (
                          <a
                            href={link.href ?? "#"}
                            className="text-[length:var(--text-small)] text-deep-foreground/80 transition-colors duration-[var(--dur-fast)] hover:text-accent"
                          >
                            {link.label}
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </nav>
              )}

              {socials.length > 0 && (
                <nav aria-label={socialsTitle} className="flex flex-col gap-3">
                  <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[0.16em] text-deep-foreground/45">
                    {socialsTitle}
                  </p>
                  <ul className="flex flex-col gap-2">
                    {socials.map((link) => (
                      <li key={`${link.label}-${link.href ?? ""}`}>
                        <a
                          href={link.href ?? "#"}
                          target={isExternal(link.href) ? "_blank" : undefined}
                          rel={isExternal(link.href) ? "noopener noreferrer" : undefined}
                          className="inline-flex items-center gap-1.5 text-[length:var(--text-small)] text-deep-foreground/80 transition-colors duration-[var(--dur-fast)] hover:text-accent"
                        >
                          {link.label}
                          {isExternal(link.href) && (
                            <ArrowUpRight className="size-3 opacity-60" aria-hidden="true" />
                          )}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
            </div>
          </div>

          <div className="mt-[clamp(2rem,4vw,3rem)] flex flex-col gap-3 border-t border-deep-foreground/12 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[length:var(--text-label)] font-mono uppercase tracking-[0.12em] text-deep-foreground/50">
              <span>© {new Date().getFullYear()} {brand ?? titleHeavy}</span>
              {legal.map((link) => (
                <span key={`${link.label}-${link.href ?? ""}`}>{link.label}</span>
              ))}
              <button
                type="button"
                onClick={triggerSkyDriveEasterEgg}
                aria-label="Open SkyDrive easter egg"
                title="SkyDrive"
                className="inline-flex items-center text-deep-foreground/35 transition-colors duration-[var(--dur-fast)] hover:text-sky-300 focus-visible:text-sky-300 focus-visible:outline-none"
              >
                <Cloud className="size-3.5" aria-hidden="true" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex w-fit items-center gap-1.5 font-mono text-[length:var(--text-label)] uppercase tracking-[0.14em] text-deep-foreground/65 transition-colors duration-[var(--dur-fast)] hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Back to top
              <ArrowUp className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FooterTabPanel;
