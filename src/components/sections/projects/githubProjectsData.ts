export const GITHUB_OWNER_URL = "https://github.com/rajesamp/";
export const GITHUB_OWNER_HANDLE = "rajesamp";

export type GithubProjectThemeId =
  | "agent-security"
  | "research-evaluation"
  | "agent-workflows"
  | "applied-tools"
  | "learning-visualization";

export type GithubProjectTheme = {
  id: GithubProjectThemeId;
  label: string;
  summary: string;
};

export type GithubProjectLink = {
  label: string;
  href: string;
};

export type GithubProjectSnapshot = {
  id: string;
  repo: string;
  theme: GithubProjectThemeId;
  description: string;
  /** Short factual type/limit label derived from the repository's scope. */
  status?: string;
  /** Optional override when a repository URL differs from GITHUB_OWNER_URL + repo. */
  url?: string;
  /** Optional additional links (for example, an external specification credited by the repo). */
  externalLinks?: GithubProjectLink[];
};

export const GITHUB_PROJECT_THEMES: GithubProjectTheme[] = [
  {
    id: "agent-security",
    label: "Agent security and investigation",
    summary:
      "Libraries, experiments, offline viewers, and illustrative prototypes examining tool calls, metadata, provenance, and agent authority.",
  },
  {
    id: "research-evaluation",
    label: "Research and evaluation",
    summary:
      "Research drafts, offline studies, evaluation frameworks, controlled experiments, and benchmarks with stated scope limits.",
  },
  {
    id: "agent-workflows",
    label: "Agent workflows and infrastructure",
    summary:
      "Local prototypes, planning skills, self-hosting references, protocol demos, and educational examples for multi-context and MCP workflows.",
  },
  {
    id: "applied-tools",
    label: "Applied tools",
    summary:
      "Advisory review tools, directories, and CLI formats supporting human-in-the-loop engineering workflows.",
  },
  {
    id: "learning-visualization",
    label: "Learning and visualization",
    summary:
      "Interactive visualizers, terminology glossaries, and exploratory idea graphs for understanding agentic and retrieval concepts.",
  },
];

/**
 * Editable catalog of selected public GitHub repositories.
 * Maintained manually (not synced automatically and not a complete inventory).
 * To add, update, or recategorize an entry, edit this array using the exact
 * GitHub repository slug under https://github.com/rajesamp/ and preserve any
 * cautious status and scope limits.
 */
