"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import useMenuDialog from "@/components/kit/useMenuDialog";
import CharacterStaggerButton from "@/components/library/osmo/buttons/CharacterStaggerButton";
import InteractiveDotsBackground from "@/components/library/osmo/hover/InteractiveDotsBackground";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type NavItem = { name: string; href: string };
type Button = { text: string; href: string };
type ContactItem = { label: string; href: string };

type NavbarMonogramSilverProps = {
  brand?: string;
  logoSrc?: string;
  monogram?: string[];
  navItems?: NavItem[];
  quickLink?: NavItem;
  primaryButton?: Button;
  contact?: ContactItem[];
  contactTitle?: string;
  menuText?: string;
  closeText?: string;
};

const EXPO_IN_OUT = [0.87, 0, 0.13, 1] as const;
const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

const DEFAULT_MONOGRAM = [
  "M13 78 L13 22 L29 22 C37.5 22 43 27.5 43 36 C43 44.5 37.5 50 29 50 L13 50",
  "M28 50 L43.5 78",
  "M85 30.5 C82.5 24.8 77.8 22 71.5 22 C63.5 22 57.5 27 57.5 34.5 C57.5 43 65 46.2 72.5 49 C80 51.8 87.5 55.5 87.5 64 C87.5 72.5 81 78 72 78 C64.5 78 58.5 74.5 56 68.5",
];

const DEFAULT_ITEMS: NavItem[] = [
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" },
];

const DOT_GRID = Array.from({ length: 9 }, (_, i) => i);

const isExternalHref = (href: string) => /^https?:\/\//i.test(href);
const isInternalRoute = (href: string) => href.startsWith("/");

const lightness = (color: string) => {
  const n = color.match(/-?[\d.]+/g)?.map(Number) ?? [];
  if (n.length < 3 || (n[3] ?? 1) < 0.5) return null;
  if (/^ok(lab|lch)/.test(color)) return n[0];
  const k = color.startsWith("color(") ? 1 : 255;
  return (0.2126 * n[0] + 0.7152 * n[1] + 0.0722 * n[2]) / k;
};

const lightAt = (el: HTMLElement | null) => {
  if (!el) return false;
  const r = el.getBoundingClientRect();
  for (const hit of document.elementsFromPoint(r.left + r.width / 2, r.top + r.height / 2)) {
    if (hit.closest("[data-nav-chrome]")) continue;
    if (/^(IMG|VIDEO|CANVAS)$/.test(hit.tagName) && hit.clientWidth > window.innerWidth * 0.9) return false;
    const l = lightness(getComputedStyle(hit).backgroundColor);
    if (l !== null) return l > 0.6;
  }
  return false;
};

