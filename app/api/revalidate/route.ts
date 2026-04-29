/**
 * Sanity webhook → revalidate paths/tags on publish/unpublish/update.
 *
 * Configure the webhook in Sanity (Manage → API → Webhooks) to POST here
 * with a shared secret. Body filter (GROQ):
 *   _type in ["post","category","author","tag","page","siteSettings"]
 * Projection:
 *   { _type, "slug": slug.current }
 */
import { revalidatePath } from 'next/cache'
import { NextResponse, type NextRequest } from 'next/server'

export const dynamic = 'force-dynamic'

type Payload = {
  _type?: string
  slug?: string | null
}

export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET

  // Sanity sends `Sanity-Webhook-Signature` for verified payloads.
  // For MVP we use a simple shared-secret query param. Upgrade to
  // `@sanity/webhook` HMAC verification before going live.
  const provided = req.nextUrl.searchParams.get('secret')
  if (!secret || provided !== secret) {
    return NextResponse.json({ ok: false, error: 'invalid secret' }, { status: 401 })
  }

  let body: Payload
  try {
    body = (await req.json()) as Payload
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid body' }, { status: 400 })
  }

  const revalidated: string[] = []

  // Always bust the home + sitemap.
  revalidatePath('/')
  revalidated.push('/')
  revalidatePath('/sitemap.xml')
  revalidated.push('/sitemap.xml')
  revalidatePath('/rss.xml')
  revalidated.push('/rss.xml')

  switch (body._type) {
    case 'post':
      if (body.slug) {
        revalidatePath(`/article/${body.slug}`)
        revalidated.push(`/article/${body.slug}`)
      }
      break
    case 'category':
      if (body.slug) {
        revalidatePath(`/${body.slug}`)
        revalidated.push(`/${body.slug}`)
      }
      break
    case 'author':
      if (body.slug) {
        revalidatePath(`/author/${body.slug}`)
        revalidated.push(`/author/${body.slug}`)
      }
      break
    case 'tag':
      if (body.slug) {
        revalidatePath(`/tag/${body.slug}`)
        revalidated.push(`/tag/${body.slug}`)
      }
      break
    case 'siteSettings':
    case 'page':
      // Site-wide bust handled by the home revalidation above.
      break
  }

  return NextResponse.json({ ok: true, type: body._type, revalidated })
}
