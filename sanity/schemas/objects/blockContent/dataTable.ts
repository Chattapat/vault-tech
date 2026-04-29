import { defineField, defineType } from 'sanity'

export const dataTable = defineType({
  name: 'dataTable',
  title: 'Data table',
  type: 'object',
  fields: [
    defineField({
      name: 'caption',
      type: 'string',
    }),
    defineField({
      name: 'headers',
      type: 'array',
      of: [{ type: 'string' }],
      validation: (r) => r.min(1).max(8),
    }),
    defineField({
      name: 'rows',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'row',
          fields: [
            {
              name: 'cells',
              type: 'array',
              of: [{ type: 'string' }],
            },
          ],
          preview: {
            select: { cells: 'cells' },
            prepare: ({ cells }) => ({
              title: (cells as string[] | undefined)?.join(' · ') || 'row',
            }),
          },
        },
      ],
    }),
  ],
  preview: {
    select: { caption: 'caption', headers: 'headers' },
    prepare: ({ caption, headers }) => ({
      title: caption || 'Data table',
      subtitle: (headers as string[] | undefined)?.join(' · '),
    }),
  },
})
