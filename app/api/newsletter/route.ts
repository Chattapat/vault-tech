/**
 * Newsletter subscribe endpoint.
 *
 * MVP: validates the email and acknowledges. The actual provider integration
 * (Beehiiv recommended — see [[09 - Open Questions]] in the project docs)
 * plugs in below where marked. Until a provider is chosen, this returns 200
 * to avoid breaking the form UX during dev.
 */
import { NextResponse, type NextRequest } from 'next/server'
import { z } from 'zod'

export const dynamic = 'force-dynamic'

const subscribeSchema = z.object({
  email: z.string().email().max(254),
  source: z.string().max(40).optional(),
})

export async function POST(req: NextRequest) {
  let payload: unknown
  try {
    payload = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid body' }, { status: 400 })
  }

  const parsed = subscribeSchema.safeParse(payload)
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: 'invalid email' },
      { status: 422 },
    )
  }

  // ---- Provider integration goes here ----
  // const apiKey = process.env.NEWSLETTER_PROVIDER_API_KEY
  // const listId = process.env.NEWSLETTER_LIST_ID
  // await fetch(`https://api.<provider>.com/v1/subscribers`, { ... })
  // ----------------------------------------

  return NextResponse.json({ ok: true })
}
