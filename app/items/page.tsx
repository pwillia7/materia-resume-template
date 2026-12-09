import type { Metadata } from 'next'
import { Suspense } from 'react'
import { Badge, Skeleton, Window } from '@/components/mako'
import { Orb } from '@/components/orb'
import { PageTitle } from '@/components/page-title'
import { getRepoStats, type Repo } from '@/lib/data'
import { github, projectCategories, projects, site } from '@/content/resume'

export const metadata: Metadata = {
  title: 'Projects',
  description: site.pages.items,
}

const monthYear = new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' })

export default function ItemsPage() {
  return (
    <>
      <PageTitle title="Item" help={`Things built outside the day job.${github ? ' Star counts are live from GitHub.' : ''}`} />
      <Suspense fallback={<ItemsSkeleton />}>
        <ProjectInventory />
      </Suspense>
    </>
  )
}

async function ProjectInventory() {
  const { enabled, ok, repos } = await getRepoStats()
  const byName = new Map(repos.map((r) => [r.name.toLowerCase(), r]))
  const curated = new Set(projects.flatMap((p) => (p.repo ? [p.repo.toLowerCase()] : [])))
  const recent = repos.filter((r) => !curated.has(r.name.toLowerCase())).slice(0, 6)

  return (
    <>
      {projectCategories
        .filter((category) => projects.some((p) => p.category === category.id))
        .map((category) => (
        <Window key={category.id}>
          <h2 className="items-head">
            <Orb kind={category.orb} />
            <span className="mako-label">{category.label}</span>
          </h2>
          <ul className="item-list">
            {projects
              .filter((p) => p.category === category.id)
              .map((project) => {
                const repo = project.repo ? byName.get(project.repo.toLowerCase()) : undefined
                const href = project.url ?? repo?.homepage ?? repo?.url ?? project.writeup
                return (
                  <li key={project.id} className="item">
                    <div className="item-main">
                      <h3 className="item-name">
                        {href ? (
                          <a href={href} target="_blank" rel="noreferrer">
                            {project.name}
                          </a>
                        ) : (
                          project.name
                        )}
                        {project.featured ? <Badge variant="yellow">Rare</Badge> : null}
                      </h3>
                      <p className="item-desc">{project.description}</p>
                      <p className="item-links">
                        {project.repo ? (
                          <a href={repo?.url ?? `https://github.com/${github?.user}/${project.repo}`} target="_blank" rel="noreferrer">
                            Source
                          </a>
                        ) : null}
                        {project.writeup ? (
                          <a href={project.writeup} target="_blank" rel="noreferrer">
                            Write-up
                          </a>
                        ) : null}
                        {repo?.language ? <span className="mako-muted">{repo.language}</span> : null}
                        {repo ? <span className="mako-muted">Updated {monthYear.format(new Date(repo.pushedAt))}</span> : null}
                      </p>
                    </div>
                    {repo && repo.stars > 0 ? (
                      <span className="item-qty" aria-label={`${repo.stars} GitHub stars`}>
                        <span aria-hidden="true">★</span>
                        <span className="mako-num">{repo.stars}</span>
                      </span>
                    ) : null}
                  </li>
                )
              })}
          </ul>
        </Window>
      ))}

      {ok && recent.length ? <RecentRepos repos={recent} /> : null}
      {enabled && !ok ? (
        <Window compact>
          <p className="mako-muted">GitHub is out of reach right now; live stats will return shortly.</p>
        </Window>
      ) : null}
    </>
  )
}

function RecentRepos({ repos }: { repos: Repo[] }) {
  return (
    <Window>
      <h2 className="items-head">
        <Orb kind="command" />
        <span className="mako-label">Recently Found</span>
      </h2>
      <ul className="item-list">
        {repos.map((repo) => (
          <li key={repo.name} className="item">
            <div className="item-main">
              <h3 className="item-name">
                <a href={repo.url} target="_blank" rel="noreferrer">
                  {repo.name}
                </a>
              </h3>
              {repo.description ? <p className="item-desc">{repo.description}</p> : null}
              <p className="item-links">
                <span className="mako-muted">Updated {monthYear.format(new Date(repo.pushedAt))}</span>
              </p>
            </div>
            {repo.stars > 0 ? (
              <span className="item-qty" aria-label={`${repo.stars} GitHub stars`}>
                <span aria-hidden="true">★</span>
                <span className="mako-num">{repo.stars}</span>
              </span>
            ) : null}
          </li>
        ))}
      </ul>
    </Window>
  )
}

function ItemsSkeleton() {
  return (
    <Window>
      <Skeleton height={28} width="40%" />
      <Skeleton height={20} />
      <Skeleton height={20} />
      <Skeleton height={20} width="70%" />
    </Window>
  )
}
