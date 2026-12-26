import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ProjectsSection } from '@/components/projects-section'

const project = {
    id: '1',
    name: 'RoxCoach',
    description: 'Training app',
    url: 'https://example.com/roxcoach',
    color: '#1346e7',
    iconUrl: 'https://cdn.sanity.io/images/p/d/icon.svg',
    videoUrl: 'https://cdn.sanity.io/files/p/d/video.mp4',
}

const play = vi.fn(() => Promise.resolve())
const pause = vi.fn()
let reducedMotion = false
let setVisible: (isIntersecting: boolean) => void = () => {}

beforeEach(() => {
    vi.clearAllMocks()
    reducedMotion = false
    vi.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(play)
    vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(pause)
    vi.stubGlobal('matchMedia', () => ({ matches: reducedMotion }))
    vi.stubGlobal(
        'IntersectionObserver',
        class {
            constructor(callback: (entries: Array<{ isIntersecting: boolean }>) => void) {
                setVisible = (isIntersecting) => callback([{ isIntersecting }])
            }
            observe = vi.fn()
            disconnect = vi.fn()
        }
    )
})

afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
})

describe('ProjectsSection', () => {
    it('should start in grid view with the video', () => {
        const { container } = render(<ProjectsSection projects={[project]} />)

        expect(screen.getByRole('button', { name: 'Grid view' })).toHaveAttribute(
            'aria-pressed',
            'true'
        )
        expect(container.querySelector('video')).toBeInTheDocument()
        expect(screen.getByRole('link')).toHaveAttribute('href', project.url)
    })

    it('should switch to list view, without video, and back', () => {
        const { container } = render(<ProjectsSection projects={[project]} />)

        fireEvent.click(screen.getByRole('button', { name: 'List view' }))
        expect(screen.getByRole('button', { name: 'List view' })).toHaveAttribute(
            'aria-pressed',
            'true'
        )
        expect(container.querySelector('video')).not.toBeInTheDocument()
        expect(container.querySelector('img')).toBeInTheDocument()
        expect(screen.getByText('Training app')).toBeInTheDocument()

        fireEvent.click(screen.getByRole('button', { name: 'Grid view' }))
        expect(container.querySelector('video')).toBeInTheDocument()
    })

    it('should show the initial and no video when the media is missing', () => {
        const { container } = render(
            <ProjectsSection
                projects={[{ ...project, iconUrl: null, videoUrl: null, color: null }]}
            />
        )

        expect(screen.getByText('R')).toBeInTheDocument()
        expect(container.querySelector('img, video')).not.toBeInTheDocument()
    })

    it('should skip projects without a url and render nothing when none is left', () => {
        const { container } = render(
            <ProjectsSection projects={[{ ...project, url: undefined }]} />
        )

        expect(container).toBeEmptyDOMElement()
    })

    it('should play the video only while it is visible', () => {
        render(<ProjectsSection projects={[project]} />)
        expect(play).not.toHaveBeenCalled()

        act(() => setVisible(true))
        expect(play).toHaveBeenCalledOnce()

        act(() => setVisible(false))
        expect(pause).toHaveBeenCalledOnce()
    })

    it('should not play the video with reduced motion', () => {
        reducedMotion = true
        render(<ProjectsSection projects={[project]} />)

        act(() => setVisible(true))
        expect(play).not.toHaveBeenCalled()
    })
})
