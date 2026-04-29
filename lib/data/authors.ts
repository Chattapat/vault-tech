import type { Author } from '@/lib/types'
import { sanityFetch } from '@/lib/sanity/server-client'
import {
  allAuthorsQuery,
  authorBySlugQuery,
} from '@/lib/sanity/queries'

const useSanity =
  !!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID &&
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID !== 'placeholder'

const MOCK_AUTHORS: Author[] = [
  {
    _id: 'author.house',
    name: 'Vault-tech Desk',
    slug: 'desk',
    role: 'Editorial',
    bio: 'House byline for the editorial desk.',
  },
  {
    _id: 'author.j-hsu',
    name: 'Jamie Hsu',
    slug: 'jamie-hsu',
    role: 'Senior Analyst',
    bio: 'Covers semiconductors, hyperscaler capex, and the supply chain that makes AI possible. Previously sell-side.',
    socials: {
      x: 'https://x.com/example',
      linkedin: 'https://linkedin.com/in/example',
    },
  },
]

/** Mock-only export — used by `lib/data/posts.ts` for the dev fallback. */
export const AUTHORS = MOCK_AUTHORS

/** Sync mock lookup — kept for the mock-fallback post fixtures. */
export const getAuthorBySlug = (slug: string) =>
  MOCK_AUTHORS.find((a) => a.slug === slug)

export async function getAllAuthors(): Promise<Author[]> {
  if (useSanity) return sanityFetch<Author[]>(allAuthorsQuery)
  return MOCK_AUTHORS
}

export async function getAuthorBySlugAsync(
  slug: string,
): Promise<Author | undefined> {
  if (useSanity) {
    const a = await sanityFetch<Author | null>(authorBySlugQuery, { slug })
    return a ?? undefined
  }
  return getAuthorBySlug(slug)
}
