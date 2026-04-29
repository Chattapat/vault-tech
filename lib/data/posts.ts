import type { Post, ArticleBlock } from '@/lib/types'
import { CATEGORIES, getCategoryBySlug } from './categories'
import { AUTHORS, getAuthorBySlug } from './authors'
import { TAGS } from './tags'

const cat = (slug: string) => {
  const c = getCategoryBySlug(slug)
  if (!c) throw new Error(`Unknown category: ${slug}`)
  return c
}

const author = (slug: string) => {
  const a = getAuthorBySlug(slug)
  if (!a) throw new Error(`Unknown author: ${slug}`)
  return a
}

const findTags = (slugs: string[]) =>
  slugs.map((s) => {
    const t = TAGS.find((x) => x.slug === s)
    if (!t) throw new Error(`Unknown tag: ${s}`)
    return t
  })

/**
 * Sample article — exercises every blockContent member.
 * Used both for development render (no Sanity required) and as a seed
 * payload for the live dataset later.
 */
const NVDA_Q3_BODY: ArticleBlock[] = [
  {
    _type: 'block',
    _key: 'lead',
    style: 'normal',
    markDefs: [
      {
        _key: 'm1',
        _type: 'ticker',
        symbol: 'NVDA',
      },
      {
        _key: 'm2',
        _type: 'link',
        href: 'https://nvidianews.nvidia.com/news',
        external: true,
      },
    ],
    children: [
      {
        _type: 'span',
        _key: 's1',
        text: 'The headline numbers from ',
        marks: [],
      },
      { _type: 'span', _key: 's2', text: 'NVDA', marks: ['m1'] },
      {
        _type: 'span',
        _key: 's3',
        text: ' beat consensus, but the more interesting figure was the one ',
        marks: [],
      },
      {
        _type: 'span',
        _key: 's4',
        text: 'buried in the press release',
        marks: ['m2'],
      },
      {
        _type: 'span',
        _key: 's5',
        text: ': committed forward purchase orders for fiscal 2027.',
        marks: [],
      },
    ],
  },
  {
    _type: 'block',
    _key: 'h2-headline',
    style: 'h2',
    children: [
      { _type: 'span', _key: 's1', text: 'The Headline', marks: [] },
    ],
  },
  {
    _type: 'block',
    _key: 'p1',
    style: 'normal',
    markDefs: [
      { _key: 'em1', _type: 'em' },
      { _key: 'code1', _type: 'code' },
    ],
    children: [
      {
        _type: 'span',
        _key: 's1',
        text: 'Revenue came in at ',
        marks: [],
      },
      { _type: 'span', _key: 's2', text: '$38.7B', marks: ['strong'] },
      {
        _type: 'span',
        _key: 's3',
        text: ', up roughly 64% year-on-year. Data center revenue, the segment that matters, grew faster — call it the ',
        marks: [],
      },
      {
        _type: 'span',
        _key: 's4',
        text: 'real',
        marks: ['em'],
      },
      {
        _type: 'span',
        _key: 's5',
        text: ' growth driver, with utilisation of ',
        marks: [],
      },
      { _type: 'span', _key: 's6', text: 'H200', marks: ['code'] },
      {
        _type: 'span',
        _key: 's7',
        text: ' systems near capacity at every named customer.',
        marks: [],
      },
    ],
  },
  {
    _type: 'dataTable',
    _key: 'tbl-1',
    caption: 'Q3 FY2026 vs prior periods (USD bn, except margin)',
    headers: ['Metric', 'Q3 FY26', 'Q3 FY25', 'Guidance'],
    rows: [
      { cells: ['Revenue', '38.7', '23.6', '37.5'] },
      { cells: ['Data Center', '32.1', '18.4', '—'] },
      { cells: ['Gross margin', '74.6%', '74.0%', '74.5%'] },
      { cells: ['Op. income', '24.0', '13.2', '—'] },
    ],
  },
  {
    _type: 'callout',
    _key: 'callout-1',
    variant: 'note',
    title: 'Why this matters',
    body: [
      {
        _type: 'block',
        _key: 'cb1',
        style: 'normal',
        children: [
          {
            _type: 'span',
            _key: 's1',
            text: 'Beating revenue is now table stakes for NVIDIA. The question is whether visibility extends past the next two quarters — and on that, the answer this print gave was: yes, materially.',
            marks: [],
          },
        ],
      },
    ],
  },
  {
    _type: 'block',
    _key: 'h2-backlog',
    style: 'h2',
    children: [
      {
        _type: 'span',
        _key: 's1',
        text: 'The Backlog Tells the Story',
        marks: [],
      },
    ],
  },
  {
    _type: 'block',
    _key: 'p2',
    style: 'normal',
    markDefs: [
      {
        _key: 'fn1',
        _type: 'footnote',
        text: 'Total purchase obligations as disclosed in the most recent 10-Q, less amounts already recognised as revenue.',
      },
    ],
    children: [
      {
        _type: 'span',
        _key: 's1',
        text: 'Committed forward purchase obligations',
        marks: ['fn1'],
      },
      {
        _type: 'span',
        _key: 's2',
        text: ' are now $43.2B against $26.8B a year ago. That is the cleanest read on demand we have — customers paying real dollars to lock supply they have not yet received.',
        marks: [],
      },
    ],
  },
  {
    _type: 'pullQuote',
    _key: 'pq-1',
    quote:
      'When customers prepay for chips you have not built yet, "guidance" stops being a forecast and starts being a contract.',
    attribution: 'Vault-tech',
  },
  {
    _type: 'block',
    _key: 'h2-comp',
    style: 'h2',
    children: [
      { _type: 'span', _key: 's1', text: 'What About Competition?', marks: [] },
    ],
  },
  {
    _type: 'block',
    _key: 'p-comp',
    style: 'normal',
    markDefs: [
      {
        _key: 'tk-amd',
        _type: 'ticker',
        symbol: 'AMD',
      },
      {
        _key: 'tk-avgo',
        _type: 'ticker',
        symbol: 'AVGO',
      },
    ],
    children: [
      {
        _type: 'span',
        _key: 's1',
        text: 'The competitive set has narrowed to two real names plus a long tail of custom silicon. ',
        marks: [],
      },
      { _type: 'span', _key: 's2', text: 'AMD', marks: ['tk-amd'] },
      {
        _type: 'span',
        _key: 's3',
        text: ' has the only credible alternative training stack; ',
        marks: [],
      },
      { _type: 'span', _key: 's4', text: 'AVGO', marks: ['tk-avgo'] },
      {
        _type: 'span',
        _key: 's5',
        text: ' increasingly captures the ASIC custom-design wallet. Neither displaces NVIDIA in the next four quarters.',
        marks: [],
      },
    ],
  },
  {
    _type: 'block',
    _key: 'list-1',
    style: 'normal',
    listItem: 'bullet',
    level: 1,
    children: [
      {
        _type: 'span',
        _key: 's1',
        text: 'Software moat — CUDA, cuDNN, NIM micro-services, NeMo',
        marks: [],
      },
    ],
  },
  {
    _type: 'block',
    _key: 'list-2',
    style: 'normal',
    listItem: 'bullet',
    level: 1,
    children: [
      {
        _type: 'span',
        _key: 's1',
        text: 'Networking — Spectrum-X and InfiniBand, hard to unbundle',
        marks: [],
      },
    ],
  },
  {
    _type: 'block',
    _key: 'list-3',
    style: 'normal',
    listItem: 'bullet',
    level: 1,
    children: [
      {
        _type: 'span',
        _key: 's1',
        text: 'Cadence — annual product cycle outpaces every challenger',
        marks: [],
      },
    ],
  },
  {
    _type: 'codeBlock',
    _key: 'code-1',
    language: 'python',
    filename: 'back_of_envelope.py',
    code:
      '# Quick sanity check on FY27 implied revenue.\n' +
      '# Numbers in USD bn.\nbacklog = 43.2          # committed purchase obligations\nbook_to_bill = 1.7      # vs trailing twelve months of shipments\nfy26_data_center = 128  # rough analyst consensus\n\nfy27_implied = fy26_data_center * book_to_bill\nprint(f"FY27 data-centre run-rate ≈ ${fy27_implied:.0f}B")\n# → "FY27 data-centre run-rate ≈ $218B"',
  },
  {
    _type: 'block',
    _key: 'h2-risks',
    style: 'h2',
    children: [
      { _type: 'span', _key: 's1', text: 'Risk Factors', marks: [] },
    ],
  },
  {
    _type: 'callout',
    _key: 'callout-warn',
    variant: 'warn',
    title: 'What could break the thesis',
    body: [
      {
        _type: 'block',
        _key: 'cb1',
        style: 'normal',
        children: [
          {
            _type: 'span',
            _key: 's1',
            text: 'Three things would force a reset: a step-function efficiency improvement on the inference side that collapses GPU-hours per token; a real export-control extension to mid-tier SKUs; or a hyperscaler decisively moving share to in-house silicon. None look imminent — but none are zero.',
            marks: [],
          },
        ],
      },
    ],
  },
  {
    _type: 'embed',
    _key: 'embed-1',
    url: 'https://www.tradingview.com/symbols/NASDAQ-NVDA/',
    caption: 'NVDA price action — TradingView',
  },
  { _type: 'divider', _key: 'div-1', motif: 'pixel-bars' },
  {
    _type: 'block',
    _key: 'h2-conclusion',
    style: 'h2',
    children: [
      { _type: 'span', _key: 's1', text: 'The Read', marks: [] },
    ],
  },
  {
    _type: 'block',
    _key: 'p-end',
    style: 'normal',
    children: [
      {
        _type: 'span',
        _key: 's1',
        text: 'A beat-and-raise quarter is no longer the interesting question for NVIDIA. The interesting question is whether the visibility implied by the backlog converts cleanly into FY27 revenue, or whether some non-trivial share leaks to ASICs, AMD, and a sluggish enterprise. We are still constructive — but with a smaller margin of safety than this time last year.',
        marks: [],
      },
    ],
  },
]

