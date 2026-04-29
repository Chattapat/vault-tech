import type { Post, Category, Author } from '@/lib/types'
import { SITE, absoluteUrl } from './metadata'

export function articleJsonLd(post: Post) {
  return {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': absoluteUrl(`/article/${post.slug}`),
    },
    author: {
      '@type': 'Person',
      name: post.author.name,
      url: absoluteUrl(`/author/${post.author.slug}`),
    },
    publisher: {
      '@type': 'Organization',
      name: SITE.name,
      url: SITE.url,
      logo: {
        '@type': 'ImageObject',
        url: absoluteUrl('/favicons/icon-512.png'),
      },
    },
    articleSection: post.categories[0]?.name,
    keywords: post.tags?.map((t) => t.name).join(', '),
  }
}

export function breadcrumbJsonLd(
  items: { name: string; url: string }[],
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE.url}/search?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  }
}

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.name,
    url: SITE.url,
    logo: absoluteUrl('/favicons/icon-512.png'),
    description: SITE.description,
  }
}

export function authorJsonLd(a: Author) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: a.name,
    url: absoluteUrl(`/author/${a.slug}`),
    description: a.bio,
    sameAs: [
      a.socials?.x,
      a.socials?.linkedin,
      a.socials?.github,
      a.socials?.website,
    ].filter(Boolean),
  }
}

export function categoryJsonLd(c: Category) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: c.name,
    description: c.description,
    url: absoluteUrl(`/${c.slug}`),
  }
}

/** Render a JSON-LD <script> tag. */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}
