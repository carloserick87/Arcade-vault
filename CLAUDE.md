# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project

Arcade Vault: online platform to play games and compete for highest score. Currently a fresh `create-next-app` scaffold — no game/domain code yet.

Workflow is Spec Driven Design via the `/spec` and `/spec-impl` skills from https://github.com/Klerith/fernando-skills (`npx skills@latest add Klerith/fernando-skills`). Write a spec before implementing features.

## Commands

- `npm run dev` — dev server (Turbopack), http://localhost:3000
- `npm run build` / `npm start` — production build / serve
- `npm run lint` — ESLint (flat config, `eslint-config-next` core-web-vitals + typescript)
- `npx tsc --noEmit` — typecheck
- No test runner configured yet.

## Stack & non-default config

- Next.js 16.5 (App Router, `app/`), React 19.3, TypeScript strict, Tailwind CSS v4.
- Next APIs differ from training data — consult `node_modules/next/dist/docs/` (`app/`, `architecture/`, `index.md`, `llms.txt`) before writing Next code.
- `next.config.ts` enables `cacheComponents` and `partialPrefetching` — data fetching/caching follows the Cache Components model (`"use cache"`, Suspense boundaries for dynamic data), not legacy `fetch` cache / route segment config.
- Tailwind v4 is CSS-first: no `tailwind.config.*`; theme tokens live in `app/globals.css` via `@theme inline`. CSS is processed through the `@tailwindcss/turbopack` loader rule in `next.config.ts` (no PostCSS config).
- Typed route helpers are global (e.g. `LayoutProps<"/">` in `app/layout.tsx`), generated into `.next/types`.
- Path alias `@/*` → repo root.
