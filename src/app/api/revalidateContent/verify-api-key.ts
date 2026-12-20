import 'server-only'

import { timingSafeEqual } from 'node:crypto'
import { Effect } from 'effect'
import { DataDefaultTaggedError } from '@/lib/data-tagged-errors'

class ApiKeyConfigurationError extends DataDefaultTaggedError('ApiKeyConfigurationError') {}

/**
 * Verifies an API key using a timing-safe comparison.
 */
export function verifyApiKey(
    apiKey: string | null,
    expected: string | null
): Effect.Effect<boolean, ApiKeyConfigurationError> {
    return Effect.gen(function* () {
        if (!expected) {
            return yield* Effect.fail(
                new ApiKeyConfigurationError({
                    cause: 'Missing API key configuration',
                })
            )
        }

        if (!apiKey) return false

        const providedKey = Buffer.from(apiKey)
        const expectedKey = Buffer.from(expected)

        if (providedKey.length !== expectedKey.length) return false

        return timingSafeEqual(providedKey, expectedKey)
    })
}
