import { defineField, defineType } from 'sanity'

export const pullQuote = defineType({
  name: 'pullQuote',
  title: 'Pull quote',
  type: 'object',
  fields: [
    defineField({
      name: 'quote',
      type: 'text',
      rows: 3,
      validation: (r) => r.required().max(280),
    }),
    defineField({
      name: 'attribution',
      type: 'string',
    }),
  ],
  preview: {
    select: { quote: 'quote', attribution: 'attribution' },
    prepare: ({ quote, attribution }) => ({
      title: quote?.slice(0, 60) || 'Pull quote',
      subtitle: attribution,
    }),
  },
})
