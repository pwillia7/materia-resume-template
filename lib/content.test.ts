// Checks content/resume.ts for mistakes the type checker can't see. Run with `npm test`.
import { test } from 'node:test'
import assert from 'node:assert/strict'

import * as c from '../content/resume.ts'

const unique = (values: string[]) => new Set(values).size === values.length
const urlSafe = /^[a-z0-9][a-z0-9-]*$/

test('ids are unique and URL-safe', () => {
  for (const list of [c.jobs, c.projects, c.projectCategories]) {
    const ids = list.map((x) => x.id)
    assert.ok(unique(ids), `duplicate ids: ${ids.join(', ')}`)
    for (const id of ids) assert.match(id, urlSafe)
  }
})

test('every project points at a real category', () => {
  const categories = new Set(c.projectCategories.map((x) => x.id))
  for (const p of c.projects) assert.ok(categories.has(p.category), `${p.id}: unknown category ${p.category}`)
})

test('the featured project exists', () => {
  if (c.featuredProjectId !== null) {
    assert.ok(
      c.projects.some((p) => p.id === c.featuredProjectId),
      `featuredProjectId ${c.featuredProjectId} is not a project id`,
    )
  }
})

test('skill levels run 1 to 5', () => {
  for (const group of c.skillGroups) {
    for (const s of group.skills) assert.ok(s.level >= 1 && s.level <= 5 && Number.isInteger(s.level), s.name)
  }
})

test('dates and numbers are sane', () => {
  assert.ok(!Number.isNaN(Date.parse(c.profile.careerStart)), 'careerStart must be an ISO date')
  assert.ok(Date.parse(c.profile.careerStart) < Date.now(), 'careerStart is in the future')
  assert.ok(c.jobs.length > 0, 'at least one job')
  assert.ok(c.character.hp <= c.character.maxHp && c.character.mp <= c.character.maxMp)
  for (const pct of [c.character.expPercent, c.character.limitPercent]) assert.ok(pct >= 0 && pct <= 100)
})

test('urls are absolute', () => {
  const urls = [
    c.site.url,
    ...c.contacts.map((x) => x.href),
    ...c.projects.flatMap((p) => [p.url, p.writeup].filter((u): u is string => Boolean(u))),
    ...(c.journal ? [c.journal.feed, c.journal.home] : []),
  ]
  for (const u of urls) assert.match(u, /^(https?:|mailto:|tel:)/, u)
  assert.ok(!c.site.url.endsWith('/'), 'site.url has no trailing slash')
})

test('projects with a repo need a GitHub user', () => {
  if (!c.github) for (const p of c.projects) assert.equal(p.repo, undefined, `${p.id} has a repo but github is null`)
})
