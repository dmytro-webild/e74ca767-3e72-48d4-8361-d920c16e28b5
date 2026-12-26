import ScreenWellHero from "@/components/sections/hero/ScreenWellHero";
import ServicesSplitCoverSlide from "@/components/sections/features/ServicesSplitCoverSlide";
import ProjectsCinematicTunnel from "@/components/sections/projects/ProjectsCinematicTunnel";
import GallerySidewaysColourRun from "@/components/sections/gallery/GallerySidewaysColourRun";
import PricingSilverTiers from "@/components/sections/pricing/PricingSilverTiers";
import TeamChamferTiles from "@/components/sections/team/TeamChamferTiles";
import PostsEditorialGrid from "@/components/sections/posts/PostsEditorialGrid";
import ProcessTwoVoiceSteps from "@/components/sections/features/ProcessTwoVoiceSteps";
import ContactFormPortrait from "@/components/sections/contact/ContactFormPortrait";
import ContourLinesBackground from "@/components/backgrounds/ContourLinesBackground";
import LoaderMonogramDraw from "@/components/loaders/LoaderMonogramDraw";

const PROFILE_IMAGE_SRC = "https://storage.googleapis.com/webild/users/user_3Nu6Gg4Q5yRJJTzTx4Yhe6SJ20v/uploaded-1798263423677-z77puvbq.jpg";

