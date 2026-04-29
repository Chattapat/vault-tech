import { defineArrayMember, defineType } from 'sanity'

export const blockContent = defineType({
  name: 'blockContent',
  title: 'Body',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        { title: 'Normal', value: 'normal' },
        { title: 'H2', value: 'h2' },
        { title: 'H3', value: 'h3' },
        { title: 'H4', value: 'h4' },
        { title: 'Quote', value: 'blockquote' },
      ],
      lists: [
        { title: 'Bullet', value: 'bullet' },
        { title: 'Numbered', value: 'number' },
      ],
      marks: {
        decorators: [
          { title: 'Strong', value: 'strong' },
          { title: 'Emphasis', value: 'em' },
          { title: 'Code', value: 'code' },
        ],
        annotations: [
          {
            name: 'link',
            type: 'object',
            title: 'Link',
            fields: [
              {
                name: 'href',
                type: 'url',
                validation: (r) =>
                  r
                    .required()
                    .uri({ scheme: ['http', 'https', 'mailto', 'tel'] }),
              },
              {
                name: 'external',
                type: 'boolean',
                initialValue: false,
              },
              {
                name: 'nofollow',
                type: 'boolean',
                initialValue: false,
              },
            ],
          },
          {
            name: 'ticker',
            type: 'object',
            title: 'Ticker',
            fields: [
              {
                name: 'symbol',
                type: 'string',
                validation: (r) =>
                  r
                    .required()
                    .max(8)
                    .custom((value) => {
                      if (typeof value !== 'string') return true
                      return value === value.toUpperCase() || 'Use uppercase'
                    }),
              },
            ],
          },
          {
            name: 'footnote',
            type: 'object',
            title: 'Footnote',
            fields: [{ name: 'text', type: 'text', rows: 3 }],
          },
        ],
      },
    }),
    defineArrayMember({
      type: 'image',
      options: { hotspot: true },
      fields: [
        { name: 'alt', type: 'string', title: 'Alt text' },
        { name: 'caption', type: 'string' },
      ],
    }),
    defineArrayMember({ type: 'pixelAssetEmbed' }),
    defineArrayMember({ type: 'callout' }),
    defineArrayMember({ type: 'codeBlock' }),
    defineArrayMember({ type: 'pullQuote' }),
    defineArrayMember({ type: 'dataTable' }),
    defineArrayMember({ type: 'divider' }),
    defineArrayMember({ type: 'embed' }),
  ],
})
