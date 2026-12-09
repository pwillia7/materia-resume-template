import type { Metadata, Viewport } from 'next'
import { Suspense } from 'react'
import '@bruceblay/materia-ui/styles.css'
import './globals.css'
import { Providers } from '@/components/providers'
import { GoatCounter } from '@/components/goatcounter'
import { AudioToggles } from '@/components/audio-toggles'
import { MenuNav } from '@/components/menu-nav'
import { PlayClock } from '@/components/play-clock'
import { Window } from '@/components/mako'
import { getRepoStats } from '@/lib/data'
import { github, journal, profile, site } from '@/content/resume'
import { themeBootScript } from '@/lib/themes'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? site.url

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} · ${profile.title}`,
    template: `%s · ${profile.name}`,
  },
  description: site.description,
  authors: [{ name: profile.name, url: siteUrl }],
  openGraph: {
    type: 'profile',
    siteName: profile.name,
    title: `${profile.name} · Resume`,
    description: profile.tagline,
  },
  twitter: { card: 'summary_large_image' },
}

export const viewport: Viewport = {
  themeColor: '#000000',
  colorScheme: 'dark',
}

async function StarCount() {
  const { ok, totalStars } = await getRepoStats()
  return <span className="mako-num">{ok ? totalStars.toLocaleString('en-US') : '—'}</span>
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body className="mako-root">
        <a href="#content" className="skip-link">
          Skip to content
        </a>
        <Providers>
          <div className="shell">
            <main id="content" className="shell-main" tabIndex={-1}>
              {children}
            </main>

            <aside className="shell-side">
              <Window compact className="side-menu">
                <MenuNav showJournal={journal !== null} />
              </Window>

              <Window compact className="side-counter">
                <dl className="counter-list">
                  <div>
                    <dt className="mako-label">Time</dt>
                    <dd>
                      <PlayClock start={profile.careerStart} />
                    </dd>
                  </div>
                  {github ? (
                    <div>
                      <dt className="mako-label">Stars</dt>
                      <dd>
                        <Suspense fallback={<span className="mako-num">…</span>}>
                          <StarCount />
                        </Suspense>
                      </dd>
                    </div>
                  ) : null}
                </dl>
              </Window>

              <Window compact className="side-audio">
                <AudioToggles />
              </Window>

              <Window compact className="side-location">
                <span className="mako-label">Location</span>
                <span>{profile.location}</span>
              </Window>
            </aside>
          </div>
        </Providers>
        <Suspense fallback={null}>
          <GoatCounter />
        </Suspense>
      </body>
    </html>
  )
}
