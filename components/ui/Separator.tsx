import { cn } from '@/lib/utils/cn'

export function Separator({
  variant = 'solid',
  className,
}: {
  variant?: 'solid' | 'dashed'
  className?: string
}) {
  return (
    <hr
      className={cn(
        'border-0 border-t border-border-default',
        variant === 'dashed' && 'border-dashed',
        className,
      )}
    />
  )
}
