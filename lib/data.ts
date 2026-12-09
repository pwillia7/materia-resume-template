import { cacheLife, cacheTag } from 'next/cache'
import { github, journal } from '@/content/resume'
import { parseFeed, type Post } from './feed'

export type { Post }

export const TAGS = {
  github: 'github',
  journal: 'journal',
} as const

export type Repo = {
  name: string
  description: string | null
  url: string
  homepage: string | null
  stars: number
  language: string | null
  pushedAt: string
}

export type RepoStats = {
  /** false when GitHub is turned off in content/resume.ts. */
  enabled: boolean
  ok: boolean
  repos: Repo[]
  totalStars: number
}

type GitHubRepo = {
  name: string
  description: string | null
  html_url: string
  homepage: string | null
  stargazers_count: number
  language: string | null
  pushed_at: string
  fork: boolean
  archived: boolean
}

// Only the fields the UI renders are kept, so each cache entry stays small.
export async function getRepoStats(): Promise<RepoStats> {
  'use cache'
  cacheTag(TAGS.github)

  if (!github) {
    cacheLife('max')
    return { enabled: false, ok: false, repos: [], totalStars: 0 }
  }

  const headers: HeadersInit = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  }
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`

  try {
    const res = await fetch(
      `https://api.github.com/users/${encodeURIComponent(github.user)}/repos?per_page=100&type=owner&sort=pushed`,
      { headers, signal: AbortSignal.timeout(8000) },
    )
    if (!res.ok) throw new Error(`GitHub responded ${res.status}`)
    const raw = (await res.json()) as GitHubRepo[]
    const repos = raw
      .filter((r) => !r.fork && !r.archived)
      .map<Repo>((r) => ({
        name: r.name,
        description: r.description,
        url: r.html_url,
        homepage: r.homepage || null,
        stars: r.stargazers_count,
        language: r.language,
        pushedAt: r.pushed_at,
      }))
    cacheLife('github')
    return { enabled: true, ok: true, repos, totalStars: repos.reduce((n, r) => n + r.stars, 0) }
  } catch (error) {
    console.error('[getRepoStats]', error)
    // A failed fetch must not pin an empty result for hours: retry soon.
    cacheLife('minutes')
    return { enabled: true, ok: false, repos: [], totalStars: 0 }
  }
}

export async function getJournal(): Promise<{ ok: boolean; posts: Post[] }> {
  'use cache'
  cacheTag(TAGS.journal)

  if (!journal) {
    cacheLife('max')
    return { ok: false, posts: [] }
  }

  try {
    const res = await fetch(journal.feed, { signal: AbortSignal.timeout(8000) })
    if (!res.ok) throw new Error(`Feed responded ${res.status}`)
    const posts = parseFeed(await res.text(), journal.sections).filter((p) => p.title && p.url)
    cacheLife('journal')
    return { ok: true, posts }
  } catch (error) {
    console.error('[getJournal]', error)
    cacheLife('minutes')
    return { ok: false, posts: [] }
  }
}
