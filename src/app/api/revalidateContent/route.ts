import { ServerEnv } from '@/env/server'
import { HOME_PAGE_URL } from '@/lib/constants'
import { DataDefaultTaggedError } from '@/lib/data-tagged-errors'
import { Logger } from '@/lib/logger'
import { SANITY_CACHE_TAG } from '@/sanity/lib/config'
import { Effect } from 'effect'
import { revalidatePath, revalidateTag } from 'next/cache'
import { type NextRequest, NextResponse } from 'next/server'
import { verifyApiKey } from './verify-api-key'

export const dynamic = 'force-dynamic'

class RevalidationError extends DataDefaultTaggedError('RevalidationError') {}

const revalidateContent = Effect.try({
    try: () => {
        revalidateTag(SANITY_CACHE_TAG, 'max')
        revalidatePath(HOME_PAGE_URL, 'layout')
    },
    catch: (cause) => new RevalidationError({ cause }),
})

export function POST(request: NextRequest): Promise<NextResponse> {
    return Effect.gen(function* () {
        const apiKey = request.headers.get('x-api-key')

        const isAuthorized = yield* verifyApiKey(apiKey, ServerEnv.NEXT_UPDATE_CONTENT_SECRET_KEY)

        if (!isAuthorized) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        yield* revalidateContent

        return NextResponse.json({ status: 200 })
    }).pipe(
        Effect.catch((error) =>
            Effect.sync(() => {
                Logger({
                    level: 'error',
                    error,
                    context: `revalidateContent [${error._tag}]`,
                })

                return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
            })
        ),
        Effect.runPromise
    )
}
