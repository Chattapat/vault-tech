import { cn } from '@/lib/utils/cn'

export function TickerInline({ symbol }: { symbol: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-0.5 border border-border-default px-1 font-mono text-[0.85em]',
        'text-fg-primary',
      )}
    >
      <span className="text-accent-cyan">$</span>
      {symbol.toUpperCase()}
    </span>
  )
}
