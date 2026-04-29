import { defineField, defineType } from 'sanity'

export const post = defineType({
  name: 'post',
  title: 'Post',
  type: 'document',
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'meta', title: 'Meta' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      group: 'content',
      validation: (r) => r.required().min(10).max(110),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      group: 'content',
      options: { source: 'title', maxLength: 80 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'excerpt',
      type: 'text',
      group: 'content',
      rows: 3,
      description: 'Shown on cards. Also fallback for meta description.',
      validation: (r) =>
        r.required().min(60).max(200),
    }),
    defineField({
      name: 'dek',
      type: 'string',
      group: 'content',
      description: 'Sub-headline above body (optional)',
      validation: (r) => r.max(220),
    }),
    defineField({
      name: 'body',
      type: 'blockContent',
      group: 'content',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'coverImage',
      type: 'image',
      group: 'meta',
      options: { hotspot: true },
      fields: [{ name: 'alt', type: 'string' }],
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'pixelHero',
      type: 'reference',
      to: [{ type: 'pixelAsset' }],
      group: 'meta',
      description: 'Optional — overrides coverImage on the article hero.',
    }),
    defineField({
      name: 'author',
      type: 'reference',
      to: [{ type: 'author' }],
      group: 'meta',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'categories',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'category' }] }],
      group: 'meta',
      validation: (r) => r.required().min(1).max(2).unique(),
    }),
    defineField({
      name: 'tags',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'tag' }] }],
      group: 'meta',
      validation: (r) => r.unique(),
    }),
    defineField({
      name: 'tickers',
      type: 'array',
      of: [{ type: 'tickerSymbol' }],
      group: 'meta',
    }),
    defineField({
      name: 'featured',
      type: 'boolean',
      group: 'meta',
      initialValue: false,
    }),
    defineField({
      name: 'aiAssisted',
      type: 'boolean',
      group: 'meta',
      description: 'Disclose if AI was materially used in writing this post.',
      initialValue: false,
    }),
    defineField({
      name: 'publishedAt',
      type: 'datetime',
      group: 'meta',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'updatedAt',
      type: 'datetime',
      group: 'meta',
    }),
    defineField({
      name: 'seo',
      type: 'seoMeta',
      group: 'seo',
    }),
  ],
  orderings: [
    {
      title: 'Newest first',
      name: 'publishedDesc',
      by: [{ field: 'publishedAt', direction: 'desc' }],
    },
  ],
  preview: {
    select: {
      title: 'title',
      author: 'author.name',
      media: 'coverImage',
      published: 'publishedAt',
    },
    prepare: ({ title, author, media, published }) => ({
      title,
      subtitle:
        [author, published?.slice(0, 10)].filter(Boolean).join(' · ') ||
        undefined,
      media,
    }),
  },
})
