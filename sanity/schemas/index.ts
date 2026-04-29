import type { SchemaTypeDefinition } from 'sanity'

import { post } from './documents/post'
import { author } from './documents/author'
import { category } from './documents/category'
import { tag } from './documents/tag'
import { pixelAsset } from './documents/pixelAsset'
import { page } from './documents/page'
import { siteSettings } from './documents/siteSettings'

import { seoMeta } from './objects/seoMeta'
import { tickerSymbol } from './objects/tickerSymbol'
import { navItem } from './objects/navItem'
import { blockContent } from './objects/blockContent'
import { callout } from './objects/blockContent/callout'
import { codeBlock } from './objects/blockContent/codeBlock'
import { pixelAssetEmbed } from './objects/blockContent/pixelAssetEmbed'
import { pullQuote } from './objects/blockContent/pullQuote'
import { dataTable } from './objects/blockContent/dataTable'
import { divider } from './objects/blockContent/divider'
import { embed } from './objects/blockContent/embed'

export const schemaTypes: SchemaTypeDefinition[] = [
  // Documents
  post,
  author,
  category,
  tag,
  pixelAsset,
  page,
  siteSettings,

  // Objects
  seoMeta,
  tickerSymbol,
  navItem,
  blockContent,
  callout,
  codeBlock,
  pixelAssetEmbed,
  pullQuote,
  dataTable,
  divider,
  embed,
]
