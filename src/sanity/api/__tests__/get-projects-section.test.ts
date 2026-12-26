import { describe, it, expect, vi, beforeEach } from 'vitest'
import { SanityRuntime } from '@/sanity/lib/sanity-service'

const mockSanityClientFetch = vi.fn()

vi.mock('next-sanity', () => ({
    createClient: () => ({
        fetch: (...args: unknown[]) => mockSanityClientFetch(...args),
    }),
}))

vi.mock('@/sanity/queries/projects-section.groq', () => ({
    PROJECTS_SECTION_GROQ: 'mock-projects-query',
}))

vi.mock('@/lib/logger', () => ({
    Logger: vi.fn(),
}))

describe('getProjectsSection', () => {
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
                    color: '#1346e7',
                    iconUrl: 'https://cdn.sanity.io/images/p/d/icon.svg',
                    videoUrl: null,
                },
            ],
        }
        mockSanityClientFetch.mockResolvedValue(mockData)

        const { getProjectsSection } = await import('@/sanity/api/get-projects-section')
        const result = await SanityRuntime.runPromise(getProjectsSection)

        expect(result).toEqual(mockData)
        expect(mockSanityClientFetch).toHaveBeenCalledWith(
            'mock-projects-query',
            {},
            expect.anything()
        )
    })

    it('should return null when fetch returns null', async () => {
        mockSanityClientFetch.mockResolvedValue(null)

        const { getProjectsSection } = await import('@/sanity/api/get-projects-section')
        const result = await SanityRuntime.runPromise(getProjectsSection)

        expect(result).toBeNull()
    })

    it('should return null and log error when fetch fails', async () => {
        mockSanityClientFetch.mockRejectedValue(new Error('Network error'))

        const { getProjectsSection } = await import('@/sanity/api/get-projects-section')
        const { Logger } = await import('@/lib/logger')
        const result = await SanityRuntime.runPromise(getProjectsSection)

        expect(result).toBeNull()
        expect(Logger).toHaveBeenCalledWith(
            expect.objectContaining({
                level: 'error',
                context: expect.stringContaining('getProjectsSection'),
            })
        )
    })
})
