export type SourceName =
  | "github-releases"
  | "changelog"
  | "npm-registry"
  | "anthropic-blog"
  | "status-page";

export interface ContentItem {
  source: SourceName;
  title: string;
  body: string;
  url: string;
  date: string;
  version?: string;
  severity?: "info" | "warning" | "critical";
}

export interface SourceResult {
  source: SourceName;
  items: ContentItem[];
  error?: string;
}

export interface DigestSummary {
  overview: string;
  sourceBreakdown: Record<SourceName, number>;
}

export interface Digest {
  date: string;
  generatedAt: string;
  summary: DigestSummary;
  items: ContentItem[];
  sourcesUnavailable: SourceName[];
}

export interface PipelineState {
  lastGitHubReleaseId: number;
  lastChangelogVersion: string;
  lastNpmVersion: string;
  lastStatusIncidentIds: string[];
  lastBlogPostSlugs: string[];
  lastRunDate: string;
}
