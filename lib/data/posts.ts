/**
 * Post data accessors.
 *
 * Reads from Sanity when NEXT_PUBLIC_SANITY_PROJECT_ID is set to a real
 * project (anything except `placeholder`). Falls back to mock fixtures
 * otherwise — so dev keeps working before the project is wired in.
 */
import type { Post, ArticleBlock } from '@/lib/types'
import { sanityFetch } from '@/lib/sanity/server-client'
import {
  allPostsQuery,
  postBySlugQuery,
  postsByCategoryQuery,
  postsByAuthorQuery,
  postsByTagQuery,
  featuredPostsQuery,
  relatedPostsQuery,
  allPostSlugsQuery,
} from '@/lib/sanity/queries'
import { getCategoryBySlug } from './categories'
import { getAuthorBySlug } from './authors'
import { TAGS } from './tags'

const useSanity =
  !!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID &&
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID !== 'placeholder'

// ---------- Mock fixtures (kept as dev fallback when no real project ID) ----------

const cat = (slug: string) => {
  const c = getCategoryBySlug(slug)
  if (!c) throw new Error(`Unknown category: ${slug}`)
  return c
}

const author = (slug: string) => {
  const a = getAuthorBySlug(slug)
  if (!a) throw new Error(`Unknown author: ${slug}`)
  return a
}

const findTags = (slugs: string[]) =>
  slugs.map((s) => {
    const t = TAGS.find((x) => x.slug === s)
    if (!t) throw new Error(`Unknown tag: ${s}`)
    return t
  })

const NVDA_Q3_BODY: ArticleBlock[] = [
  {
    _type: 'block',
    _key: 'lead',
    style: 'normal',
    markDefs: [
      { _key: 'm1', _type: 'ticker', symbol: 'NVDA' },
      {
        _key: 'm2',
        _type: 'link',
        href: 'https://nvidianews.nvidia.com/news',
        external: true,
      },
    ],
    children: [
      { _type: 'span', _key: 's1', text: 'The headline numbers from ', marks: [] },
      { _type: 'span', _key: 's2', text: 'NVDA', marks: ['m1'] },
      {
        _type: 'span',
        _key: 's3',
        text: ' beat consensus, but the more interesting figure was the one ',
        marks: [],
      },
      { _type: 'span', _key: 's4', text: 'buried in the press release', marks: ['m2'] },
      {
        _type: 'span',
        _key: 's5',
        text: ': committed forward purchase orders for fiscal 2027.',
        marks: [],
      },
    ],
  },
  {
    _type: 'block',
    _key: 'h2-1',
    style: 'h2',
    children: [{ _type: 'span', _key: 's1', text: 'The Headline', marks: [] }],
  },
  {
    _type: 'block',
    _key: 'p1',
    style: 'normal',
    children: [
      {
        _type: 'span',
        _key: 's1',
        text: 'Revenue came in at $38.7B, up roughly 64% year-on-year.',
        marks: [],
      },
    ],
  },
  {
    _type: 'callout',
    _key: 'callout-1',
    variant: 'note',
    title: 'Why this matters',
    body: [
      {
        _type: 'block',
        _key: 'cb1',
        style: 'normal',
        children: [
          {
            _type: 'span',
            _key: 's1',
            text: 'Beating revenue is now table stakes for NVIDIA.',
            marks: [],
          },
        ],
      },
    ],
  },
]

const SAMPLE_POSTS: Post[] = [
  {
    _id: 'post.nvda-q3-backlog',
    title: "NVIDIA's Q3: The Backlog Tells the Story",
    slug: 'nvda-q3-backlog-tells-the-story',
    excerpt:
      'Beating revenue is table stakes now. The figure that mattered this quarter was committed purchase obligations — and it widened the moat.',
    dek: 'Forward purchase obligations climbed to $43.2B. Book-to-bill stayed above 1.7. Here is what we are taking away.',
    body: NVDA_Q3_BODY,
    author: author('jamie-hsu'),
    categories: [cat('ai-equities'), cat('earnings')],
    tags: findTags(['semis', 'gpu', 'earnings-q3']),
    tickers: [{ symbol: 'NVDA', exchange: 'NASDAQ' }],
    featured: true,
    publishedAt: '2026-04-28T14:00:00.000Z',
    readingTime: 6,
  },
]

