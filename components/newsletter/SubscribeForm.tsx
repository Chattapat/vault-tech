'use client'

import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { cn } from '@/lib/utils/cn'

type Status = 'idle' | 'loading' | 'success' | 'error'

export function SubscribeForm({
  source = 'inline',
  className,
}: {
  source?: string
  className?: string
}) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setStatus('loading')
    setError(null)
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source }),
      })
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as
          | { error?: string }
          | null
        throw new Error(data?.error ?? 'subscription failed')
      }
      setStatus('success')
      setEmail('')
    } catch (err) {
      setStatus('error')
      setError(err instanceof Error ? err.message : 'something went wrong')
    }
  }

  return (
    <form onSubmit={onSubmit} className={cn('w-full max-w-md', className)}>
      <div className="flex flex-col gap-2 sm:flex-row">
        <Input
          name="email"
          type="email"
          placeholder="you@domain.com"
          prefix="$"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={status === 'loading' || status === 'success'}
          className="flex-1"
          aria-label="Email address"
        />
        <Button
          type="submit"
          disabled={status === 'loading' || status === 'success'}
          className="shrink-0"
        >
          {status === 'loading'
            ? 'sending…'
            : status === 'success'
              ? 'subscribed_'
              : 'subscribe_'}
        </Button>
      </div>
      <p
        role="status"
        aria-live="polite"
        className={cn(
          'mt-2 font-mono text-xs',
          status === 'success' && 'text-accent-bull',
          status === 'error' && 'text-accent-bear',
          status === 'idle' && 'text-fg-muted',
          status === 'loading' && 'text-fg-muted',
        )}
      >
        {status === 'success'
          ? '> check your inbox to confirm.'
          : status === 'error'
            ? `> ${error ?? 'failed.'}`
            : status === 'idle'
              ? '// no spam. unsubscribe anytime.'
              : ''}
      </p>
    </form>
  )
}
