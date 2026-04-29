import * as React from 'react'
import { cn } from '@/lib/utils/cn'

type Direction = 'up' | 'down' | 'flat'

export type TickerChipProps = React.HTMLAttributes<HTMLSpanElement> & {
  symbol: string
  change?: number
  direction?: Direction
}

const arrow: Record<Direction, string> = {
  up: '▲',
  down: '▼',
  flat: '·',
}

export function TickerChip({
  symbol,
  change,
  direction,
  className,
  ...props
}: TickerChipProps) {
  const dir: Direction =
    direction ?? (change == null ? 'flat' : change > 0 ? 'up' : change < 0 ? 'down' : 'flat')

  const tone =
    dir === 'up'
      ? 'text-accent-bull'
      : dir === 'down'
        ? 'text-accent-bear'
        : 'text-fg-secondary'

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 border border-border-default px-2 py-0.5',
        'font-mono text-xs',
        className,
      )}
      {...props}
    >
      <span className="text-fg-primary">${symbol}</span>
      {(change != null || direction) && (
        <span className={tone}>
          {arrow[dir]} {change != null ? `${change > 0 ? '+' : ''}${change.toFixed(1)}%` : ''}
        </span>
      )}
    </span>
  )
}
