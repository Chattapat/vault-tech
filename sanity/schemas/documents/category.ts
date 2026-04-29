import { defineField, defineType } from 'sanity'

export const category = defineType({
  name: 'category',
  title: 'Category',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      type: 'string',
      validation: (r) => r.required().max(40),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: { source: 'name', maxLength: 40 },
      validation: (r) => r.required(),
      description:
        'URL-final. Do not change post-launch — slugs are part of the IA.',
    }),
    defineField({
      name: 'description',
      type: 'text',
      rows: 3,
      validation: (r) => r.required().max(300),
    }),
    defineField({
      name: 'pixelIcon',
      type: 'reference',
      to: [{ type: 'pixelAsset' }],
      validation: (r) => r.required(),
      description: '32×32 pixel icon shown on cards and category landing.',
    }),
    defineField({
      name: 'pixelHero',
      type: 'reference',
      to: [{ type: 'pixelAsset' }],
      description: 'Wide hero illustration for the category landing page.',
    }),
    defineField({
      name: 'accentToken',
      type: 'string',
      options: {
        list: [
          { title: 'Bull (green)', value: 'bull' },
          { title: 'Bear (red)', value: 'bear' },
          { title: 'Amber', value: 'amber' },
          { title: 'Cyan', value: 'cyan' },
          { title: 'Magenta', value: 'magenta' },
        ],
        layout: 'radio',
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'order',
      type: 'number',
      description: 'Order in nav. Lower = earlier.',
      initialValue: 100,
    }),
  ],
  orderings: [
    {
      title: 'Nav order',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
  preview: {
    select: { title: 'name', subtitle: 'slug.current' },
  },
})
