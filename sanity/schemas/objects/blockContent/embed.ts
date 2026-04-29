import { defineField, defineType } from 'sanity'

export const embed = defineType({
  name: 'embed',
  title: 'Embed',
  type: 'object',
  fields: [
    defineField({
      name: 'url',
      type: 'url',
      validation: (r) =>
        r
          .required()
          .uri({ scheme: ['https'], allowRelative: false }),
      description: 'YouTube, X (Twitter), TradingView, Vimeo, etc.',
    }),
    defineField({
      name: 'caption',
      type: 'string',
    }),
  ],
  preview: {
    select: { url: 'url', caption: 'caption' },
    prepare: ({ url, caption }) => ({
      title: caption || 'Embed',
      subtitle: url,
    }),
  },
})
