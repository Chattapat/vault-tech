import Link from 'next/link'
import type { Post } from '@/lib/types'
import { Badge } from '@/components/ui/Badge'
import { TickerChip } from '@/components/ui/Chip'
import { Prompt } from '@/components/pixel/Prompt'
import { formatDate, formatDateMachine } from '@/lib/utils/format'

export function ArticleHeader({ post }: { post: Post }) {
  return (
    <header className="space-y-6">
      {/* Breadcrumb prompt */}
      <Prompt symbol=">" className="text-xs text-fg-muted">
        <Link href="/" className="hover:text-fg-primary">
          vault-tech
        </Link>
        <span className="mx-1">/</span>
        {post.categories[0] && (
          <Link
            href={`/${post.categories[0].slug}`}
            className="hover:text-fg-primary"
          >
            {post.categories[0].slug}
          </Link>
        )}
        <span className="mx-1">/</span>
        <span>{post.slug}</span>
      </Prompt>

      <div className="flex flex-wrap items-center gap-2">
        {post.categories.map((c) => (
          <Link key={c._id} href={`/${c.slug}`}>
            <Badge tone={c.accentToken}>{c.name}</Badge>
          </Link>
        ))}
      </div>

      <h1 className="font-mono text-3xl font-bold leading-tight tracking-tight text-fg-primary md:text-4xl lg:text-5xl">
        {post.title}
      </h1>

      {post.dek && (
        <p className="max-w-3xl text-lg leading-relaxed text-fg-secondary md:text-xl">
          {post.dek}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-fg-muted">
        <Link
          href={`/author/${post.author.slug}`}
          className="text-fg-secondary hover:text-fg-primary"
        >
          {post.author.name}
        </Link>
        <span>·</span>
        <time dateTime={formatDateMachine(post.publishedAt)}>
          {formatDate(post.publishedAt)}
        </time>
        {post.readingTime && (
          <>
            <span>·</span>
            <span>{post.readingTime} min read</span>
          </>
        )}
        {post.aiAssisted && (
          <>
            <span>·</span>
            <span title="AI was used materially in producing this post.">
              AI-assisted
            </span>
          </>
        )}
      </div>

      {post.tickers && post.tickers.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {post.tickers.map((t) => (
            <TickerChip key={t.symbol} symbol={t.symbol} />
          ))}
        </div>
      )}
    </header>
  )
}
