import { Container } from '@/components/layout/Container'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About',
  description: 'About Vault-tech — a finance media outlet for the AI era.',
}

export default function AboutPage() {
  return (
    <Container className="py-12 md:py-16">
      <article className="mx-auto max-w-2xl prose-invert">
        <p className="font-mono text-xs text-fg-muted">
          $ vault-tech / about
        </p>
        <h1 className="mt-3 font-mono text-3xl font-bold tracking-tight md:text-4xl">
          About Vault-tech
        </h1>
        <div className="mt-6 space-y-4 text-base leading-relaxed text-fg-primary">
          <p>
            Vault-tech is a media outlet covering the business of AI — public
            companies whose revenue, margins, or competitive position are
            reshaped by artificial intelligence.
          </p>
          <p>
            We are not a tutorial blog or a hype tracker. We write for readers
            who already understand markets and want serious, well-illustrated
            coverage of AI as a capital-markets phenomenon.
          </p>
          <p className="text-fg-secondary">
            Free, ad-free, opinionated. Written by humans, occasionally with AI
            assistance — disclosed when used materially.
          </p>
        </div>
      </article>
    </Container>
  )
}
