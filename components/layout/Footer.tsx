import Link from 'next/link'
import { Container } from './Container'
import { SubscribeForm } from '@/components/newsletter/SubscribeForm'

const CATEGORIES = [
  { label: 'AI Equities', href: '/ai-equities' },
  { label: 'Earnings', href: '/earnings' },
  { label: 'Sectors', href: '/sectors' },
  { label: 'Macro', href: '/macro' },
  { label: 'Themes & ETFs', href: '/themes-etfs' },
]

const ABOUT_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'Privacy', href: '/privacy' },
  { label: 'Disclaimer', href: '/disclaimer' },
  { label: 'RSS', href: '/rss.xml' },
]

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border-default bg-bg-base">
      <Container className="grid gap-10 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-mono text-sm font-bold text-accent-bull">
            vault-tech_
          </p>
          <p className="mt-2 max-w-xs text-xs text-fg-secondary leading-relaxed">
            AI equities, earnings, and sector analysis — for people who think
            in tokens, GPUs, and EPS.
          </p>
          <div className="mt-5">
            <p className="font-mono text-xs uppercase tracking-wider text-fg-muted">
              // newsletter
            </p>
            <p className="mt-2 text-xs text-fg-secondary">
              Weekly read. Free. No spam.
            </p>
            <div className="mt-3">
              <SubscribeForm source="footer" />
            </div>
          </div>
        </div>

        <FooterColumn title="Categories" items={CATEGORIES} />
        <FooterColumn title="About" items={ABOUT_LINKS} />
      </Container>

      <div className="border-t border-border-default">
        <Container className="flex flex-col items-start justify-between gap-3 py-5 text-xs text-fg-muted md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Vault-tech. All rights reserved.</p>
          <p className="max-w-2xl leading-relaxed">
            Vault-tech is a media outlet. Content is for informational purposes
            only and does not constitute financial advice. Do your own research.
          </p>
        </Container>
      </div>
    </footer>
  )
}

function FooterColumn({
  title,
  items,
}: {
  title: string
  items: { label: string; href: string }[]
}) {
  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-wider text-fg-muted">
        {title}
      </p>
      <ul className="mt-3 space-y-2 font-mono text-xs">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="text-fg-secondary hover:text-fg-primary transition-colors"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
