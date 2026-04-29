import { defineField, defineType } from 'sanity'

export const divider = defineType({
  name: 'divider',
  title: 'Divider',
  type: 'object',
  fields: [
    defineField({
      name: 'motif',
      type: 'string',
      options: {
        list: [
          { title: 'Solid line', value: 'solid' },
          { title: 'Dashed', value: 'dashed' },
          { title: 'Pixel — chips', value: 'pixel-chips' },
          { title: 'Pixel — bars', value: 'pixel-bars' },
        ],
        layout: 'radio',
      },
      initialValue: 'solid',
    }),
  ],
  preview: {
    select: { motif: 'motif' },
    prepare: ({ motif }) => ({ title: `── divider · ${motif} ──` }),
  },
})
