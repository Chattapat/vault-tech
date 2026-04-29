import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { Container } from '@/components/layout/Container'
import { ArticleCard } from '@/components/article/ArticleCard'
import { getAllTags, getTagBySlugAsync } from '@/lib/data/tags'
import { getPostsByTag } from '@/lib/data/posts'

type Params = { slug: string }

export async function generateStaticParams(): Promise<Params[]> {
  const tags = await getAllTags()
  return tags.map((t) => ({ slug: t.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>
}): Promise<Metadata> {
  const { slug } = await params
  const t = await getTagBySlugAsync(slug)
  if (!t) return {}
  return { title: `#${t.name}` }
}

export default async function TagPage({
  params,
}: {
  params: Promise<Params>
}) {
  const { slug } = await params
  const tag = await getTagBySlugAsync(slug)
  if (!tag) notFound()

  const posts = await getPostsByTag(tag.slug)

  return (
    <Container className="py-12 md:py-16">
      <header>
        <p className="font-mono text-xs text-fg-muted">
          $ vault-tech / tag / {tag.slug}
        </p>
        <h1 className="mt-3 font-mono text-3xl font-bold tracking-tight">
          #{tag.name}
        </h1>
      </header>

      <section className="mt-10">
        {posts.length === 0 ? (
          <p className="font-mono text-sm text-fg-muted">
            {'> no posts tagged yet._'}
          </p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <ArticleCard key={p._id} post={p} />
            ))}
          </div>
        )}
      </section>
    </Container>
  )
}