const SAMPLE_POSTS: Post[] = [
  {
    _id: 'post.nvda-q3-backlog',
    title: "NVIDIA's Q3: The Backlog Tells the Story",
    slug: 'nvda-q3-backlog-tells-the-story',
    excerpt:
      'Beating revenue is table stakes now. The figure that mattered this quarter was committed purchase obligations — and it widened the moat.',
    dek: 'Forward purchase obligations climbed to $43.2B. Book-to-bill stayed above 1.7. Here is what we are taking away.',
    body: NVDA_Q3_BODY,
    coverImage: undefined,
    author: author('jamie-hsu'),
    categories: [cat('ai-equities'), cat('earnings')],
    tags: findTags(['semis', 'gpu', 'earnings-q3']),
    tickers: [{ symbol: 'NVDA', exchange: 'NASDAQ' }],
    featured: true,
    aiAssisted: false,
    publishedAt: '2026-04-28T14:00:00.000Z',
    readingTime: 6,
  },
  {
    _id: 'post.amd-mi400',
    title: 'AMD MI400: A Real Number-Two, Finally',
    slug: 'amd-mi400-real-number-two',
    excerpt:
      'The MI400 launch is the first time AMD ships a part where the software story matches the silicon story.',
    body: [
      {
        _type: 'block',
        _key: 'b1',
        style: 'normal',
        children: [
          {
            _type: 'span',
            _key: 's1',
            text: 'Short take on AMD\'s position post-MI400 launch.',
            marks: [],
          },
        ],
      },
    ],
    author: author('jamie-hsu'),
    categories: [cat('ai-equities'), cat('sectors')],
    tags: findTags(['semis']),
    tickers: [{ symbol: 'AMD', exchange: 'NASDAQ' }],
    featured: false,
    publishedAt: '2026-04-26T10:00:00.000Z',
    readingTime: 4,
  },
  {
    _id: 'post.hyperscaler-capex',
    title: 'Hyperscaler Capex: Where the Money Actually Goes',
    slug: 'hyperscaler-capex-where-money-goes',
    excerpt:
      'A simple breakdown of $300B of announced AI capex by what it actually buys — power, real estate, silicon, networking.',
    body: [
      {
        _type: 'block',
        _key: 'b1',
        style: 'normal',
        children: [
          {
            _type: 'span',
            _key: 's1',
            text: 'Power, then chips, then everything else.',
            marks: [],
          },
        ],
      },
    ],
    author: author('desk'),
    categories: [cat('sectors'), cat('macro')],
    tags: findTags(['hyperscalers', 'capex']),
    tickers: [
      { symbol: 'MSFT', exchange: 'NASDAQ' },
      { symbol: 'GOOGL', exchange: 'NASDAQ' },
      { symbol: 'AMZN', exchange: 'NASDAQ' },
    ],
    featured: true,
    publishedAt: '2026-04-22T09:00:00.000Z',
    readingTime: 8,
  },
  {
    _id: 'post.export-controls-q2',
    title: 'Export Controls: Reading the Q2 Reset',
    slug: 'export-controls-reading-q2-reset',
    excerpt:
      'The new control list narrows the gap to the consumer SKU floor. Implications for fab capacity and downstream demand.',
    body: [
      {
        _type: 'block',
        _key: 'b1',
        style: 'normal',
        children: [
          {
            _type: 'span',
            _key: 's1',
            text: 'Tighter than expected, but with a bigger carve-out for civilian AI.',
            marks: [],
          },
        ],
      },
    ],
    author: author('desk'),
    categories: [cat('macro')],
    tags: findTags(['semis']),
    tickers: [{ symbol: 'TSM', exchange: 'NYSE' }],
    publishedAt: '2026-04-19T08:00:00.000Z',
    readingTime: 5,
  },
  {
    _id: 'post.aiq-vs-botz',
    title: 'AIQ vs BOTZ: One Is an AI ETF, the Other Is Not',
    slug: 'aiq-vs-botz-one-is-ai-etf',
    excerpt:
      'A look under the hood of the two best-known "AI" ETFs. They own surprisingly different things.',
    body: [
      {
        _type: 'block',
        _key: 'b1',
        style: 'normal',
        children: [
          {
            _type: 'span',
            _key: 's1',
            text: 'Holdings overlap is below 30%. Pick deliberately.',
            marks: [],
          },
        ],
      },
    ],
    author: author('jamie-hsu'),
    categories: [cat('themes-etfs')],
    tags: findTags([]),
    publishedAt: '2026-04-15T11:30:00.000Z',
    readingTime: 4,
  },
  {
    _id: 'post.cuda-moat',
    title: 'The CUDA Moat in 2026: Wider, Not Narrower',
    slug: 'cuda-moat-2026-wider-not-narrower',
    excerpt:
      'Five years of "CUDA is doomed" takes have produced one thing: an even larger CUDA software stack.',
    body: [
      {
        _type: 'block',
        _key: 'b1',
        style: 'normal',
        children: [
          {
            _type: 'span',
            _key: 's1',
            text: 'Software lock-in compounds quietly. Here is the inventory.',
            marks: [],
          },
        ],
      },
    ],
    author: author('jamie-hsu'),
    categories: [cat('sectors'), cat('ai-equities')],
    tags: findTags(['gpu']),
    tickers: [{ symbol: 'NVDA', exchange: 'NASDAQ' }],
    aiAssisted: true,
    publishedAt: '2026-04-12T13:00:00.000Z',
    readingTime: 7,
  },
]

