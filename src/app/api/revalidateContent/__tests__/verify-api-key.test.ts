import { describe, it, expect, vi } from 'vitest'
import { Effect } from 'effect'
import { verifyApiKey } from '../verify-api-key'

vi.mock('server-only', () => ({}))

describe('verifyApiKey', () => {
    it('should return true for matching keys', () => {
        const result = Effect.runSync(verifyApiKey('my-secret-key', 'my-secret-key'))

        expect(result).toBe(true)
    })

    it.each([
        ['different keys of the same length', 'aaaa-bbbb-cccc', 'xxxx-yyyy-zzzz'],
        ['keys of different lengths', 'short', 'much-longer-key'],
        ['empty API key', '', 'secret'],
        ['null API key', null, 'secret'],
        ['different byte lengths', 'é', 'a'],
    ])('should return false for %s', (_, apiKey, expected) => {
        const result = Effect.runSync(verifyApiKey(apiKey, expected))

        expect(result).toBe(false)
    })

    it.each([
        ['null expected key', 'secret', null],
        ['empty expected key', 'secret', ''],
        ['both keys null', null, null],
    ])('should fail for %s', (_, apiKey, expected) => {
        const error = verifyApiKey(apiKey, expected).pipe(Effect.flip, Effect.runSync)

        expect(error._tag).toBe('ApiKeyConfigurationError')
    })
})
