import { defineField, defineType } from 'sanity'

export const seoMeta = defineType({
  name: 'seoMeta',
  title: 'SEO',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (r) => r.max(60).warning('Keep under 60 characters for SERP'),
    }),
    defineField({
      name: 'description',
      type: 'text',
      rows: 3,
      validation: (r) =>
        r.max(155).warning('Keep under 155 characters for meta description'),
    }),
    defineField({
      name: 'ogImage',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'noIndex',
      type: 'boolean',
      initialValue: false,
    }),
  ],
})
