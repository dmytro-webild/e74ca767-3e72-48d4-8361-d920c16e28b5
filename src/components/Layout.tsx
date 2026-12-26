import { Outlet } from "react-router-dom";
import NavbarMonogramSilver from "@/components/navbars/NavbarMonogramSilver";
import FooterTabPanel from "@/components/sections/footer/FooterTabPanel";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="silver" data-card="filled" data-pattern="grain">
      <header data-webild-section="Header">
        <NavbarMonogramSilver
          brand="RS | Rajeshkumar Sampathrajan"
          navItems={[
            {
              name: "Overview",
              href: "#hero"
            },
            {
              name: "Accomplishments",
              href: "#services"
            },
            {
              name: "Projects & Metrics",
              href: "#gallery"
            },
            {
              name: "Honors",
              href: "#team"
            },
            {
              name: "Contact",
              href: "#contact-form-portrait"
            }
          ]}
          primaryButton={{
            text: "Get in Touch",
            href: "#contact-form-portrait"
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
              label: "Dallas-Fort Worth Metroplex",
              href: "#contact-form-portrait"
            }
          ]}
        />
      </header>
      <main className="flex-grow" data-button="silver" data-card="filled" data-pattern="grain">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterTabPanel
          titleHeavy="HIGH PERFORMANCE"
          titleSerif="ON AND OFF THE TRACK."
          imageSrc="https://img.b2bpic.net/free-photo/close-up-motorcycle-helmet_23-2151574321.jpg?_wi=2"
          imageAlt="Rajeshkumar Sampathrajan in racing car cockpit"
          pagesTitle="Navigation"
          pages={[
            {
              label: "Overview",
              href: "#hero"
            },
            {
              label: "Accomplishments",
              href: "#services"
            },
            {
              label: "Project Highlights",
              href: "#gallery"
            },
            {
              label: "Honors & Awards",
              href: "#team"
            }
          ]}
          socialsTitle="Connect & Follow"
          socials={[
            {
              label: "LinkedIn",
              href: "https://www.linkedin.com/in/rajeshsampathrajan"
            },
            {
              label: "GitHub",
              href: "https://github.com/rajesamp"
            }
          ]}
          buttonText="Get in touch"
          buttonHref="#contact-form-portrait"
          legal={[
            {
              label: "Privacy Policy",
              href: "#"
            },
            {
              label: "Terms of Service",
              href: "#"
            }
          ]}
        />
      </footer>
    </div>
  );
}
