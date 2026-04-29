import type { Category, PixelAsset } from '@/lib/types'

const pixelIcon = (slug: string, alt: string): PixelAsset => ({
  _id: `pixel.category-${slug}`,
  name: `category-${slug}`,
  image: { src: `/pixel/category-${slug}.svg`, alt },
  width: 16,
  category: 'icon',
  alt,
})

/**
 * The 5 locked categories — see [[Vault-tech/01 - Requirements#6]].
 * Slugs are URL-final; do not change post-launch.
 */
export const CATEGORIES: Category[] = [
  {
    _id: 'cat.ai-equities',
    name: 'AI Equities',
    slug: 'ai-equities',
    description:
      'Coverage of individual AI-exposed public companies — semis, hyperscalers, and AI-native businesses.',
    accentToken: 'bull',
    order: 1,
    pixelIcon: pixelIcon('ai-equities', 'AI Equities — rising bars chart'),
  },
  {
    _id: 'cat.earnings',
    name: 'Earnings & Reports',
    slug: 'earnings',
    description:
      'Quarterly results, guidance, and analyst takes — focused on AI-relevant tickers.',
    accentToken: 'amber',
    order: 2,
    pixelIcon: pixelIcon('earnings', 'Earnings — calendar with magnifier'),
  },
  {
    _id: 'cat.sectors',
    name: 'Sector Deep Dives',
    slug: 'sectors',
    description:
      'Semis, cloud / hyperscaler infra, model labs, robotics, edge AI, AI-native SaaS.',
    accentToken: 'cyan',
    order: 3,
    pixelIcon: pixelIcon('sectors', 'Sectors — stacked boxes'),
  },
  {
    _id: 'cat.macro',
    name: 'Macro & Policy',
    slug: 'macro',
    description:
      'Chip export controls, capex cycles, regulation, geopolitics impacting AI capital flows.',
    accentToken: 'magenta',
    order: 4,
    pixelIcon: pixelIcon('macro', 'Macro — globe with circuit grid'),
  },
  {
    _id: 'cat.themes-etfs',
    name: 'Themes & ETFs',
    slug: 'themes-etfs',
    description:
      'Thematic baskets, ETFs (BOTZ, AIQ, ROBO), index plays, factor exposure.',
    accentToken: 'bear',
    order: 5,
    pixelIcon: pixelIcon('themes-etfs', 'Themes & ETFs — basket of charts'),
  },
]

export const getCategoryBySlug = (slug: string) =>
  CATEGORIES.find((c) => c.slug === slug)
