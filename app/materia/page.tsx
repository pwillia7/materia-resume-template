import type { Metadata } from 'next'
import { Window } from '@/components/mako'
import { Orb, OrbStars } from '@/components/orb'
import { PageTitle } from '@/components/page-title'
import { site, skillGroups } from '@/content/resume'

export const metadata: Metadata = {
  title: 'Skills',
  description: site.pages.materia,
}

export default function MateriaPage() {
  return (
    <>
      <PageTitle title="Materia" help="Skills, grouped by type. Stars show mastery." />

      <div className="materia-grid">
        {skillGroups.map((group) => (
          <Window key={group.label} className="materia-group">
            <header className="materia-head">
              <Orb kind={group.kind} />
              <h2 className="mako-label">{group.label}</h2>
              <span className="mako-muted materia-desc">{group.description}</span>
            </header>
            <ul className="materia-list">
              {group.skills.map((skill) => (
                <li key={skill.name}>
                  <span className="materia-name">
                    <Orb kind={group.kind} />
                    {skill.name}
                  </span>
                  <OrbStars kind={group.kind} level={skill.level} />
                </li>
              ))}
            </ul>
          </Window>
        ))}
      </div>
    </>
  )
}
