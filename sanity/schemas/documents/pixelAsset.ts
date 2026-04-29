import { defineField, defineType } from 'sanity'

export const pixelAsset = defineType({
  name: 'pixelAsset',
  title: 'Pixel asset',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      type: 'string',
      description: 'Internal label (e.g. "bull-mascot-32")',
      validation: (r) => r.required().max(80),
    }),
    defineField({
      name: 'image',
      type: 'image',
      options: { hotspot: false, accept: 'image/svg+xml,image/png' },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'alt',
      type: 'string',
      description: 'Required for accessibility. Describe the meaning, not the look.',
      validation: (r) => r.required().max(200),
    }),
    defineField({
      name: 'width',
      type: 'number',
      description: 'Native pixel grid (8, 16, 32, 64, etc.)',
      options: {
        list: [8, 16, 32, 64, 128, 320].map((n) => ({
          title: `${n}px`,
          value: n,
        })),
      },
    }),
    defineField({
      name: 'palette',
      type: 'string',
      options: {
        list: [
          { title: 'Dark', value: 'dark' },
          { title: 'Light', value: 'light' },
          { title: 'Both', value: 'both' },
        ],
        layout: 'radio',
      },
      initialValue: 'both',
    }),
    defineField({
      name: 'category',
      type: 'string',
      options: {
        list: [
          { title: 'Mascot', value: 'mascot' },
          { title: 'Icon', value: 'icon' },
          { title: 'Hero', value: 'hero' },
          { title: 'Divider', value: 'divider' },
          { title: 'UI', value: 'ui' },
        ],
        layout: 'radio',
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'prompt',
      type: 'text',
      rows: 4,
      description: 'AI prompt used to generate this asset (for reproducibility).',
    }),
    defineField({
      name: 'generator',
      type: 'string',
      description: 'Tool used (Retrodiffusion, Midjourney v7, Pixellab, etc.)',
    }),
    defineField({
      name: 'tags',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'category',
      media: 'image',
    },
  },
})
