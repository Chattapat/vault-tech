import * as React from 'react'
import { cn } from '@/lib/utils/cn'

export type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  prefix?: React.ReactNode
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, prefix, ...props }, ref) => (
    <div
      className={cn(
        'flex h-10 items-center gap-2 border border-border-default bg-bg-surface px-3',
        'font-mono text-sm focus-within:border-border-focus',
      )}
    >
      {prefix && (
        <span className="text-fg-muted shrink-0 select-none">{prefix}</span>
      )}
      <input
        ref={ref}
        className={cn(
          'h-full w-full bg-transparent text-fg-primary placeholder:text-fg-muted',
          'outline-none border-none',
          className,
        )}
        {...props}
      />
    </div>
  ),
)
Input.displayName = 'Input'
