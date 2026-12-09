# Materia Resume Template

A resume site styled like a classic JRPG menu, built with Next.js 16.5 (Cache Components + Partial Prefetching), [materia-ui](https://github.com/bruceblay/materia-ui), and [ui-sdk](https://ui-sdk.dev). Keyboard-driven menus, cursor sounds, optional music, live GitHub stars, and your blog's latest posts.

All your content goes in one file, `content/resume.ts`. An agent skill builds it from your resume for you.

| Menu    | Route      | Content                                                      |
| ------- | ---------- | ------------------------------------------------------------ |
| Status  | `/`        | Character card, summary, current role, featured project, latest post |
| Equip   | `/equip`   | Work history, clients and partners, education                |
| Materia | `/materia` | Skills by type, with mastery orbs                            |
| Item    | `/items`   | Side projects, with live GitHub stars                        |
| Journal | `/journal` | Latest posts from your blog's RSS or Atom feed (hidden if you have none) |
| Config  | `/config`  | Window color, music, and sound effects (saved in localStorage) |
| Save    | `/save`    | Contact links                                                |

## Quick start with an agent

1. Click **Use this template** on GitHub (or clone it), then `npm install`.
2. Open the folder in [Claude Code](https://claude.com/claude-code) (or another agent that reads `AGENTS.md`) and say:

   > Build my resume site from ~/Documents/resume.pdf. My photo is ~/Pictures/me.jpg.

The `build-resume` skill in `.claude/skills/build-resume/SKILL.md` reads the resume, asks for anything missing (GitHub username, blog feed, contact links, what to keep private), writes `content/resume.ts`, makes the portrait and icons, runs the checks, and looks at every page. Ask it to deploy when you're happy.

## By hand

1. Edit `content/resume.ts`. Every field is documented in `lib/types.ts`.
2. `npm run portrait -- path/to/photo.jpg` crops your photo into the portrait, favicon, and app icons. Without a path it draws a placeholder.
3. `npm run check` lints, type-checks, and tests the content (unique ids, valid categories, skill levels 1–5, and so on).
4. `npm run dev` and open http://localhost:3000.

Optional features turn off cleanly:

- `github: null` removes star counts and the "Recently Found" repo list.
- `journal: null` hides the Journal page and the "Latest post" window.
- `featuredProjectId: null` removes the "Rare item" window.
- An empty `clients` or `education` array hides that window.

## Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fpwillia7%2Fmateria-resume-template&env=REVALIDATE_SECRET&envDescription=Any%20random%20string%3B%20protects%20%2Fapi%2Frevalidate)

Environment variables (see `.env.example`):

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical URL for metadata, sitemap, robots. Falls back to `site.url`. |
| `REVALIDATE_SECRET` | For `/api/revalidate` | Bearer token and GitHub webhook secret |
| `GITHUB_TOKEN` | No | Raises the GitHub API limit from 60 to 5,000 requests/hour. A fine-grained token with no scopes is enough. |
| `NEXT_PUBLIC_GOATCOUNTER_CODE` | No | Counts pageviews with [GoatCounter](https://www.goatcounter.com) |

## Sound and music

Sound effects are on by default and music is off. Each has a switch in the side panel and a volume slider on Config. Sound effects come from materia-ui's `SoundProvider`. Music is the looping file `public/music/theme.wav`, which isn't downloaded until someone turns music on. The included track is an original chiptune loop rendered by `python3 scripts/render_theme.py`. To change it, replace that file with a track you have the rights to, or point `MUSIC_SRC` in `lib/music-player.ts` at another file (MP3 or OGG files are much smaller than WAV).

## Keyboard

↑ ↓ move through the menu, ← → go into the page and back, arrows move between items, Enter selects, Esc returns to the menu, PgUp/PgDn scroll.

## Caching strategy

Every page is prerendered into a static shell and served from the CDN. Nothing reads cookies or headers, so no route renders per request.

| Layer               | What                                  | How                                                             | Lifetime                             |
| ------------------- | ------------------------------------- | --------------------------------------------------------------- | ------------------------------------ |
| Static              | Resume, skills, project copy          | Plain imports from `content/resume.ts`, prerendered at build    | Until next deploy                    |
| Cached: `github`    | Repo stars, languages, push dates     | `getRepoStats()`: `'use cache'` + `cacheLife('github')` + `cacheTag('github')` | stale 5m · revalidate 1h · expire 7d |
| Cached: `journal`   | Blog RSS/Atom feed                    | `getJournal()`: `'use cache'` + `cacheLife('journal')` + `cacheTag('journal')` | stale 1h · revalidate 6h · expire 30d |
| Failure fallback    | Either upstream down or rate-limited  | `cacheLife('minutes')` in the catch branch                        | Retries within minutes, never pins an empty result |
| Client-only         | Play clock, theme, sound              | `useSyncExternalStore`, server snapshot is a placeholder         | n/a                                  |

Profiles are defined in `next.config.ts`. Only trimmed fields are cached, so entries stay small.

### On-demand revalidation

`POST /api/revalidate` marks tags stale with `revalidateTag(tag, 'max')`:

```bash
# Both tags, or pick one with ?tag=github / ?tag=journal
curl -X POST -H "Authorization: Bearer $REVALIDATE_SECRET" https://your-site.example/api/revalidate?tag=journal
```

It also accepts GitHub webhooks: add one on your GitHub account or repos pointing at `/api/revalidate`, content type `application/json`, with `REVALIDATE_SECRET` as the secret. Signed deliveries revalidate the `github` tag.

## Credits

UI by [materia-ui](https://github.com/bruceblay/materia-ui). Unofficial fan-styled UI; Final Fantasy VII is a trademark of Square Enix. This project is not affiliated with or endorsed by Square Enix.
