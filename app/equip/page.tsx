import type { Metadata } from 'next'
import { Badge, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, Window } from '@/components/mako'
import { PageTitle } from '@/components/page-title'
import { clients, education, jobs, site } from '@/content/resume'

export const metadata: Metadata = {
  title: 'Experience',
  description: site.pages.equip,
}

const SLOTS = ['Wpn.', 'Arm.', 'Acc.', 'Acc.', 'Acc.']

export default function EquipPage() {
  return (
    <>
      <PageTitle title="Equip" help="Work history, newest first." />

      <Window className="equip-slots">
        <h2 className="mako-label section-label">Equipped</h2>
        <nav aria-label="Roles">
          <ul>
            {jobs.map((job, i) => (
              <li key={job.id}>
                <a href={`#${job.id}`} className="mako-list-item equip-link">
                  <span className="mako-label equip-slot">{SLOTS[i] ?? 'Acc.'}</span>
                  <span className="equip-role">{job.role}</span>
                  <span className="mako-muted equip-years">
                    {job.start.replace(/^\w+ /, '')}–{job.end === 'Present' ? 'now' : job.end.replace(/^\w+ /, '')}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Window>

      <ol className="job-list">
        {jobs.map((job) => (
          <li key={job.id} id={job.id} className="job">
            <Window>
              <header className="job-head">
                <div>
                  <h2 className="job-role">{job.role}</h2>
                  <p className="mako-label job-company">{job.company}</p>
                </div>
                <Badge variant={job.end === 'Present' ? 'yellow' : 'cyan'}>
                  {job.start} – {job.end}
                </Badge>
              </header>
              {job.blurb ? <p className="job-blurb mako-muted">{job.blurb}</p> : null}
              <ul className="bullets">
                {job.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </Window>
          </li>
        ))}
      </ol>

      {clients.length || education.length ? (
        <div className="equip-extra">
          {clients.length ? (
            <Window>
              <h2 className="mako-label section-label">Clients and partners</h2>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Vertical</TableHead>
                    <TableHead>Worked with</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {clients.map((c) => (
                    <TableRow key={c.vertical}>
                      <TableCell>{c.vertical}</TableCell>
                      <TableCell>{c.names}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Window>
          ) : null}

          {education.length ? (
            <Window>
              <h2 className="mako-label section-label">Education</h2>
              {education.map((ed) => (
                <div key={`${ed.school}-${ed.year}`} className="education">
                  <p className="job-role">{ed.school}</p>
                  <p className="mako-muted">
                    {ed.degree}, {ed.year}
                  </p>
                  {ed.notes.length ? (
                    <ul className="bullets">
                      {ed.notes.map((n) => (
                        <li key={n}>{n}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ))}
            </Window>
          ) : null}
        </div>
      ) : null}
    </>
  )
}
