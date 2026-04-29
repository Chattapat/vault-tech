/**
 * Shared TS types — shape mirrors the Sanity schema in sanity/schemas/.
 * Used by both the mock fixture loader and (Phase 5+) the Sanity client.
 */
import type {
  PortableTextBlock,
  ArbitraryTypedObject,
} from '@portabletext/types'

/** A Portable Text node — either a standard block or a custom typed object. */
export type ArticleBlock = PortableTextBlock | ArbitraryTypedObject

export type AccentToken = 'bull' | 'bear' | 'amber' | 'cyan' | 'magenta'

export type ImageRef = {
  src: string
  alt: string
  width?: number
  height?: number
}

export type PixelAsset = {
  _id: string
  name: string
  image: ImageRef
  width?: number
  category: 'mascot' | 'icon' | 'hero' | 'divider' | 'ui'
  alt: string
}

export type Category = {
  _id: string
  name: string
  slug: string
  description: string
  accentToken: AccentToken
  pixelIcon?: PixelAsset
  pixelHero?: PixelAsset
  order: number
}

export type Tag = {
  _id: string
  name: string
  slug: string
}

export type Ticker = {
  symbol: string
  exchange?: 'NASDAQ' | 'NYSE' | 'OTHER'
}

export type Author = {
  _id: string
  name: string
  slug: string
  role?: string
  bio?: string
  avatar?: ImageRef
  pixelAvatar?: PixelAsset
  socials?: {
    x?: string
    linkedin?: string
    github?: string
    website?: string
  }
}

export type Post = {
  _id: string
  title: string
  slug: string
  excerpt: string
  dek?: string
  body: ArticleBlock[]
  coverImage?: ImageRef
  pixelHero?: PixelAsset
  author: Author
  categories: Category[]
  tags?: Tag[]
  tickers?: Ticker[]
  featured?: boolean
  aiAssisted?: boolean
  publishedAt: string
  updatedAt?: string
  /** computed at read-time, not stored */
  readingTime?: number
}
