/**
 * Design system showcase — internal dev page.
 * Renders every primitive across both themes for visual review.
 */
import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import { TickerChip } from '@/components/ui/Chip'
import { Card, CardBody, CardHeader } from '@/components/ui/Card'
import { Separator } from '@/components/ui/Separator'
import { TerminalFrame } from '@/components/pixel/TerminalFrame'
import { BlinkingCursor } from '@/components/pixel/BlinkingCursor'
import { Prompt } from '@/components/pixel/Prompt'

export const metadata = {
  title: 'Design System',
  robots: { index: false, follow: false },
}

export default function DesignPage() {
  return (
    <Container className="py-16 space-y-16">
      <header>
        <p className="font-mono text-xs text-fg-muted">
          /_dev/design — internal preview
        </p>
        <h1 className="mt-2 font-mono text-3xl font-bold">
          Vault-tech Design System
        </h1>
      </header>

      <Section title="Typography">
        <h1 className="font-mono text-5xl font-bold">Heading 1 — 56/mono</h1>
        <h2 className="font-mono text-4xl font-bold">Heading 2 — 40/mono</h2>
        <h3 className="font-mono text-3xl font-bold">Heading 3 — 32/mono</h3>
        <h4 className="font-mono text-xl font-bold">Heading 4 — 20/mono</h4>
        <p className="text-base text-fg-primary leading-relaxed max-w-2xl">
          Body — Inter 16/1.7. The quick brown fox jumps over the lazy dog. We
          use Inter for long-form reading and JetBrains Mono for chrome,
          headings, and metadata. Reading column caps at ~70 characters.
        </p>
        <p className="text-sm text-fg-secondary">
          Secondary — Inter 14, used for dek and meta lines.
        </p>
        <p className="text-xs text-fg-muted font-mono">
          Caption — JetBrains Mono 12, for timestamps and chips.
        </p>
      </Section>

      <Section title="Colour tokens">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            ['bg-base', 'var(--vt-bg-base)'],
            ['bg-surface', 'var(--vt-bg-surface)'],
            ['bg-elevated', 'var(--vt-bg-elevated)'],
            ['accent-bull', 'var(--vt-accent-bull)'],
            ['accent-bear', 'var(--vt-accent-bear)'],
            ['accent-amber', 'var(--vt-accent-amber)'],
            ['accent-cyan', 'var(--vt-accent-cyan)'],
            ['accent-magenta', 'var(--vt-accent-magenta)'],
          ].map(([name, value]) => (
            <div
              key={name}
              className="border border-border-default p-3 font-mono text-xs"
            >
              <div className="h-12 w-full" style={{ background: value }} />
              <p className="mt-2 text-fg-primary">{name}</p>
              <p className="text-fg-muted">{value}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Buttons">
        <div className="flex flex-wrap gap-3">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
          <Button disabled>Disabled</Button>
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </div>
      </Section>

      <Section title="Input">
        <div className="max-w-sm space-y-3">
          <Input placeholder="search posts…" prefix="$" />
          <Input placeholder="email@domain.com" />
        </div>
      </Section>

      <Section title="Badges">
        <div className="flex flex-wrap gap-2">
          <Badge>Default</Badge>
          <Badge tone="bull">Bull</Badge>
          <Badge tone="bear">Bear</Badge>
          <Badge tone="amber">Amber</Badge>
          <Badge tone="cyan">Cyan</Badge>
          <Badge tone="magenta">Magenta</Badge>
        </div>
      </Section>

      <Section title="Ticker chips">
        <div className="flex flex-wrap gap-2">
          <TickerChip symbol="NVDA" change={2.1} />
          <TickerChip symbol="GOOGL" change={-0.4} />
          <TickerChip symbol="MSFT" change={0} direction="flat" />
          <TickerChip symbol="META" />
        </div>
      </Section>

      <Section title="Card">
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <Badge tone="cyan">AI Equities</Badge>
            </CardHeader>
            <CardBody>
              <h3 className="font-mono text-lg font-bold">
                NVIDIA's Q3: The backlog tells the story
              </h3>
              <p className="mt-2 text-sm text-fg-secondary leading-relaxed">
                The headline beat is real, but the story is in committed
                purchase orders for next year.
              </p>
              <p className="mt-3 font-mono text-xs text-fg-muted">
                Apr 29, 2026 · 6 min read
              </p>
            </CardBody>
          </Card>
        </div>
      </Section>

      <Section title="Pixel primitives">
        <div className="space-y-3">
          <div>
            <Prompt>type a command_</Prompt>
            <BlinkingCursor className="!h-4 ml-1" />
          </div>
          <TerminalFrame title="vault-tech / status">
            <ul className="space-y-1">
              <li>
                <span className="text-accent-bull">[OK]</span> primitives
                rendered
              </li>
              <li>
                <span className="text-accent-bull">[OK]</span> theme tokens
                live
              </li>
              <li>
                <span className="text-fg-muted">[ .. ]</span> pixel art assets
                pending (Phase 3)
              </li>
            </ul>
          </TerminalFrame>
        </div>
      </Section>

      <Section title="Separators">
        <Separator />
        <div className="h-4" />
        <Separator variant="dashed" />
      </Section>
    </Container>
  )
}

function Section({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="space-y-4">
      <h2 className="font-mono text-xs uppercase tracking-wider text-fg-muted">
        // {title}
      </h2>
      {children}
    </section>
  )
}
