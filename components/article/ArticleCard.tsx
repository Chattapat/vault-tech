import Link from 'next/link'
import type { Post } from '@/lib/types'
import { Card, CardBody } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { TickerChip } from '@/components/ui/Chip'
import { CategoryIcon } from '@/components/pixel/CategoryIcon'
import { formatDate } from '@/lib/utils/format'

export function ArticleCard({
  post,
  variant = 'default',
}: {
  post: Post
  variant?: 'default' | 'featured' | 'compact'
}) {
  const primaryCategory = post.categories[0]
  const isFeatured = variant === 'featured'

  return (
    <Card className="group flex h-full flex-col">
      <Link
        href={`/article/${post.slug}`}
        className="flex h-full flex-col focus:outline-none"
      >
        <CardBody className="flex h-full flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {primaryCategory && (
              <Badge tone={primaryCategory.accentToken}>
                <CategoryIcon
                  category={primaryCategory}
                  size={12}
                  className="mr-0.5"
                />
                {primaryCategory.name}
              </Badge>
            )}
            {post.tickers?.slice(0, 2).map((t) => (
              <TickerChip key={t.symbol} symbol={t.symbol} />
            ))}
          </div>

          <h3
            className={
              isFeatured
                ? 'font-mono text-2xl font-bold leading-tight text-fg-primary group-hover:text-accent-bull md:text-3xl'
                : 'font-mono text-lg font-bold leading-tight text-fg-primary group-hover:text-accent-bull'
            }
          >
            {post.title}
          </h3>

          {variant !== 'compact' && (
            <p className="text-sm leading-relaxed text-fg-secondary line-clamp-3">
              {post.excerpt}
            </p>
          )}

          <div className="mt-auto flex items-center gap-2 pt-2 font-mono text-xs text-fg-muted">
            <span>{post.author.name}</span>
            <span>·</span>
            <time dateTime={post.publishedAt}>
              {formatDate(post.publishedAt)}
            </time>
            {post.readingTime && (
              <>
                <span>·</span>
                <span>{post.readingTime} min</span>
              </>
            )}
          </div>
        </CardBody>
      </Link>
    </Card>
  )
}
