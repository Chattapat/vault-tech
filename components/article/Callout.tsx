import { Info, AlertTriangle, AlertOctagon, Quote, FileText } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

type Variant = 'note' | 'info' | 'warn' | 'danger' | 'quote'

const variantClasses: Record<
  Variant,
  { box: string; label: string; icon: typeof Info }
> = {
  note: {
    box: 'border-border-default',
    label: 'text-fg-secondary',
    icon: FileText,
  },
  info: {
    box: 'border-accent-cyan/40',
    label: 'text-accent-cyan',
    icon: Info,
  },
  warn: {
    box: 'border-accent-amber/50',
    label: 'text-accent-amber',
    icon: AlertTriangle,
  },
  danger: {
    box: 'border-accent-bear/50',
    label: 'text-accent-bear',
    icon: AlertOctagon,
  },
  quote: {
    box: 'border-accent-magenta/40',
    label: 'text-accent-magenta',
    icon: Quote,
  },
}

export function Callout({
  variant = 'note',
  title,
  children,
}: {
  variant?: Variant
  title?: string
  children: React.ReactNode
}) {
  const v = variantClasses[variant]
  const Icon = v.icon
  return (
    <aside
      className={cn(
        'my-8 border-l-2 border-y border-r border-border-default bg-bg-surface px-5 py-4',
        v.box,
      )}
    >
      <div
        className={cn(
          'mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-wider',
          v.label,
        )}
      >
        <Icon className="h-3.5 w-3.5" aria-hidden />
        <span>[{variant}]</span>
        {title && <span className="text-fg-primary normal-case tracking-normal">— {title}</span>}
      </div>
      <div className="text-sm leading-relaxed text-fg-secondary">
        {children}
      </div>
    </aside>
  )
}
