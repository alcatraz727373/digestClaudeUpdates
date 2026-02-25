# Claude Code Daily Digest

A daily blog that aggregates Claude Code updates from all public sources into a single, mobile-friendly reading experience.

## What It Does

Every day, the pipeline checks 5 sources for new Claude Code activity:

| Source | What's tracked |
|--------|---------------|
| **GitHub Releases** | New releases from `anthropics/claude-code` |
| **CHANGELOG** | New version entries in CHANGELOG.md |
| **npm Registry** | New versions of `@anthropic-ai/claude-code` |
| **Anthropic Blog** | New posts mentioning Claude Code |
| **Status Page** | New incidents on `status.anthropic.com` |

New content is saved as a JSON digest and displayed on the blog with source badges, collapsible sections, and dark/light mode.

## Quick Start

```bash
# Install dependencies
npm install

# Fetch today's digest
npm run pipeline

# Start the local dev server
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Commands

| Command | Description |
|---------|-------------|
| `npm run pipeline` | Fetch all sources and generate today's digest |
| `npm run dev` | Start Next.js dev server on localhost:3000 |
| `npm run build` | Production build |
| `npm run lint` | Run ESLint |

## How It Works

```
npm run pipeline
  → Fetch 5 sources in parallel (Promise.allSettled)
  → Diff against data/state.json (only new content)
  → Write data/digests/YYYY-MM-DD.json
  → Update data/state.json watermarks

npm run dev
  → Next.js reads digest JSON files at build time
  → Renders home page (latest), archive, and per-date pages
```

## Project Structure

```
pipeline/           # Data fetching pipeline (runs with tsx)
├── sources/        # Individual source fetchers
├── index.ts        # Orchestrator
├── differ.ts       # State diffing
├── summarizer.ts   # Overview builder
├── types.ts        # Shared interfaces
└── utils.ts        # File I/O helpers

src/                # Next.js frontend
├── app/            # Pages (home, archive, digest/[date])
├── components/     # UI components
├── lib/            # Data loading, types, constants
└── styles/         # Tailwind globals

data/               # Pipeline output (committed to repo)
├── digests/        # One JSON per day
└── state.json      # Watermark tracking
```

## Automation

A GitHub Actions workflow (`.github/workflows/daily-digest.yml`) runs the pipeline daily at 8:00 AM CT, commits any new digest, and pushes to the repo.

To use it, add a `GITHUB_TOKEN` secret to your repo settings (optional, for higher API rate limits).

## Tech Stack

- Next.js 15 (App Router)
- Tailwind CSS v4 + @tailwindcss/typography
- TypeScript
- cheerio (blog HTML parsing)
- next-themes (dark/light mode)
- GitHub Actions (daily cron)

## License

MIT
