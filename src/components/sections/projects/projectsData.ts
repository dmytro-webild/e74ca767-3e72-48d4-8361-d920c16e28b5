export type ProjectPreviewSignal = {
  label: string;
  value: string;
  tone: "blue" | "silver" | "muted";
};

export type CinematicProject = {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  side: "left" | "right";
  /** Normalized scroll progress window [enter, focusStart, focusEnd, exit] */
  window: [number, number, number, number];
  /** World-space Z coordinate of its matching 3D corridor gate */
  gateZ: number;
  tech: string[];
  diagramSrc: string;
  diagramAlt: string;
  diagramLabel: string;
  repoUrl?: string;
  repoLabel?: string;
  signals: ProjectPreviewSignal[];
};

export const AUTHOR_AVATAR_SRC =
  "https://storage.googleapis.com/webild/users/user_3Nu6Gg4Q5yRJJTzTx4Yhe6SJ20v/uploaded-1798264057199-6spgrb1f.jpg";

export const CINEMATIC_PROJECTS: CinematicProject[] = [
  {
    id: "risk-advisor",
    number: "01",
    title: "Risk Advisor",
    subtitle: "CRA2 · Agent Runtime Policy & Guardrails",
    description:
      "I designed a fail-closed security architecture for tool-using agents that treats prompts, retrieved context, memory, tool metadata, and tool responses as untrusted inputs. I created an M0–M4 severity model to drive deterministic clarification, containment, rejection, escalation, and audit behavior based on risk and blast radius.",
    side: "left",
    window: [0.46, 0.495, 0.545, 0.575],
    gateZ: -110,
    tech: ["Python", "LangGraph", "MCP", "M0–M4 Policy", "Cloud Run", "Terraform"],
    diagramSrc:
      "https://github.com/rajesamp/CRA2/raw/main/docs/shipping-agentic-ai/diagrams/02-the-agent-workflow.svg",
    diagramAlt: "CRA2 Change Risk Advisor agent workflow diagram from Rajeshkumar Sampathrajan's GitHub repository",
    diagramLabel: "rajesamp/CRA2 · Change Risk Advisor",
    repoUrl: "https://github.com/rajesamp/CRA2",
    repoLabel: "View Project",
    signals: [
      { label: "Architecture", value: "Fail-closed runtime policy", tone: "blue" },
      { label: "Controls", value: "Least-privilege · M0–M4 tiers", tone: "silver" },
    ],
  },
  {
    id: "sentinel-tpd",
    number: "02",
    title: "Sentinel TPD",
    subtitle: "MCP Tool-Poisoning Defense",
    description:
      "I authored SENTINEL-TPD to close the client-side Model Context Protocol metadata trust gap in agent and LLM clients by classifying tool registration metadata as untrusted Layer-4 input. I implemented a TOOL_REGISTERED interception point and call-time decision-path verification to detect and block tool poisoning, tool shadowing, and metadata manipulation.",
    side: "right",
    window: [0.555, 0.585, 0.635, 0.665],
    gateZ: -160,
    tech: ["SENTINEL-TPD", "MCP Security", "Layer-4 Input", "TOOL_REGISTERED", "Zero Trust"],
    diagramSrc:
      "https://github.com/rajesamp/CRA2/raw/main/docs/shipping-agentic-ai/diagrams/04-single-action-compaction.svg",
    diagramAlt: "Single-action compaction and evidence boundary diagram from CRA2 repository",
    diagramLabel: "rajesamp/sentinel-guardrail · TPD",
    repoUrl: "https://github.com/rajesamp/sentinel-guardrail",
    repoLabel: "View Project",
    signals: [
      { label: "Version", value: "v2026.06-tpd1", tone: "blue" },
      { label: "Verification", value: "Registration + call-time", tone: "silver" },
    ],
  },
  {
    id: "secure-google-adk-platform",
    number: "03",
    title: "Secure Google ADK Platform",
    subtitle: "ajsamslive · Cloud Run & Supply Chain",
    description:
      "I architected a baseline-secure Google ADK agent platform on Cloud Run using Terraform and GitHub Actions with a separated long-lived security project and runtime project. I designed Phase -1 King Defense with six pre-provisioning gates, OPA policy tests, memory-write sanitization, and FMEA-driven verification covering 41 failure scenarios.",
    side: "left",
    window: [0.645, 0.675, 0.725, 0.755],
    gateZ: -210,
    tech: ["Google ADK", "Cloud Run", "Terraform", "GitHub Actions", "OPA", "Binary Authorization"],
    diagramSrc:
      "https://github.com/rajesamp/CRA2/raw/main/docs/shipping-agentic-ai/diagrams/07-adk-sentinel-and-egress.svg",
    diagramAlt: "Google ADK, Sentinel companion, and private VPC egress diagram from CRA2 repository",
    diagramLabel: "rajesamp · ADK & Sentinel Egress",
    repoUrl: "https://github.com/rajesamp",
    repoLabel: "View GitHub",
    signals: [
      { label: "Verification", value: "41 FMEA failure scenarios", tone: "blue" },
      { label: "Supply Chain", value: "SHA-pinned · OIDC · KMS", tone: "silver" },
    ],
  },
  {
    id: "cloud-ai-architecture",
    number: "04",
    title: "Cloud and AI Architecture",
    subtitle: "Multi-Tenant GCP Transformation",
    description:
      "I led a multi-tenant GCP transformation program spanning 11 tenant teams and 10K+ datasets, migrating petabyte-scale data from on-premise Teradata/Hadoop to BigQuery with zero data loss. I architected the Central Landing Zone with IAM policies, VPC configurations, encryption strategy, and Partner Interconnect hybrid connectivity.",
    side: "right",
    window: [0.735, 0.765, 0.815, 0.845],
    gateZ: -260,
    tech: ["GCP", "BigQuery", "Cloud Composer", "Terraform", "Partner Interconnect", "Vertex AI"],
    diagramSrc:
      "https://github.com/rajesamp/CRA2/raw/main/docs/shipping-agentic-ai/diagrams/06-cloud-run-custom-url.svg",
    diagramAlt: "Cloud Run custom URL and Identity-Aware Proxy architecture diagram from CRA2 repository",
    diagramLabel: "rajesamp · Cloud Run & IAP Topology",
    signals: [
      { label: "Scale", value: "11 teams · 10K+ datasets", tone: "blue" },
      { label: "Impact", value: "Zero data loss · 67% copy gain", tone: "silver" },
    ],
  },
  {
    id: "radicalgraph",
    number: "05",
    title: "RadicalGraph",
    subtitle: "PAIR Loop · Hypothesis Graph Explorer",
    description:
      "RadicalGraph turns a prompt into an interactive graph of testable hypotheses, ranking suggestions by prompt relevance and available evidence. The results are exploratory, not calibrated forecasts.",
    side: "left",
    window: [0.825, 0.855, 0.895, 0.925],
    gateZ: -305,
    tech: ["Python", "PAIR Loop", "Hypothesis Graph", "Evidence Ranking", "Spec Kit"],
    diagramSrc:
      "https://github.com/rajesamp/radicalgraph/raw/main/teaser.gif",
    diagramAlt: "RadicalGraph animated preview from Rajeshkumar Sampathrajan's GitHub repository",
    diagramLabel: "rajesamp/radicalgraph · Hypothesis Graph",
    repoUrl: "https://github.com/rajesamp/radicalgraph",
    repoLabel: "View on GitHub",
    signals: [
      { label: "Method", value: "Prompt → Analyze → Iterate → Refine", tone: "blue" },
      { label: "Output", value: "Exploratory ranked hypotheses", tone: "silver" },
    ],
  },
];
