export const SITE_TITLE = "Claude Code Daily Digest";
export const SITE_DESCRIPTION =
  "AI-powered daily updates on Claude Code releases, changelog, npm packages, blog posts, and service status.";
export const SITE_URL = "https://digest-claude-updates.vercel.app";

export const SOURCE_LABELS: Record<string, string> = {
  "github-releases": "GitHub",
  changelog: "Changelog",
  "npm-registry": "npm",
  "anthropic-blog": "Blog",
  "status-page": "Status",
};

export const SOURCE_COLORS: Record<
  string,
  { bg: string; text: string; darkBg: string; darkText: string }
> = {
  "github-releases": {
    bg: "bg-purple-100",
    text: "text-purple-800",
    darkBg: "dark:bg-purple-900",
    darkText: "dark:text-purple-200",
  },
  changelog: {
    bg: "bg-blue-100",
    text: "text-blue-800",
    darkBg: "dark:bg-blue-900",
    darkText: "dark:text-blue-200",
  },
  "npm-registry": {
    bg: "bg-red-100",
    text: "text-red-800",
    darkBg: "dark:bg-red-900",
    darkText: "dark:text-red-200",
  },
  "anthropic-blog": {
    bg: "bg-sky-100",
    text: "text-sky-800",
    darkBg: "dark:bg-sky-900",
    darkText: "dark:text-sky-200",
  },
  "status-page": {
    bg: "bg-green-100",
    text: "text-green-800",
    darkBg: "dark:bg-green-900",
    darkText: "dark:text-green-200",
  },
};
