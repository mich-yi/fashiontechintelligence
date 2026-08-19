import { createClient } from 'next-sanity'

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || ''
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2025-01-01'

/** True once the Sanity project is configured. Pages render gracefully-empty otherwise. */
export const sanityConfigured = Boolean(projectId)

/**
 * Read-only client for published content. Intentionally has NO token:
 * the public dataset is readable without credentials, and the write token
 * is only ever used by the Node seed script (never bundled).
 */
export const client = sanityConfigured
  ? createClient({ projectId, dataset, apiVersion, useCdn: true, perspective: 'published' })
  : null

export async function fetchSanity<T>(query: string, params: Record<string, unknown> = {}, fallback: T): Promise<T> {
  if (!client) return fallback
  try {
    return await client.fetch<T>(query, params, { next: { revalidate: 60 } })
  } catch (err) {
    console.error('[sanity] query failed:', err)
    return fallback
  }
}
