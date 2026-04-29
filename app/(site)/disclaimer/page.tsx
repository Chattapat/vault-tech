import { Container } from '@/components/layout/Container'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Disclaimer',
}

export default function DisclaimerPage() {
  return (
    <Container className="py-12 md:py-16">
      <article className="mx-auto max-w-2xl">
        <p className="font-mono text-xs text-fg-muted">
          $ vault-tech / disclaimer
        </p>
        <h1 className="mt-3 font-mono text-3xl font-bold tracking-tight md:text-4xl">
          Disclaimer
        </h1>
        <div className="mt-6 space-y-4 text-base leading-relaxed text-fg-secondary">
          <p>
            Vault-tech is a media outlet. Content is for informational purposes
            only and does not constitute financial advice, investment advice,
            trading advice, or any other type of advice. Do your own research.
          </p>
          <p>
            Authors may hold positions in securities discussed. Any positions
            are disclosed within individual posts where relevant.
          </p>
          <p>
            Past performance is not indicative of future results. Investing
            involves risk, including the possible loss of principal.
          </p>
        </div>
      </article>
    </Container>
  )
}