export const GITHUB_PROJECTS_SNAPSHOT: GithubProjectSnapshot[] = [
  // Agent security and investigation (6)
  {
    id: "sentinel-guardrail",
    repo: "sentinel-guardrail",
    theme: "agent-security",
    status: "Python library",
    description:
      "Python library classifying tool registrations and calls and recording policy decisions.",
  },
  {
    id: "sentinel-tpd",
    repo: "sentinel-tpd",
    theme: "agent-security",
    status: "Library",
    description:
      "MCP tool metadata screening library; the host must enforce its verdict.",
  },
  {
    id: "sentinel-mem",
    repo: "sentinel-mem",
    theme: "agent-security",
    status: "Library",
    description:
      "Memory policy library tracking provenance before saving standing context.",
  },
  {
    id: "taintgate",
    repo: "taintgate",
    theme: "agent-security",
    status: "Experiment",
    description:
      "Python experiment checking repeated tokens in tool arguments; literal overlap cannot establish origin.",
  },
  {
    id: "reasontrace",
    repo: "reasontrace",
    theme: "agent-security",
    status: "Offline viewer",
    description:
      "Offline session library and evidence viewer for AI-agent security investigations.",
  },
  {
    id: "gacl-cockpit",
    repo: "gacl-cockpit",
    theme: "agent-security",
    status: "Prototype",
    description:
      "Interactive prototype using illustrative scenarios for agent goals and authority, not a production security control.",
  },

  // Research and evaluation (5)
  {
    id: "sentinel-tpd-research",
    repo: "sentinel-tpd-research",
    theme: "research-evaluation",
    status: "Research draft",
    description:
      "Research artifact and paper draft on tool metadata changes.",
  },
  {
    id: "sentinel-dispatch-conformance",
    repo: "sentinel-dispatch-conformance",
    theme: "research-evaluation",
    status: "Offline study",
    description:
      "Offline study of approval and stale-approval behavior in a limited MCP-style call format.",
  },
  {
    id: "raw-evah",
    repo: "raw-evah",
    theme: "research-evaluation",
    status: "Framework",
    description:
      "Framework for evaluating role boundaries and cooperation in multi-agent systems.",
  },
  {
    id: "compacli-harness",
    repo: "compacli-harness",
    theme: "research-evaluation",
    status: "Experiment",
    description:
      "Controlled context-compaction experiment comparing constraint retention after Claude Code compaction with simpler baselines; not a product or asserted result.",
  },
  {
    id: "search-hook-bench",
    repo: "search-hook-bench",
    theme: "research-evaluation",
    status: "Benchmark",
    description:
      "Benchmark comparing indexed hook search with filename search, tracking time and token cost.",
  },

  // Agent workflows and infrastructure (5)
  {
    id: "sessionshare",
    repo: "sessionshare",
    theme: "agent-workflows",
    status: "Local prototype",
    description:
      "CommonShense/SessionStack is a local single-user prototype using separate model contexts toward a shared goal with builder/challenger review; it does not attach existing chats.",
  },
  {
    id: "epic-kanban-orchestrator",
    repo: "epic-kanban-orchestrator",
    theme: "agent-workflows",
    status: "Planning skill",
    description:
      "Planning skill for phased engineering work and review gates.",
  },
  {
    id: "codex-app-server-k8s",
    repo: "codex-app-server-k8s",
    theme: "agent-workflows",
    status: "Infra reference",
    description:
      "Infrastructure reference for self-hosting Codex App Server on Kubernetes, with isolation, workload identity and egress controls in the design.",
  },
  {
    id: "ahp-agent-sync-demo",
    repo: "ahp-agent-sync-demo",
    theme: "agent-workflows",
    status: "Protocol demo",
    description:
      "Protocol demo in which a scripted agent and a viewer follow one host session.",
  },
  {
    id: "mcp-stateless-examples",
    repo: "mcp-stateless-examples",
    theme: "agent-workflows",
    status: "Examples",
    description:
      "Educational examples illustrating stateless MCP exchanges.",
  },

  // Applied tools (4 — CRA and CRA2 are distinct repositories)
  {
    id: "cra",
    repo: "CRA",
    theme: "applied-tools",
    status: "Advisory tool",
    description:
      "Advisory change-risk assessment using incident, service-health, dependency and freeze signals for human review; it does not approve, block or deploy. Credits an external specification; distinct from CRA2.",
    externalLinks: [
      {
        label: "Specification",
        href: "https://github.com/abhineer/Sep-Projects/blob/main/ChangeRiskAdvisor/requirements.md",
      },
    ],
  },
  {
    id: "cra2",
    repo: "CRA2",
    theme: "applied-tools",
    status: "Review advisor",
    description:
      "Change Risk Advisor for reviewing proposed changes against source, incident evidence and rollback questions, with a human release decision.",
  },
  {
    id: "ai-provider-explorer",
    repo: "ai-provider-explorer",
    theme: "applied-tools",
    status: "Directory",
    description:
      "Searchable, category-filtered model-provider directory.",
  },
  {
    id: "nextlevel",
    repo: "nextLevel",
    theme: "applied-tools",
    status: "Format & CLI",
    description:
      "A Markdown-first .nl format and CLI that fills slots from live sources at render time.",
  },

  // Learning and visualization (3)
  {
    id: "godwit-demo",
    repo: "godwit-demo",
    theme: "learning-visualization",
    status: "Simulation demo",
    description:
      "Context Flight illustrates full-history resending versus selective context with flight paths; simulation is available.",
  },
  {
    id: "all-you-need-to-know-about-ai-jargons-in-2026",
    repo: "all-you-need-to-know-about-ai-jargons-in-2026",
    theme: "learning-visualization",
    status: "Glossary",
    description:
      "A glossary of agentic and retrieval terminology.",
  },
  {
    id: "radicalgraph",
    repo: "radicalgraph",
    theme: "learning-visualization",
    status: "Exploratory",
    description:
      "An exploratory idea graph ranking hypotheses using prompt context and evidence, not calibrated forecasts.",
  },
];

export type GithubProjectGroup = GithubProjectTheme & {
  items: GithubProjectSnapshot[];
};

export function getGithubRepoUrl(project: GithubProjectSnapshot): string {
  return project.url ?? `${GITHUB_OWNER_URL}${project.repo}`;
}

export function groupGithubProjectsByTheme(
  items: GithubProjectSnapshot[] = GITHUB_PROJECTS_SNAPSHOT,
  themes: GithubProjectTheme[] = GITHUB_PROJECT_THEMES,
): GithubProjectGroup[] {
  return themes
    .map((theme) => ({
      ...theme,
      items: items.filter((item) => item.theme === theme.id),
    }))
    .filter((group) => group.items.length > 0);
}
