import * as semver from "semver";
import type { SourceResult, PipelineState, ContentItem } from "../types.js";

interface NpmPackageInfo {
  "dist-tags": { latest: string };
  time: Record<string, string>;
}

export async function fetchNpmRegistry(
  state: PipelineState
): Promise<{ result: SourceResult; newLastVersion: string }> {
  const res = await fetch(
    "https://registry.npmjs.org/@anthropic-ai/claude-code",
    { headers: { Accept: "application/json" } }
  );

  if (!res.ok) {
    return {
      result: {
        source: "npm-registry",
        items: [],
        error: `npm registry returned ${res.status}`,
      },
      newLastVersion: state.lastNpmVersion,
    };
  }

  const data: NpmPackageInfo = await res.json();
  const latest = data["dist-tags"].latest;
  const lastCleaned = semver.clean(state.lastNpmVersion);
  const latestCleaned = semver.clean(latest);

  const items: ContentItem[] = [];

  if (
    latestCleaned &&
    lastCleaned &&
    semver.gt(latestCleaned, lastCleaned)
  ) {
    const publishedAt = data.time[latest] || new Date().toISOString();
    items.push({
      source: "npm-registry",
      title: `npm: @anthropic-ai/claude-code@${latest}`,
      body: `New version ${latest} published to npm. Previous tracked version: ${state.lastNpmVersion}.`,
      url: `https://www.npmjs.com/package/@anthropic-ai/claude-code/v/${latest}`,
      date: publishedAt,
      version: latest,
    });
  }

  return {
    result: { source: "npm-registry", items },
    newLastVersion: latest,
  };
}
