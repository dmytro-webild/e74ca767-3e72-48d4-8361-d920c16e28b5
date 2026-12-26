import { Outlet } from "react-router-dom";
import NavbarMonogramSilver from "@/components/navbars/NavbarMonogramSilver";
import FooterTabPanel from "@/components/sections/footer/FooterTabPanel";

const PROFILE_IMAGE_SRC =
  "https://storage.googleapis.com/webild/users/user_3Nu6Gg4Q5yRJJTzTx4Yhe6SJ20v/uploaded-1798263423677-z77puvbq.jpg";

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
              name: "Focus",
              href: "#services"
            },
            {
              name: "Projects",
              href: "#projects"
            },
            {
              name: "Experience",
              href: "#process-two-voice-steps"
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
              label: "rajk.samp@gmail.com",
              href: "mailto:rajk.samp@gmail.com"
            },
            {
              label: "+1 9252002042",
              href: "tel:+19252002042"
            },
            {
              label: "LinkedIn Profile",
              href: "https://www.linkedin.com/in/rajeshsampathrajan"
            },
            {
              label: "GitHub / rajesamp",
              href: "https://github.com/rajesamp"
            }
          ]}
        />
      </header>
      <main className="flex-grow" data-button="silver" data-card="filled" data-pattern="grain">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterTabPanel
          titleHeavy="CLOUD ARCHITECTURE"
          titleSerif="BUILT FOR PRODUCTION."
          imageSrc={PROFILE_IMAGE_SRC}
          imageAlt="Rajeshkumar Sampathrajan"
          pagesTitle="Navigation"
          pages={[
            {
              label: "Overview",
              href: "#hero"
            },
            {
              label: "Focus Areas",
              href: "#services"
            },
            {
              label: "Projects",
              href: "#projects"
            },
            {
              label: "Experience",
              href: "#process-two-voice-steps"
            },
            {
              label: "Honors",
              href: "#team"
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
              label: "Email",
              href: "mailto:rajk.samp@gmail.com"
            }
          ]}
          buttonText="Get in touch"
          buttonHref="#contact-form-portrait"
          legal={[
            {
              label: "Dallas-Fort Worth, TX",
              href: "#contact-form-portrait"
            },
            {
              label: "+1 9252002042",
              href: "tel:+19252002042"
            }
          ]}
        />
      </footer>
    </div>
  );
}
