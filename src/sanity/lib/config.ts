export const SANITY_API_VERSION = '2026-03-11' as const

export const SANITY_REVALIDATE_SECONDS = 60 * 60 * 24 * 30 // 30 days

/** Cache tag on every Sanity query; `api/revalidateContent` invalidates it on publish */
export const SANITY_CACHE_TAG = 'sanity-query-revalidate-key' as const
