<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project

WorkBot is an enterprise workflow platform, built up week by week during Plank's AI FDE course. It is a Next.js App Router app with TypeScript, Tailwind CSS and shadcn/ui.

## Commands

Use pnpm only.

- `pnpm install`: install dependencies
- `pnpm dev`: run the app locally
- `pnpm check`: ESLint (no warnings), Prettier check, `tsc --noEmit`, then `next build`. CI runs the same command.
- `pnpm format`: apply Prettier

## File placement

- `src/app/`: routes, layouts and route handlers
- `src/components/`: shared components; `src/components/ui/` holds shadcn/ui components
- `src/lib/`: shared logic and configuration

## Rules

- Components are Server Components by default. Add `"use client"` only when a component needs state, effects, event handlers or browser APIs.
- `src/lib/config.ts` is the only module that reads `process.env`.
- Keep each PR to one feature.
- Fix the cause of a failing check. Do not disable rules or use `any` to get past it.
- Never commit secrets or `.env` files.
