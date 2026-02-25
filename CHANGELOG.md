# Changelog

All notable changes to this project will be documented in this file.

## 0.1.0 — 2026-02-25

### Added

- Initial project setup with Next.js 15 (App Router) + Tailwind CSS v4 + TypeScript
- Data pipeline with 5 source fetchers:
  - GitHub Releases (`api.github.com`)
  - CHANGELOG.md (raw from GitHub)
  - npm Registry (`registry.npmjs.org`)
  - Anthropic Blog (`anthropic.com/news`, parsed with cheerio)
  - Status Page (`status.anthropic.com`)
- Pipeline orchestrator with `Promise.allSettled` for resilient parallel fetching
- State tracking via `data/state.json` (watermarks for each source)
- Daily digest JSON output in `data/digests/YYYY-MM-DD.json`
- Frontend pages: Home (latest digest), Archive (grouped by month), Digest detail with prev/next nav
- Components: Header, Footer, DigestCard, DigestContent, SourceBadge, StatusIndicator, EmptyState, ThemeToggle
- Dark/light mode via `next-themes`
- Responsive layout (mobile, tablet, desktop)
- GitHub Actions workflow for daily cron at 8:00 AM CT
- Collapsible source sections in digest detail view
