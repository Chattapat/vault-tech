import type { MetadataRoute } from 'next'
import { SITE, absoluteUrl } from '@/lib/seo/metadata'
import { CATEGORIES } from '@/lib/data/categories'
import { getAllAuthors } from '@/lib/data/authors'
import { getAllTags } from '@/lib/data/tags'
import { getAllPosts } from '@/lib/data/posts'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date().toISOString()

  const [posts, authors, tags] = await Promise.all([
    getAllPosts(),
    getAllAuthors(),
    getAllTags(),
  ])

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE.url, lastModified: now, changeFrequency: 'daily', priority: 1 },
    { url: absoluteUrl('/about'), lastModified: now, priority: 0.5 },
    { url: absoluteUrl('/contact'), lastModified: now, priority: 0.4 },
    { url: absoluteUrl('/privacy'), lastModified: now, priority: 0.3 },
    { url: absoluteUrl('/disclaimer'), lastModified: now, priority: 0.3 },
  ]

  const categoryRoutes: MetadataRoute.Sitemap = CATEGORIES.map((c) => ({
    url: absoluteUrl(`/${c.slug}`),
    lastModified: now,
    changeFrequency: 'daily',
    priority: 0.8,
  }))

  const postRoutes: MetadataRoute.Sitemap = posts.map((p) => ({
    url: absoluteUrl(`/article/${p.slug}`),
    lastModified: p.updatedAt ?? p.publishedAt,
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  const authorRoutes: MetadataRoute.Sitemap = authors.map((a) => ({
    url: absoluteUrl(`/author/${a.slug}`),
    lastModified: now,
    priority: 0.4,
  }))

  const tagRoutes: MetadataRoute.Sitemap = tags.map((t) => ({
    url: absoluteUrl(`/tag/${t.slug}`),
    lastModified: now,
    priority: 0.3,
  }))

  return [
    ...staticRoutes,
    ...categoryRoutes,
    ...postRoutes,
    ...authorRoutes,
    ...tagRoutes,
  ]
}
