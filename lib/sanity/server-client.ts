/**
 * Server-only Sanity client.
 * Uses CDN for production reads (faster, cheaper). Add a token if you need
 * to read drafts in preview mode.
 */
import { createClient } from 'next-sanity'
import { apiVersion, dataset, projectId, readToken } from '@/sanity/env'

export const sanityServerClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
  perspective: 'published',
  token: readToken || undefined,
})

export async function sanityFetch<T>(
  query: string,
  params: Record<string, unknown> = {},
): Promise<T> {
  return sanityServerClient.fetch<T>(query, params)
}
