import { defineField, defineType } from 'sanity'

export const codeBlock = defineType({
  name: 'codeBlock',
  title: 'Code block',
  type: 'object',
  fields: [
    defineField({
      name: 'language',
      type: 'string',
      options: {
        list: [
          'plaintext',
          'bash',
          'javascript',
          'typescript',
          'tsx',
          'jsx',
          'python',
          'json',
          'yaml',
          'sql',
          'go',
          'rust',
        ].map((l) => ({ title: l, value: l })),
      },
      initialValue: 'plaintext',
    }),
    defineField({
      name: 'filename',
      type: 'string',
    }),
    defineField({
      name: 'code',
      type: 'text',
      rows: 12,
      validation: (r) => r.required(),
    }),
  ],
  preview: {
    select: { language: 'language', filename: 'filename', code: 'code' },
    prepare: ({ language, filename, code }) => ({
      title: filename || `code · ${language}`,
      subtitle: code?.slice(0, 60),
    }),
  },
})
