# Operations Runbook

Practical "where things live / how to run / how to tear down" reference for GitGud.GG. For architecture see [../CLAUDE.md](../CLAUDE.md).

## Where things live

| Thing | Location |
|---|---|
| Monorepo root | repo root (`pnpm-workspace.yaml`, root scripts) |
| The app | `apps/web` (Next.js) |
| **Database** | **Not local.** A cloud Postgres you provision (Neon recommended). The app reaches it only via the `DATABASE_URL` connection string. Nothing runs on your machine. |
| DB connection string | `apps/web/.env` → `DATABASE_URL` (gitignored). Template: `apps/web/.env.example`. |
| Prisma schema | `apps/web/prisma/schema.prisma` |
| Migration history | `apps/web/prisma/migrations/` (created on first migrate) |
| Generated Prisma client | `apps/web/src/generated/prisma/` (gitignored; regenerate, never edit) |
| DB access code | `apps/web/src/lib/prisma.ts` (the only place `PrismaClient` is constructed) |

> **Current status:** no database is provisioned yet, so `DATABASE_URL` is still a placeholder and no migration has run. The steps below are the intended flow; the DB-provider parts activate once you pick a provider.

## Accessing the database (CLI / GUI)

- **Prisma Studio (GUI, recommended)** — browse and edit rows in a local web UI:
  ```bash
  pnpm --filter web exec prisma studio   # opens http://localhost:5555
  ```
- **Provider web console** — e.g. Neon's SQL editor / table browser in the browser dashboard. Best for ad-hoc SQL and seeing the DB independent of the app.
- **Desktop GUI clients** — TablePlus, DBeaver, or pgAdmin. Connect by pasting the `DATABASE_URL`.
- **psql (CLI)** — `psql "<DATABASE_URL>"`. Note: `psql` is **not currently installed** on this machine; install the Postgres client tools or use your provider's console instead.

## Setup / startup (fresh clone → running app)

1. Prereqs: Node ≥ 20, `pnpm` 10 (`corepack enable` if needed).
2. Install deps from the repo root:
   ```bash
   pnpm install
   ```
3. Create the env file and set the DB URL:
   ```bash
   cp apps/web/.env.example apps/web/.env   # then edit DATABASE_URL
   ```
4. Create the schema in the database + generate the client:
   ```bash
   pnpm --filter web exec prisma migrate dev --name init
   ```
5. Run the app:
   ```bash
   pnpm dev        # http://localhost:3000
   ```

After any schema change: `pnpm --filter web exec prisma migrate dev --name <change>` (also regenerates the client). To only regenerate the client: `pnpm --filter web exec prisma generate`.

## Teardown / destruction

Ordered least → most destructive.

- **Stop the dev server:** `Ctrl+C` in its terminal.
- **Wipe all data, keep the schema/DB:** re-applies every migration from scratch:
  ```bash
  pnpm --filter web exec prisma migrate reset
  ```
- **Delete the generated client:** remove `apps/web/src/generated/`.
- **Clean local install artifacts:** delete `node_modules/` (root + `apps/web`) and `apps/web/.next/`.
- **Destroy the database entirely (irreversible):** delete the project/branch in your provider's console (Neon/Vercel/Supabase). The app has no way to do this — it's a dashboard action. After this, `DATABASE_URL` points at nothing until you provision again.
- **Full reset to pre-DB state:** destroy the cloud DB (above) and delete `apps/web/.env`.
