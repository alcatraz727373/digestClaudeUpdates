import type { ContentItem, DigestSummary, SourceName } from "./types.js";

export function summarize(
  items: ContentItem[],
): DigestSummary {
  return {
    overview: items.length === 0
      ? "No new Claude Code updates detected today."
      : `${items.length} update(s) found across Claude Code sources.`,
    sourceBreakdown: buildBreakdown(items),
  };
}

function buildBreakdown(items: ContentItem[]): Record<SourceName, number> {
  const breakdown: Record<SourceName, number> = {
    "github-releases": 0,
    changelog: 0,
    "npm-registry": 0,
    "anthropic-blog": 0,
    "status-page": 0,
  };
  for (const item of items) {
    breakdown[item.source]++;
  }
  return breakdown;
}
