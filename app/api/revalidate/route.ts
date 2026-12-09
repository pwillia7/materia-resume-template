import { createHmac, timingSafeEqual } from 'node:crypto'
import { revalidateTag } from 'next/cache'
import { TAGS } from '@/lib/data'

const ALLOWED = new Set<string>(Object.values(TAGS))

function safeEqual(a: string, b: string) {
  const left = Buffer.from(a)
  const right = Buffer.from(b)
  return left.length === right.length && timingSafeEqual(left, right)
}

// Accepts either `Authorization: Bearer <REVALIDATE_SECRET>` with ?tag=github|journal,
// or a GitHub webhook signed with the same secret, which revalidates the github tag.
export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET
  if (!secret) return Response.json({ error: 'Revalidation is not configured' }, { status: 501 })

  const body = await request.text()
  const signature = request.headers.get('x-hub-signature-256')
  const bearer = request.headers.get('authorization')?.replace(/^Bearer\s+/i, '')

  let tags: string[] = []
  if (signature) {
    const expected = `sha256=${createHmac('sha256', secret).update(body).digest('hex')}`
    if (!safeEqual(signature, expected)) return Response.json({ error: 'Bad signature' }, { status: 401 })
    tags = [TAGS.github]
  } else if (bearer && safeEqual(bearer, secret)) {
    const requested = new URL(request.url).searchParams.getAll('tag')
    tags = requested.length ? requested : [...ALLOWED]
  } else {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const unknown = tags.filter((t) => !ALLOWED.has(t))
  if (unknown.length) return Response.json({ error: `Unknown tag: ${unknown.join(', ')}` }, { status: 400 })

  for (const tag of tags) revalidateTag(tag, 'max')
  return Response.json({ revalidated: tags })
}
