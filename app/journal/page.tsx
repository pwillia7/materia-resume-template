import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import { Badge, Skeleton, Window } from '@/components/mako'
import { PageTitle } from '@/components/page-title'
import { getJournal } from '@/lib/data'
import { journal, site } from '@/content/resume'

export const metadata: Metadata = {
  title: 'Writing',
  description: site.pages.journal,
}

const fullDate = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
})

export default function JournalPage() {
  if (!journal) notFound()

  return (
    <>
      <PageTitle title="Journal" help={`Latest from ${journal.name}, refreshed a few times a day.`} />
      <Suspense fallback={<JournalSkeleton />}>
        <Posts home={journal.home} name={journal.name} />
      </Suspense>
    </>
  )
}

async function Posts({ home, name }: { home: string; name: string }) {
  const { ok, posts } = await getJournal()

  if (!ok || posts.length === 0) {
    return (
      <Window>
        <p>The journal is out of reach right now.</p>
        <p>
          <a href={home}>Read it at {name} ▸</a>
        </p>
      </Window>
    )
  }

  return (
    <Window>
      <ol className="post-list">
        {posts.map((post) => (
          <li key={post.url} className="post">
            <div className="post-meta">
              <time dateTime={post.date} className="mako-num">
                {fullDate.format(new Date(post.date))}
              </time>
              <Badge variant={post.section === 'Post' ? 'default' : 'cyan'}>{post.section}</Badge>
            </div>
            <h2 className="post-title">
              <a href={post.url} target="_blank" rel="noreferrer">
                {post.title}
              </a>
            </h2>
            {post.summary ? <p className="post-summary mako-muted">{post.summary}</p> : null}
          </li>
        ))}
      </ol>
      <p className="post-more">
        <a href={home} target="_blank" rel="noreferrer">
          All posts at {name} ▸
        </a>
      </p>
    </Window>
  )
}

function JournalSkeleton() {
  return (
    <Window>
      <Skeleton height={20} width="30%" />
      <Skeleton height={28} />
      <Skeleton height={20} width="80%" />
    </Window>
  )
}
