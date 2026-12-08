import { PortableText } from '@portabletext/react'
import { type AboutSectionDTO, getAboutSection } from '@/sanity/api/get-about-section'
import { type ProjectsSectionDTO, getProjectsSection } from '@/sanity/api/get-projects-section'
import { SanityRuntime } from '@/sanity/lib/sanity-service'
import Link from 'next/link'
import { AuthorHeader } from '@/components/author-header'
import { PageTransition } from '@/components/page-transition'
import { GITHUB_URL, LINKEDIN_URL } from '@/lib/constants'
import { replaceTextWithWorkYears } from '@/lib/utils'

// SanityService controls the revalidate time
export const dynamic = 'force-static'

export default async function HomePage() {
    const [about, projectsSection] = await Promise.all([
        SanityRuntime.runPromise(getAboutSection),
        SanityRuntime.runPromise(getProjectsSection),
    ])

    return (
        <PageTransition>
            <main
                id="main"
                className="flex flex-col w-full mx-auto max-w-173 overflow-x-hidden px-6 py-12 text-gray-1200 antialiased sm:py-32 md:overflow-x-visible md:py-28 gap-14 md:gap-18"
            >
                <AuthorHeader />
                <TodaySection paragraphs={about?.paragraphs ?? []} />
                <WritingSection />
                <ProjectsSection projects={projectsSection?.projects ?? []} />
                <MoreSection />
            </main>
        </PageTransition>
    )
}

function TodaySection({
    paragraphs,
}: Readonly<{ paragraphs: NonNullable<AboutSectionDTO>['paragraphs'] }>) {
    return (
        <section className="flex flex-col gap-5">
            <h2 className="text-primary font-medium">Today</h2>
            <div className="flex flex-col gap-6 text-pretty text-neutral">
                {paragraphs.map((paragraph) => (
                    <PortableText
                        key={paragraph.id}
                        value={replaceTextWithWorkYears(paragraph.text)}
                    />
                ))}
            </div>
        </section>
    )
}

function ProjectsSection({
    projects,
}: Readonly<{ projects: NonNullable<NonNullable<ProjectsSectionDTO>['projects']> }>) {
    const validProjects = projects.flatMap(({ id, name, description, url }) =>
        name && url ? [{ id, name, description, url }] : []
    )

    if (validProjects.length === 0) return null

    return (
        <section className="flex flex-col gap-5">
            <h2 className="text-primary font-medium">Cool projects</h2>
            <ul className="flex flex-col gap-2">
                {validProjects.map((project) => (
                    <li key={project.id} className="text-pretty text-neutral">
                        <Link
                            className="font-bold underline"
                            prefetch={false}
                            target="_blank"
                            rel="noreferrer"
                            href={project.url}
                        >
                            {project.name}
                        </Link>{' '}
                        — {project.description}
                    </li>
                ))}
            </ul>
        </section>
    )
}

function MoreSection() {
    return (
        <section className="flex flex-col gap-5">
            <h2 className="text-primary font-medium">More</h2>
            <div className="flex flex-col gap-2">
                <span className="text-pretty text-neutral">
                    You can see all my work on{' '}
                    <Link
                        className="font-bold underline"
                        prefetch={false}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="see github profile"
                        href={GITHUB_URL}
                    >
                        GitHub
                    </Link>
                    .
                </span>
                <span className="text-pretty text-neutral">
                    You can also find me on{' '}
                    <Link
                        className="font-bold underline"
                        prefetch={false}
                        target="_blank"
                        rel="noreferrer"
                        href={LINKEDIN_URL}
                        aria-label="open linkedin profile"
                    >
                        Linkedin
                    </Link>
                    .
                </span>
            </div>
        </section>
    )
}

function WritingSection() {
    return (
        <section className="flex flex-col gap-5">
            <h2 className="text-primary font-medium">Writing</h2>
            <span className="text-pretty text-neutral">
                I write about React, Next.js and building for the web.{' '}
                <Link
                    className="font-bold underline"
                    aria-label="read my writing"
                    prefetch={false}
                    href="/writing"
                >
                    Read the posts.
                </Link>
            </span>
        </section>
    )
}
