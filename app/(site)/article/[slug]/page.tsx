import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { Container } from '@/components/layout/Container'
import { ArticleHeader } from '@/components/article/ArticleHeader'
import { ArticleCard } from '@/components/article/ArticleCard'
import { PortableTextRenderer } from '@/components/article/PortableTextRenderer'
import { PixelDivider } from '@/components/article/PixelDivider'
import {
  getAllPosts,
  getPostBySlug,
  getRelatedPosts,
} from '@/lib/data/posts'

type Params = { slug: string }

export function generateStaticParams(): Params[] {
  return getAllPosts().map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>
}): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.publishedAt,
      authors: [post.author.name],
    },
  }
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<Params>
}) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()

  const related = getRelatedPosts(post)

  return (
    <Container className="py-12 md:py-16">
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
