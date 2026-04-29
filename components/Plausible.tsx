/**
 * Plausible Analytics — cookieless, GDPR-friendly.
 * Renders a single async <script> only when NEXT_PUBLIC_PLAUSIBLE_DOMAIN is set,
 * so dev/preview environments stay quiet by default.
 */
import Script from 'next/script'

export function Plausible() {
  const domain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN
  if (!domain) return null
  return (
    <Script
      defer
      data-domain={domain}
      src="https://plausible.io/js/script.outbound-links.js"
      strategy="afterInteractive"
    />
  )
}
