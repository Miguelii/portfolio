import { Effect } from 'effect'
import { toPlainText } from '@portabletext/react'
import type { PortableTextBlock } from '@portabletext/react'
import { ClientEnv } from '@/env/client'
import { Logger } from '@/lib/logger'
import { replaceTextWithWorkYears } from '@/lib/utils'
import { SanityRuntime } from '@/sanity/lib/sanity-service'
import { getAboutSection } from '@/sanity/api/get-about-section'
import type { AboutSectionDTO } from '@/sanity/api/get-about-section'

export const dynamic = 'force-static'

const LINKS = [
    `Website: ${ClientEnv.NEXT_PUBLIC_VERCEL_URL}`,
    'LinkedIn: https://www.linkedin.com/in/migueligoncal',
    'GitHub: https://github.com/migueligoncal',
    'Twitter: https://twitter.com/migueligoncal',
]

const TECHNOLOGIES = [
    'Next.js',
    'React.js',
    'TypeScript',
    'JavaScript',
    'Node.js',
    'Sanity CMS',
    'Tailwind CSS',
    'Supabase',
    'Web Development',
    'Full-Stack Development',
    'Software Engineering',
]

const blocksToText = Effect.fn('blocksToText')(function* (blocks: PortableTextBlock[] | undefined) {
    if (!blocks || blocks.length === 0) return ''
    return yield* Effect.sync(() => toPlainText(blocks))
})

const buildAboutSection = Effect.fn('buildAboutSection')(function* (about: AboutSectionDTO) {
    if (!about?.paragraphs?.length) return ''

    const paragraphs = yield* Effect.forEach(about.paragraphs, (p) =>
        blocksToText(replaceTextWithWorkYears(p.text))
    )

    const text = paragraphs.filter(Boolean).join('\n\n')

    if (!text) return ''
    return `## About\n\n${text}`
})

const buildLlmsTxt = Effect.fn('buildLlmsTxt')(function* (about: AboutSectionDTO) {
    const aboutSection = yield* buildAboutSection(about)

    const sections = [
        '# Miguel Goncalves - Full-Stack Software Engineer',
        aboutSection,
        `## Links\n\n${LINKS.map((l) => `- ${l}`).join('\n')}`,
        `## Technologies\n\n${TECHNOLOGIES.join(', ')}`,
    ].filter(Boolean)

    return sections.join('\n\n')
})

export async function GET(): Promise<Response> {
    return SanityRuntime.runPromise(
        Effect.gen(function* () {
            const about = yield* getAboutSection

            const content = yield* buildLlmsTxt(about)

            return new Response(content, {
                headers: { 'Content-Type': 'text/plain; charset=utf-8' },
            })
        }).pipe(
            Effect.catchAllDefect((defect) => {
                Logger({
                    level: 'error',
                    error: defect,
                    context: 'llms.txt [unexpected defect]',
                })
                return Effect.succeed(new Response('Internal Server Error', { status: 503 }))
            })
        )
    )
}
