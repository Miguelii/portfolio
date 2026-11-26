import { PortableText } from '@portabletext/react'
import { getAboutSection } from '@/sanity/api/get-about-section'
import { getCoolProjectsSection } from '@/sanity/api/get-cool-projects-section'
import { runSanityService } from '@/sanity/lib/sanity-service'
import Link from 'next/link'
import { AuthorHeader } from '@/components/author-header'
import { GITHUB_URL, LINKEDIN_URL } from '@/lib/constants'
import { replaceTextWithWorkYears } from '@/lib/utils'

// sanityClientFetch controls the revalidate time
export const dynamic = 'force-static'

export default async function HomePage() {
    const [about, coolProjects] = await Promise.all([
        runSanityService(getAboutSection),
        runSanityService(getCoolProjectsSection),
    ])

    const projects = (coolProjects?.projects ?? []).flatMap(({ id, name, description, url }) =>
        name && url ? [{ id, name, description, url }] : []
    )

    return (
        <main
            id="main"
            className="flex flex-col w-full mx-auto max-w-173 overflow-x-hidden px-6 py-12 text-gray-1200 antialiased sm:py-32 md:overflow-x-visible md:py-28 gap-14 md:gap-18"
        >
            <AuthorHeader />

            <section className="flex flex-col gap-5">
                <h2 className="text-primary font-medium">Today</h2>
                <div className="flex flex-col gap-6 text-pretty text-neutral">
                    {about?.paragraphs?.map((paragraph) => (
                        <PortableText
                            key={paragraph.id}
                            value={replaceTextWithWorkYears(paragraph.text)}
                        />
                    ))}
                </div>
            </section>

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

            {projects.length > 0 && (
                <section className="flex flex-col gap-5">
                    <h2 className="text-primary font-medium">Cool projects</h2>
                    <ul className="flex flex-col gap-2">
                        {projects.map((project) => (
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
            )}

            <section className="flex flex-col gap-5">
                <h2 className="text-primary font-medium">Writing</h2>
                <span className="text-pretty text-neutral">
                    Every now and then I write about the bugs that bit me.{' '}
                    <Link
                        className="font-bold underline"
                        aria-label="read my writing"
                        prefetch={false}
                        href="/writing"
                    >
                        Read them here.
                    </Link>
                </span>
            </section>
        </main>
    )
}
