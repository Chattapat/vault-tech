import type { Metadata } from 'next'
import type { Post, Category, Author } from '@/lib/types'

export const SITE = {
  name: 'Vault-tech',
  tagline: 'AI equities, terminal-style.',
  description:
    'A finance media outlet for the AI era — covering AI-related equities, earnings, and sector analysis with a developer-first aesthetic.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  ogImage: '/og-default.png',
  locale: 'en_US',
  twitter: '@vaulttech',
}

export function absoluteUrl(path = ''): string {
  if (!path.startsWith('/')) path = `/${path}`
  return `${SITE.url}${path}`
}

export function postMetadata(post: Post): Metadata {
  const url = absoluteUrl(`/article/${post.slug}`)
  const title = post.title
  const description = post.excerpt
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      url,
      title,
      description,
      siteName: SITE.name,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt ?? post.publishedAt,
      authors: [post.author.name],
      tags: post.tags?.map((t) => t.name),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  }
}

export function categoryMetadata(c: Category): Metadata {
  const url = absoluteUrl(`/${c.slug}`)
  return {
    title: c.name,
    description: c.description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      url,
      title: c.name,
      description: c.description,
      siteName: SITE.name,
    },
  }
}

export function authorMetadata(a: Author): Metadata {
  const url = absoluteUrl(`/author/${a.slug}`)
  return {
    title: a.name,
    description: a.bio ?? `Posts by ${a.name}.`,
    alternates: { canonical: url },
    openGraph: {
      type: 'profile',
      url,
      title: a.name,
      description: a.bio,
      siteName: SITE.name,
    },
  }
}
