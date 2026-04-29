import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { Container } from '@/components/layout/Container'
import { ArticleCard } from '@/components/article/ArticleCard'
import {
  getAllAuthors,
  getAuthorBySlugAsync,
} from '@/lib/data/authors'
import { getPostsByAuthor } from '@/lib/data/posts'
import { authorMetadata } from '@/lib/seo/metadata'
import { authorJsonLd, JsonLd } from '@/lib/seo/jsonld'

type Params = { slug: string }

export async function generateStaticParams(): Promise<Params[]> {
  const authors = await getAllAuthors()
  return authors.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>
}): Promise<Metadata> {
  const { slug } = await params
  const a = await getAuthorBySlugAsync(slug)
  if (!a) return {}
  return authorMetadata(a)
}

export default async function AuthorPage({
  params,
}: {
  params: Promise<Params>
}) {
  const { slug } = await params
  const author = await getAuthorBySlugAsync(slug)
  if (!author) notFound()

  const posts = await getPostsByAuthor(author.slug)

  return (
    <Container className="py-12 md:py-16">
      <JsonLd data={authorJsonLd(author)} />

      <header className="max-w-3xl">
        <p className="font-mono text-xs text-fg-muted">
          $ vault-tech / author / {author.slug}
        </p>
        <h1 className="mt-3 font-mono text-3xl font-bold tracking-tight md:text-4xl">
          {author.name}
        </h1>
        {author.role && (
          <p className="mt-1 font-mono text-sm text-fg-muted">{author.role}</p>
        )}
        {author.bio && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-fg-secondary">
            {author.bio}
          </p>
        )}
        {author.socials && (
          <div className="mt-4 flex gap-4 font-mono text-xs">
            {author.socials.x && (
              <Link
                href={author.socials.x}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-cyan hover:text-accent-bull"
              >
                x →
              </Link>
            )}
            {author.socials.linkedin && (
              <Link
                href={author.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-cyan hover:text-accent-bull"
              >
                linkedin →
              </Link>
            )}
            {author.socials.github && (
              <Link
                href={author.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-cyan hover:text-accent-bull"
              >
                github →
              </Link>
            )}
          </div>
        )}
      </header>

      <section className="mt-12">
        <h2 className="mb-6 font-mono text-xs uppercase tracking-wider text-fg-muted">
          // posts ({posts.length})
        </h2>
        {posts.length === 0 ? (
          <p className="font-mono text-sm text-fg-muted">{'> no posts yet._'}</p>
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
