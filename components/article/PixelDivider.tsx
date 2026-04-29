import { cn } from '@/lib/utils/cn'

type Motif = 'solid' | 'dashed' | 'pixel-chips' | 'pixel-bars'

const motifClass: Record<Motif, string> = {
  solid: 'border-t border-border-default',
  dashed: 'border-t border-dashed border-border-default',
  'pixel-chips': '',
  'pixel-bars': '',
}

export function PixelDivider({ motif = 'solid' }: { motif?: Motif }) {
  if (motif === 'pixel-chips' || motif === 'pixel-bars') {
    return (
      <div
        className="my-12 flex items-end justify-center gap-1"
        aria-hidden
      >
        {Array.from({ length: 24 }).map((_, i) => {
          const palette =
            motif === 'pixel-chips'
              ? ['bg-accent-bull', 'bg-accent-cyan', 'bg-accent-amber', 'bg-fg-muted']
              : ['bg-accent-bull', 'bg-fg-muted', 'bg-accent-bear', 'bg-fg-muted']
          const color = palette[i % palette.length]
          const heightPx = motif === 'pixel-bars' ? ((i % 3) + 2) * 4 : 8
          return (
            <span
              key={i}
              className={cn('w-2', color)}
              style={{ height: `${heightPx}px` }}
            />
          )
        })}
      </div>
    )
  }
  return <hr className={cn('my-12', motifClass[motif])} />
}
