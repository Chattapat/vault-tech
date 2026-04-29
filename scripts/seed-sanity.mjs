#!/usr/bin/env node
/**
 * Seed the Sanity dataset with the 5 locked categories + the site
 * settings singleton. Idempotent — uses `createOrReplace` so re-runs
 * are safe.
 *
 * Prerequisites:
 *   1. Run `npx sanity login` once (or set SANITY_AUTH_TOKEN).
 *   2. Have these env vars set in .env.local:
 *        NEXT_PUBLIC_SANITY_PROJECT_ID
 *        NEXT_PUBLIC_SANITY_DATASET
 *        SANITY_API_WRITE_TOKEN   (Editor-scope token from Sanity → API → Tokens)
 *
 * Run: node --env-file=.env.local scripts/seed-sanity.mjs
 */
import { createClient } from '@sanity/client'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production'
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? '2026-01-01'
const token = process.env.SANITY_API_WRITE_TOKEN

if (!projectId || projectId === 'placeholder') {
  console.error(
    '✗ NEXT_PUBLIC_SANITY_PROJECT_ID is not set (or still "placeholder"). Create a project at https://sanity.io/manage and update .env.local.',
  )
  process.exit(1)
}

if (!token) {
  console.error(
    '✗ SANITY_API_WRITE_TOKEN is not set. Create one at Sanity manage → API → Tokens (Editor scope) and add it to .env.local.',
  )
  process.exit(1)
}

const client = createClient({
  projectId,
  dataset,
  apiVersion,
  token,
  useCdn: false,
})

const CATEGORIES = [
  {
    _id: 'category.ai-equities',
    _type: 'category',
    name: 'AI Equities',
    slug: { _type: 'slug', current: 'ai-equities' },
    description:
      'Coverage of individual AI-exposed public companies — semis, hyperscalers, and AI-native businesses.',
    accentToken: 'bull',
    order: 1,
  },
  {
    _id: 'category.earnings',
    _type: 'category',
    name: 'Earnings & Reports',
    slug: { _type: 'slug', current: 'earnings' },
    description:
      'Quarterly results, guidance, and analyst takes — focused on AI-relevant tickers.',
    accentToken: 'amber',
    order: 2,
  },
  {
    _id: 'category.sectors',
    _type: 'category',
    name: 'Sector Deep Dives',
    slug: { _type: 'slug', current: 'sectors' },
    description:
      'Semis, cloud / hyperscaler infra, model labs, robotics, edge AI, AI-native SaaS.',
    accentToken: 'cyan',
    order: 3,
  },
  {
    _id: 'category.macro',
    _type: 'category',
    name: 'Macro & Policy',
    slug: { _type: 'slug', current: 'macro' },
    description:
      'Chip export controls, capex cycles, regulation, geopolitics impacting AI capital flows.',
    accentToken: 'magenta',
    order: 4,
  },
  {
    _id: 'category.themes-etfs',
    _type: 'category',
    name: 'Themes & ETFs',
    slug: { _type: 'slug', current: 'themes-etfs' },
    description:
      'Thematic baskets, ETFs (BOTZ, AIQ, ROBO), index plays, factor exposure.',
    accentToken: 'bear',
    order: 5,
  },
]

const SITE_SETTINGS = {
  _id: 'siteSettings',
  _type: 'siteSettings',
  title: 'Vault-tech',
  tagline: 'AI equities, terminal-style.',
  description:
    'A finance media outlet for the AI era — covering AI-related equities, earnings, and sector analysis.',
  disclaimer:
    'Vault-tech is a media outlet. Content is for informational purposes only and does not constitute financial advice. Do your own research.',
}

async function main() {
  console.log(`Seeding dataset "${dataset}" (project ${projectId})…\n`)

  for (const c of CATEGORIES) {
    await client.createOrReplace(c)
    console.log(`  ✓ category — ${c.name}`)
  }

  await client.createOrReplace(SITE_SETTINGS)
  console.log(`  ✓ siteSettings — ${SITE_SETTINGS.title}`)

  console.log('\nDone. Visit /studio to verify.')
}

main().catch((err) => {
  console.error('\n✗ Seed failed:', err.message ?? err)
  process.exit(1)
})
