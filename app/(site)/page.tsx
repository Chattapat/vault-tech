import Link from 'next/link'
import { Container } from '@/components/layout/Container'
import { ArticleCard } from '@/components/article/ArticleCard'
import { BlinkingCursor } from '@/components/pixel/BlinkingCursor'
import { Badge } from '@/components/ui/Badge'
import {
  getAllPosts,
  getFeaturedPosts,
  getPostsByCategory,
} from '@/lib/data/posts'
import { CATEGORIES } from '@/lib/data/categories'
import {
  websiteJsonLd,
  organizationJsonLd,
  JsonLd,
} from '@/lib/seo/jsonld'

export default async function Home() {
  const [featured, all, ...categoryPosts] = await Promise.all([
    getFeaturedPosts(),
    getAllPosts(),
    ...CATEGORIES.map((c) => getPostsByCategory(c.slug)),
  ])

  const heroPost = featured[0]
  const secondary = featured.slice(1, 3)
  const latest = all.filter((p) => p._id !== heroPost?._id).slice(0, 6)

  return (
    <Container className="py-12 md:py-16">
      <JsonLd data={websiteJsonLd()} />
      <JsonLd data={organizationJsonLd()} />

      {/* Hero */}
      <div className="max-w-3xl">
        <p className="font-mono text-xs text-fg-muted">$ vault-tech --news</p>
        <h1 className="mt-4 font-mono text-3xl font-bold tracking-tight md:text-4xl">
          <span className="text-accent-bull">vault-tech</span>
          <span className="text-fg-muted">_</span>
          <BlinkingCursor className="!h-6 md:!h-7" />
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-fg-secondary md:text-base">
          AI equities, earnings, and sector analysis — for people who think in
          tokens, GPUs, and EPS.
        </p>
      </div>

      {heroPost && (
        <section className="mt-12 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ArticleCard post={heroPost} variant="featured" />
          </div>
          <div className="grid gap-6">
            {secondary.map((p) => (
              <ArticleCard key={p._id} post={p} />
            ))}
          </div>
        </section>
      )}

      {latest.length > 0 && (
        <section className="mt-16">
          <SectionTitle prefix="// latest">Latest</SectionTitle>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {latest.map((p) => (
              <ArticleCard key={p._id} post={p} />
            ))}
          </div>
        </section>
      )}

      {CATEGORIES.map((c, i) => {
        const posts = categoryPosts[i].slice(0, 4)
        if (posts.length === 0) return null
        return (
          <section key={c._id} className="mt-16">
            <div className="flex items-end justify-between">
              <SectionTitle prefix={`// ${c.slug}`}>
                <Badge tone={c.accentToken}>{c.name}</Badge>
              </SectionTitle>
              <Link
                href={`/${c.slug}`}
                className="font-mono text-xs text-fg-secondary hover:text-fg-primary"
              >
                view all →
              </Link>
            </div>
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {posts.map((p) => (
                <ArticleCard key={p._id} post={p} variant="compact" />
              ))}
            </div>
          </section>
        )
      })}
    </Container>
  )
}

function SectionTitle({
  children,
  prefix,
}: {
  children: React.ReactNode
  prefix?: string
}) {
  return (
    <div className="flex items-center gap-3">
      {prefix && (
        <span className="font-mono text-xs uppercase tracking-wider text-fg-muted">
          {prefix}
        </span>
      )}
      <span className="font-mono text-lg text-fg-primary">{children}</span>
    </div>
  )
}
