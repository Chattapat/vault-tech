import { cn } from '@/lib/utils/cn'

export function BlinkingCursor({ className }: { className?: string }) {
  return <span aria-hidden className={cn('vt-cursor', className)} />
}
