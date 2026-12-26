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
            "https://img.b2bpic.net/free-photo/advanced-server-hub-managing-large-datasets-artificial-intelligence-training_482257-124451.jpg",
            "https://img.b2bpic.net/free-photo/optical-fibers-lights-purple_23-2148241283.jpg",
            "https://img.b2bpic.net/free-photo/black-white-portrait-digital-nomads_23-2151254033.jpg",
            "https://img.b2bpic.net/free-photo/data-network-abstract-concept_23-2152004105.jpg",
            "https://img.b2bpic.net/free-photo/pensive-cybercriminal-coding-pc-brainstorming-ways-evade-security-with-stealth-malware-evil_482257-135597.jpg",
            "https://img.b2bpic.net/free-vector/geometric-background-with-security-locks_23-2147632123.jpg",
            "https://img.b2bpic.net/free-photo/investors-reading-factory-paperwork-laptop-reviewing-financial-statements_482257-123452.jpg",
            "https://img.b2bpic.net/free-photo/pink-nerve-network-banner-digital-healthcare_53876-104939.jpg",
            "https://img.b2bpic.net/free-vector/big-data-concept-vector-illustration_1182-2451.jpg",
            "https://img.b2bpic.net/free-photo/aesthetic-cloud-wallpaper_23-2151901829.jpg"
          ]}
          marquee={[
            "Cloud Security Engineering · Dallas-Fort Worth",
            "Zero-Trust Agentic AI Architectures",
            "Observability & Platform Engineering · Sessionize",
            "Multi-Tenant Landing Zones & Governance",
            "Kubernetes · Prometheus · Terraform · Policy-as-Code",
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
              imageSrc: "https://img.b2bpic.net/free-photo/hand-touching-digital-shield-cybersecurity-concept_23-2152004070.jpg",
              imageAlt: "Hand touching digital shield cybersecurity concept",
              href: "https://github.com/rajesamp",
              linkText: "View GitHub"
            },
            {
              serif: "CLOUD",
              title: "PLATFORMS",
              description: "Multi-tenant GCP foundations, hybrid networking, and high-throughput ingestion built for regulated enterprises.",
              imageSrc: "https://img.b2bpic.net/free-photo/server-room-data-center_23-2151957115.jpg",
              imageAlt: "Server room data center",
              href: "#projects",
              linkText: "View Projects"
            }
          ]}
          coverImageSrc="https://img.b2bpic.net/free-photo/white-backroom-many-ways-empty-labyrinth-ai-generative_123827-24007.jpg"
          coverImageAlt="White backroom many ways empty and labyrinth AI generative"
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
              imageSrc: "https://img.b2bpic.net/free-photo/building_1127-3355.jpg",
              imageAlt: "Building",
              caption: "2023–Present · Charles Schwab",
              orientation: "landscape"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/mockup-pcs-data-center-control-hardware-energy-usage-using-node-tree-tech_482257-126735.jpg",
              imageAlt: "Mockup PCs in data center control hardware energy usage using node tree tech",
              caption: "2021–2022 · Mphasis — SIEM Delivery",
              orientation: "portrait"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/row-empty-chairs-office_23-2147899557.jpg",
              imageAlt: "Row of empty chairs in office",
              caption: "2022–2023 · McKinsey & Company",
              orientation: "landscape"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/computer-scientist-working-high-tech-server-hub_482257-124060.jpg",
              imageAlt: "Computer scientist working in high tech server hub",
              caption: "2026 · Runtime Guardrail Research",
              orientation: "portrait"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-computer-peripherals-server-room-desk_482257-118044.jpg",
              imageAlt: "Close up of computer peripherals on server room desk",
              caption: "2020–2021 · Tredence — ML & Analytics",
              orientation: "landscape"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/server-hub-programmer-using-ai-machine-learning-node-tree-software_482257-126014.jpg",
              imageAlt: "Server hub programmer using AI machine learning node tree software",
              caption: "2013–2018 · DMI — Payments & Retail",
              orientation: "landscape"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/turnstiles-entrance-subway_1127-2212.jpg",
              imageAlt: "Turnstiles on the entrance to the subway",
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
              role: "Acing the Prometheus Exam · 2024",
              imageSrc: "https://img.b2bpic.net/free-photo/spotlight-black-round-stage-with-dark-room_84443-8301.jpg",
              imageAlt: "A spotlight on a black round stage with a dark room",
              href: "https://sessionize.com/s/rajeshsampathrajan/acing-the-prometheus-exam-a-kubernetes-observabili/92632"
            },
            {
              name: "Dallas Kubernetes Meetup",
              role: "Volunteer Technical Leader · CNCF",
              imageSrc: "https://img.b2bpic.net/free-photo/3d-rendering-hexagonal-texture-background_23-2150796423.jpg",
              imageAlt: "3d rendering of hexagonal texture background"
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
              imageSrc: "https://img.b2bpic.net/free-photo/governmental-hackers-team-securing-computer-systems-from-cyber-threats_482257-94364.jpg",
              imageAlt: "Governmental hackers team securing computer systems from cyber threats"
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
          heavyTitle="Speaking &"
          serifTitle="Insights"
          description="Observability talks from my Sessionize speaker profile alongside short notes covering cloud governance, agent security, and large-scale data engineering."
          ctaLabel="View LinkedIn Profile"
          ctaHref="https://www.linkedin.com/in/rajeshsampathrajan"
          secondaryCtaLabel="Sessionize Profile"
          secondaryCtaHref="https://sessionize.com/rajeshsampathrajan/"
          featuredTalk={{
            badge: "Sessionize Talk",
            meta: "Kubernetes & Observability · KCD Texas",
            title: "Acing the Prometheus Exam: A Kubernetes Observability Journey",
            summary: "Insight into the Prometheus Certified Associate (PCA) Exam through real-world experience with observability tools—designed for DevOps Engineers, SREs, and sysadmin professionals deepening their understanding of monitoring and observability in cloud-native ecosystems.",
            details: "Covers the importance of monitoring and observability in Kubernetes, Prometheus architecture including its storage engine, data model, and PromQL, plus hands-on examples configuring Prometheus for nodes, pods, and services.",
            topics: ["Prometheus (PCA)", "PromQL", "Kubernetes", "DevOps & SRE", "Observability"],
            primaryLabel: "View Session",
            primaryHref: "https://sessionize.com/s/rajeshsampathrajan/acing-the-prometheus-exam-a-kubernetes-observabili/92632",
            secondaryLabel: "Speaker Profile",
            secondaryHref: "https://sessionize.com/rajeshsampathrajan/"
          }}
          items={[
            {
              id: "tool-metadata-threat-model",
              tag: "Agent Security",
              readTime: "4 min read",
              title: "Why Tool Metadata Belongs in Your Threat Model",
              summary: "How registration-time descriptions and schemas widen the prompt-injection surface when autonomous agents call external tools.",
              imageSrc: "https://img.b2bpic.net/free-vector/3d-explosion-with-light-background_23-2148218766.jpg",
              imageAlt: "3d explosion with light background",
              href: "https://www.linkedin.com/in/rajeshsampathrajan"
            },
            {
              id: "separating-security-runtime",
              tag: "Cloud Governance",
              readTime: "5 min read",
              title: "Separating Security and Runtime Projects on GCP",
              summary: "Practical patterns for isolating KMS keys, CI/CD identities, and audit logs from fast-moving application workloads.",
              imageSrc: "https://img.b2bpic.net/free-photo/blue-neon-lines-darkness-neon-background_169016-71451.jpg",
              imageAlt: "Blue neon lines in darkness neon background",
              href: "https://www.linkedin.com/in/rajeshsampathrajan"
            },
            {
              id: "petabyte-cloud-moves",
              tag: "Data Modernization",
              readTime: "4 min read",
              title: "Throughput Lessons from Petabyte Cloud Moves",
              summary: "Real bottlenecks rarely appear in synthetic tests—why concurrency tuning, checksums, and staged cutovers protect zero-loss migrations.",
              imageSrc: "https://img.b2bpic.net/free-photo/3d-futuristic-background-with-flowing-cyber-particles_1048-11885.jpg",
              imageAlt: "3D futuristic background with flowing cyber particles",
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
          description="Reach out regarding GCP cloud architecture, platform engineering, observability, data modernization, agentic AI security, or conference speaking. You can also email me directly at rajk.samp@gmail.com or connect via @rajksam."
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
          role="Engineering Manager & Cloud Architect · Dallas, TX"
        />
      </div>
    </>
  );
}
