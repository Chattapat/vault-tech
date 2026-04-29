import { defineField, defineType } from 'sanity'

export const navItem = defineType({
  name: 'navItem',
  title: 'Nav item',
  type: 'object',
  fields: [
    defineField({
      name: 'label',
      type: 'string',
      validation: (r) => r.required().max(40),
    }),
    defineField({
      name: 'href',
      type: 'string',
      description: 'Internal path (e.g. /ai-equities) or external URL',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'external',
      type: 'boolean',
      initialValue: false,
    }),
  ],
})
