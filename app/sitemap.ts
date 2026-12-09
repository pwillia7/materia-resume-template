import type { MetadataRoute } from 'next'
import { journal, site } from '@/content/resume'

const base = process.env.NEXT_PUBLIC_SITE_URL ?? site.url

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/equip', '/materia', '/items', ...(journal ? ['/journal'] : []), '/save']
  return paths.map((path) => ({
    url: `${base}${path}`,
    changeFrequency: path === '/items' || path === '/journal' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : 0.7,
  }))
}
