import type { PipelineState, SourceResult, SourceName } from "./types.js";
import { loadState } from "./utils.js";
import { fetchGitHubReleases } from "./sources/github-releases.js";
import { fetchChangelog } from "./sources/changelog.js";
import { fetchNpmRegistry } from "./sources/npm-registry.js";
import { fetchStatusPage } from "./sources/status-page.js";
import { fetchAnthropicBlog } from "./sources/anthropic-blog.js";

export interface DiffResult {
  results: SourceResult[];
  updatedState: PipelineState;
  sourcesUnavailable: SourceName[];
}

export async function diffSources(): Promise<DiffResult> {
  const state = loadState();
  const sourcesUnavailable: SourceName[] = [];

  const [ghResult, clResult, npmResult, statusResult, blogResult] =
    await Promise.allSettled([
      fetchGitHubReleases(state),
      fetchChangelog(state),
      fetchNpmRegistry(state),
      fetchStatusPage(state),
      fetchAnthropicBlog(state),
    ]);

  const results: SourceResult[] = [];
  const updatedState = { ...state };

  // GitHub Releases
  if (ghResult.status === "fulfilled") {
    results.push(ghResult.value.result);
    updatedState.lastGitHubReleaseId = ghResult.value.newLastId;
    if (ghResult.value.result.error) sourcesUnavailable.push("github-releases");
  } else {
    sourcesUnavailable.push("github-releases");
    results.push({ source: "github-releases", items: [], error: String(ghResult.reason) });
  }

  // Changelog
  if (clResult.status === "fulfilled") {
    results.push(clResult.value.result);
    updatedState.lastChangelogVersion = clResult.value.newLastVersion;
    if (clResult.value.result.error) sourcesUnavailable.push("changelog");
  } else {
    sourcesUnavailable.push("changelog");
    results.push({ source: "changelog", items: [], error: String(clResult.reason) });
  }

  // npm Registry
  if (npmResult.status === "fulfilled") {
    results.push(npmResult.value.result);
    updatedState.lastNpmVersion = npmResult.value.newLastVersion;
    if (npmResult.value.result.error) sourcesUnavailable.push("npm-registry");
  } else {
    sourcesUnavailable.push("npm-registry");
    results.push({ source: "npm-registry", items: [], error: String(npmResult.reason) });
  }

  // Status Page
  if (statusResult.status === "fulfilled") {
    results.push(statusResult.value.result);
    updatedState.lastStatusIncidentIds = statusResult.value.newIncidentIds;
    if (statusResult.value.result.error) sourcesUnavailable.push("status-page");
  } else {
    sourcesUnavailable.push("status-page");
    results.push({ source: "status-page", items: [], error: String(statusResult.reason) });
  }

  // Anthropic Blog
  if (blogResult.status === "fulfilled") {
    results.push(blogResult.value.result);
    updatedState.lastBlogPostSlugs = blogResult.value.newSlugs;
    if (blogResult.value.result.error) sourcesUnavailable.push("anthropic-blog");
  } else {
    sourcesUnavailable.push("anthropic-blog");
    results.push({ source: "anthropic-blog", items: [], error: String(blogResult.reason) });
  }

  return { results, updatedState, sourcesUnavailable };
}
