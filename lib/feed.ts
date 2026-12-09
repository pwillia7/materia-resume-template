export type Post = {
  title: string
  url: string
  date: string
  summary: string
  /** A badge label from Journal.sections, or "Post". */
  section: string
}

export type SectionRule = { match: string; label: string }

const ENTITIES: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  hellip: '…',
  rsquo: '’',
  lsquo: '‘',
  rdquo: '”',
  ldquo: '“',
  mdash: '—',
  ndash: '–',
}

function decode(text: string) {
  return text
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&([a-z]+);/gi, (m, name) => ENTITIES[name.toLowerCase()] ?? m)
}

function pick(item: string, tag: string) {
  const match = item.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`))
  return match ? decode(match[1]).trim() : ''
}

// Atom puts the URL in an attribute: prefer rel="alternate" (or no rel) over rel="self" etc.
function atomLink(entry: string) {
  const links = entry.match(/<link\b[^>]*>/g) ?? []
  const attr = (tag: string, name: string) => tag.match(new RegExp(`\\s${name}=["']([^"']*)["']`))?.[1]
  const best = links.find((l) => (attr(l, 'rel') ?? 'alternate') === 'alternate') ?? links[0]
  return best ? decode(attr(best, 'href') ?? '') : ''
}

function toText(html: string) {
  const text = decode(html)
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  return text.length > 180 ? `${text.slice(0, 177).trimEnd()}…` : text
}

function toIso(date: string) {
  const parsed = new Date(date)
  return Number.isNaN(parsed.getTime()) ? new Date(0).toISOString() : parsed.toISOString()
}

/** Parses RSS 2.0 <item>s or Atom <entry>s. */
export function parseFeed(xml: string, sections: SectionRule[] = []): Post[] {
  const section = (url: string) => sections.find((s) => url.includes(s.match))?.label ?? 'Post'
  const items = xml.match(/<item[\s>][\s\S]*?<\/item>/g)
  if (items) {
    return items.map((item) => {
      const url = pick(item, 'link')
      return {
        title: toText(pick(item, 'title')),
        url,
        date: toIso(pick(item, 'pubDate') || pick(item, 'dc:date')),
        summary: toText(pick(item, 'description')),
        section: section(url),
      }
    })
  }
  const entries = xml.match(/<entry[\s>][\s\S]*?<\/entry>/g) ?? []
  return entries.map((entry) => {
    const url = atomLink(entry)
    return {
      title: toText(pick(entry, 'title')),
      url,
      date: toIso(pick(entry, 'published') || pick(entry, 'updated')),
      summary: toText(pick(entry, 'summary') || pick(entry, 'content')),
      section: section(url),
    }
  })
}
