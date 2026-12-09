import type { Metadata } from 'next'
import { Window } from '@/components/mako'
import { Orb } from '@/components/orb'
import { PageTitle } from '@/components/page-title'
import { contacts, profile } from '@/content/resume'

export const metadata: Metadata = {
  title: 'Contact',
  description: `Get in touch with ${profile.name}.`,
}


export default function SavePage() {
  return (
    <>
      <PageTitle title="Save" help="Choose a slot to get in touch." />
      <ol className="save-slots">
        {contacts.map((slot, i) => (
          <li key={slot.label}>
            <Window compact className="save-slot">
              <a href={slot.href} className="save-link" target={slot.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                <span className="mako-label save-num">Slot {String(i + 1).padStart(2, '0')}</span>
                <span className="save-label">
                  <Orb kind={slot.kind} />
                  {slot.label}
                </span>
                <span className="save-value">{slot.value}</span>
              </a>
            </Window>
          </li>
        ))}
      </ol>
      <Window compact>
        <p>
          <span className="mako-label">Base</span> {profile.location}
        </p>
      </Window>
    </>
  )
}
