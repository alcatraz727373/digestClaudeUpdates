import * as cheerio from "cheerio";
import type { SourceResult, PipelineState, ContentItem } from "../types.js";

export async function fetchAnthropicBlog(
  state: PipelineState
): Promise<{ result: SourceResult; newSlugs: string[] }> {
  const res = await fetch("https://www.anthropic.com/news", {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (compatible; DigestClaudeUpdates/1.0; +https://github.com)",
    },
  });

  if (!res.ok) {
    return {
      result: {
        source: "anthropic-blog",
        items: [],
        error: `Anthropic blog returned ${res.status}`,
      },
      newSlugs: state.lastBlogPostSlugs,
    };
  }

  const html = await res.text();
  const $ = cheerio.load(html);
  const posts: { title: string; slug: string; href: string; snippet: string }[] = [];

  // Parse blog post links - Anthropic uses various structures
  $('a[href*="/news/"]').each((_i, el) => {
    const href = $(el).attr("href") || "";
    if (!href || href === "/news" || href === "/news/") return;

    const slug = href.replace(/^\/news\//, "").replace(/\/$/, "");
    if (!slug || slug.includes("/")) return;

    // Skip if we already captured this slug
    if (posts.some((p) => p.slug === slug)) return;

    const title =
      $(el).find("h2, h3").first().text().trim() ||
      $(el).text().trim().slice(0, 120);

    if (!title) return;

    const snippet =
      $(el).find("p").first().text().trim() ||
      $(el).parent().find("p").first().text().trim() ||
      "";

    posts.push({
      title,
      slug,
      href: href.startsWith("http")
        ? href
        : `https://www.anthropic.com${href}`,
      snippet,
    });
  });

  // Filter for Claude Code related posts
  const claudeCodeKeywords = [
    "claude code",
    "claude-code",
    "cli",
    "coding agent",
    "agentic coding",
    "code tool",
  ];

  const knownSlugs = new Set(state.lastBlogPostSlugs);
  const relevantPosts = posts.filter((p) => {
    const text = `${p.title} ${p.snippet}`.toLowerCase();
    return claudeCodeKeywords.some((kw) => text.includes(kw));
  });

  const newPosts = relevantPosts.filter((p) => !knownSlugs.has(p.slug));

  const items: ContentItem[] = newPosts.map((p) => ({
    source: "anthropic-blog",
    title: p.title,
    body: p.snippet || "New blog post on Anthropic's news page.",
    url: p.href,
    date: new Date().toISOString(),
  }));

  // Track all relevant slugs
  const allSlugs = [
    ...state.lastBlogPostSlugs,
    ...newPosts.map((p) => p.slug),
  ];

  return {
    result: { source: "anthropic-blog", items },
    newSlugs: allSlugs,
  };
}
