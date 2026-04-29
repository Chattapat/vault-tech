import { defineField, defineType } from 'sanity'

export const tickerSymbol = defineType({
  name: 'tickerSymbol',
  title: 'Ticker',
  type: 'object',
  fields: [
    defineField({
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
    }),
    defineField({
      name: 'exchange',
      type: 'string',
      options: {
        list: [
          { title: 'NASDAQ', value: 'NASDAQ' },
          { title: 'NYSE', value: 'NYSE' },
          { title: 'OTHER', value: 'OTHER' },
        ],
        layout: 'radio',
      },
      initialValue: 'NASDAQ',
    }),
  ],
  preview: {
    select: { symbol: 'symbol', exchange: 'exchange' },
    prepare: ({ symbol, exchange }) => ({
      title: `$${symbol ?? '???'}`,
      subtitle: exchange,
    }),
  },
})
