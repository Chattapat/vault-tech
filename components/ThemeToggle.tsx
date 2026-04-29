'use client'

import { Moon, Sun } from 'lucide-react'
import { useTheme } from './ThemeProvider'
import { cn } from '@/lib/utils/cn'

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggle } = useTheme()
  const Icon = theme === 'dark' ? Sun : Moon
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      className={cn(
        'inline-flex h-8 w-8 items-center justify-center border border-border-default text-fg-secondary',
        'transition-colors hover:bg-bg-elevated hover:text-fg-primary',
        className,
      )}
    >
      <Icon className="h-4 w-4" />
    </button>
  )
}
