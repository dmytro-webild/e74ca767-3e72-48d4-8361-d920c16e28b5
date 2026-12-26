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
  /** World-space Z coordinate of its matching 3D highway gate */
  gateZ: number;
  tech: string[];
  diagramSrc: string;
  diagramAlt: string;
  diagramLabel: string;
  repoUrl: string;
  repoLabel: string;
  signals: ProjectPreviewSignal[];
};

export const AUTHOR_AVATAR_SRC =
  "https://storage.googleapis.com/webild/users/user_3Nu6Gg4Q5yRJJTzTx4Yhe6SJ20v/uploaded-1798264057199-6spgrb1f.jpg";

export const F1_MODEL_SRC =
  "https://storage.googleapis.com/webild/default/models/f1-car/model.e158a93dc783.glb";

export const CINEMATIC_PROJECTS: CinematicProject[] = [
  {
    id: "cra2",
    number: "01",
    title: "CRA2",
    subtitle: "Change Risk Advisor",
    description:
      "Evidence-grounded change review app for DevOps teams. Evaluates proposed code and config edits against incident records, postmortems, and runbooks — citing every passage and keeping approval with a human.",
    side: "left",
    window: [0.47, 0.525, 0.59, 0.635],
    gateZ: -115,
    tech: ["Python", "LangGraph", "MCP", "NeMo Guardrails", "Cloud Run", "Terraform"],
    diagramSrc:
      "https://github.com/rajesamp/CRA2/raw/main/docs/shipping-agentic-ai/diagrams/02-the-agent-workflow.svg",
    diagramAlt: "CRA2 LangGraph agent workflow diagram from Rajeshkumar Sampathrajan's GitHub repository",
    diagramLabel: "rajesamp/CRA2 · Agent Workflow Diagram",
    repoUrl: "https://github.com/rajesamp/CRA2",
    repoLabel: "View Project",
    signals: [
      { label: "Modes", value: "Local evidence · Groq", tone: "blue" },
      { label: "Decision", value: "Advisory only (human ships)", tone: "silver" },
    ],
  },
  {
    id: "opsrecall",
    number: "02",
    title: "OpsRecall",
    subtitle: "Incident Replay & Verification",
    description:
      "Replays historical worker incident patterns to spot scaling blind spots across teams and verifies remediation only after complete traffic windows confirm recovery — never closing silently on quiet queues.",
    side: "right",
    window: [0.595, 0.64, 0.70, 0.745],
    gateZ: -165,
    tech: ["Python", "Incident Replay", "Kubernetes", "Queue Scaling", "Observability"],
    diagramSrc:
      "https://github.com/rajesamp/CRA2/raw/main/docs/shipping-agentic-ai/diagrams/04-single-action-compaction.svg",
    diagramAlt: "Single-Action Compaction and evidence boundary diagram from CRA2 repository",
    diagramLabel: "rajesamp/CRA2 · Replay & Boundary Diagram",
    repoUrl: "https://github.com/rajesamp/CRA2/blob/main/docs/shipping-agentic-ai/11-opsrecall.md",
    repoLabel: "View Project",
    signals: [
      { label: "Sample · Payments", value: "Verified fixed", tone: "blue" },
      { label: "Sample · Reporting", value: "Awaiting verification", tone: "muted" },
    ],
  },
  {
    id: "agentic-iam",
    number: "03",
    title: "Agentic IAM",
    subtitle: "SENTINEL & Runtime Guardrails",
    description:
      "Default-deny AI agent runtime guardrail and MCP tool-metadata gate. Screens both tool registration and call-time execution across severity tiers M0–M4 with rug-pull fingerprinting and HMAC-signed audit logs.",
    side: "left",
    window: [0.705, 0.745, 0.80, 0.84],
    gateZ: -215,
    tech: ["SENTINEL", "MCP Security", "Zero Trust", "Default-Deny", "HMAC Audit"],
    diagramSrc:
      "https://github.com/rajesamp/CRA2/raw/main/docs/shipping-agentic-ai/diagrams/07-adk-sentinel-and-egress.svg",
    diagramAlt: "ADK, Sentinel companion, and private VPC egress diagram from CRA2 repository",
    diagramLabel: "rajesamp/CRA2 · ADK & Sentinel Egress",
    repoUrl: "https://github.com/rajesamp/sentinel-guardrail",
    repoLabel: "View Project",
    signals: [
      { label: "Intercepts", value: "Registration + Call-time", tone: "blue" },
      { label: "Integrity", value: "Signed append-only log", tone: "silver" },
    ],
  },
  {
    id: "cloud-ai-architecture",
    number: "04",
    title: "Cloud and AI Architecture",
    subtitle: "Sandboxed K8s & Serverless GCP",
    description:
      "Production cloud architectures uniting Cloud Run custom domains behind IAP, Direct VPC egress controls, and Kubernetes agent sandboxes with Kata Containers, SPIFFE/SPIRE identity, Cilium, and signed SLSA pipelines.",
    side: "right",
    window: [0.805, 0.84, 0.89, 0.93],
    gateZ: -265,
    tech: ["GCP", "Kubernetes", "SPIFFE/SPIRE", "Cilium", "Kata", "cosign · SLSA"],
    diagramSrc:
      "https://github.com/rajesamp/CRA2/raw/main/docs/shipping-agentic-ai/diagrams/06-cloud-run-custom-url.svg",
    diagramAlt: "Cloud Run custom URL and Identity-Aware Proxy architecture diagram from CRA2 repository",
    diagramLabel: "rajesamp/CRA2 · Cloud Run & IAP Topology",
    repoUrl: "https://github.com/rajesamp/codex-app-server-k8s",
    repoLabel: "View Project",
    signals: [
      { label: "Runtime", value: "Cloud Run IAP + Kata K8s", tone: "blue" },
      { label: "Supply Chain", value: "Checkov · Trivy · cosign", tone: "silver" },
    ],
  },
];
