# Agent notes

- To build or update the site from someone's resume, follow `.claude/skills/build-resume/SKILL.md`. All personal content lives in `content/resume.ts` (types in `lib/types.ts`); pages should not need edits for a normal build.
- Next.js 16.5 with Cache Components. Read `node_modules/next/dist/docs/` before changing caching, routing, or metadata.
- UI is `@bruceblay/materia-ui` (built on ui-sdk). Follow the ui-sdk skill if installed; otherwise read `node_modules/@ui-sdk/react/docs/llms.txt`. For a component neither ships, search `node_modules/@ui-sdk/react/docs/core.md` by heading and read `rendering.md` beside it.
- materia-ui has no `'use client'` directive: server components import it through `components/mako.tsx`.
- Check work with `npm run check` and `npm run build`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
