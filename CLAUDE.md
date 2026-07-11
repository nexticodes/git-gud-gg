# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

GitGud.GG is a web app for tracking Apex Legends match history and per-match improvement notes. It is **mid-migration** from a 2021 Express/EJS/MongoDB app to a modern TypeScript stack. Treat this file as the master context; keep it updated as phases complete.

## Current state (migration status)

- **Phase 0 — Scaffold: DONE.** pnpm monorepo with a Next.js app in `apps/web`.
- **Phase 1 — Data model (Postgres + Prisma): NOT STARTED.**
- **Phase 2 — Auth (Auth.js + Google): NOT STARTED.**
- **Phase 3 — Feature port (matches / notes / users / reference data): NOT STARTED.**
- **Phase 4 — UI in Tailwind: NOT STARTED.**
- **Phase 5 — Tests (Vitest/Playwright) + Vercel deploy: NOT STARTED.**

The original Express app is preserved on the **`legacy-express`** git branch (not in the working tree). Consult it for domain logic when porting: `controllers/` (match/note/user logic), `models/` (schemas), and `public/javascripts/getCharInfo.js` + `getWeaponsInfo.js` (character/weapon → icon lookup).

## Target stack

Next.js (App Router) + React 19 + TypeScript · PostgreSQL + Prisma · Auth.js (NextAuth v5) w/ Google · Tailwind CSS v4 · Zod · pnpm workspaces · Vitest + Playwright · Vercel. Rationale and the "why" behind each choice are recorded in project memory (`modernization-stack`).

## Repository layout

```
/                 pnpm workspace root (pnpm-workspace.yaml, root scripts)
  apps/web/       the Next.js app (App Router, src/ dir, @/* import alias)
    src/app/      routes/layouts (RSC by default)
    public/images/  character-icons/, weapon-icons/, assets/ (carried from legacy)
  packages/       (empty; for future shared code)
```

Keep a seam for a future dedicated backend service (`apps/api`) — the monorepo is intentionally structured so one can be added without restructuring. Do not collapse that seam.

## Commands

Run from the repo root (scripts delegate to `apps/web` via `pnpm --filter web`):

- `pnpm install` — install all workspace deps.
- `pnpm dev` — Next dev server (Turbopack).
- `pnpm build` — production build (also runs `tsc` typecheck).
- `pnpm lint` — ESLint (eslint-config-next, flat config).
- No test runner is wired up yet (Phase 5).

`turbopack.root` is pinned in `apps/web/next.config.ts` to the monorepo root so Next doesn't misdetect a stray lockfile in the user's home dir.

## Domain model & carried-forward lessons

Three entities: **User** (Google profile + stats), **Match** (per-game kills/deaths/kdr/placement/win, a chosen character, a 2-weapon loadout), **Note** (category enum Positioning/Mechanics/Communication + content, attached to a match). A user has many matches; a match has many notes.

Two hard-won lessons from the legacy app that must shape the rebuild:

1. **Denormalized stats were the #1 bug source.** The old app hand-maintained `User.totalKills/totalDeaths/kdr/numGames` on every create/update/delete and they drifted. In the Postgres rebuild, derive these via queries/aggregates instead of storing hand-synced copies.
2. **The old app had no ownership checks** — any logged-in user could update/delete another user's match by id. The rebuild must enforce ownership on all mutations (Server Actions / route handlers), not just hide UI controls.

Character/weapon reference data (name → display + SVG icon path) should be reimplemented as typed TS modules; the SVGs already live in `apps/web/public/images/`.

## Orchestration

Multi-agent work on this repo is coordinated via the harness Task tools (live status) + project memory (durable decisions), NOT a committed worklog file (user preference). This session is the orchestrator: subagents get scoped briefs pointing at this file; their results get folded back in here. See project memory `orchestration-approach`.
