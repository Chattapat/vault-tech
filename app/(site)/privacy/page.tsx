import { Container } from '@/components/layout/Container'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy',
}

export default function PrivacyPage() {
  return (
    <Container className="py-12 md:py-16">
      <article className="mx-auto max-w-2xl">
        <p className="font-mono text-xs text-fg-muted">
          $ vault-tech / privacy
        </p>
        <h1 className="mt-3 font-mono text-3xl font-bold tracking-tight md:text-4xl">
          Privacy
        </h1>
        <div className="mt-6 space-y-4 text-base leading-relaxed text-fg-secondary">
          <p>
            Vault-tech uses Plausible Analytics, a cookieless and
            privacy-friendly analytics service. We do not set tracking cookies
            and do not share data with third parties.
          </p>
          <p>
            If you subscribe to the newsletter, your email is stored with our
            email service provider. You can unsubscribe at any time via the
            link at the bottom of every email.
          </p>
        </div>
      </article>
    </Container>
  )
}
