import ScreenWellHero from "@/components/sections/hero/ScreenWellHero";
import ServicesSplitCoverSlide from "@/components/sections/features/ServicesSplitCoverSlide";
import ProjectsCinematicTunnel from "@/components/sections/projects/ProjectsCinematicTunnel";
import GallerySidewaysColourRun from "@/components/sections/gallery/GallerySidewaysColourRun";
import PricingSilverTiers from "@/components/sections/pricing/PricingSilverTiers";
import TeamChamferTiles from "@/components/sections/team/TeamChamferTiles";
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
            "I architected a multi-tenant GCP Central Landing Zone at Charles Schwab migrating 11 tenant teams and 10K+ datasets to BigQuery with zero data loss",
            "CRA2 — Change Risk Advisor is a fail-closed security architecture I designed for tool-using agents that treats prompts, memory, and tool outputs as untrusted inputs",
            "SENTINEL-TPD closes the client-side Model Context Protocol metadata trust gap by classifying tool registration metadata as untrusted Layer-4 input",
            "I architected the Secure Google ADK Platform on Cloud Run using Terraform and GitHub Actions with separated security and runtime projects",
            "I previously led a 500+ TB SIEM platform migration to GCP in 7 days and refactored legacy Java migration tooling to Go"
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
              description: "I design fail-closed guardrails, M0–M4 severity models, and MCP tool-poisoning defenses for tool-using AI agents.",
              imageSrc: "https://img.b2bpic.net/free-photo/software-developer-data-center-using-artificial-intelligence_482257-106967.jpg",
              imageAlt: "Cloud security engineer working inside a modern data center",
              href: "https://github.com/rajesamp",
              linkText: "View GitHub"
            },
            {
              serif: "CLOUD",
              title: "PLATFORMS",
              description: "I architect multi-tenant GCP landing zones and Python/GCS workflows that improved on-prem copy throughput by 67%.",
              imageSrc: "https://img.b2bpic.net/free-photo/secure-storage-cloud_1048-2440.jpg",
              imageAlt: "Secure storage in the cloud",
              href: "#projects",
              linkText: "View Projects"
            }
          ]}
          coverImageSrc="https://img.b2bpic.net/free-photo/glowing-blue-office-desk-with-modern-technology-generated-by-ai_188544-25964.jpg"
          coverImageAlt="Modern cloud architecture workstation illuminated in blue light"
          caption="18+ Years · Cloud Architecture, Data Modernization & Security"
          linkText="Explore"
        />
      </div>

      <div id="projects" data-webild-section="ProjectsCinematicTunnel" data-webild-section-id="ProjectsCinematicTunnel-1" data-section="projects" data-scene className="relative z-20">
        <ProjectsCinematicTunnel />
      </div>

      <div id="gallery" data-webild-section="GallerySidewaysColourRun" data-webild-section-id="GallerySidewaysColourRun-1" data-section="gallery" data-scene data-gallery>
        <GallerySidewaysColourRun
          statement="I bring 18+ years of experience spanning enterprise cloud architecture, data platform modernization, and cloud security for Fortune 500 financial services and technology clients."
          statementEmphasis={[
            "architecture",
            "modernization",
            "security"
          ]}
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/architecture-interior-office-building-lobby-hotel-lobby-modern_1417-1305.jpg",
              imageAlt: "architecture interior office building lobby hotel lobby modern",
              caption: "2023–Present · Charles Schwab: Central Landing Zone for 11 tenant teams",
              orientation: "landscape"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/technician-walking-data-center-monitoring-systems-identify-errors_482257-122313.jpg?_wi=1",
              imageAlt: "Technician walking in data center monitoring systems to identify errors",
              caption: "2024 · KCD Texas Speaker: Kubernetes observability with Prometheus",
              orientation: "portrait"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/oriental-background-shanghai-blue-river-street_1417-1285.jpg",
              imageAlt: "oriental background shanghai blue river street",
              caption: "2022–2023 · McKinsey & Company: Multi-cloud landing zones and policy-as-code",
              orientation: "landscape"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/3d-render-network-communications-with-flowing-connecting-lines-dots_1048-13580.jpg",
              imageAlt: "3D render of a network communications with flowing connecting lines and dots",
              caption: "2021–2022 · Mphasis: 500+ TB SIEM platform migration in 7 days",
              orientation: "portrait"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/pc-desk-empty-photovoltaics-factory-used-data-analysis-reviewing-system-metrics_482257-132168.jpg",
              imageAlt: "Pc on desk in empty photovoltaics factory used for data analysis and reviewing system metrics for",
              caption: "2020–2021 · Tredence: Hadoop to Snowflake and GCP ML serving layer",
              orientation: "landscape"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/woman-working-data-center-housing-advanced-data-storage-infrastructure_482257-112697.jpg",
              imageAlt: "Woman working in data center housing advanced data storage infrastructure",
              caption: "2013–2018 · DMI: AWS PCI-DSS pipelines for Worldpay and Virgin RED",
              orientation: "landscape"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/abstract-binary-code-background_1048-6821.jpg",
              imageAlt: "Abstract binary code background",
              caption: "2026 · SENTINEL-TPD: MCP tool-poisoning defense for agent clients",
              orientation: "portrait"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-psd/3d-icon-illustration-security-token-cyber-security_629802-155.jpg",
              imageAlt: "3D Icon Illustration Security Token Cyber Security",
              caption: "2008–2013 · HP, TCS & Wipro: Enterprise ETL and production systems",
              orientation: "landscape"
            }
          ]}
        />
      </div>

      <div id="pricing-silver-tiers" data-webild-section="PricingSilverTiers" data-webild-section-id="PricingSilverTiers-1" data-section="pricing-silver-tiers">
        <PricingSilverTiers
          heavyTitle="Resume"
          serifTitle="Impact Metrics"
          description="Selected outcomes verified directly across my professional experience and open-source AI security projects."
          items={[
            {
              name: "Cloud Security & Governance",
              price: "70%",
              period: "fewer manual compliance reviews",
              description: "I enforce least-privilege IAM, encryption, and policy-as-code automation across regulated cloud platforms.",
              features: [
                "Central Landing Zone IAM & VPC",
                "VPC Service Controls & KMS",
                "OPA/Gatekeeper policy on GKE",
                "Trivy, Checkov & cosign signing"
              ],
              cta: {
                text: "View Projects",
                href: "#projects"
              }
            },
            {
              name: "Data Platform Modernization",
              price: "10K+",
              period: "datasets migrated with zero data loss",
              description: "I lead petabyte-scale migrations from on-premise Teradata and Hadoop environments into Google BigQuery.",
              features: [
                "11 tenant teams at Charles Schwab",
                "500+ TB SIEM delivered in 7 days",
                "67% faster GCS copy throughput",
                "40% faster Airflow DAG execution"
              ],
              featured: true,
              badge: "Charles Schwab",
              cta: {
                text: "Get in Touch",
                href: "#contact-form-portrait"
              }
            },
            {
              name: "Agentic AI Security",
              price: "41",
              period: "FMEA failure scenarios verified",
              description: "I architect fail-closed guardrails and supply-chain hardening for production Google ADK and MCP agent systems.",
              features: [
                "M0–M4 runtime severity model",
                "SENTINEL-TPD Layer-4 inspection",
                "Vertex AI grounding & RAG apps",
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
              imageSrc: "https://img.b2bpic.net/free-photo/technician-walking-data-center-monitoring-systems-identify-errors_482257-122313.jpg?_wi=2",
              imageAlt: "Technician walking in data center monitoring systems to identify errors"
            },
            {
              name: "Dallas Kubernetes Meetup",
              role: "Volunteer Technical Leader · CNCF",
              imageSrc: "https://img.b2bpic.net/free-photo/multiethnic-women-discussing-new-strategies-green-screen_482257-124053.jpg",
              imageAlt: "Multiethnic women discussing new strategies next to green screen"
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
              imageSrc: "https://img.b2bpic.net/free-photo/engineer-working-multi-monitor-chroma-key-pc-server-farm_482257-118339.jpg",
              imageAlt: "Engineer working at multi monitor chroma key PC in server farm"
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

      <div id="process-two-voice-steps" data-webild-section="ProcessTwoVoiceSteps" data-webild-section-id="ProcessTwoVoiceSteps-1" data-section="process-two-voice-steps">
        <ProcessTwoVoiceSteps
          title="Career"
          serifTitle="Experience"
          description="My 18+ years of IT experience span financial services, management consulting, payments, telecom, and enterprise data engineering."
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
          description="Reach out regarding GCP cloud architecture, data platform modernization, or agentic AI security. You can also contact me directly at rajk.samp@gmail.com or +1 9252002042."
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
