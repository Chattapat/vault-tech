import type { Tag } from '@/lib/types'

export const TAGS: Tag[] = [
  { _id: 'tag.semis', name: 'Semiconductors', slug: 'semis' },
  { _id: 'tag.hyperscaler', name: 'Hyperscalers', slug: 'hyperscalers' },
  { _id: 'tag.gpu', name: 'GPU', slug: 'gpu' },
  { _id: 'tag.capex', name: 'Capex', slug: 'capex' },
  { _id: 'tag.earnings-q3', name: 'Q3 2026 Earnings', slug: 'earnings-q3' },
]

export const getTagBySlug = (slug: string) =>
  TAGS.find((t) => t.slug === slug)
