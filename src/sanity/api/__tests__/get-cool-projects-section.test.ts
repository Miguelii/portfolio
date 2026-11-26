import { describe, it, expect, vi, beforeEach } from 'vitest'
import { runSanityService } from '@/sanity/lib/sanity-service'

const mockSanityClientFetch = vi.fn()

vi.mock('@/sanity/lib/client', () => ({
    sanityClientFetch: (...args: unknown[]) => mockSanityClientFetch(...args),
}))

vi.mock('@/sanity/queries/cool-projects-section.groq', () => ({
    COOL_PROJECTS_SECTION_GROQ: 'mock-cool-projects-query',
}))

vi.mock('@/lib/logger', () => ({
    Logger: vi.fn(),
}))

describe('getCoolProjectsSection', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('should return data when fetch succeeds', async () => {
        const mockData = {
            projects: [
                {
                    id: '1',
                    name: 'Tiny CLI',
                    description: 'A small tool',
                    url: 'https://github.com/Miguelii/tiny-cli',
                },
            ],
        }
        mockSanityClientFetch.mockResolvedValue(mockData)

        const { getCoolProjectsSection } = await import('@/sanity/api/get-cool-projects-section')
        const result = await runSanityService(getCoolProjectsSection)

        expect(result).toEqual(mockData)
        expect(mockSanityClientFetch).toHaveBeenCalledWith('mock-cool-projects-query', {})
    })

    it('should return null when fetch returns null', async () => {
        mockSanityClientFetch.mockResolvedValue(null)

        const { getCoolProjectsSection } = await import('@/sanity/api/get-cool-projects-section')
        const result = await runSanityService(getCoolProjectsSection)

        expect(result).toBeNull()
    })

    it('should return null and log error when fetch fails', async () => {
        mockSanityClientFetch.mockRejectedValue(new Error('Network error'))

        const { getCoolProjectsSection } = await import('@/sanity/api/get-cool-projects-section')
        const { Logger } = await import('@/lib/logger')
        const result = await runSanityService(getCoolProjectsSection)

        expect(result).toBeNull()
        expect(Logger).toHaveBeenCalledWith(
            expect.objectContaining({
                level: 'error',
                context: expect.stringContaining('getCoolProjectsSection'),
            })
        )
    })
})
