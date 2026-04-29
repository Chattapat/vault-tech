import type { Tag } from '@/lib/types'
import { sanityFetch } from '@/lib/sanity/server-client'
import { allTagsQuery, tagBySlugQuery } from '@/lib/sanity/queries'

const useSanity =
  !!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID &&
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID !== 'placeholder'

const MOCK_TAGS: Tag[] = [
  { _id: 'tag.semis', name: 'Semiconductors', slug: 'semis' },
  { _id: 'tag.hyperscaler', name: 'Hyperscalers', slug: 'hyperscalers' },
  { _id: 'tag.gpu', name: 'GPU', slug: 'gpu' },
  { _id: 'tag.capex', name: 'Capex', slug: 'capex' },
  { _id: 'tag.earnings-q3', name: 'Q3 2026 Earnings', slug: 'earnings-q3' },
]

/** Mock-only export — used by `lib/data/posts.ts` for the dev fallback. */
export const TAGS = MOCK_TAGS

/** Sync mock lookup — kept for the mock-fallback post fixtures. */
export const getTagBySlug = (slug: string) =>
  MOCK_TAGS.find((t) => t.slug === slug)

export async function getAllTags(): Promise<Tag[]> {
  if (useSanity) return sanityFetch<Tag[]>(allTagsQuery)
  return MOCK_TAGS
}

export async function getTagBySlugAsync(
  slug: string,
): Promise<Tag | undefined> {
  if (useSanity) {
    const t = await sanityFetch<Tag | null>(tagBySlugQuery, { slug })
    return t ?? undefined
  }
  return getTagBySlug(slug)
}
