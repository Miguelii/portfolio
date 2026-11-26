import { describe, expect, it } from 'vitest'
import { HOME_PAGE_URL } from '@/lib/constants'

describe('constants', () => {
    it('should define HOME_PAGE_URL as the root path', () => {
        expect(HOME_PAGE_URL).toBe('/')
    })
})
