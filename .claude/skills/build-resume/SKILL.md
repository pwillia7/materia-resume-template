---
name: build-resume
description: Turn someone's resume into this RPG-menu resume site. Use when asked to build, fill in, personalize, or set up the resume site from a resume (PDF, DOCX, Markdown, plain text, LinkedIn export, or a URL), or to update the site's jobs, skills, projects, contact links, portrait, blog feed, or GitHub account. Collects any missing inputs, writes content/resume.ts, makes the portrait and icons, verifies the build, and optionally deploys to Vercel.
---

# Build the resume site

Everything personal in this site lives in one file, `content/resume.ts`, typed by `lib/types.ts`, plus the portrait and icons made by `npm run portrait`. Pages never need editing for a normal build. Your job is to turn the person's material into that file, then prove the site builds and looks right.

## 1. Collect the inputs

Read what the person already gave you before asking for anything. Then ask, in one message, only for what is still missing. Mark which items are optional so they can skip them.

| Input | Required | Used for |
| --- | --- | --- |
| Resume (file path, pasted text, or URL) | Yes | Profile, summary, jobs, education, skills |
| Portrait photo (file path) | No: a placeholder silhouette is used | Character card, favicon, app icons |
| GitHub username | No: GitHub features turn off | Live stars, languages, push dates, "Recently Found" repos |
| Side projects worth showing (names, links, one line each) | No: the resume's projects, or GitHub repos, can fill it | Item page |
| Blog RSS/Atom feed URL | No: the Journal page hides | Journal page, "Latest post" on Status |
| Contact links (email, LinkedIn, Bluesky, Mastodon, X, site…) | No: take them from the resume | Save page |
| Site URL / custom domain | No: use the Vercel URL after deploy | Metadata, sitemap, robots |
| What to leave out (phone number, street address, a job, a client name) | Ask | Privacy |

Always ask the last row. A resume made for one recruiter often carries a phone number or address that should not go on a public site. Never publish a phone number or street address unless the person says to.

Reading the resume:

- PDF: use the Read tool with `pages`. DOCX: unzip and read `word/document.xml`, or use a docx skill if one is installed. LinkedIn: the "Save to PDF" export reads like any PDF.
- A URL: fetch it. If it's a GitHub profile, `gh api users/<name>` and `gh api users/<name>/repos?per_page=100&sort=pushed` give bio, location, and repos.
- If a blog URL is given but no feed, try `<url>/index.xml`, `/feed`, `/rss.xml`, `/atom.xml`, `/feed.xml`, or look for `<link rel="alternate" type="application/rss+xml">` in its HTML. Fetch the feed once to confirm it parses: it must have `<item>` (RSS) or `<entry>` (Atom) elements.

## 2. Write content/resume.ts

Edit the existing file in place so its comments and structure stay. Replace every sample value (Morgan Vale, Northwind, octocat, example.com). Fields and their rules are documented on the types in `lib/types.ts`; the judgment calls are below.

**Voice.** Keep the person's own facts and numbers; never invent metrics, employers, titles, dates, or clients. You may tighten wording: short, active, plain sentences, one idea per bullet, 3–6 bullets per job. Keep the most impressive, quantified bullets first.

**profile**
- `title`: the headline they'd want under "Job". Their current or target title, not a sentence.
- `tagline`: one or two sentences in first-person-free voice (no "I"), typed out like game dialog. It is also the social card text, so keep it under ~160 characters.
- `yearsExperience`: whole years since `careerStart`, rounded down.
- `careerStart`: the start of their first professional role, as `YYYY-MM-DD`. If only a year is known use `YYYY-01-01`; if month and year, the 1st of that month.

**site**: `description` is one sentence for search results: name, title, years, focus. Each `pages.*` entry is a one-line meta description of that page's content, written from the real content.

**summary**: three bullets: experience in one line, what they lead or own, what they're hands-on with.

**jobs**: newest first; the first job is shown on Status as current. Split promotions into separate entries when the resume lists them separately. `id` is kebab-case and unique (`acme-staff`, `acme-senior`). `start`/`end` as `Mon YYYY` or `YYYY`; current job ends `Present`. Use `blurb` only when the resume has a one-line description of the role or team.

**education**: an array; one entry per degree. Put honors, activities, and minors in `notes`. Bootcamps and certifications can go here too. Empty array hides the window.

**clients**: only if the resume names customers, clients, or partners. Group by industry. Empty array hides the table. Ask before listing clients if the resume suggests they were under NDA.

**skillGroups**: five groups, one per orb color, read best; three or four groups is fine. Keep each `kind` used once. A good default mapping:

| kind | label | holds |
| --- | --- | --- |
| `command` | Command | Leadership, management, strategy |
| `support` | Support | Collaboration skills: enablement, communication, process |
| `magic` | Magic | Core technical or craft skills: languages, frameworks, tools of the trade |
| `summon` | Summon | A specialty: AI, data, infrastructure, design, security… |
| `independent` | Independent | Languages spoken, writing, speaking, anything always on |

