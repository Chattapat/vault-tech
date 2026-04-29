import { defineField, defineType } from 'sanity'

export const pixelAssetEmbed = defineType({
  name: 'pixelAssetEmbed',
  title: 'Pixel asset',
  type: 'object',
  fields: [
    defineField({
      name: 'asset',
      title: 'Asset',
      type: 'reference',
      to: [{ type: 'pixelAsset' }],
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'caption',
      type: 'string',
    }),
    defineField({
      name: 'size',
      type: 'string',
      options: {
        list: [
          { title: 'Inline (small)', value: 'sm' },
          { title: 'Default', value: 'md' },
          { title: 'Wide', value: 'lg' },
          { title: 'Full bleed', value: 'full' },
        ],
        layout: 'radio',
      },
      initialValue: 'md',
    }),
  ],
})
