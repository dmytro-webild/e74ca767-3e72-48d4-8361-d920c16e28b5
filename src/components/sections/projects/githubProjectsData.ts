export const GITHUB_OWNER_URL = "https://github.com/rajesamp/";
export const GITHUB_OWNER_HANDLE = "rajesamp";

export type GithubProjectSnapshot = {
  id: string;
  repo: string;
  description: string;
  /** Optional override when a repository URL differs from GITHUB_OWNER_URL + repo. */
  url?: string;
  /** Optional short label if added in future snapshot edits. */
  area?: string;
};

/**
 * Editable snapshot of pinned GitHub repositories.
 * Maintained manually (not synced automatically). To add or update an entry,
 * edit this array and keep descriptions concise and factual.
 */
export const GITHUB_PROJECTS_SNAPSHOT: GithubProjectSnapshot[] = [
  {
    id: "compacli-harness",
    repo: "compacli-harness",
    description:
      "An instrumented experiment comparing constraint retention after Claude Code compaction with simpler baselines.",
  },
  {
    id: "cra2",
    repo: "CRA2",
    description:
      "Change Risk Advisor for reviewing proposed changes against source, incident evidence and rollback questions, with a human release decision.",
  },
  {
    id: "nextlevel",
    repo: "nextLevel",
    description:
      "A Markdown-first .nl format and CLI that fills slots from live sources at render time.",
  },
  {
    id: "radicalgraph",
    repo: "radicalgraph",
    description:
      "An exploratory idea graph ranking hypotheses using prompt context and evidence, not calibrated forecasts.",
  },
  {
    id: "raw-evah",
    repo: "raw-evah",
    description:
      "A framework for evaluating role boundaries and cooperation in multi-agent systems.",
  },
  {
    id: "reasontrace",
    repo: "reasontrace",
    description:
      "An offline session library and evidence viewer for AI-agent security investigations.",
  },
];

export function getGithubRepoUrl(project: GithubProjectSnapshot): string {
  return project.url ?? `${GITHUB_OWNER_URL}${project.repo}`;
}
