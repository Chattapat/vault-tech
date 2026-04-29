import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { Container } from '@/components/layout/Container'
import { ArticleHeader } from '@/components/article/ArticleHeader'
import { ArticleCard } from '@/components/article/ArticleCard'
import { PortableTextRenderer } from '@/components/article/PortableTextRenderer'
import { PixelDivider } from '@/components/article/PixelDivider'
import { NewsletterCTA } from '@/components/newsletter/NewsletterCTA'
import { postMetadata, absoluteUrl, SITE } from '@/lib/seo/metadata'
import {
  articleJsonLd,
  breadcrumbJsonLd,
  JsonLd,
} from '@/lib/seo/jsonld'
import {
  getAllPostSlugs,
  getPostBySlug,
  getRelatedPosts,
} from '@/lib/data/posts'

type Params = { slug: string }

export async function generateStaticParams(): Promise<Params[]> {
  const slugs = await getAllPostSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>
}): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) return {}
  return postMetadata(post)
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<Params>
}) {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) notFound()

  const related = await getRelatedPosts(post)
  const primaryCategory = post.categories[0]

  const breadcrumbs = breadcrumbJsonLd([
    { name: SITE.name, url: SITE.url },
    ...(primaryCategory
      ? [
          {
            name: primaryCategory.name,
            url: absoluteUrl(`/${primaryCategory.slug}`),
          },
        ]
      : []),
    { name: post.title, url: absoluteUrl(`/article/${post.slug}`) },
  ])

  return (
    <Container className="py-12 md:py-16">
      <JsonLd data={articleJsonLd(post)} />
      <JsonLd data={breadcrumbs} />

      <article className="mx-auto max-w-2xl">
        <ArticleHeader post={post} />

        <div className="mt-10">
          <PortableTextRenderer value={post.body} />
        </div>

        {post.aiAssisted && (
          <p className="mt-12 border-t border-border-default pt-4 font-mono text-xs text-fg-muted">
            // AI was used materially in researching or drafting this post.
            All claims are reviewed by a human editor before publication.
          </p>
        )}

        <NewsletterCTA source="article-end" />
      </article>

      {related.length > 0 && (
        <>
          <PixelDivider motif="solid" />
          <section className="mx-auto max-w-5xl">
            <h2 className="mb-6 font-mono text-xs uppercase tracking-wider text-fg-muted">
              // related
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              {related.map((p) => (
                <ArticleCard key={p._id} post={p} variant="compact" />
              ))}
            </div>
          </section>
        </>
      )}
    </Container>
  )
}