Labels can be renamed to fit (a designer might use "Craft" for magic). `description` is a few words. 3–7 skills per group. `level` 1–5: 5 = expert they're known for, 4 = strong daily use, 3 = solid working knowledge, 2 = some experience, 1 = beginner. Base levels on evidence in the resume (years, depth, what they shipped); if unsure, ask the person to review the levels rather than guessing high.

**character**: pure flavor numbers for the card. Defaults that look good: `hp` ≈ 8000–9800 of `maxHp` 9999, `mp` ≈ 600–950 of `maxMp` 999, `expPercent` 50–90, `limitPercent` 100, `limitLevel` 1–4 (higher for more senior people).

**stats**: two or three numbers from the resume under the card, e.g. years in the field, teams led, countries, products shipped. Only real numbers.

**contacts**: one slot per link, each with a different `kind` where possible. `value` is the short display form (`in/handle`, `@handle.bsky.social`, `name@domain`). Email uses `mailto:`.

**projects** and **projectCategories**
- 2–5 categories in display order, each with an orb. Categories with no projects are hidden.
- For a GitHub project, `repo` is the exact repo name under `github.user` so live stars attach. Check names with `gh api users/<user>/repos --paginate -q '.[].name'`.
- Mark 1–4 standouts `featured: true`. Set `featuredProjectId` to the single best one (shown as "Rare item" on Status), or `null`.
- If they named no projects but have a GitHub account, propose their top non-fork repos by stars and recent pushes, and let them pick. Repos not listed still show under "Recently Found" on the Item page.
- With no GitHub account, set `github` to `null` and leave `repo` off every project.

**github**: `{ user: '<login>' }` or `null`.

**journal**: `{ feed, home, name }` or `null`. `name` is how the blog reads in link text ("example.com", "my Substack"). Add `sections` only if the blog has clearly separate series in its URLs.

## 3. Portrait and icons

With a photo: `npm run portrait -- /absolute/path/to/photo.jpg`. Without one: `npm run portrait` (placeholder). This writes `public/img/portrait.jpg`, `app/icon.png`, `app/apple-icon.png`, and `app/favicon.ico`. Look at `public/img/portrait.jpg` afterwards with the Read tool: if the crop cut off the face, crop the photo first (for example with sharp in a one-off script) and run it again.

## 4. Optional extras

- **Window color default**: `lib/themes.ts` lists the themes; visitors choose on Config. No change needed.
- **Music**: `public/music/theme.wav` is an original placeholder loop (`python3 scripts/render_theme.py`). Replace it only with a track the person has the rights to, and update `MUSIC_SRC` in `lib/music-player.ts` if the file name changes.
- **Analytics**: set `NEXT_PUBLIC_GOATCOUNTER_CODE` to count pageviews with GoatCounter.

## 5. Verify

Run, and fix anything that fails:

```bash
npm install          # if node_modules is missing
npm run check        # lint, typecheck, and content tests (lib/content.test.ts)
npm run build
```

`lib/content.test.ts` catches broken ids, unknown categories, a missing featured project, skill levels outside 1–5, a bad `careerStart`, and relative URLs.

Then run `npm run start`, and look at every page (`/`, `/equip`, `/materia`, `/items`, `/journal` if enabled, `/save`) in a browser tool if you have one, at desktop (1400×900) and phone (390×844) widths. Check for: text overflowing windows (long titles, long company names), a portrait crop that misses the face, empty windows, and the GitHub star count. Shorten text that overflows rather than changing CSS.

Then search the repo for leftover sample content: `grep -rn "Morgan\|Northwind\|Fabrikam\|Contoso\|octocat\|example.com" content app components lib` should return only comments.

## 6. Deploy (only when asked)

Ask before anything public. Then:

1. Commit, and push to a GitHub repo (`gh repo create <name> --public --source . --push`, or `--private`).
2. Import into Vercel (`vercel` CLI or vercel.com/new). Set env vars from `.env.example`: `NEXT_PUBLIC_SITE_URL` (the final URL), `REVALIDATE_SECRET` (a random string: `openssl rand -hex 32`), and optionally `GITHUB_TOKEN` and `NEXT_PUBLIC_GOATCOUNTER_CODE`.
3. For a custom domain, add it to the Vercel project and point DNS at Vercel, then set `site.url` and `NEXT_PUBLIC_SITE_URL` to it.
4. Optional: add a GitHub webhook pointing at `https://<domain>/api/revalidate` (content type `application/json`, secret = `REVALIDATE_SECRET`) so new stars and pushes show up within minutes.

## 7. Report back

Tell the person what you filled in, which inputs you skipped and what that turned off, any skill levels or wording you guessed at and want them to review, and the local or deployed URL.
