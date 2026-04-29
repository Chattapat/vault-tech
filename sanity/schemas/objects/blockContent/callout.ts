import { defineField, defineType } from 'sanity'

export const callout = defineType({
  name: 'callout',
  title: 'Callout',
  type: 'object',
  fields: [
    defineField({
      name: 'variant',
      type: 'string',
      options: {
        list: [
          { title: 'Note', value: 'note' },
          { title: 'Info', value: 'info' },
          { title: 'Warn', value: 'warn' },
          { title: 'Danger', value: 'danger' },
          { title: 'Quote', value: 'quote' },
        ],
        layout: 'radio',
      },
      initialValue: 'note',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'title',
      type: 'string',
    }),
    defineField({
      name: 'body',
      type: 'array',
      of: [{ type: 'block', styles: [{ title: 'Normal', value: 'normal' }] }],
    }),
  ],
  preview: {
    select: { title: 'title', variant: 'variant' },
    prepare: ({ title, variant }) => ({
      title: title || `[${variant}] callout`,
      subtitle: 'callout',
    }),
  },
})
