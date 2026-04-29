export function PullQuote({
  quote,
  attribution,
}: {
  quote: string
  attribution?: string
}) {
  return (
    <blockquote className="my-12 border-l-2 border-accent-bull pl-6">
      <p className="font-mono text-xl leading-snug text-fg-primary md:text-2xl">
        &ldquo;{quote}&rdquo;
      </p>
      {attribution && (
        <footer className="mt-3 font-mono text-xs uppercase tracking-wider text-fg-muted">
          — {attribution}
        </footer>
      )}
    </blockquote>
  )
}
