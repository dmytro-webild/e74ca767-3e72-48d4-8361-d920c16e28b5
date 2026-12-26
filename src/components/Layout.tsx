import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import NavbarMonogramSilver from "@/components/navbars/NavbarMonogramSilver";
import FooterTabPanel from "@/components/sections/footer/FooterTabPanel";
import SkyDriveEasterEgg from "@/components/easter-eggs/SkyDriveEasterEgg";

export default function Layout() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }
    const id = hash.slice(1);
    let attempts = 0;
    let timer = 0;

    const scrollToTarget = () => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      if (attempts < 12) {
        attempts += 1;
        timer = window.setTimeout(scrollToTarget, 80);
      }
    };

    scrollToTarget();
    return () => window.clearTimeout(timer);
  }, [pathname, hash]);

  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="silver" data-card="filled" data-pattern="grain">
      <SkyDriveEasterEgg />
      <header data-webild-section="Header">
        <NavbarMonogramSilver
          brand="RS | Rajeshkumar Sampathrajan"
          quickLink={{
            name: "AI Projects",
            href: "/ai"
          }}
          navItems={[
            {
              name: "Overview",
              href: "/#hero"
            },
            {
              name: "Focus",
              href: "/#services"
            },
            {
              name: "Projects",
              href: "/#projects"
            },
            {
              name: "AI Projects",
              href: "/ai"
            },
            {
              name: "Experience",
              href: "/#process-two-voice-steps"
            },
            {
              name: "Honors",
              href: "/#team"
            },
            {
              name: "Insights",
              href: "/#writing"
            },
            {
              name: "Publications",
              href: "/#publications"
            },
            {
              name: "Contact",
              href: "/#contact-form-portrait"
            }
          ]}
          primaryButton={{
            text: "Get in Touch",
            href: "/#contact-form-portrait"
          }}
          contact={[
            {
              label: "LinkedIn Profile",
              href: "https://www.linkedin.com/in/rajeshsampathrajan"
            },
            {
              label: "GitHub / rajesamp",
              href: "https://github.com/rajesamp"
            },
            {
              label: "Google Scholar",
              href: "https://scholar.google.com/citations?user=79z3TRAAAAAJ&hl=en"
            },
            {
              label: "Sessionize Profile",
              href: "https://sessionize.com/rajeshsampathrajan/"
            },
            {
              label: "X / @rajksam",
              href: "https://x.com/rajksam"
            }
          ]}
        />
      </header>
      <main className="flex-grow" data-button="silver" data-card="filled" data-pattern="grain">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterTabPanel
          titleHeavy="Rajeshkumar Sampathrajan"
          titleSerif="Cloud Architecture, Observability & AI Security"
          pagesTitle="Navigation"
          pages={[
            {
              label: "Overview",
              href: "/#hero"
            },
            {
              label: "Focus Areas",
              href: "/#services"
            },
            {
              label: "Projects",
              href: "/#projects"
            },
            {
              label: "AI Projects",
              href: "/ai"
            },
            {
              label: "Honors",
              href: "/#team"
            },
            {
              label: "Insights",
              href: "/#writing"
            },
            {
              label: "Publications",
              href: "/#publications"
            },
            {
              label: "Experience",
              href: "/#process-two-voice-steps"
            }
          ]}
          socialsTitle="Connect"
          socials={[
            {
              label: "LinkedIn",
              href: "https://www.linkedin.com/in/rajeshsampathrajan"
            },
            {
              label: "GitHub",
              href: "https://github.com/rajesamp"
            },
            {
              label: "Google Scholar",
              href: "https://scholar.google.com/citations?user=79z3TRAAAAAJ&hl=en"
            },
            {
              label: "Sessionize",
              href: "https://sessionize.com/rajeshsampathrajan/"
            },
            {
              label: "X / @rajksam",
              href: "https://x.com/rajksam"
            }
          ]}
          buttonText="Get in touch"
          buttonHref="/#contact-form-portrait"
          legal={[
            {
              label: "Dallas-Fort Worth, TX",
              href: "/#contact-form-portrait"
            }
          ]}
        />
      </footer>
    </div>
  );
}
