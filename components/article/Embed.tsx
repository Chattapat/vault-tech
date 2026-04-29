/**
 * Inline embed renderer. MVP: render as a styled card with link out, since
 * iframe-embedding YouTube / X / TradingView all carry tracking and CLS cost.
 * Phase-2 enhancement: switch to lazy iframes for known providers.
 */
import { ExternalLink } from 'lucide-react'

export function Embed({ url, caption }: { url: string; caption?: string }) {
  let host = url
  try {
    host = new URL(url).host.replace(/^www\./, '')
  } catch {
    /* leave url as-is if invalid */
  }
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="my-8 flex items-center justify-between border border-border-default bg-bg-surface px-5 py-4 transition-colors hover:bg-bg-elevated"
    >
      <span>
        <span className="block font-mono text-xs uppercase tracking-wider text-fg-muted">
          {host}
        </span>
        <span className="mt-1 block font-mono text-sm text-fg-primary">
          {caption || url}
        </span>
      </span>
      <ExternalLink className="h-4 w-4 shrink-0 text-fg-muted" aria-hidden />
    </a>
  )
}
