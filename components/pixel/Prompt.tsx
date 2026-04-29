import * as React from 'react'
import { cn } from '@/lib/utils/cn'

export function Prompt({
  children,
  className,
  symbol = '$',
}: {
  children: React.ReactNode
  className?: string
  symbol?: string
}) {
  return (
    <span className={cn('font-mono text-fg-secondary', className)}>
      <span className="select-none text-accent-bull">{symbol} </span>
      {children}
    </span>
  )
}
