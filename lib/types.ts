// The shape of content/resume.ts. Every page reads from that one file.

/** The five orb colors materia-ui draws. Each skill group and project category picks one. */
export type MateriaKind = 'magic' | 'support' | 'command' | 'independent' | 'summon'

export type Site = {
  /** Canonical URL, used when NEXT_PUBLIC_SITE_URL is not set. No trailing slash. */
  url: string
  /** The <meta name="description"> for the home page and the social card. */
  description: string
  /** Meta descriptions for the other pages. */
  pages: {
    equip: string
    materia: string
    items: string
    journal: string
  }
}

export type Profile = {
  name: string
  /** First name, or what people call you. Shown as the speaker of the typed dialog box. */
  shortName: string
  /** Headline shown big on the Status page under "Job". */
  title: string
  /** One or two sentences, typed out on the Status page and used as the social card text. */
  tagline: string
  location: string
  /** Shown as the level on the character card and in the home page description. */
  yearsExperience: number
  /** First day of your career, ISO date. The side panel's "Time" clock counts up from it. */
  careerStart: string
  /** Square image under public/. Run `npm run portrait -- <photo>` to make it and the icons. */
  portrait: string
}

/** The numbers on the Status page character card. Pure flavor: pick ones that fit. */
export type CharacterStats = {
  hp: number
  maxHp: number
  mp: number
  maxMp: number
  expPercent: number
  limitPercent: number
  limitLevel: number
}

export type Stat = { label: string; value: number | string }

export type Contact = {
  label: string
  /** What the slot shows, e.g. "in/janedoe" or "jane@example.com". */
  value: string
  /** mailto:, https:, or tel: link. */
  href: string
  kind: MateriaKind
}

export type Job = {
  /** Unique, URL-safe. Used as the in-page anchor on Equip. */
  id: string
  company: string
  role: string
  /** "Mar 2022" or "2014". The Equip slot list shows only the year. */
  start: string
  /** Same format as start, or "Present". */
  end: string
  location: string
  /** Optional one-paragraph intro above the bullets. */
  blurb?: string
  highlights: string[]
}

export type Education = {
  school: string
  location: string
  year: string
  degree: string
  notes: string[]
}

export type Client = { vertical: string; names: string }

export type SkillGroup = {
  kind: MateriaKind
  label: string
  description: string
  /** level runs 1–5 and is drawn as orbs. */
  skills: { name: string; level: number }[]
}

export type ProjectCategory = {
  id: string
  label: string
  orb: MateriaKind
}

export type Project = {
  /** Unique, URL-safe. */
  id: string
  name: string
  /** One of projectCategories' ids. */
  category: string
  description: string
  /** Repo name under github.user, for live stars, language, and push date. */
  repo?: string
  /** Live site or product page. */
  url?: string
  /** Blog post or article about it. */
  writeup?: string
  /** Gets a "Rare" badge. */
  featured?: boolean
}

export type GitHub = {
  user: string
}

export type Journal = {
  /** RSS or Atom feed URL. */
  feed: string
  /** Where "All posts" links to. */
  home: string
  /** How the blog is named in link text, e.g. "example.com" or "my Substack". */
  name: string
  /**
   * Optional badges by URL: the first rule whose `match` appears in a post's URL labels it.
   * Posts that match nothing are labelled "Post".
   */
  sections?: { match: string; label: string }[]
}