// ---------- Public read API ----------

const byPublishedDesc = (a: Post, b: Post) =>
  a.publishedAt < b.publishedAt ? 1 : -1

export const getAllPosts = (): Post[] =>
  [...SAMPLE_POSTS].sort(byPublishedDesc)

export const getPostBySlug = (slug: string): Post | undefined =>
  SAMPLE_POSTS.find((p) => p.slug === slug)

export const getPostsByCategory = (categorySlug: string): Post[] =>
  getAllPosts().filter((p) =>
    p.categories.some((c) => c.slug === categorySlug),
  )

export const getPostsByAuthor = (authorSlug: string): Post[] =>
  getAllPosts().filter((p) => p.author.slug === authorSlug)

export const getPostsByTag = (tagSlug: string): Post[] =>
  getAllPosts().filter((p) => p.tags?.some((t) => t.slug === tagSlug))

export const getFeaturedPosts = (): Post[] =>
  getAllPosts().filter((p) => p.featured)

export const getRelatedPosts = (
  post: Post,
  limit = 3,
): Post[] => {
  const catSlugs = new Set(post.categories.map((c) => c.slug))
  return getAllPosts()
    .filter((p) => p._id !== post._id)
    .filter((p) => p.categories.some((c) => catSlugs.has(c.slug)))
    .slice(0, limit)
}
