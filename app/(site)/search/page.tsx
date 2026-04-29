import { Container } from '@/components/layout/Container'
import { Input } from '@/components/ui/Input'
import { ArticleCard } from '@/components/article/ArticleCard'
import { getAllPosts } from '@/lib/data/posts'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Search',
  robots: { index: false },
}

type SearchParams = Promise<{ q?: string }>

export default async function SearchPage({
  searchParams,
}: {
  searchParams: SearchParams
}) {
  const { q } = await searchParams
  const query = (q ?? '').trim().toLowerCase()

  const posts = query
    ? (await getAllPosts()).filter((p) =>
        [p.title, p.excerpt, p.dek ?? '']
          .join(' ')
          .toLowerCase()
          .includes(query),
      )
    : []

  return (
    <Container className="py-12 md:py-16">
      <header className="max-w-2xl">
        <p className="font-mono text-xs text-fg-muted">$ vault-tech / search</p>
        <h1 className="mt-3 font-mono text-3xl font-bold tracking-tight">
          Search
        </h1>
        <form action="/search" method="get" className="mt-6">
          <Input
            name="q"
            type="search"
            placeholder="search posts…"
            prefix="$"
            defaultValue={query}
            autoFocus
          />
        </form>
      </header>

      <section className="mt-10">
        {!query ? (
          <p className="font-mono text-sm text-fg-muted">
            {'> type a query above. e.g. "nvidia", "capex", "etf"_'}
          </p>
        ) : posts.length === 0 ? (
          <p className="font-mono text-sm text-fg-muted">
            {`> no results for "${query}"._`}
          </p>
        ) : (
          <div>
            <p className="mb-6 font-mono text-xs uppercase tracking-wider text-fg-muted">
              // {posts.length} result{posts.length > 1 ? 's' : ''} for "
              {query}"
            </p>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((p) => (
                <ArticleCard key={p._id} post={p} />
              ))}
            </div>
          </div>
        )}
      </section>
    </Container>
  )
}
