import ScreenWellHero from "@/components/sections/hero/ScreenWellHero";
import ServicesSplitCoverSlide from "@/components/sections/features/ServicesSplitCoverSlide";
import ProjectsCinematicTunnel from "@/components/sections/projects/ProjectsCinematicTunnel";
import GithubProjectsIndex from "@/components/sections/projects/GithubProjectsIndex";
import PricingSilverTiers from "@/components/sections/pricing/PricingSilverTiers";
import TeamChamferTiles from "@/components/sections/team/TeamChamferTiles";
import PostsEditorialGrid from "@/components/sections/posts/PostsEditorialGrid";
import PublicationsList from "@/components/sections/publications/PublicationsList";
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

      <div id="github-projects" data-webild-section="GithubProjectsIndex" data-webild-section-id="GithubProjectsIndex-1" data-section="github-projects" className="relative z-20">
        <GithubProjectsIndex />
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
              title: "Why Tool Metadata Belongs in Your Threat Model",
              summary: "How registration-time descriptions and schemas widen the prompt-injection surface when autonomous agents call external tools.",
              imageSrc: "https://img.b2bpic.net/free-vector/3d-explosion-with-light-background_23-2148218766.jpg",
              imageAlt: "3d explosion with light background",
              href: "https://www.linkedin.com/in/rajeshsampathrajan",
              linkLabel: "View LinkedIn Profile"
            },
            {
              id: "separating-security-runtime",
              tag: "Cloud Governance",
              title: "Separating Security and Runtime Projects on GCP",
              summary: "Practical patterns for isolating KMS keys, CI/CD identities, and audit logs from fast-moving application workloads.",
              imageSrc: "https://img.b2bpic.net/free-photo/blue-neon-lines-darkness-neon-background_169016-71451.jpg",
              imageAlt: "Blue neon lines in darkness neon background",
              href: "https://www.linkedin.com/in/rajeshsampathrajan",
              linkLabel: "View LinkedIn Profile"
            },
            {
              id: "petabyte-cloud-moves",
              tag: "Data Modernization",
              title: "Throughput Lessons from Petabyte Cloud Moves",
              summary: "Real bottlenecks rarely appear in synthetic tests—why concurrency tuning, checksums, and staged cutovers protect zero-loss migrations.",
              imageSrc: "https://img.b2bpic.net/free-photo/3d-futuristic-background-with-flowing-cyber-particles_1048-11885.jpg",
              imageAlt: "3D futuristic background with flowing cyber particles",
              href: "https://www.linkedin.com/in/rajeshsampathrajan",
              linkLabel: "View LinkedIn Profile"
            }
          ]}
        />
      </div>

      <div id="publications" data-webild-section="PublicationsList" data-webild-section-id="PublicationsList-1" data-section="publications">
        <PublicationsList
          heavyTitle="Research"
          serifTitle="Publications"
          description="Conference papers and journal articles across IoT systems, cloud computing, machine learning, and healthcare analytics."
          scholarLabel="View Google Scholar Profile"
          scholarHref="https://scholar.google.com/citations?user=79z3TRAAAAAJ&hl=en"
          standalonePapers={[
            {
              id: "sentinel-tpd-reproducible-runtime-evaluation-mcp",
              label: "Research paper",
              title: "SENTINEL-TPD: Reproducible Runtime Evaluation of Tool Poisoning, Tool Shadowing, and Metadata Mutation in MCP",
              authors: "Rajeshkumar Sampathrajan",
              summary: "SENTINEL-TPD evaluates a runtime metadata gate for Model Context Protocol (MCP) tools, examining tool poisoning, tool shadowing, and changes to tool definitions through reproducible tests and lifecycle traces. In the pinned source-template evaluation, the gate prevented local enqueue for 17 of 27 attack-labeled cases while retaining all 20 benign enqueues. In 70 authored challenges, the corresponding counts were 4 of 26 and 37 of 44. All three source shadowing templates were missed. These results characterize the evaluated metadata gate; they do not establish semantic attack prevention or safe server behavior. Model selection, hidden server behavior, and process isolation require additional mechanisms and experiments."
            }
          ]}
          items={[
            {
              id: "fault-detection-building-infrastructure-iot-bayesian-network",
              title: "Fault Detection in Building Infrastructure Using IoT Sensors and Bayesian Network",
              year: "2024"
            },
            {
              id: "iot-controlled-device-emg-signals-real-time",
              title: "IoT Controlled Device to Manage the EMG Signals of the Patient and Alert in Real Time",
              authors: "G Arunsankar, B Gopi, R Sampathrajan, S Sasikala, A Vanathi, ...",
              venue: "2023 Second International Conference On Smart Technologies For Smart Nation …",
              year: "2023"
            },
            {
              id: "cloud-migration-meets-targeted-deadlines",
              title: "Cloud migration meets targeted deadlines",
              authors: "CS Ranganathan, R Sampathrajan",
              venue: "2023 4th International Conference on Electronics and Sustainable …",
              year: "2023"
            },
            {
              id: "iot-driven-defect-detection-plastic-recycling-cnn",
              title: "IoT-driven defect detection system for plastic recycling plants based on convolutional neural networks",
              authors: "P Madhiraju, R Sampathrajan, M Pattnaik, P Rajalakshmi, K Dhivya, ...",
              venue: "2024 2nd International Conference on Self Sustainable Artificial …",
              year: "2024"
            },
            {
              id: "chaotic-ant-colony-algorithm-multimedia-network",
              title: "Chaotic ant colony algorithm to control congestion and enhance opportunistic routing in multimedia network",
              authors: "CS Ranganathan, R Sampathrajan",
              venue: "Bulletin of Electrical Engineering and Informatics 13 (5), 3636-3643",
              year: "2024"
            },
            {
              id: "wicked-node-detection-wireless-ad-hoc-network",
              title: "Wicked node detection in wireless ad-hoc network by applying supervised learning",
              authors: "CS Ranganathan, R Sampathrajan",
              venue: "International Journal of Electrical and Computer Engineering 14 (4), 4120-4127",
              year: "2024"
            },
            {
              id: "personalized-care-multiple-sclerosis-iot-deep-learning",
              title: "Personalized Care for Multiple Sclerosis with IoT Wearables and Deep Learning",
              authors: "D Vetriselvi, R Sampathrajan, A Deepa, V Sujatha, PP Deepa, S Murugan",
              venue: "2024 Asian Conference on Intelligent Technologies (ACOIT), 1-6",
              year: "2024"
            },
            {
              id: "smart-gloves-hand-injury-prevention-one-class-svm",
              title: "Smart Gloves for Hand Injury Prevention in Manufacturing Plants Using IoT Sensors and One-Class SVM Integration",
              authors: "MDA Hasan, G Gurulakshmanan, R Sampathrajan, B Tidke, C Srinivasan, ...",
              venue: "2024 International Conference on Smart Technologies for Sustainable …",
              year: "2024"
            },
            {
              id: "big-data-infrastructures-apache-storm",
              title: "Big Data Infrastructures Using Apache Storm for Real-Time Data Processing",
              authors: "CS Ranganathan, R Sampathrajan, PLKK Reddy, B Meenakshi, ...",
              venue: "2025 International Conference on Intelligent Control, Computing and …",
              year: "2025"
            },
            {
              id: "cloud-based-predictive-modeling-energy-expenditure-random-forests",
              title: "Cloud-based predictive modeling of energy expenditure from wearable data using random forests",
              authors: "M Vadivel, R Sampathrajan, B Madhavan, G Suresh, EN Ganesh, ...",
              venue: "2024 first international conference on innovations in communications …",
              year: "2024"
            },
            {
              id: "iot-driven-posture-correction-chronic-back-pain",
              title: "IoT-Driven Posture Correction for Chronic Back Pain Mitigation Using Bayesian Networks",
              authors: "R Sampathrajan, AJ Mohammed, D Babu",
              venue: "2025 11th International Conference on Communication and Signal Processing …",
              year: "2025"
            },
            {
              id: "cloud-powered-ai-virtual-health-assistants",
              title: "Cloud-powered AI virtual health assistants for effective patient query management and health information access",
              authors: "R Sampathrajan, MS Tsige, R Thimmarayan, D Karunkuzhali",
              venue: "2025 11th International Conference on Communication and Signal Processing …",
              year: "2025"
            },
            {
              id: "enhanced-temperature-management-pharmaceutical-xgboost",
              title: "Enhanced Temperature Management in Pharmaceutical Manufacturing with IoT and Extreme Gradient Boosting",
              authors: "R Sampathrajan, S Gowriswari, N Jeevitha, M Muthulekshmi, K Ramesh",
              venue: "2025 11th International Conference on Communication and Signal Processing …",
              year: "2025"
            },
            {
              id: "predictive-modeling-chronic-pain-flares-rnn",
              title: "Predictive Modeling of Chronic Pain Flares with Cloud-Enabled Wearable Sensors and Recurrent Neural Networks",
              authors: "M Vadivel, S Kabaleeswaran, R Sampathrajan, P Sivalakshmi, ...",
              venue: "2024 International Conference on Smart Technologies for Sustainable …",
              year: "2024"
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
          description="Reach out regarding GCP cloud architecture, platform engineering, observability, data modernization, agentic AI security, or conference speaking. You can also connect via @rajksam."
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
