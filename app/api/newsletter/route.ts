/**
 * Newsletter subscribe endpoint.
 *
 * Active when both BEEHIIV_API_KEY and BEEHIIV_PUBLICATION_ID env vars are set.
 * Otherwise validates and accepts the email but does nothing — useful for
 * dev / demo. Replace Beehiiv with another provider by swapping the body of
 * `subscribeToProvider()` below.
 *
 * Beehiiv Subscribers API reference:
 *   https://developers.beehiiv.com/api-reference/subscriptions/create
 */
import { NextResponse, type NextRequest } from 'next/server'
import { z } from 'zod'

export const dynamic = 'force-dynamic'

const subscribeSchema = z.object({
  email: z.string().email().max(254),
  source: z.string().max(40).optional(),
})

type Subscribe = z.infer<typeof subscribeSchema>

async function subscribeToProvider({
  email,
  source,
}: Subscribe): Promise<{ ok: true } | { ok: false; error: string }> {
  const apiKey = process.env.BEEHIIV_API_KEY
  const pubId = process.env.BEEHIIV_PUBLICATION_ID

  // Provider not configured — treat as "demo mode" success.
  if (!apiKey || !pubId) {
    console.warn(
      '[newsletter] BEEHIIV_API_KEY / BEEHIIV_PUBLICATION_ID not set — accepting subscription without persisting.',
    )
    return { ok: true }
  }

  try {
    const res = await fetch(
      `https://api.beehiiv.com/v2/publications/${pubId}/subscriptions`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          email,
          reactivate_existing: true,
          send_welcome_email: true,
          utm_source: source ?? 'vault-tech',
          utm_medium: 'web',
          utm_campaign: 'newsletter-signup',
        }),
      },
    )

    if (!res.ok) {
      const detail = await res.text()
      console.error('[newsletter] beehiiv error', res.status, detail)
      return { ok: false, error: 'provider rejected the request' }
    }

    return { ok: true }
  } catch (err) {
    console.error('[newsletter] beehiiv fetch failed', err)
    return { ok: false, error: 'provider unreachable' }
  }
}

export async function POST(req: NextRequest) {
  let payload: unknown
  try {
    payload = await req.json()
  } catch {
    return NextResponse.json(
      { ok: false, error: 'invalid body' },
      { status: 400 },
    )
  }

  const parsed = subscribeSchema.safeParse(payload)
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: 'invalid email' },
      { status: 422 },
    )
  }

  const result = await subscribeToProvider(parsed.data)
  if (!result.ok) {
    return NextResponse.json(result, { status: 502 })
  }

  return NextResponse.json({ ok: true })
}
