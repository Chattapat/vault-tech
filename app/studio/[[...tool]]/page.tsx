/**
 * Sanity Studio mounted at /studio.
 * The Studio is rendered fully client-side; mark this route dynamic so
 * Next.js does not attempt to statically collect Sanity's CJS modules.
 */
import { Studio } from './Studio'

export const dynamic = 'force-dynamic'

export { metadata, viewport } from 'next-sanity/studio'

export default function StudioPage() {
  return <Studio />
}