// ---------- Public read API ----------

const byPublishedDesc = (a: Post, b: Post) =>
  a.publishedAt < b.publishedAt ? 1 : -1

/**
 * Sanity references to draft / removed docs deref to `null`. Filter those
 * out of every array so render code can map without per-call null checks.
 * Posts whose required `author` reference is null are dropped entirely.
 */
function normalisePost(p: Post | null | undefined): Post | undefined {
  if (!p) return undefined
  if (!p.author) return undefined
  return {
    ...p,
    categories: (p.categories ?? []).filter(Boolean) as Post['categories'],
    tags: ((p.tags ?? []) as Post['tags'])?.filter(Boolean),
    tickers: ((p.tickers ?? []) as Post['tickers'])?.filter(Boolean),
  }
}

function normalisePosts(posts: Post[] | null | undefined): Post[] {
  return (posts ?? [])
    .map(normalisePost)
    .filter((p): p is Post => Boolean(p))
}

export async function getAllPosts(): Promise<Post[]> {
  if (useSanity) {
    return normalisePosts(await sanityFetch<Post[]>(allPostsQuery))
  }
  return [...SAMPLE_POSTS].sort(byPublishedDesc)
}

export async function getPostBySlug(slug: string): Promise<Post | undefined> {
  if (useSanity) {
    const p = await sanityFetch<Post | null>(postBySlugQuery, { slug })
    return normalisePost(p)
  }
  return SAMPLE_POSTS.find((p) => p.slug === slug)
}

export async function getPostsByCategory(categorySlug: string): Promise<Post[]> {
  if (useSanity) {
    return normalisePosts(
      await sanityFetch<Post[]>(postsByCategoryQuery, { slug: categorySlug }),
    )
  }
  return SAMPLE_POSTS.filter((p) =>
    p.categories.some((c) => c.slug === categorySlug),
  ).sort(byPublishedDesc)
}

export async function getPostsByAuthor(authorSlug: string): Promise<Post[]> {
  if (useSanity) {
    return normalisePosts(
      await sanityFetch<Post[]>(postsByAuthorQuery, { slug: authorSlug }),
    )
  }
  return SAMPLE_POSTS.filter((p) => p.author.slug === authorSlug).sort(
    byPublishedDesc,
  )
}

export async function getPostsByTag(tagSlug: string): Promise<Post[]> {
  if (useSanity) {
    return normalisePosts(
      await sanityFetch<Post[]>(postsByTagQuery, { slug: tagSlug }),
    )
  }
  return SAMPLE_POSTS.filter((p) =>
    p.tags?.some((t) => t.slug === tagSlug),
  ).sort(byPublishedDesc)
}

export async function getFeaturedPosts(): Promise<Post[]> {
  if (useSanity) {
    return normalisePosts(await sanityFetch<Post[]>(featuredPostsQuery))
  }
  return SAMPLE_POSTS.filter((p) => p.featured).sort(byPublishedDesc)
}

export async function getRelatedPosts(
  post: Post,
  limit = 3,
): Promise<Post[]> {
  if (useSanity) {
    return normalisePosts(
      await sanityFetch<Post[]>(relatedPostsQuery, {
        excludeId: post._id,
        categorySlugs: post.categories.map((c) => c.slug),
        limit,
      }),
    )
  }
  const catSlugs = new Set(post.categories.map((c) => c.slug))
  return SAMPLE_POSTS.filter((p) => p._id !== post._id)
    .filter((p) => p.categories.some((c) => catSlugs.has(c.slug)))
    .sort(byPublishedDesc)
    .slice(0, limit)
}

export async function getAllPostSlugs(): Promise<string[]> {
  if (useSanity) return sanityFetch<string[]>(allPostSlugsQuery)
  return SAMPLE_POSTS.map((p) => p.slug)
}
