import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { Container } from '@/components/layout/Container'
import { ArticleCard } from '@/components/article/ArticleCard'
import { Badge } from '@/components/ui/Badge'
import { CATEGORIES, getCategoryBySlug } from '@/lib/data/categories'
import { getPostsByCategory } from '@/lib/data/posts'
import { categoryMetadata, absoluteUrl, SITE } from '@/lib/seo/metadata'
import {
  breadcrumbJsonLd,
  categoryJsonLd,
  JsonLd,
} from '@/lib/seo/jsonld'
import { CategoryIcon } from '@/components/pixel/CategoryIcon'

type Params = { category: string }

export function generateStaticParams(): Params[] {
  return CATEGORIES.map((c) => ({ category: c.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>
}): Promise<Metadata> {
  const { category } = await params
  const cat = getCategoryBySlug(category)
  if (!cat) return {}
  return categoryMetadata(cat)
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<Params>
}) {
  const { category } = await params
  const cat = getCategoryBySlug(category)
  if (!cat) notFound()

  const posts = await getPostsByCategory(cat.slug)

  const breadcrumbs = breadcrumbJsonLd([
    { name: SITE.name, url: SITE.url },
    { name: cat.name, url: absoluteUrl(`/${cat.slug}`) },
  ])

  return (
    <Container className="py-12 md:py-16">
      <JsonLd data={categoryJsonLd(cat)} />
      <JsonLd data={breadcrumbs} />

      <header className="max-w-3xl">
        <p className="font-mono text-xs text-fg-muted">
          $ vault-tech / {cat.slug}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <CategoryIcon category={cat} size={48} />
          <h1 className="font-mono text-3xl font-bold tracking-tight md:text-4xl">
            {cat.name}
          </h1>
          <Badge tone={cat.accentToken}>{cat.slug}</Badge>
        </div>
        <p className="mt-3 text-base leading-relaxed text-fg-secondary md:text-lg">
          {cat.description}
        </p>
      </header>

      <section className="mt-12">
        {posts.length === 0 ? (
          <div className="border border-dashed border-border-default p-12 text-center font-mono text-sm text-fg-muted">
            <p>{'> nothing here yet. check back._'}</p>
          </div>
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
