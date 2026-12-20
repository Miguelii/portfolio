import 'server-only'

import { Context, Effect, Layer, ManagedRuntime } from 'effect'
import { createClient, type QueryParams } from 'next-sanity'
import { ClientEnv } from '@/env/client'
import { DataDefaultTaggedError } from '@/lib/data-tagged-errors'
import {
    SANITY_API_VERSION,
    SANITY_CACHE_TAG,
    SANITY_REVALIDATE_SECONDS,
} from '@/sanity/lib/config'
import type { NextFetchOptions } from '@/types/NextFetchOptions'

class SanityFetchError extends DataDefaultTaggedError('SanityFetchError') {}

const isDev = process.env.NODE_ENV === 'development'

const fetchOptions: NextFetchOptions = {
    next: isDev
        ? { revalidate: 0 }
        : { revalidate: SANITY_REVALIDATE_SECONDS, tags: [SANITY_CACHE_TAG] },
}

const client = createClient({
    projectId: ClientEnv.NEXT_PUBLIC_SANITY_PROJECT_ID!,
    dataset: ClientEnv.NEXT_PUBLIC_SANITY_DATASET!,
    apiVersion: SANITY_API_VERSION,
    useCdn: false,
})

export class SanityService extends Context.Service<
    SanityService,
    {
        /** Runs a GROQ query with the shared revalidate time and cache tag */
        readonly fetch: <T>(
            query: string,
            params?: QueryParams
        ) => Effect.Effect<T, SanityFetchError>
    }
>()('SanityService') {}

const SanityServiceLive = Layer.succeed(SanityService, {
    fetch: <T>(query: string, params: QueryParams = {}): Effect.Effect<T, SanityFetchError> =>
        Effect.tryPromise({
            try: () => client.fetch<T>(query, params, fetchOptions),
            catch: (error) => new SanityFetchError({ cause: error }),
        }),
})

/** Runs Effects that need `SanityService`; the layer is built once and reused */
export const SanityRuntime = ManagedRuntime.make(SanityServiceLive)
