import { test } from 'node:test'
import assert from 'node:assert/strict'

import { parseFeed } from './feed.ts'

const rss = `<?xml version="1.0"?><rss><channel>
<item><title>Building a Paved Road</title><link>https://example.com/notes/paved-road/</link>
<pubDate>Mon, 23 Nov 2026 00:00:00 +0000</pubDate><description>&lt;p&gt;Templates &amp;amp; friends&lt;/p&gt;</description></item>
<item><title>Soldering a Filter</title><link>https://example.com/posts/filter/</link>
<pubDate>Wed, 26 Aug 2026 00:00:00 +0000</pubDate><description><![CDATA[Plain text]]></description></item>
</channel></rss>`

const atom = `<?xml version="1.0" encoding="utf-8"?><feed xmlns="http://www.w3.org/2005/Atom">
<entry><title type="html">Hello &amp;amp; welcome</title>
<link href="https://example.com/feed.xml" rel="self"/><link href="https://example.com/2026/hello/" rel="alternate" type="text/html"/>
<published>2026-10-01T12:00:00+00:00</published><updated>2026-10-02T12:00:00+00:00</updated>
<content type="html">&lt;p&gt;First post.&lt;/p&gt;</content></entry>
</feed>`

test('parses RSS items, decodes entities, strips html, and labels sections', () => {
  const posts = parseFeed(rss, [{ match: '/notes/', label: 'Notes' }])
  assert.equal(posts.length, 2)
  assert.equal(posts[0].summary, 'Templates & friends')
  assert.equal(posts[0].section, 'Notes')
  assert.equal(posts[0].date, '2026-11-23T00:00:00.000Z')
  assert.equal(posts[1].section, 'Post')
  assert.equal(posts[1].summary, 'Plain text')
})

test('parses Atom entries and prefers the alternate link', () => {
  const [post] = parseFeed(atom)
  assert.equal(post.title, 'Hello & welcome')
  assert.equal(post.url, 'https://example.com/2026/hello/')
  assert.equal(post.date, '2026-10-01T12:00:00.000Z')
  assert.equal(post.summary, 'First post.')
})
