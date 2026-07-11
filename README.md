# GitGud.GG

A web app for tracking Apex Legends match history and per-match improvement notes — log your games (kills, placement, character, loadout), attach notes to work on, and watch your stats.

> **Status:** being rebuilt from a 2021 Express/EJS/MongoDB app onto a modern TypeScript stack. The original app is preserved on the `legacy-express` branch.

## Stack

Next.js (App Router) · React · TypeScript · PostgreSQL + Prisma · Auth.js (Google) · Tailwind CSS · pnpm monorepo.

## Getting started

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

Other scripts: `pnpm build`, `pnpm lint`.

## Layout

```
apps/web/     Next.js application
packages/     shared packages (future)
```

See [CLAUDE.md](CLAUDE.md) for architecture, migration status, and contributor guidance.

---
Ernest Bruno.
