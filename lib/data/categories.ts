import type { Category } from '@/lib/types'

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
  },
  {
    _id: 'cat.earnings',
    name: 'Earnings & Reports',
    slug: 'earnings',
    description:
      'Quarterly results, guidance, and analyst takes — focused on AI-relevant tickers.',
    accentToken: 'amber',
    order: 2,
  },
  {
    _id: 'cat.sectors',
    name: 'Sector Deep Dives',
    slug: 'sectors',
    description:
      'Semis, cloud / hyperscaler infra, model labs, robotics, edge AI, AI-native SaaS.',
    accentToken: 'cyan',
    order: 3,
  },
  {
    _id: 'cat.macro',
    name: 'Macro & Policy',
    slug: 'macro',
    description:
      'Chip export controls, capex cycles, regulation, geopolitics impacting AI capital flows.',
    accentToken: 'magenta',
    order: 4,
  },
  {
    _id: 'cat.themes-etfs',
    name: 'Themes & ETFs',
    slug: 'themes-etfs',
    description:
      'Thematic baskets, ETFs (BOTZ, AIQ, ROBO), index plays, factor exposure.',
    accentToken: 'bear',
    order: 5,
  },
]

export const getCategoryBySlug = (slug: string) =>
  CATEGORIES.find((c) => c.slug === slug)
