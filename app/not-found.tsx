import Link from 'next/link'
import { Container } from '@/components/layout/Container'
import { TerminalFrame } from '@/components/pixel/TerminalFrame'
import { BlinkingCursor } from '@/components/pixel/BlinkingCursor'
import { Mascot } from '@/components/pixel/Mascot'

export default function NotFound() {
  return (
    <Container className="flex flex-1 items-center py-16">
      <div className="mx-auto flex max-w-xl flex-col items-center text-center">
        <Mascot name="lost-bull" size={160} className="mb-6" />
        <TerminalFrame title="vault-tech / 404" className="w-full text-left">
          <p className="text-fg-muted">{'> error: page not found'}</p>
          <p className="mt-2 text-fg-primary">
            {'  the requested route does not exist.'}
          </p>
          <p className="mt-2 flex items-center text-fg-muted">
            <span>{'> '}</span>
            <Link
              href="/"
              className="ml-1 text-accent-bull underline underline-offset-2 hover:opacity-80"
            >
              return home
            </Link>
            <BlinkingCursor className="!h-3.5 ml-1" />
          </p>
        </TerminalFrame>
      </div>
    </Container>
  )
}
