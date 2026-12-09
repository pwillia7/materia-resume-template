import type { Metadata } from 'next'
import { ConfigPanel } from '@/components/config-panel'
import { Window } from '@/components/mako'
import { PageTitle } from '@/components/page-title'

export const metadata: Metadata = {
  title: 'Config',
  robots: { index: false },
}

export default function ConfigPage() {
  return (
    <>
      <PageTitle title="Config" help="Saved in this browser." />
      <Window>
        <ConfigPanel />
      </Window>
      <Window compact>
        <h2 className="mako-label section-label">Controls</h2>
        <dl className="controls">
          <div>
            <dt>↑ ↓</dt>
            <dd>Move through the menu</dd>
          </div>
          <div>
            <dt>← →</dt>
            <dd>Into the page and back</dd>
          </div>
          <div>
            <dt>Arrows</dt>
            <dd>Move between items, or scroll</dd>
          </div>
          <div>
            <dt>Enter</dt>
            <dd>Select</dd>
          </div>
          <div>
            <dt>Esc</dt>
            <dd>Back to the menu</dd>
          </div>
          <div>
            <dt>PgUp PgDn</dt>
            <dd>Scroll the page</dd>
          </div>
        </dl>
      </Window>
      <Window compact>
        <p className="mako-muted fine-print">
          Built with Next.js Cache Components, materia-ui, and ui-sdk. Unofficial fan-styled UI; Final Fantasy VII is a
          trademark of Square Enix.
        </p>
      </Window>
    </>
  )
}