const useLightUnder = (logoRef: RefObject<HTMLElement | null>, menuRef: RefObject<HTMLElement | null>) => {
  const [light, setLight] = useState({ logo: false, menu: false });
  useEffect(() => {
    let timer = 0;
    const check = () => {
      timer = 0;
      const next = { logo: lightAt(logoRef.current), menu: lightAt(menuRef.current) };
      setLight((prev) => (prev.logo === next.logo && prev.menu === next.menu ? prev : next));
    };
    const schedule = () => {
      if (!timer) timer = window.setTimeout(check, 90);
    };
    check();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [logoRef, menuRef]);
  return light;
};

const NavbarMonogramSilver = ({
  brand = "Studio",
  logoSrc,
  monogram = DEFAULT_MONOGRAM,
  navItems = DEFAULT_ITEMS,
  quickLink,
  primaryButton = { text: "Business enquiries", href: "#contact" },
  contact = [],
  contactTitle = "Contact",
  menuText = "Menu",
  closeText = "Close",
}: NavbarMonogramSilverProps) => {
  const reduce = useReducedMotion();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);
  useMenuDialog(open, panelRef, close);
  const light = useLightUnder(logoRef, menuRef);
  const quickLinkActive = quickLink ? location.pathname === quickLink.href : false;

  return (
    <>
      <Link
        ref={logoRef}
        to="/"
        onClick={() => {
          close();
          if (location.pathname === "/") {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        }}
        aria-label={brand}
        data-nav-chrome
        className={cn(
          "fixed left-[var(--gutter)] top-[1rem] z-[80] flex h-[3rem] items-center transition-colors duration-500 lg:left-[1rem]",
          open ? "text-deep-foreground" : light.logo ? "text-secondary-foreground" : "text-foreground mix-blend-difference",
        )}
      >
        {logoSrc ? (
          <img src={logoSrc} alt={brand} decoding="async" className="h-[2.5rem] w-auto max-w-[8rem] object-contain" />
        ) : (
          <svg aria-hidden="true" viewBox="0 0 100 100" fill="none" className="size-[2.75rem]">
            {monogram.map((d, i) => (
              <path key={i} d={d} stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
            ))}
          </svg>
        )}
      </Link>

      <nav aria-label="Main" data-nav-chrome className="fixed right-[var(--gutter)] top-[1rem] z-[80] flex items-center gap-[0.5rem] lg:right-[1rem]">
        {quickLink && (
          <Link
            to={quickLink.href}
            onClick={close}
            aria-current={quickLinkActive ? "page" : undefined}
            className={cn(
              "inline-flex h-[3rem] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[var(--radius-button)] border px-2.5 font-mono text-[length:var(--text-label)] font-medium uppercase tracking-[0.08em] backdrop-blur-[6px] transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-3.5 sm:tracking-[0.14em]",
              open
                ? quickLinkActive
                  ? "border-accent bg-accent/20 text-accent"
                  : "border-deep-foreground/35 bg-deep/40 text-deep-foreground hover:border-accent hover:text-accent"
                : light.menu
                  ? quickLinkActive
                    ? "border-secondary-foreground bg-secondary-foreground text-secondary"
                    : "border-secondary-foreground/35 bg-secondary/20 text-secondary-foreground hover:border-secondary-foreground"
                  : quickLinkActive
                    ? "border-accent/80 bg-accent/18 text-accent"
                    : "border-foreground/35 bg-background/25 text-foreground hover:border-accent/80 hover:text-accent",
            )}
          >
            <span className={cn("size-1.5 shrink-0 rounded-full", quickLinkActive ? "bg-current" : "bg-accent")} aria-hidden="true" />
            {quickLink.href === "/ai" ? (
              <>
                <span aria-hidden="true" className="sm:hidden">AI</span>
                <span className="sr-only sm:not-sr-only">{quickLink.name}</span>
              </>
            ) : (
              <span>{quickLink.name}</span>
            )}
          </Link>
        )}
        {primaryButton && (
          <div
            inert={open}
            className={cn(
              "hidden transition-[opacity,translate] duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] motion-reduce:transition-none lg:block",
              open ? "pointer-events-none translate-x-[1.5rem] opacity-0 duration-500 ease-[cubic-bezier(0.65,0.05,0,1)]" : "translate-x-0 opacity-100 delay-300",
            )}
          >
            <CharacterStaggerButton unstyled text={primaryButton.text} href={primaryButton.href} className="btn-primary min-h-[3rem]" />
          </div>
        )}
        <button
          ref={menuRef}
          type="button"
          aria-expanded={open}
          aria-label={open ? closeText : menuText}
          onClick={() => setOpen((value) => !value)}
          className={cn(
            "group relative flex size-[3rem] items-center justify-center rounded-[var(--radius-button)] border backdrop-blur-[6px] transition-colors duration-500",
            open
              ? "border-deep-foreground/35 bg-deep/40 text-deep-foreground hover:border-accent"
              : light.menu
                ? "border-secondary-foreground/35 bg-secondary/20 text-secondary-foreground hover:border-secondary-foreground"
                : "border-foreground/35 bg-background/25 text-foreground hover:border-accent/80",
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "grid size-[1.15rem] grid-cols-3 place-items-center gap-[0.18rem] transition-[opacity,scale] duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] motion-reduce:transition-none",
              open ? "scale-50 opacity-0" : "scale-100 opacity-100",
            )}
          >
            {DOT_GRID.map((dot) => (
              <span
                key={`dot-${dot}`}
                className={cn(
                  "size-[3.5px] rounded-full bg-current transition-transform duration-300",
                  dot === 4 && "bg-accent",
                  "group-hover:scale-125",
                )}
              />
            ))}
          </span>
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 flex items-center justify-center transition-[opacity,rotate,scale] duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] motion-reduce:transition-none",
              open ? "scale-100 rotate-0 opacity-100" : "scale-50 -rotate-45 opacity-0",
            )}
          >
            <span className="absolute h-px w-[1.15rem] rotate-45 bg-current" />
            <span className="absolute h-px w-[1.15rem] -rotate-45 bg-current" />
          </span>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            key="panel"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={menuText}
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: reduce ? 0.2 : 0.5, ease: EXPO_IN_OUT }}
            className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-deep/95 px-[var(--gutter)] pb-[clamp(1.25rem,3vw,2rem)] pt-[5.75rem] text-deep-foreground backdrop-blur-xl lg:pt-[6.5rem]"
          >
            {/* Interactive particle grid backdrop */}
            <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
              <InteractiveDotsBackground
                gap="1.85rem"
                dotSize="0.175rem"
                colorInactive="color-mix(in srgb, var(--foreground) 18%, transparent)"
                colorActive="var(--accent)"
                dotMaxScale={2.6}
                pressScale={1.6}
                hoverRadius={7}
                easeDuration={0.35}
                ambientWave
                connectLines
              />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 z-[1] bg-[radial-gradient(ellipse_75%_65%_at_50%_45%,transparent_0%,color-mix(in_srgb,var(--deep)_58%,transparent)_65%,color-mix(in_srgb,var(--deep)_88%,transparent)_100%)]"
            />

            <div className="relative z-10 mx-auto flex w-[var(--container)] flex-1 flex-col justify-between gap-[2rem]">
              <div className="my-auto flex flex-col gap-[clamp(1.25rem,2.8vw,2rem)]">
                <div className="flex items-center gap-3">
                  <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
                  <p className="font-mono text-[length:var(--text-label)] font-medium uppercase tracking-[0.18em] text-deep-foreground/55">
                    Navigation
                  </p>
                  <span className="h-px flex-1 bg-deep-foreground/10" aria-hidden="true" />
                </div>

                <ul className="grid grid-cols-1 gap-[clamp(0.65rem,1.2vw,0.9rem)] sm:grid-cols-2 lg:grid-cols-4">
                  {navItems.map((item, i) => {
                    const internal = isInternalRoute(item.href);
                    const isActive = internal && !item.href.includes("#") && location.pathname === item.href;
                    const cardClassName = cn(
                      "group relative flex h-full min-h-[clamp(4.75rem,9vw,6.25rem)] flex-col justify-between overflow-hidden rounded-[var(--radius-card)] border bg-deep/60 p-[clamp(1rem,1.8vw,1.35rem)] backdrop-blur-md transition-[border-color,background-color,translate,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-accent/55 hover:bg-card/80 hover:shadow-[0_12px_36px_-14px_color-mix(in_srgb,var(--accent)_35%,transparent)] focus-visible:border-accent focus-visible:outline-none",
                      isActive ? "border-accent/70 bg-accent/12" : "border-deep-foreground/12",
                    );
                    const cardContent = (
                      <>
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-accent/80 via-foreground/60 to-transparent transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-x-100"
                        />
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-serif text-[length:var(--text-small)] italic leading-none text-accent/80">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="size-4 text-deep-foreground/40 transition-[color,translate] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                          />
                        </div>
                        <span className="font-[family-name:var(--font-heading)] text-[length:var(--text-body-lg)] font-semibold uppercase leading-[1.15] tracking-[0.02em] text-deep-foreground transition-colors duration-300 group-hover:text-foreground">
                          {item.name}
                        </span>
                      </>
                    );

                    return (
                      <motion.li
                        key={`${item.href}-${item.name}`}
                        initial={reduce ? false : { opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45, ease: EXPO_OUT, delay: 0.1 + i * 0.04 }}
                        className="min-w-0"
                      >
                        {internal ? (
                          <Link
                            to={item.href}
                            onClick={close}
                            aria-current={isActive ? "page" : undefined}
                            className={cardClassName}
                          >
                            {cardContent}
                          </Link>
                        ) : (
                          <a
                            href={item.href}
                            onClick={close}
                            className={cardClassName}
                          >
                            {cardContent}
                          </a>
                        )}
                      </motion.li>
                    );
                  })}

                  {primaryButton && (
                    <motion.li
                      initial={reduce ? false : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, ease: EXPO_OUT, delay: 0.1 + navItems.length * 0.04 }}
                      className="min-w-0"
                    >
                      {isInternalRoute(primaryButton.href) ? (
                        <Link
                          to={primaryButton.href}
                          onClick={close}
                          className="group relative flex h-full min-h-[clamp(4.75rem,9vw,6.25rem)] flex-col justify-between overflow-hidden rounded-[var(--radius-card)] border border-accent/45 bg-accent/15 p-[clamp(1rem,1.8vw,1.35rem)] backdrop-blur-md transition-[border-color,background-color,translate,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-accent/25 hover:shadow-[0_12px_36px_-14px_color-mix(in_srgb,var(--accent)_45%,transparent)] focus-visible:border-accent focus-visible:outline-none"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[length:var(--text-label)] uppercase leading-none tracking-[0.14em] text-accent">
                              Direct
                            </span>
                            <ArrowUpRight
                              aria-hidden="true"
                              className="size-4 text-accent transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                          </div>
                          <span className="font-[family-name:var(--font-heading)] text-[length:var(--text-body-lg)] font-semibold uppercase leading-[1.15] tracking-[0.02em] text-foreground">
                            {primaryButton.text}
                          </span>
                        </Link>
                      ) : (
                        <a
                          href={primaryButton.href}
                          onClick={close}
                          className="group relative flex h-full min-h-[clamp(4.75rem,9vw,6.25rem)] flex-col justify-between overflow-hidden rounded-[var(--radius-card)] border border-accent/45 bg-accent/15 p-[clamp(1rem,1.8vw,1.35rem)] backdrop-blur-md transition-[border-color,background-color,translate,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-accent/25 hover:shadow-[0_12px_36px_-14px_color-mix(in_srgb,var(--accent)_45%,transparent)] focus-visible:border-accent focus-visible:outline-none"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[length:var(--text-label)] uppercase leading-none tracking-[0.14em] text-accent">
                              Direct
                            </span>
                            <ArrowUpRight
                              aria-hidden="true"
                              className="size-4 text-accent transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                          </div>
                          <span className="font-[family-name:var(--font-heading)] text-[length:var(--text-body-lg)] font-semibold uppercase leading-[1.15] tracking-[0.02em] text-foreground">
                            {primaryButton.text}
                          </span>
                        </a>
                      )}
                    </motion.li>
                  )}
                </ul>
              </div>

              <motion.div
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EXPO_OUT, delay: 0.22 }}
                className="flex flex-col gap-4 border-t border-deep-foreground/12 pt-[1.25rem] lg:flex-row lg:items-center lg:justify-between"
              >
                {contact.length > 0 && (
                  <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
                    <p className="font-mono text-[length:var(--text-label)] font-medium uppercase leading-none tracking-[0.16em] text-deep-foreground/50 sm:mr-1">
                      {contactTitle}
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      {contact.map((item) => {
                        const external = isExternalHref(item.href);
                        return (
                          <a
                            key={`${item.href}-${item.label}`}
                            href={item.href}
                            onClick={close}
                            target={external ? "_blank" : undefined}
                            rel={external ? "noopener noreferrer" : undefined}
                            className="inline-flex items-center gap-1.5 rounded-full border border-deep-foreground/15 bg-deep/55 px-3.5 py-1.5 text-[length:var(--text-small)] font-medium leading-none text-deep-foreground/85 backdrop-blur-sm transition-colors duration-300 hover:border-accent/60 hover:bg-card/75 hover:text-accent focus-visible:border-accent focus-visible:outline-none"
                          >
                            <span>{item.label}</span>
                            {external && <ArrowUpRight className="size-3 opacity-60" aria-hidden="true" />}
                          </a>
                        );
                      })}
                    </div>
                  </div>
                )}

                <p className="font-mono text-[length:var(--text-label)] font-medium uppercase leading-none tracking-[var(--label-tracking)] text-deep-foreground/45 lg:shrink-0">
                  {brand}
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default NavbarMonogramSilver;
