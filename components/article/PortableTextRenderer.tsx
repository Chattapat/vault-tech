import { PortableText, type PortableTextComponents } from '@portabletext/react'
import type { ArticleBlock } from '@/lib/types'
import { cn } from '@/lib/utils/cn'
import { TickerInline } from './TickerInline'
import { Callout } from './Callout'
import { CodeBlock } from './CodeBlock'
import { PullQuote } from './PullQuote'
import { DataTable } from './DataTable'
import { PixelDivider } from './PixelDivider'
import { Embed } from './Embed'

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="my-4 leading-relaxed text-fg-primary">{children}</p>
    ),
    h2: ({ children }) => (
      <h2 className="mt-12 mb-4 font-mono text-2xl font-bold tracking-tight text-fg-primary md:text-3xl">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mt-8 mb-3 font-mono text-xl font-bold tracking-tight text-fg-primary">
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 className="mt-6 mb-2 font-mono text-lg font-bold tracking-tight text-fg-primary">
        {children}
      </h4>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-6 border-l-2 border-border-strong pl-5 italic text-fg-secondary">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="my-4 list-disc pl-6 space-y-1.5 text-fg-primary marker:text-fg-muted">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="my-4 list-decimal pl-6 space-y-1.5 text-fg-primary marker:text-fg-muted">
        {children}
      </ol>
    ),
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-bold text-fg-primary">{children}</strong>
    ),
    em: ({ children }) => <em className="italic">{children}</em>,
    code: ({ children }) => (
      <code className="bg-bg-inset px-1.5 py-0.5 font-mono text-[0.9em] text-accent-cyan">
        {children}
      </code>
    ),
    link: ({ value, children }) => {
      const external = value?.external ?? value?.href?.startsWith('http')
      return (
        <a
          href={value?.href}
          target={external ? '_blank' : undefined}
          rel={
            external
              ? value?.nofollow
                ? 'noopener noreferrer nofollow'
                : 'noopener noreferrer'
              : undefined
          }
          className="text-accent-cyan underline underline-offset-2 hover:text-accent-bull"
        >
          {children}
        </a>
      )
    },
    ticker: ({ value, children }) => {
      const symbol = (value?.symbol as string) ?? ''
      return symbol ? <TickerInline symbol={symbol} /> : <>{children}</>
    },
    footnote: ({ value, children }) => (
      <span className="group relative">
        <span className="underline decoration-dotted underline-offset-2 cursor-help">
          {children}
        </span>
        <span
          className={cn(
            'invisible absolute bottom-full left-1/2 z-10 mb-2 w-72 -translate-x-1/2',
            'border border-border-default bg-bg-elevated p-3 text-xs leading-relaxed text-fg-secondary',
            'group-hover:visible group-focus-within:visible',
          )}
        >
          {value?.text}
        </span>
      </span>
    ),
  },
  types: {
    callout: ({ value }) => (
      <Callout variant={value?.variant} title={value?.title}>
        <PortableText value={value?.body ?? []} components={components} />
      </Callout>
    ),
    codeBlock: ({ value }) => (
      <CodeBlock
        code={value?.code ?? ''}
        language={value?.language}
        filename={value?.filename}
      />
    ),
    pullQuote: ({ value }) => (
      <PullQuote quote={value?.quote ?? ''} attribution={value?.attribution} />
    ),
    dataTable: ({ value }) => (
      <DataTable
        caption={value?.caption}
        headers={value?.headers}
        rows={value?.rows}
      />
    ),
    divider: ({ value }) => <PixelDivider motif={value?.motif} />,
    embed: ({ value }) => (
      <Embed url={value?.url ?? ''} caption={value?.caption} />
    ),
    pixelAssetEmbed: ({ value }) => {
      // Phase 3 will populate the pixel library; for now render a placeholder.
      return (
        <figure className="my-8 border border-dashed border-border-default p-6 text-center font-mono text-xs text-fg-muted">
          [pixel asset: {value?.asset?.name ?? 'unnamed'}]
          {value?.caption && (
            <figcaption className="mt-2 not-italic">{value.caption}</figcaption>
          )}
        </figure>
      )
    },
  },
}

export function PortableTextRenderer({
  value,
}: {
  value: ArticleBlock[]
}) {
  return <PortableText value={value} components={components} />
}
