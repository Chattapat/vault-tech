import { Container } from '@/components/layout/Container'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact',
}

export default function ContactPage() {
  return (
    <Container className="py-12 md:py-16">
      <article className="mx-auto max-w-2xl">
        <p className="font-mono text-xs text-fg-muted">
          $ vault-tech / contact
        </p>
        <h1 className="mt-3 font-mono text-3xl font-bold tracking-tight md:text-4xl">
          Contact
        </h1>
        <div className="mt-6 space-y-4 text-base leading-relaxed text-fg-secondary">
          <p>
            Tips, corrections, pitches —{' '}
            <a
              href="mailto:hello@vault-tech.com"
              className="text-accent-cyan underline underline-offset-2 hover:text-accent-bull"
            >
              hello@vault-tech.com
            </a>
          </p>
        </div>
      </article>
    </Container>
  )
}
