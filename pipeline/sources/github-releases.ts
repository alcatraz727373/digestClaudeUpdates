import type { SourceResult, PipelineState, ContentItem } from "../types.js";

interface GitHubRelease {
  id: number;
  tag_name: string;
  name: string;
  body: string;
  html_url: string;
  published_at: string;
}

export async function fetchGitHubReleases(
  state: PipelineState
): Promise<{ result: SourceResult; newLastId: number }> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "digest-claude-updates",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const res = await fetch(
    "https://api.github.com/repos/anthropics/claude-code/releases?per_page=10",
    { headers }
  );

  if (!res.ok) {
    return {
      result: {
        source: "github-releases",
        items: [],
        error: `GitHub API returned ${res.status}: ${res.statusText}`,
      },
      newLastId: state.lastGitHubReleaseId,
    };
  }

  const releases: GitHubRelease[] = await res.json();
  const newReleases = releases.filter((r) => r.id > state.lastGitHubReleaseId);

  const items: ContentItem[] = newReleases.map((r) => ({
    source: "github-releases",
    title: r.name || r.tag_name,
    body: r.body || "No release notes provided.",
    url: r.html_url,
    date: r.published_at,
    version: r.tag_name,
  }));

  const newLastId =
    releases.length > 0
      ? Math.max(...releases.map((r) => r.id))
      : state.lastGitHubReleaseId;

  return {
    result: { source: "github-releases", items },
    newLastId,
  };
}
