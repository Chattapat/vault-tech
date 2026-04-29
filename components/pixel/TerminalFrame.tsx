import * as React from 'react'
import { cn } from '@/lib/utils/cn'

export function TerminalFrame({
  title,
  children,
  className,
}: {
  title?: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'border border-border-strong bg-bg-surface font-mono text-sm',
        className,
      )}
    >
      {title && (
        <div className="flex items-center gap-2 border-b border-border-default px-3 py-1.5 text-xs text-fg-secondary">
          <span className="inline-flex gap-1">
            <span className="h-2 w-2 bg-accent-bear" />
            <span className="h-2 w-2 bg-accent-amber" />
            <span className="h-2 w-2 bg-accent-bull" />
          </span>
          <span>{title}</span>
        </div>
      )}
      <div className="p-4">{children}</div>
    </div>
  )
}
