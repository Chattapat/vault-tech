import type { Author } from '@/lib/types'

export const AUTHORS: Author[] = [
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

export const getAuthorBySlug = (slug: string) =>
  AUTHORS.find((a) => a.slug === slug)
