import { defineField, defineType } from 'sanity'

export const page = defineType({
  name: 'page',
  title: 'Page',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (r) => r.required().max(80),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: { source: 'title' },
      validation: (r) => r.required(),
      description: 'e.g. about, contact, privacy, disclaimer',
    }),
    defineField({
      name: 'body',
      type: 'blockContent',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'seo',
      type: 'seoMeta',
    }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'slug.current' },
  },
})
