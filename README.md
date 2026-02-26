# Base UI Masterclass

A premium interactive course for mastering [Base UI](https://base-ui.com/) components. Built with Next.js 15, MDX, and in-browser exercises powered by Sandpack.

## Prerequisites

- **Node.js** 18+
- **pnpm** 10.x (`corepack enable && corepack prepare pnpm@10.29.3`)
- **Docker** (for local PostgreSQL)

## Quick Start

```bash
# 1. Install dependencies
pnpm install

# 2. Set up environment variables
cp .env.example .env
# Edit .env — at minimum, set BETTER_AUTH_SECRET (any random string for local dev)

# 3. Start database and push schema
pnpm db:setup

# 4. Start dev server
pnpm dev
# → http://localhost:3741

# 5. Log in (no OAuth needed)
# Open http://localhost:3741/api/dev-login in your browser
```

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start Next.js dev server (Turbopack, port 3741) |
| `pnpm build` | Production build |
| `pnpm db:setup` | Start Docker PostgreSQL + push Prisma schema |
| `pnpm test` | Run Vitest unit/integration tests |
| `pnpm test:content` | Run content package tests |
| `pnpm --filter web test:e2e` | Run Playwright E2E tests |
| `pnpm turbo typecheck lint build` | Full quality gate |

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router, Turbopack) |
| Auth | BetterAuth (GitHub + Google OAuth) |
| Database | PostgreSQL (Neon prod / Docker local) + Prisma |
| Content | MDX + next-mdx-remote + shiki |
| Exercises | Sandpack (in-browser code editor) |
| Styling | Tailwind CSS v4 |
| i18n | next-intl (English + Japanese) |
| Payments | Lemon Squeezy |
| Monorepo | Turborepo + pnpm workspaces |

## Project Structure

```
apps/web/                  # Next.js application
packages/content/          # MDX lessons + exercise definitions
packages/database/         # Prisma schema + client
packages/ui/               # Shared UI components
```

## Environment Variables

See `.env.example` for the full list. For local development, only these are required:

| Variable | Required | Description |
|----------|----------|-------------|
| `BETTER_AUTH_SECRET` | Yes | Any random string for cookie signing |
| `DATABASE_URL` | Auto | Set by `pnpm db:setup` (default: `postgresql://e2e:e2e@localhost:5433/base_ui_e2e`) |
| `NEXT_PUBLIC_APP_URL` | Auto | Default `http://localhost:3741` |

OAuth credentials (`AUTH_GITHUB_*`, `AUTH_GOOGLE_*`) are only needed if you want to test real login flows. Use `/api/dev-login` for local development.

## License

All rights reserved.
