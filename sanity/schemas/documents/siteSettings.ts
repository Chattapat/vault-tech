import { defineField, defineType } from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  // Singleton — enforced via document.actions in sanity.config.ts
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      initialValue: 'Vault-tech',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'tagline',
      type: 'string',
      validation: (r) => r.max(120),
    }),
    defineField({
      name: 'description',
      type: 'text',
      rows: 3,
      description: 'Default meta description site-wide',
      validation: (r) => r.max(155),
    }),
    defineField({
      name: 'logo',
      type: 'image',
      options: { hotspot: false },
      fields: [{ name: 'alt', type: 'string' }],
    }),
    defineField({
      name: 'defaultOg',
      type: 'image',
      options: { hotspot: true },
      description: 'Fallback OG image (1200×630).',
    }),
    defineField({
      name: 'nav',
      type: 'array',
      of: [{ type: 'navItem' }],
    }),
    defineField({
      name: 'socials',
      type: 'object',
      fields: [
        { name: 'x', type: 'url', title: 'X (Twitter)' },
        { name: 'linkedin', type: 'url' },
        { name: 'github', type: 'url' },
        { name: 'rss', type: 'url' },
      ],
    }),
    defineField({
      name: 'disclaimer',
      type: 'text',
      rows: 3,
      initialValue:
        'Vault-tech is a media outlet. Content is for informational purposes only and does not constitute financial advice. Do your own research.',
    }),
    defineField({
      name: 'analyticsId',
      type: 'string',
      description: 'Plausible domain or analytics ID',
    }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'tagline' },
  },
})
