import { Window } from '@/components/mako'

export function PageTitle({ title, help }: { title: string; help?: string }) {
  return (
    <div className="page-title">
      <Window badge compact className="page-badge">
        <span>{title}</span>
      </Window>
      {help ? (
        <Window compact className="page-help">
          <span>{help}</span>
        </Window>
      ) : null}
    </div>
  )
}
