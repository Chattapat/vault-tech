import { SubscribeForm } from './SubscribeForm'

export function NewsletterCTA({ source }: { source?: string }) {
  return (
    <section className="my-16 border border-border-default bg-bg-surface p-8">
      <p className="font-mono text-xs uppercase tracking-wider text-fg-muted">
        // newsletter
      </p>
      <h2 className="mt-2 font-mono text-2xl font-bold text-fg-primary">
        One read on AI markets, weekly_
      </h2>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-fg-secondary">
        A short brief every week: the names that moved, the prints worth
        reading, the data points you should not miss. Free. No spam.
      </p>
      <div className="mt-5">
        <SubscribeForm source={source} />
      </div>
    </section>
  )
}
