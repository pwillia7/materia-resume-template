# Agent notes

- To build or update the site from someone's resume, follow `.claude/skills/build-resume/SKILL.md`. All personal content lives in `content/resume.ts` (types in `lib/types.ts`); pages should not need edits for a normal build.
- Next.js 16.5 with Cache Components. Read `node_modules/next/dist/docs/` before changing caching, routing, or metadata.
- UI is `@bruceblay/materia-ui` (built on ui-sdk). Follow the ui-sdk skill if installed; otherwise read `node_modules/@ui-sdk/react/docs/llms.txt`. For a component neither ships, search `node_modules/@ui-sdk/react/docs/core.md` by heading and read `rendering.md` beside it.
- materia-ui has no `'use client'` directive: server components import it through `components/mako.tsx`.
- Check work with `npm run check` and `npm run build`.
