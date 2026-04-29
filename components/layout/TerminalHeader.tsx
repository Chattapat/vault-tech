import Link from 'next/link'
import Image from 'next/image'
import { Container } from './Container'
import { ThemeToggle } from '@/components/ThemeToggle'
import { BlinkingCursor } from '@/components/pixel/BlinkingCursor'

const NAV_ITEMS = [
  { label: 'AI Equities', href: '/ai-equities' },
  { label: 'Earnings', href: '/earnings' },
  { label: 'Sectors', href: '/sectors' },
  { label: 'Macro', href: '/macro' },
  { label: 'Themes & ETFs', href: '/themes-etfs' },
]

export function TerminalHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-border-default bg-bg-base/90 backdrop-blur">
      <Container className="flex h-14 items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 font-mono text-sm font-bold tracking-tight"
          aria-label="Vault-tech home"
        >
          <Image
            src="/pixel/logo-mark.svg"
            alt=""
            width={20}
            height={20}
            className="pixel"
          />
          <span className="text-accent-bull">vault-tech</span>
          <BlinkingCursor className="!h-3.5" />
        </Link>

        <nav
          aria-label="Categories"
          className="hidden items-center gap-5 font-mono text-xs text-fg-secondary md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-fg-primary transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/search"
            aria-label="Search"
            className="hidden h-8 w-8 items-center justify-center border border-border-default text-fg-secondary hover:bg-bg-elevated hover:text-fg-primary md:inline-flex"
          >
            <span className="font-mono text-xs">$</span>
          </Link>
          <ThemeToggle />
        </div>
      </Container>
    </header>
  )
}
