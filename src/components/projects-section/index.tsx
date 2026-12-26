'use client'

import { cn } from 'cn'
import Image from 'next/image'
import Link from 'next/link'
import { useState, useSyncExternalStore } from 'react'
import { ProjectVideo } from '@/components/projects-section/project-video'
import {
    readProjectsViewCookie,
    writeProjectsViewCookie,
    type ProjectsView,
} from '@/lib/projects-view'
import type { ProjectsSectionDTO } from '@/sanity/api/get-projects-section'

type ProjectDTO = NonNullable<NonNullable<ProjectsSectionDTO>['projects']>[number]

type Project = ProjectDTO & { name: string; url: string }

type Props = Readonly<{
    projects: ProjectDTO[]
    /** The view this page was rendered with on the server */
    initialView: ProjectsView
}>

// The cookie is only read when rendering, there is nothing to listen to
const subscribeToNothing = () => () => {}

export function ProjectsSection({ projects, initialView }: Props) {
    // Navigating back can reuse a page fetched before the choice changed, so the cookie wins
    const savedView = useSyncExternalStore(
        subscribeToNothing,
        readProjectsViewCookie,
        () => initialView
    )
    // Kept in state too, so the toggle still works with cookies blocked
    const [chosenView, setChosenView] = useState<ProjectsView | null>(null)
    const view = chosenView ?? savedView

    const changeView = (newView: ProjectsView) => {
        setChosenView(newView)
        writeProjectsViewCookie(newView)
    }

    const validProjects = projects.flatMap((project) => {
        const { name, url } = project
        return name && url ? [{ ...project, name, url }] : []
    })

    if (validProjects.length === 0) return null

    return (
        <section className="flex flex-col gap-5">
            <div className="flex items-center justify-between">
                <h2 className="text-primary font-medium">Cool projects</h2>
                <ViewToggle view={view} onChange={changeView} />
            </div>
            <ul
                // Remounts on change so the new view fades in
                key={view}
                className={cn(
                    'transition-opacity duration-300 starting:opacity-0 motion-reduce:transition-none',
                    view === 'grid'
                        ? 'grid grid-cols-1 gap-4 sm:grid-cols-2'
                        : 'flex flex-col gap-5'
                )}
            >
                {validProjects.map((project) => (
                    <li key={project.id} className="min-w-0">
                        <Link
                            className="group block rounded-2xl"
                            prefetch={false}
                            target="_blank"
                            rel="noreferrer"
                            href={project.url}
                        >
                            {view === 'grid' ? (
                                <ProjectCard project={project} />
                            ) : (
                                <ProjectRow project={project} />
                            )}
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    )
}

function ProjectCard({ project }: Readonly<{ project: Project }>) {
    const { name, description, color, videoUrl } = project

    return (
        <>
            <div
                className="relative aspect-[1200/630] overflow-hidden rounded-2xl"
                style={{
                    backgroundColor: `color-mix(in oklab, ${color ?? 'var(--neutral)'} 20%, var(--background))`,
                }}
            >
                <div
                    className={cn(
                        'absolute inset-x-0 flex justify-center',
                        videoUrl
                            ? 'top-[11%] transition duration-500 ease-in-out group-hover:-translate-y-full group-hover:opacity-0 group-focus-visible:-translate-y-full group-focus-visible:opacity-0 motion-reduce:transition-none'
                            : 'inset-y-0 items-center'
                    )}
                >
                    <ProjectIcon project={project} size="large" />
                </div>
                {videoUrl ? (
                    // Peeks from the bottom; on hover it slides up to show the whole video
                    <div className="absolute inset-x-[6%] top-[60%] aspect-[1200/630] overflow-hidden rounded-xl transition-transform duration-500 ease-in-out group-hover:-translate-y-[61%] group-focus-visible:-translate-y-[61%] motion-reduce:transition-none">
                        <ProjectVideo src={videoUrl} />
                    </div>
                ) : null}
            </div>
            <div className="px-1 pt-2">
                <p className="truncate text-primary">{name}</p>
                <p className="text-neutral">{description}</p>
            </div>
        </>
    )
}

function ProjectRow({ project }: Readonly<{ project: Project }>) {
    return (
        <div className="flex items-start gap-3">
            <ProjectIcon project={project} size="small" />
            <div className="min-w-0">
                <p className="text-primary underline-offset-2 group-hover:underline">
                    {project.name}
                </p>
                <p className="text-pretty text-neutral">{project.description}</p>
            </div>
        </div>
    )
}

function ProjectIcon({
    project: { name, iconUrl },
    size,
}: Readonly<{ project: Project; size: 'small' | 'large' }>) {
    const isLarge = size === 'large'

    return (
        <span
            className={cn(
                'grid shrink-0 place-items-center overflow-hidden bg-white font-medium text-primary',
                isLarge
                    ? 'size-16 rounded-2xl text-2xl'
                    : 'size-10 rounded-xl border border-divider'
            )}
            aria-hidden
        >
            {iconUrl ? (
                <Image
                    className="size-full object-cover"
                    src={iconUrl}
                    alt=""
                    width={64}
                    height={64}
                />
            ) : (
                name.charAt(0).toUpperCase()
            )}
        </span>
    )
}

function ViewToggle({
    view,
    onChange,
}: Readonly<{ view: ProjectsView; onChange: (view: ProjectsView) => void }>) {
    return (
        <div className="flex items-center gap-1" role="group" aria-label="Projects view">
            <ViewButton label="List view" active={view === 'list'} onClick={() => onChange('list')}>
                <rect y="2" width="16" height="1.5" rx="0.75" />
                <rect y="7.25" width="16" height="1.5" rx="0.75" />
                <rect y="12.5" width="16" height="1.5" rx="0.75" />
            </ViewButton>
            <ViewButton label="Grid view" active={view === 'grid'} onClick={() => onChange('grid')}>
                <rect width="7" height="7" rx="1.5" />
                <rect x="9" width="7" height="7" rx="1.5" />
                <rect y="9" width="7" height="7" rx="1.5" />
                <rect x="9" y="9" width="7" height="7" rx="1.5" />
            </ViewButton>
        </div>
    )
}

function ViewButton({
    label,
    active,
    onClick,
    children,
}: React.PropsWithChildren<Readonly<{ label: string; active: boolean; onClick: () => void }>>) {
    return (
        <button
            type="button"
            className={cn(
                'cursor-pointer rounded-md p-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                active ? 'text-primary' : 'text-neutral/60 hover:text-primary'
            )}
            aria-label={label}
            aria-pressed={active}
            onClick={onClick}
        >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
                {children}
            </svg>
        </button>
    )
}