export default function HomePage() {
  return (
    <>
      <ContourLinesBackground
        className="text-foreground/8"
      />

      <LoaderMonogramDraw
        label="Rajeshkumar Sampathrajan"
        onComplete={() => {}}
      />

      <div id="hero" data-webild-section="ScreenWellHero" data-webild-section-id="ScreenWellHero-1" data-section="hero" data-scene>
        <ScreenWellHero
          introDelay={2.1}
          eyebrow="Dallas-Fort Worth, TX · 18+ Years Experience"
          title="Rajeshkumar Sampathrajan"
          serifTitle="GCP Cloud Architect & AI Security Engineer"
          profileImageSrc={PROFILE_IMAGE_SRC}
          profileImageAlt="Rajeshkumar Sampathrajan"
          primaryButton={{
            text: "View Projects",
            href: "#projects"
          }}
          secondaryButton={{
            text: "GitHub / rajesamp",
            href: "https://github.com/rajesamp"
          }}
          screens={[
            "https://img.b2bpic.net/free-photo/abstract-science-fiction-futuristic-space-with-blue-neon-lights_181624-24952.jpg",
            "https://img.b2bpic.net/free-photo/high-tech-governmental-cyber-security-room-without-staff-work_482257-121538.jpg",
            "https://img.b2bpic.net/free-photo/glowing-blue-office-desk-with-modern-technology-generated-by-ai_188544-25964.jpg",
            "https://img.b2bpic.net/free-photo/software-developer-data-center-using-artificial-intelligence_482257-106967.jpg",
            "https://img.b2bpic.net/free-photo/male-expert-uses-tablet-with-chroma-key-display-leveraging-dashboards_482257-126212.jpg",
            "https://img.b2bpic.net/free-photo/cybersecurity-data-protection-concept_23-2151998493.jpg",
            "https://img.b2bpic.net/free-photo/clouds-connect-technology-men-download-nature-ideas-generated-by-ai_188544-26087.jpg",
            "https://img.b2bpic.net/free-photo/abstract-data-visualization_23-2152020933.jpg",
            "https://img.b2bpic.net/free-photo/specialist-talking-mic-technology-summit-explaining-impact-ai-technology_482257-113316.jpg",
            "https://img.b2bpic.net/free-photo/hallway-building_23-2149397571.jpg"
          ]}
          marquee={[
            "Cloud Security Engineering · Dallas-Fort Worth",
            "Zero-Trust Agentic AI Architectures",
            "Multi-Tenant Landing Zones & Governance",
            "Kubernetes · Terraform · Policy-as-Code",
            "Open-Source Security · github.com/rajesamp"
          ]}
          ariaLabel="Introduction"
        />
      </div>

      <div id="services" data-webild-section="ServicesSplitCoverSlide" data-webild-section-id="ServicesSplitCoverSlide-1" data-section="services" data-scene>
        <ServicesSplitCoverSlide
          items={[
            {
              serif: "AI",
              title: "SECURITY",
              description: "Fail-closed runtime guardrails, severity-tiered policies, and MCP tool-poisoning defense for autonomous agents.",
              imageSrc: "photo://dark cybersecurity command screen showing neural network threat shield and encrypted code",
              imageAlt: "Cybersecurity interface illustrating AI agent guardrails and threat detection",
              href: "https://github.com/rajesamp",
              linkText: "View GitHub"
            },
            {
              serif: "CLOUD",
              title: "PLATFORMS",
              description: "Multi-tenant GCP foundations, hybrid networking, and high-throughput ingestion built for regulated enterprises.",
              imageSrc: "photo://modern hyperscale cloud server racks with cool blue fiber optic lighting in data center",
              imageAlt: "Enterprise cloud server racks and high-speed fiber optic infrastructure",
              href: "#projects",
              linkText: "View Projects"
            }
          ]}
          coverImageSrc="photo://enterprise data center aisle with illuminated glass server racks and blue optical cables"
          coverImageAlt="Enterprise cloud infrastructure aisle with illuminated server racks and optical cables"
          caption="Cloud Architecture · Data Modernization · Security Engineering"
          linkText="Explore"
        />
      </div>

      <div id="projects" data-webild-section="ProjectsCinematicTunnel" data-webild-section-id="ProjectsCinematicTunnel-1" data-section="projects" data-scene className="relative z-20">
        <ProjectsCinematicTunnel />
      </div>

      <div id="gallery" data-webild-section="GallerySidewaysColourRun" data-webild-section-id="GallerySidewaysColourRun-1" data-section="gallery" data-scene data-gallery>
        <GallerySidewaysColourRun
          statement="From early enterprise ETL systems to multi-tenant landing zones and fail-closed agent guardrails, each chapter focused on reliability under scale."
          statementEmphasis={[
            "multi-tenant",
            "fail-closed",
            "scale"
          ]}
          items={[
            {
              imageSrc: "photo://modern glass corporate financial headquarters interior atrium in daylight",
              imageAlt: "Modern glass financial headquarters interior representing enterprise cloud leadership",
              caption: "2023–Present · Charles Schwab",
              orientation: "landscape"
            },
            {
              imageSrc: "photo://security operations center monitors displaying real-time network telemetry",
              imageAlt: "Security operations center screens displaying network telemetry and threat metrics",
              caption: "2021–2022 · Mphasis — SIEM Delivery",
              orientation: "portrait"
            },
            {
              imageSrc: "photo://executive strategy boardroom with minimalist glass walls and city view",
              imageAlt: "Minimalist glass strategy boardroom overlooking a financial city skyline",
              caption: "2022–2023 · McKinsey & Company",
              orientation: "landscape"
            },
            {
              imageSrc: "photo://minimalist software engineering workstation displaying code and terminal logs",
              imageAlt: "Engineering workstation displaying security terminal logs and source code",
              caption: "2026 · Runtime Guardrail Research",
              orientation: "portrait"
            },
            {
              imageSrc: "photo://dark modern analytics screen showing distributed data pipeline graphs",
              imageAlt: "Analytics monitor showing distributed cloud data pipeline graphs",
              caption: "2020–2021 · Tredence — ML & Analytics",
              orientation: "landscape"
            },
            {
              imageSrc: "photo://engineers reviewing cloud architecture diagrams on wide monitors in office",
              imageAlt: "Engineers reviewing cloud architecture diagrams on dual monitors",
              caption: "2013–2018 · DMI — Payments & Retail",
              orientation: "landscape"
            },
            {
              imageSrc: "photo://sleek enterprise data center corridor with illuminated server cabinets",
              imageAlt: "Enterprise data center corridor with illuminated server cabinets",
              caption: "2008–2013 · HP, TCS & Wipro",
              orientation: "portrait"
            }
          ]}
        />
      </div>

      <div id="pricing-silver-tiers" data-webild-section="PricingSilverTiers" data-webild-section-id="PricingSilverTiers-1" data-section="pricing-silver-tiers">
        <PricingSilverTiers
          heavyTitle="Key"
          serifTitle="Outcomes"
          description="Measurable engineering outcomes across enterprise cloud governance, large-scale data moves, and AI security testing."
          items={[
            {
              name: "Governance & Policy",
              price: "70%",
              period: "fewer manual compliance reviews",
              description: "Automated controls embedded directly into CI/CD pipelines and Kubernetes clusters.",
              features: [
                "VPC Service Controls & KMS",
                "OPA/Gatekeeper on GKE",
                "Trivy, Checkov & cosign signing",
                "Least-privilege IAM baselines"
              ],
              cta: {
                text: "View Projects",
                href: "#projects"
              }
            },
            {
              name: "Migration Scale",
              price: "10K+",
              period: "datasets moved with zero loss",
              description: "High-throughput transfers from legacy warehouses into modern cloud platforms.",
              features: [
                "67% faster GCS copy throughput",
                "40% faster Airflow DAG runs",
                "500+ TB SIEM cutover in 7 days",
                "Hybrid Partner Interconnect"
              ],
              featured: true,
              badge: "Enterprise Scale",
              cta: {
                text: "Get in Touch",
                href: "#contact-form-portrait"
              }
            },
            {
              name: "Verification Depth",
              price: "41",
              period: "FMEA scenarios validated",
              description: "Structured failure-mode testing for tool-using agents and grounding pipelines.",
              features: [
                "Pre-provisioning security gates",
                "Memory-write sanitization",
                "Vertex AI grounding & RAG",
                "Prometheus & OpenTelemetry"
              ],
              cta: {
                text: "View GitHub",
                href: "https://github.com/rajesamp"
              }
            }
          ]}
        />
      </div>

      <div id="team" data-webild-section="TeamChamferTiles" data-webild-section-id="TeamChamferTiles-1" data-section="team">
        <TeamChamferTiles
          heavyTitle="HONORS &"
          serifTitle="CERTIFICATIONS"
          description="Awards, community speaking, and certifications from my resume across Google Cloud, Kubernetes, Terraform, and multi-cloud architecture."
          items={[
            {
              name: "Efficiency Champion",
              role: "Award · Q2 2024",
              imageSrc: "https://img.b2bpic.net/free-photo/pristine-quiet-hallways-scientific-research-facility-speak-innovation-discovery_91128-4693.jpg",
              imageAlt: "The pristine and quiet hallways of a scientific research facility speak of innovation and discovery"
            },
            {
              name: "Technology Services Champion",
              role: "Award · Q3 2024",
              imageSrc: "https://img.b2bpic.net/free-photo/office-building-eith-stairs_116348-49.jpg",
              imageAlt: "Office building eith stairs"
            },
            {
              name: "Globee Awards Winner",
              role: "Information Technology · 2023",
              imageSrc: "https://img.b2bpic.net/free-photo/view-silver-cup-trophy_23-2149458763.jpg",
              imageAlt: "View of silver cup trophy"
            },
            {
              name: "KCD Texas Speaker",
              role: "Prometheus Observability · 2024",
              imageSrc: "photo://dark conference stage with glowing podium microphone and empty auditorium lights",
              imageAlt: "Illuminated conference stage podium prepared for a technical keynote"
            },
            {
              name: "Dallas Kubernetes Meetup",
              role: "Volunteer Technical Leader · CNCF",
              imageSrc: "photo://minimalist glowing blue hexagonal geometric network structure representing containers",
              imageAlt: "Geometric blue network lattice representing Kubernetes container orchestration"
            },
            {
              name: "Google Cloud Certified",
              role: "PCA · PDE · ACE",
              imageSrc: "https://img.b2bpic.net/free-photo/digital-techno-background-with-connecting-lines-dots_1048-6172.jpg",
              imageAlt: "Digital techno background with connecting lines and dots"
            },
            {
              name: "CNCF & HashiCorp",
              role: "CKAD · Prometheus · Terraform",
              imageSrc: "photo://clean modern minimalist desk with laptop showing terminal infrastructure code",
              imageAlt: "Minimalist workstation displaying infrastructure as code on a laptop screen"
            },
            {
              name: "Multi-Cloud & Data",
              role: "SnowPro · AZ-305 · CCA 175",
              imageSrc: "https://img.b2bpic.net/free-photo/cloud-storage-background-remixed-from-public-domain-by-nasa_53876-104240.jpg",
              imageAlt: "Cloud storage background, remixed from public domain by Nasa"
            }
          ]}
        />
      </div>

      <div id="writing" data-webild-section="PostsEditorialGrid" data-webild-section-id="PostsEditorialGrid-1" data-section="writing">
        <PostsEditorialGrid
          heavyTitle="Technical"
          serifTitle="Insights"
          description="Short sample notes covering cloud governance, agent security, and large-scale data engineering. Visit LinkedIn for ongoing updates."
          ctaLabel="View LinkedIn Profile"
          ctaHref="https://www.linkedin.com/in/rajeshsampathrajan"
          items={[
            {
              id: "tool-metadata-threat-model",
              tag: "Agent Security",
              readTime: "4 min read",
              title: "Why Tool Metadata Belongs in Your Threat Model",
              summary: "How registration-time descriptions and schemas widen the prompt-injection surface when autonomous agents call external tools.",
              imageSrc: "photo://abstract dark cybersecurity shield made of geometric glass planes and light",
              imageAlt: "Abstract dark geometric glass shield representing AI runtime security",
              href: "https://www.linkedin.com/in/rajeshsampathrajan"
            },
            {
              id: "separating-security-runtime",
              tag: "Cloud Governance",
              readTime: "5 min read",
              title: "Separating Security and Runtime Projects on GCP",
              summary: "Practical patterns for isolating KMS keys, CI/CD identities, and audit logs from fast-moving application workloads.",
              imageSrc: "photo://minimalist dark server rack hardware with blue status lights close up",
              imageAlt: "Close-up of dark server rack hardware with subtle blue status indicators",
              href: "https://www.linkedin.com/in/rajeshsampathrajan"
            },
            {
              id: "petabyte-cloud-moves",
              tag: "Data Modernization",
              readTime: "4 min read",
              title: "Throughput Lessons from Petabyte Cloud Moves",
              summary: "Real bottlenecks rarely appear in synthetic tests—why concurrency tuning, checksums, and staged cutovers protect zero-loss migrations.",
              imageSrc: "photo://abstract dark flowing light trails representing high speed data streams",
              imageAlt: "Abstract flowing light trails representing high-throughput data streams",
              href: "https://www.linkedin.com/in/rajeshsampathrajan"
            }
          ]}
        />
      </div>

      <div id="process-two-voice-steps" data-webild-section="ProcessTwoVoiceSteps" data-webild-section-id="ProcessTwoVoiceSteps-1" data-section="process-two-voice-steps">
        <ProcessTwoVoiceSteps
          title="Career"
          serifTitle="Experience"
          description="Roles across financial services, management consulting, payments, telecom, and enterprise data engineering."
          items={[
            {
              title: "Charles Schwab",
              description: "As Sr Manager, Cloud Security Engineering & AI since June 2023, I lead a multi-tenant GCP program migrating 11 tenant teams and 10K+ datasets to BigQuery with zero data loss."
            },
            {
              title: "McKinsey & Company",
              description: "As Principal Architect from 2022 to 2023, I designed multi-cloud landing zones for Fortune 500 clients and automated policy-as-code validation to cut manual review cycles by 70%."
            },
            {
              title: "Mphasis",
              description: "As Technical Architect (GCP) from 2021 to 2022, I delivered a 500+ TB SIEM platform migration in 7 days and refactored legacy Java migration tooling to Go."
            },
            {
              title: "Tredence Inc.",
              description: "As Cloud Architect from 2018 to 2021, I led Hadoop and SAP/OBIEE modernizations to Snowflake and GCP with Kubeflow, Composer, and Terraform automation."
            },
            {
              title: "DMI",
              description: "As Data Consultant from 2013 to 2018, I designed AWS data pipelines with PCI-DSS security controls for Worldpay and delivered a Spark/Hadoop pipeline for Virgin RED."
            },
            {
              title: "HP, TCS & Wipro",
              description: "From 2008 to 2013, I supported enterprise data warehouses, ETL workflows, and production billing systems for Optus, Intel, and Farmers Insurance."
            }
          ]}
        />
      </div>

      <div id="contact-form-portrait" data-webild-section="ContactFormPortrait" data-webild-section-id="ContactFormPortrait-1" data-section="contact-form-portrait">
        <ContactFormPortrait
          heavyTitle="DIRECT"
          serifTitle="CONTACT"
          description="Reach out regarding GCP cloud architecture, data platform modernization, or agentic AI security. You can also email me directly at rajk.samp@gmail.com."
          fields={[
            {
              name: "name",
              label: "Full Name",
              type: "text",
              required: true
            },
            {
              name: "email",
              label: "Email Address",
              type: "email",
              required: true
            },
            {
              name: "topic",
              label: "Topic",
              type: "text",
              required: false
            },
            {
              name: "message",
              label: "Message",
              type: "textarea",
              required: true
            }
          ]}
          submitText="Send Message"
          successText="Thank you. Your message has been sent."
          sendingText="Sending message..."
          errorText="Not sent, please try again"
          imageSrc={PROFILE_IMAGE_SRC}
          imageAlt="Rajeshkumar Sampathrajan"
          name="Rajeshkumar Sampathrajan"
          role="GCP Cloud Architect · Dallas-Fort Worth, TX"
        />
      </div>
    </>
  );
}
