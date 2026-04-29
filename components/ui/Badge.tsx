import * as React from 'react'
import { cn } from '@/lib/utils/cn'

type Tone = 'default' | 'bull' | 'bear' | 'amber' | 'cyan' | 'magenta'

const toneClasses: Record<Tone, string> = {
  default:
    'border-border-default text-fg-secondary',
  bull: 'border-accent-bull text-accent-bull',
  bear: 'border-accent-bear text-accent-bear',
  amber: 'border-accent-amber text-accent-amber',
  cyan: 'border-accent-cyan text-accent-cyan',
  magenta: 'border-accent-magenta text-accent-magenta',
}

export type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  tone?: Tone
}

export function Badge({ tone = 'default', className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 border bg-transparent px-1.5 py-0.5',
        'font-mono text-xs uppercase tracking-wider',
        toneClasses[tone],
        className,
      )}
      {...props}
    />
  )
}
