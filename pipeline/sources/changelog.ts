import * as semver from "semver";
import type { SourceResult, PipelineState, ContentItem } from "../types.js";

export async function fetchChangelog(
  state: PipelineState
): Promise<{ result: SourceResult; newLastVersion: string }> {
  const url =
    "https://raw.githubusercontent.com/anthropics/claude-code/main/CHANGELOG.md";
  const res = await fetch(url);

  if (!res.ok) {
    return {
      result: {
        source: "changelog",
        items: [],
        error: `CHANGELOG fetch returned ${res.status}`,
      },
      newLastVersion: state.lastChangelogVersion,
    };
  }

  const text = await res.text();
  const sections = parseChangelogSections(text);

  const newSections = sections.filter((s) => {
    const cleaned = semver.clean(s.version);
    const lastCleaned = semver.clean(state.lastChangelogVersion);
    if (!cleaned || !lastCleaned) return false;
    return semver.gt(cleaned, lastCleaned);
  });

  const items: ContentItem[] = newSections.map((s) => ({
    source: "changelog",
    title: `Changelog ${s.version}`,
    body: s.content,
    url: `https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md`,
    date: s.date || new Date().toISOString(),
    version: s.version,
  }));

  const latestVersion =
    sections.length > 0
      ? sections[0].version
      : state.lastChangelogVersion;

  return {
    result: { source: "changelog", items },
    newLastVersion: latestVersion,
  };
}

interface ChangelogSection {
  version: string;
  date: string;
  content: string;
}

function parseChangelogSections(markdown: string): ChangelogSection[] {
  const sections: ChangelogSection[] = [];
  const versionRegex = /^## (\d+\.\d+\.\d+)(?:\s*[-–—]\s*(.+))?/gm;

  let match;
  const matches: { version: string; date: string; index: number }[] = [];

  while ((match = versionRegex.exec(markdown)) !== null) {
    matches.push({
      version: match[1],
      date: match[2]?.trim() || "",
      index: match.index,
    });
  }

  for (let i = 0; i < matches.length; i++) {
    const start = matches[i].index + markdown.slice(matches[i].index).indexOf("\n") + 1;
    const end = i + 1 < matches.length ? matches[i + 1].index : markdown.length;
    const content = markdown.slice(start, end).trim();

    sections.push({
      version: matches[i].version,
      date: matches[i].date,
      content: content.slice(0, 3000),
    });
  }

  return sections;
}
