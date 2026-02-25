# CLAUDE.md

This file provides context for Claude Code when working on this project.

## Project Overview

Claude Code Daily Digest — a Next.js blog that aggregates daily updates about Claude Code from public sources (GitHub releases, CHANGELOG, npm registry, Anthropic blog, service status page). No AI summarization; raw fetched content is displayed directly.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS v4 + `@tailwindcss/typography`
- **Language**: TypeScript
- **Scraping**: `cheerio` (for Anthropic blog HTML parsing)
- **Dark/Light Mode**: `next-themes`
- **Data**: JSON files in `data/digests/` (one per day)
- **Scheduling**: GitHub Actions cron (daily at 14:00 UTC / 8:00 AM CT)

## Project Structure

- `pipeline/` — Data fetching pipeline (runs independently from Next.js)
  - `sources/` — Individual source fetchers (github-releases, changelog, npm-registry, anthropic-blog, status-page)
  - `index.ts` — Main orchestrator
  - `differ.ts` — Runs all fetchers via `Promise.allSettled`, updates state
  - `summarizer.ts` — Builds a simple overview (no AI)
  - `types.ts` / `utils.ts` — Shared types and file I/O helpers
- `src/` — Next.js frontend
  - `app/` — App Router pages (home, archive, digest/[date])
  - `components/` — React components (Header, Footer, DigestCard, DigestContent, etc.)
  - `lib/` — Build-time data loading, types, constants
- `data/` — Pipeline output
  - `digests/` — One JSON file per day (e.g., `2026-02-25.json`)
  - `state.json` — Tracks last-seen IDs/versions to detect new content

## Key Commands

```bash
npm run pipeline    # Fetch sources and generate today's digest JSON
npm run dev         # Start Next.js dev server (localhost:3000)
npm run build       # Production build
npm run lint        # ESLint
```

## Architecture Notes

- Pipeline and frontend are decoupled. Pipeline writes JSON files; Next.js reads them at build/dev time.
- `data/state.json` tracks watermarks (last GitHub release ID, last npm version, etc.) so only new content is captured each run.
- All 5 sources are fetched in parallel with `Promise.allSettled` — the digest still generates even if some sources fail.
- The pipeline uses `tsx` to run TypeScript directly (configured via `tsconfig.pipeline.json`).
- No database — digest data is plain JSON committed to the repo.

## Conventions

- Frontend types are in `src/lib/types.ts`; pipeline types are in `pipeline/types.ts` (kept in sync manually).
- Source badges use color mappings from `src/lib/constants.ts`.
- Tailwind custom classes (`.digest-card`) are defined in `src/styles/globals.css`.
- No AI/LLM calls anywhere in the codebase. Summaries are simple item counts.
