import { defineField, defineType } from 'sanity'

export const author = defineType({
  name: 'author',
  title: 'Author',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      type: 'string',
      validation: (r) => r.required().max(80),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: { source: 'name', maxLength: 60 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'role',
      type: 'string',
      description: 'e.g. "Editor", "Contributor"',
    }),
    defineField({
      name: 'bio',
      type: 'text',
      rows: 4,
      validation: (r) => r.max(400).warning('Keep bio short'),
    }),
    defineField({
      name: 'avatar',
      type: 'image',
      options: { hotspot: true },
      fields: [{ name: 'alt', type: 'string' }],
    }),
    defineField({
      name: 'pixelAvatar',
      type: 'reference',
      to: [{ type: 'pixelAsset' }],
    }),
    defineField({
      name: 'socials',
      type: 'object',
      fields: [
        { name: 'x', type: 'url', title: 'X (Twitter)' },
        { name: 'linkedin', type: 'url' },
        { name: 'github', type: 'url' },
        { name: 'website', type: 'url' },
      ],
    }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'role', media: 'avatar' },
  },
})
