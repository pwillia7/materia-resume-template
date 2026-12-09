// All of the site's content. Replace the sample person below with your own,
// by hand or with the build-resume skill (.claude/skills/build-resume/SKILL.md).
import type {
  CharacterStats,
  Client,
  Contact,
  Education,
  GitHub,
  Job,
  Journal,
  Profile,
  Project,
  ProjectCategory,
  Site,
  SkillGroup,
  Stat,
} from '../lib/types'

export const site: Site = {
  url: 'https://resume.example.com',
  description:
    'Morgan Vale: Staff Software Engineer. 12 years building developer platforms, payments infrastructure, and the occasional synthesizer.',
  pages: {
    equip: 'Platform engineering at Northwind, payments at Fabrikam, and where it started.',
    materia: 'Engineering, leadership, and platform skills.',
    items: 'Side projects: developer tools, web apps, and workshop builds.',
    journal: 'Posts on platform engineering, tooling, and workshop notes.',
  },
}

export const profile: Profile = {
  name: 'Morgan Vale',
  shortName: 'Morgan',
  title: 'Staff Software Engineer, Developer Platform',
  tagline: 'Building the paved road so product teams ship faster, and building small odd machines on weekends.',
  location: 'Portland, OR',
  yearsExperience: 12,
  careerStart: '2014-06-02',
  portrait: '/img/portrait.jpg',
}

export const character: CharacterStats = {
  hp: 8650,
  maxHp: 9999,
  mp: 740,
  maxMp: 999,
  expPercent: 64,
  limitPercent: 100,
  limitLevel: 3,
}

/** Shown under the character card. Two or three is plenty. */
export const stats: Stat[] = [
  { label: 'Years in the field', value: 12 },
  { label: 'Teams supported', value: 40 },
]

export const contacts: Contact[] = [
  { label: 'Email', value: 'morgan@example.com', href: 'mailto:morgan@example.com', kind: 'magic' },
  { label: 'LinkedIn', value: 'in/morgan-vale', href: 'https://www.linkedin.com/in/morgan-vale', kind: 'command' },
  { label: 'GitHub', value: 'octocat', href: 'https://github.com/octocat', kind: 'support' },
]

export const summary: string[] = [
  '12 years building internal platforms, payments systems, and developer tooling at scale.',
  'Leads cross-team platform work: architecture, rollout, and the docs that make it stick.',
  'Hands-on in TypeScript, Go, and Kubernetes; mentors engineers into senior and staff roles.',
]

/** Newest first. The first entry is shown on Status as the current role. */
export const jobs: Job[] = [
  {
    id: 'northwind-staff',
    company: 'Northwind Traders',
    role: 'Staff Software Engineer',
    start: 'Apr 2022',
    end: 'Present',
    location: 'Portland, OR',
    highlights: [
      'Leads the developer platform group: CI, preview environments, and service templates used by 40 teams.',
      'Cut median build time from 14 to 4 minutes by moving to remote caching and incremental builds.',
      'Wrote the platform RFC process that now runs every cross-team infrastructure change.',
    ],
  },
  {
    id: 'fabrikam-senior',
    company: 'Fabrikam',
    role: 'Senior Software Engineer, Payments',
    start: 'Jan 2018',
    end: 'Apr 2022',
    location: 'Seattle, WA',
    blurb: 'Payments infrastructure for a marketplace processing $2B a year.',
    highlights: [
      'Designed the idempotent ledger service behind every payout; zero double-payments since launch.',
      'Led the migration off a legacy processor with no customer-facing downtime.',
      'Hired and onboarded five engineers; ran the team on-call rotation.',
    ],
  },
  {
    id: 'contoso-engineer',
    company: 'Contoso',
    role: 'Software Engineer',
    start: 'Jun 2014',
    end: 'Jan 2018',
    location: 'Seattle, WA',
    highlights: [
      'Built the internal admin tools used by support and operations.',
      'Shipped the first public REST API and its documentation site.',
    ],
  },
]

export const education: Education[] = [
  {
    school: 'State University',
    location: 'Corvallis, OR',
    year: '2014',
    degree: 'B.S. Computer Science',
    notes: ['Teaching assistant, Systems Programming', 'Robotics club lead'],
  },
]

/** Optional: notable clients, customers, or partners by industry. Leave empty to hide. */
export const clients: Client[] = [
  { vertical: 'Retail', names: 'Northwind, Tailspin Toys' },
  { vertical: 'Finance', names: 'Woodgrove Bank' },
]

/** Five groups, one per orb color, read best. Levels are 1–5. */
export const skillGroups: SkillGroup[] = [
  {
    kind: 'command',
    label: 'Command',
    description: 'Leading teams and programs',
    skills: [
      { name: 'Technical Leadership', level: 5 },
      { name: 'RFCs & Architecture Review', level: 4 },
      { name: 'Mentoring', level: 4 },
    ],
  },
  {
    kind: 'support',
    label: 'Support',
    description: 'Making other teams faster',
    skills: [
      { name: 'Developer Experience', level: 5 },
      { name: 'Documentation', level: 4 },
      { name: 'Incident Response', level: 4 },
    ],
  },
  {
    kind: 'magic',
    label: 'Magic',
    description: 'Engineering',
    skills: [
      { name: 'TypeScript / Node.js', level: 5 },
      { name: 'Go', level: 4 },
      { name: 'PostgreSQL', level: 4 },
      { name: 'React', level: 3 },
    ],
  },
  {
    kind: 'summon',
    label: 'Summon',
    description: 'Infrastructure',
    skills: [
      { name: 'Kubernetes', level: 4 },
      { name: 'CI/CD & Build Systems', level: 5 },
      { name: 'Observability', level: 4 },
    ],
  },
  {
    kind: 'independent',
    label: 'Independent',
    description: 'Always equipped',
    skills: [
      { name: 'Spanish', level: 2 },
      { name: 'Public Speaking', level: 3 },
      { name: 'Writing', level: 4 },
    ],
  },
]

/** Item page sections, in display order. */
export const projectCategories: ProjectCategory[] = [
  { id: 'tools', label: 'Tools', orb: 'support' },
  { id: 'web', label: 'Web', orb: 'magic' },
  { id: 'hobby', label: 'Workshop', orb: 'independent' },
]

export const projects: Project[] = [
  {
    id: 'hello-world',
    name: 'Hello World',
    category: 'tools',
    repo: 'Hello-World',
    featured: true,
    description: 'The first repository. Live stars come from GitHub.',
  },
  {
    id: 'spoon-knife',
    name: 'Spoon-Knife',
    category: 'web',
    repo: 'Spoon-Knife',
    description: 'A repository for practicing forks and pull requests.',
  },
  {
    id: 'modular-synth',
    name: 'Eurorack Synth Build',
    category: 'hobby',
    writeup: 'https://example.com/posts/synth',
    description: 'A six-module synthesizer, soldered from kits and one original filter design.',
  },
]

/** The project shown as "Rare item" on Status. Must be one of the project ids, or null. */
export const featuredProjectId: string | null = 'hello-world'

/** Live stars, languages, and push dates come from this account. null turns GitHub off. */
export const github: GitHub | null = { user: 'octocat' }

/**
 * A blog's RSS or Atom feed, shown on Journal and as "Latest post" on Status.
 * null hides the Journal page.
 *
 * Example: { feed: 'https://example.com/index.xml', home: 'https://example.com/', name: 'example.com' }
 */
export const journal: Journal | null = null
