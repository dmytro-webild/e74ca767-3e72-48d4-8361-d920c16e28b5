export const GITHUB_OWNER_URL = "https://github.com/rajesamp/";
export const GITHUB_OWNER_HANDLE = "rajesamp";

export type GithubProjectThemeId =
  | "agent-security"
  | "research-evaluation"
  | "tooling-exploration";

export type GithubProjectTheme = {
  id: GithubProjectThemeId;
  label: string;
  summary: string;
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
    id: "tooling-exploration",
    label: "Tooling & exploration",
    summary:
      "Additional selected public repositories covering release-review workflows, a Markdown CLI format, and exploratory ranking.",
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
  // Agent security and investigation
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

  // Research and evaluation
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

  // Tooling & exploration (retained from the initial six entries)
  {
    id: "cra2",
    repo: "CRA2",
    theme: "tooling-exploration",
    status: "Review advisor",
    description:
      "Change Risk Advisor for reviewing proposed changes against source, incident evidence and rollback questions, with a human release decision.",
  },
  {
    id: "nextlevel",
    repo: "nextLevel",
    theme: "tooling-exploration",
    status: "Format & CLI",
    description:
      "A Markdown-first .nl format and CLI that fills slots from live sources at render time.",
  },
  {
    id: "radicalgraph",
    repo: "radicalgraph",
    theme: "tooling-exploration",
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
